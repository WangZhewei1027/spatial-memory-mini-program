const { ARRuntime } = require("../../lib/three-runtime/ar-runtime");
const { usesSimulatedCamera } = require("../../utils/camera-environment");
const { reportError, visitorMessage } = require("../../utils/report-error");
const { PlantingPlane } = require("./plane");

function pixels({ width, height }) {
  const ratio = Math.min(1.5, wx.getWindowInfo?.().pixelRatio || 1);
  return { width: Math.round(width * ratio), height: Math.round(height * ratio) };
}

function touchPoint(touch, rect) {
  if (!touch || !rect) return null;
  // Canvas touches may already be relative to the node. Client coordinates
  // include page chrome, and must be converted in CSS pixels, never GL pixels.
  const x = (touch.x ?? touch.clientX - rect.left) / rect.width;
  const y = (touch.y ?? touch.clientY - rect.top) / rect.height;
  return x >= 0 && x <= 1 && y >= 0 && y <= 1 ? { x, y } : null;
}

Component({
  properties: {
    active: { type: Boolean, value: true },
    draft: { type: Object, value: null },
    busy: Boolean,
    committed: Boolean,
  },
  observers: {
    active(active) {
      if (!this._ready) return;
      if (active) this._start();
      else this._release();
    },
    "draft,committed"(draft, committed) { this._plane?.update(draft, committed); },
  },
  lifetimes: {
    attached() {
      this._generation = 0;
      this._visible = true;
    },
    ready() {
      this._ready = true;
      this._start();
    },
    detached() {
      this._ready = false;
      this._visible = false;
      this._release();
    },
  },
  pageLifetimes: {
    hide() {
      this._visible = false;
      this._release();
    },
    show() {
      this._visible = true;
      this._start();
    },
    resize() {
      const epoch = this._generation;
      if (!this._runtime) return;
      this.createSelectorQuery().select("#plane").boundingClientRect(rect => {
        if (epoch !== this._generation || !rect?.width || !rect.height) return;
        this._rect = rect;
        const { width, height } = pixels(rect);
        this._runtime.resize(width, height);
      }).exec();
    },
  },
  methods: {
    _status(phase, message = "") {
      if (this._phase === phase && this._message === message) return;
      this._phase = phase;
      this._message = message;
      this.triggerEvent("status", { phase, message, simulated: this._simulated });
    },
    _start() {
      if (!this._ready || !this._visible || !this.data.active || this._opening || this._runtime) return;
      this._simulated = usesSimulatedCamera();
      this._status("starting");
      if (!this._simulated && wx.getDeviceInfo?.().platform === "devtools") {
        this._status("error", "模拟器无法检测真实平面，请在支持 AR 的手机上打开林路。");
        return;
      }
      this._opening = true;
      const epoch = ++this._generation;
      this.createSelectorQuery().select("#plane").fields({ node: true, size: true, rect: true }).exec(([rect]) => {
        if (epoch !== this._generation) return;
        this._opening = false;
        try {
          if (!rect?.node || !rect.width || !rect.height) throw new Error("未能打开 AR 画面，请重试。");
          this._rect = rect;
          this._runtime = new ARRuntime(rect.node, {
            ...pixels(rect),
            simulatedCamera: this._simulated,
            planeHitTest: !this._simulated,
            onReady() {},
            onTick() {},
            onState: (state, message) => {
              if (epoch !== this._generation) return;
              if (state === "error") this._fail(message);
              else if (state === "tracking") this._plane.trackingLost();
              else if (state === "running") this._status("scanning");
            },
            onLayerError: ({ moduleId, error }) => {
              // The registry disables a broken nearby layer. Keep the user's spot.
              if (moduleId === "forest-nearby") return reportError("forest.nearby", error);
              // Let the registry finish handling its failed layer before disposal.
              Promise.resolve().then(() => {
                if (epoch === this._generation) this._fail(error.message);
              });
            },
          });
          this._plane = new PlantingPlane(this._runtime, (phase, message) => this._status(phase, message));
          this._plane.update(this.data.draft, this.data.committed);
          this._runtime.start();
          if (this._pendingNearby) this.setNearby(this._pendingNearby);
        } catch (error) {
          this._fail(/webgl/i.test(error.message) ? "当前设备无法显示 AR 画面，请使用支持 WebGL 2 的手机。" : error.message);
        }
      });
    },
    _release() {
      ++this._generation;
      this._opening = false;
      this._touch = this._plane = this._rect = this._pendingNearby = null;
      const runtime = this._runtime;
      this._runtime = null;
      runtime?.dispose();
    },
    _fail(message) {
      this._release();
      this._status("error", visitorMessage(message, "无法启动 AR，请检查相机权限并重试。"));
    },
    onContextLost(event) {
      if (!this._runtime) return;
      this._runtime.facade.dispatch("webglcontextlost", event.detail);
      this._fail("AR 画面中断，请重新进入林路。");
    },
    retry() {
      if (this.data.busy || this.data.committed) return;
      this._release();
      this._start();
    },
    reset() {
      if (!this.data.busy && !this.data.committed) this._plane?.reset();
    },
    nextTree(plantedId) {
      if (this.data.busy || !this.data.committed || !this._plane) return;
      try { this._plane.nextTree(plantedId); }
      catch (error) { this._fail(error.message); }
    },
    getPlacement() { return this._plane?.getPlacement() ?? null; },
    setNearby(payload) {
      this._pendingNearby = null;
      if (!this._visible || !this.data.active || this._simulated || this._phase === "error") return [];
      // GPS can arrive before the async Canvas query creates the layers.
      if (!this._plane) {
        this._pendingNearby = payload;
        return [];
      }
      try { return this._plane.setNearby(payload); }
      catch (error) {
        reportError("forest.nearby", error);
        return this._plane.setNearby(null);
      }
    },
    lockCenter() { return this._place(.5, .5); },
    _place(x, y) {
      if (this.data.busy || this.data.committed || !this._plane) return false;
      try {
        const result = this._plane.place(x, y);
        if (result === "placed") return true;
        this.triggerEvent("miss", { reason: result });
      } catch (error) { this._fail(error.message); }
      return false;
    },
    onStart(event) {
      this._touch = !this.data.busy && event.touches?.length === 1
        ? touchPoint(event.touches[0], this._rect) : null;
    },
    onCancel() { this._touch = null; },
    onEnd(event) {
      const start = this._touch;
      this._touch = null;
      if (!start || this.data.busy || !this._plane) return;
      const end = touchPoint(event.changedTouches?.[0], this._rect);
      if (!end || Math.hypot((end.x - start.x) * this._rect.width, (end.y - start.y) * this._rect.height) > 12) return;
      const tree = this._plane.pickTree(end.x, end.y);
      if (tree?.treeId) this.triggerEvent("treeopen", tree);
      else if (this.data.committed && tree?.committed) this.triggerEvent("committedtap");
      else if (!this.data.committed) this._place(end.x, end.y);
    },
  },
});
