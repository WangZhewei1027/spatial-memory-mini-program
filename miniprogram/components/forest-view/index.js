const { THREE, createCanvasFacade, probeWebGL2, disposeRenderer } = require("../../lib/three-runtime/runtime");
const { createViewer } = require("../xr-start/render-modules/forest-viewer");
const { reportError } = require("../../utils/report-error");

const frameInterval = 1000 / 24;

function point(event) {
  if (event.touches?.length !== 1) return null;
  const t = event.touches[0];
  const x = t.clientX ?? t.x, y = t.clientY ?? t.y;
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
}

Component({
  properties: { model: { type: Object, value: null } },
  data: { fallback: false },
  observers: {
    model() {
      this._changed = true;
      if (this._viewer) this._animate();
    },
  },
  lifetimes: {
    attached() {
      this._visible = this._onscreen = this._changed = true;
    },
    ready() {
      this._ready = true;
      this.createSelectorQuery().select("#tree-canvas").fields({ node: true, size: true }).exec(([rect]) => {
        if (!this._ready) return;
        try {
          if (!rect?.node || !rect.width || !rect.height) throw new Error("无法打开记忆树预览");
          const canvas = this._canvas = rect.node;
          const gl = canvas.getContext("webgl2", { alpha: false, antialias: true });
          probeWebGL2(gl);
          this._facade = createCanvasFacade(canvas, gl, rect.width, rect.height);
          this._renderer = new THREE.WebGLRenderer({ canvas: this._facade, context: gl, alpha: false, antialias: true });
          this._renderer.setClearColor(0x10251f);
          this._viewer = createViewer();
          this._resize(rect);
          if (this.createIntersectionObserver) {
            this._observer = this.createIntersectionObserver({ initialRatio: 1, thresholds: [0, 0.01] });
            this._observer.relativeToViewport().observe(".stage", entry => {
              this._onscreen = entry.intersectionRatio >= .01;
              this._animate();
            });
          }
          this._animate();
        } catch (error) { this._fallback(error); }
      });
    },
    detached() {
      this._ready = false;
      this._release();
    },
  },
  pageLifetimes: {
    hide() { this._visible = false; this._pause(); },
    show() { this._visible = true; this._animate(); },
    resize() {
      if (!this._viewer) return;
      this.createSelectorQuery().select("#tree-canvas").boundingClientRect(rect => {
        if (!this._viewer || !rect?.width || !rect.height) return;
        try { this._resize(rect); this._animate(); }
        catch (error) { this._fallback(error); }
      }).exec();
    },
  },
  methods: {
    _resize({ width, height }) {
      this._width = width;
      this._facade.clientWidth = width;
      this._facade.clientHeight = height;
      const ratio = Math.min(2, wx.getWindowInfo?.().pixelRatio || 1);
      this._renderer.setSize(Math.round(width * ratio), Math.round(height * ratio), false);
      this._viewer.resize(width, height);
    },
    _applyModel() {
      this._changed = false;
      const model = this.data.model;
      // Paging through older replies also re-sends the unchanged preview.
      const key = JSON.stringify(model);
      if (key === this._key) return;
      if (this._treeId !== model.tree.id) this._viewer.reset();
      this._viewer.show(model.tree, model.leaves);
      this._treeId = model.tree.id;
      this._key = key;
    },
    _animate() {
      if (!this._visible || !this._onscreen) return this._pause();
      if (!this._viewer || this._tick) return;
      const tick = timestamp => {
        if (this._tick !== tick) return;
        try {
          const now = Number.isFinite(timestamp) ? timestamp : Date.now();
          if (!this._next || now >= this._next) {
            this._next = (!this._next || now - this._next >= frameInterval ? now : this._next) + frameInterval;
            if (!this.data.model) return this._pause();
            if (this._changed) this._applyModel();
            const moving = this._viewer.update(now);
            this._renderer.render(this._viewer.scene, this._viewer.camera);
            // A tree without orbiting replies needs a frame only after a change.
            if (!moving) {
              this._tick = this._frame = null;
              return;
            }
          }
          this._frame = this._canvas.requestAnimationFrame(tick);
        } catch (error) { this._fallback(error); }
      };
      this._tick = tick;
      this._frame = this._canvas.requestAnimationFrame(tick);
    },
    _pause() {
      this._touch = this._tick = this._next = null;
      if (this._frame != null) this._canvas.cancelAnimationFrame(this._frame);
      this._frame = null;
    },
    _release() {
      this._pause();
      this._observer?.disconnect();
      this._viewer?.dispose();
      disposeRenderer(this._renderer);
      this._observer = this._viewer = this._renderer = this._facade = this._canvas = null;
    },
    _fallback(error) {
      this._release();
      this.setData({ fallback: true });
      reportError("forest.preview", error);
    },
    onContextLost(event) {
      if (!this._facade) return;
      this._facade.dispatch("webglcontextlost", event.detail);
      this._fallback(new Error("记忆树预览中断"));
    },
    startDrag(event) { this._touch = point(event); },
    drag(event) {
      const prev = this._touch;
      if (!this._viewer || !prev) return;
      const next = this._touch = point(event);
      if (!next) return;
      const dx = next.x - prev.x;
      if (Math.abs(dx) > Math.abs(next.y - prev.y)) {
        this._viewer.rotate(dx * 2 * Math.PI / this._width);
        this._animate();
      }
    },
    endDrag() { this._touch = null; },
  },
});
