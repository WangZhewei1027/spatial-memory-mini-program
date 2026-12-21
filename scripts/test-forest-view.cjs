const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const runtime = require("../miniprogram/lib/three-runtime/runtime");
const component = fs.readFileSync(path.join(__dirname, "../miniprogram/components/forest-view/index.js"), "utf8");

function mount({ defer = false, webgl = true } = {}) {
  const counts = { frames: 0, builds: 0, disposed: 0, releases: 0, resets: 0 };
  const rotations = [], errors = [];
  const viewer = {
    scene: {}, camera: {},
    resize(w, h) { this.size = [w, h]; },
    update(now) { this.time = now; return this.model.leaves.length > 0; },
    show(tree, leaves) { this.model = { tree, leaves }; counts.builds++; },
    rotate(angle) { rotations.push(angle); },
    reset() { counts.resets++; },
    dispose() { counts.releases++; },
  };
  class WebGLRenderer {
    setClearColor(color) { this.color = color; }
    setSize(w, h) { this.pixels = [w, h]; }
    render(scene, camera) {
      assert.equal(scene, viewer.scene);
      assert.equal(camera, viewer.camera);
      counts.frames++;
    }
    dispose() { counts.disposed++; }
  }
  const canvas = {
    getContext(name) { return webgl && name === "webgl2" ? {} : null; },
    requestAnimationFrame(fn) {
      const frame = ms => { if (this.next === frame) this.next = null; fn(ms); };
      this.next = frame;
      return 0;
    },
    cancelAnimationFrame() { this.next = null; },
  };
  const modules = {
    "../../lib/three-runtime/runtime": {
      ...runtime, THREE: { WebGLRenderer }, probeWebGL2(gl) { if (!gl) runtime.probeWebGL2(gl); },
    },
    "../xr-start/render-modules/forest-viewer": { createViewer: () => viewer },
    "../../utils/report-error": { reportError: (source, error) => errors.push(error.message) },
  };
  let def, open, intersection;
  vm.runInNewContext(component, {
    require: spec => modules[spec], Component(options) { def = options; },
    wx: { getWindowInfo: () => ({ pixelRatio: 3 }) },
  });
  const host = {
    ...def.methods,
    data: { ...def.data, model: { tree: { id: "oak" }, leaves: [{ content: "你好" }] } },
    setData(data) { Object.assign(this.data, data); },
    createSelectorQuery: () => ({
      select() { return this; }, fields() { return this; },
      boundingClientRect(fn) { fn({ width: 400, height: 240 }); return this; },
      exec(fn) {
        if (!fn) return;
        open = () => fn([{ width: 300, height: 200, node: canvas }]);
        if (!defer) open();
      },
    }),
    createIntersectionObserver: () => ({
      relativeToViewport() { return this; },
      observe(selector, fn) { intersection = intersectionRatio => fn({ intersectionRatio }); },
      disconnect() { counts.disconnected = true; },
    }),
  };
  def.lifetimes.attached.call(host);
  def.lifetimes.ready.call(host);
  const life = name => (def.pageLifetimes[name] || def.lifetimes[name]).call(host);
  const update = model => { host.data.model = model; def.observers.model.call(host, model); };
  return { host, canvas, counts, viewer, rotations, errors, open, intersection, life, update };
}

test("详情根据屏幕尺寸渲染，单指水平拖动按画布宽度旋转，分页保留视角", () => {
  const { host, canvas, counts, viewer, rotations, life, update } = mount();
  assert.deepEqual(host._renderer.pixels, [600, 400]);
  assert.deepEqual(viewer.size, [300, 200]);
  assert.equal(host._renderer.color, 0x10251f);
  for (let i = 0; i < 60; i++) canvas.next(i * 1000 / 60);
  assert.equal(counts.frames, 24);
  assert.deepEqual(viewer.model, host.data.model);
  host.startDrag({ touches: [{ x: 10, y: 30 }] });
  host.drag({ touches: [{ x: 85, y: 31 }] });
  host.drag({ touches: [{ x: 88, y: 70 }] });
  host.endDrag();
  host.drag({ touches: [{ x: 160, y: 60 }] });
  assert.deepEqual(rotations, [Math.PI / 2]);
  life("resize");
  assert.deepEqual(viewer.size, [400, 240]);
  host.startDrag({ touches: [{ clientX: 120, clientY: 0 }] });
  host.drag({ touches: [{ clientX: 20, clientY: 0 }] });
  assert.deepEqual(rotations, [Math.PI / 2, -Math.PI / 2]);
  update(structuredClone(host.data.model));
  canvas.next(1100);
  assert.equal(counts.builds, 1);
  update({ tree: host.data.model.tree, leaves: [] });
  canvas.next(1200);
  assert.equal(counts.builds, 2);
  assert.equal(counts.resets, 1);
  assert.equal(canvas.next, null);
  host.startDrag({ touches: [{ x: 10, y: 30 }] });
  host.drag({ touches: [{ x: 70, y: 31 }] });
  canvas.next(1250);
  assert.equal(canvas.next, null);
  assert.equal(viewer.time, 1250);
  update({ tree: { id: "pine" }, leaves: [] });
  canvas.next(1300);
  assert.equal(counts.resets, 2);
  life("detached");
});

test("离开视口或隐藏暂停，迟到的帧不重启循环，退出释放资源", () => {
  const { canvas, counts, intersection, life } = mount();
  const stale = canvas.next;
  intersection(0);
  assert.equal(canvas.next, null);
  life("hide");
  intersection(1);
  assert.equal(canvas.next, null);
  life("show");
  stale(100);
  assert.equal(counts.frames, 0);
  canvas.next(150);
  assert.equal(counts.frames, 1);
  life("detached");
  assert.equal(canvas.next, null);
  assert.equal(counts.disconnected, true);
  assert.equal(counts.disposed, 1);
  assert.equal(counts.releases, 1);
  const delayed = mount({ defer: true });
  delayed.life("detached");
  delayed.open();
  assert.equal(delayed.canvas.next, undefined);
});

test("WebGL 2 不可用或上下文丢失时降级到树形插图，不影响详情操作", () => {
  const disabled = mount({ webgl: false });
  assert.equal(disabled.host.data.fallback, true);
  assert.equal(disabled.canvas.next, undefined);
  assert.equal(disabled.errors.length, 1);
  const { host, canvas, counts, life } = mount();
  canvas.next(100);
  host.onContextLost({ detail: {} });
  assert.equal(host.data.fallback, true);
  assert.equal(canvas.next, null);
  life("show");
  life("detached");
  assert.equal(canvas.next, null);
  assert.equal(counts.disposed, 1);
  assert.equal(counts.releases, 1);
});
