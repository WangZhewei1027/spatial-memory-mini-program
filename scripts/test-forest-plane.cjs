const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const { transformSync } = require("esbuild");
const root = path.resolve(__dirname, "../miniprogram");
const lib = path.join(root, "lib/three-runtime");
const { THREE } = require(path.join(lib, "runtime"));
const draft = { title: "第一棵树", author: { code: "雨林", shape: "oval", color: "jade" }, species: "question" };
const hit = (x = 0, y = 0, z = -3) => ({ transform: new THREE.Matrix4().makeTranslation(x, y, z).elements });

function grove() {
  const fix = { latitude: 31, longitude: 121, accuracy: 4 };
  const tree = {
    id: "visitor-tree", point_id: "visitor-tree", species: "memory", title: "邻居的树",
    location: { ...fix, latitude: fix.latitude + .00004 }, ar_offset: { east: 0, north: 0 },
    author: { ...draft.author, id: "visitor" }, growth: .3, mine: false,
  };
  return {
    activity: { id: "garden", type: "forest", points: [], radius_meters: null },
    snapshot: { trees: [tree], leaves: [], server_time: "2026-01-10T00:00:00Z" }, excludeIds: [], fix, heading: 0,
  };
}

// Substitute the native device and GPU only. Use the real VK wrapper, pose
// sync, layer registry, component, procedural tree, raycasting and disposal.
// The shared runtime is loaded inside the test's context, so it runs on the fake clock.
function fixture(options = {}) {
  const events = [], calls = [], sessions = [];
  const camera = new THREE.PerspectiveCamera(70, .5, .01, 300);
  camera.position.set(0, 1, 0);
  const state = { now: 1_000, hits: [], live: 0, disposed: 0 };
  const wx = {
    getDeviceInfo: () => ({ platform: options.platform || "ios" }),
    getAccountInfoSync: () => ({ miniProgram: { envVersion: options.versionName || "release" } }),
    getWindowInfo: () => ({ pixelRatio: 3 }),
    createOffscreenCanvas: () => ({ getContext: () => ({
      measureText: s => ({ width: s.length * 24 }), clearRect() {}, fillText() {},
      getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
    }) }),
    createVKSession(config) {
      const session = {
        version: options.version || "v2", state: 1, config,
        start(fn) { if (options.defer) this.pending = fn; else fn(); },
        stop() {}, destroy() { state.live--; },
        requestAnimationFrame(fn) { this.frame = fn; return 1; }, cancelAnimationFrame() {},
        getVKFrame() {
          camera.updateMatrixWorld();
          return { camera: {
            viewMatrix: camera.matrixWorldInverse.elements,
            getProjectionMatrix: () => camera.projectionMatrix.elements,
          } };
        },
        hitTest(x, y) { calls.push([x, y]); return state.hits; },
      };
      if (options.noHit) delete session.hitTest;
      sessions.push(session);
      state.live++;
      return session;
    },
  };
  class Renderer {
    constructor() { this.debug = {}; this.info = { reset() {} }; }
    setClearColor() {} resetState() {} setSize() {} clear() {}
    render(scene) { scene.updateMatrixWorld(true); }
    dispose() { state.disposed++; }
  }
  let def;
  const env = vm.createContext({ wx, clearTimeout, setTimeout, console, Component(d) { def = d; },
    Date: class extends Date { static now() { return state.now; } } });
  const cache = new Map();
  function load(file) {
    if (cache.has(file)) return cache.get(file);
    const ts = fs.existsSync(file + ".ts"), mod = { exports: {} };
    const source = fs.readFileSync(file + (ts ? ".ts" : ".js"), "utf8");
    const js = ts ? transformSync(source, { loader: "ts", format: "cjs" }).code : source;
    vm.runInContext("(function(require,module,exports){" + js + "\n})", env, { filename: file })(
      spec => load(path.resolve(path.dirname(file), spec)), mod, mod.exports);
    cache.set(file, mod.exports);
    return mod.exports;
  }
  const { ARRuntime } = load(path.join(lib, "ar-runtime"));
  cache.set(path.join(lib, "ar-runtime"), { ARRuntime: class extends ARRuntime {
    constructor(canvas, settings) {
      super(canvas, { ...settings, platform: {
        probe() {}, createRenderer: () => new Renderer(), createBackground: () => ({ draw: () => true, dispose() {} }),
      } });
    }
  } });
  load(path.join(root, "components/forest-plane/index"));
  const host = {
    ...def.methods, data: { draft, active: true, committed: false, busy: false },
    triggerEvent(name, detail) { events.push({ name, ...detail }); },
    createSelectorQuery: () => ({
      select() { return this; }, fields() { return this; },
      exec(fn) {
        const open = () => fn([{ left: 10, top: 100, width: 300, height: 600, node: {
          getContext: () => ({}),
          requestAnimationFrame(cb) { state.raf = cb; return 1; },
          cancelAnimationFrame() { state.raf = null; },
        } }]);
        if (options.deferCanvas) state.open = open;
        else open();
      },
    }),
  };
  def.lifetimes.attached.call(host);
  def.lifetimes.ready.call(host);
  const tick = (ms = 100) => {
    state.now += ms;
    if (state.raf) state.raf();
    else sessions.at(-1).frame();
  };
  const tap = touch => { host.onStart({ touches: [touch] }); host.onEnd({ changedTouches: [touch] }); };
  const change = patch => {
    Object.assign(host.data, patch);
    def.observers["draft,committed"].call(host, host.data.draft, host.data.committed);
  };
  return { state, calls, camera, sessions, events, host, tick, tap, change, load,
    hide: () => def.pageLifetimes.hide.call(host), show: () => def.pageLifetimes.show.call(host),
    close: () => def.lifetimes.detached.call(host) };
}

test("Memory tree notes rotate through real depth, billboard toward the eye and release textures", () => {
  const { load, close } = fixture();
  const { createViewer } = load(path.join(root, "components/xr-start/render-modules/forest-viewer"));
  const viewer = createViewer({ reducedMotion:true });
  viewer.resize(356,229);
  const tree = { ...draft, id:"depth", growth:.85 };
  const note = { author:draft.author, content:"在树下等你", size:1 };
  viewer.show(tree, [{ ...note, sealed:true, content:"保密" }, { ...note, hidden:true }, note]);
  const { scene,camera } = viewer;
  const plane = scene.getObjectByName("forest-note");
  assert.equal(plane.userData.textLayout.content,note.content);
  assert.equal(plane.material.depthTest,true);
  assert.equal(plane.material.depthWrite,false);
  const sample = () => {
    viewer.update(10);
    scene.updateMatrixWorld();
    const face = plane.getWorldDirection(new THREE.Vector3());
    assert.ok(face.dot(camera.getWorldDirection(new THREE.Vector3())) < -.9999);
    const center = plane.getWorldPosition(new THREE.Vector3());
    const left = plane.localToWorld(new THREE.Vector3(-1,0,0)).project(camera);
    const right = plane.localToWorld(new THREE.Vector3(1,0,0)).project(camera);
    return { center, width:right.x-left.x, opacity:plane.material.opacity };
  };
  const front = sample();
  viewer.rotate(Math.PI);
  const back = sample();
  assert.ok(front.center.z > 0 && back.center.z < 0);
  assert.ok(front.width > back.width && front.opacity > back.opacity);
  viewer.reset();
  assert.ok(sample().center.distanceTo(front.center) < 1e-6);
  let released = 0;
  plane.material.map.addEventListener("dispose", () => released++);
  viewer.show(tree,[]);
  assert.equal(released,1);
  assert.equal(scene.getObjectByName("forest-note"),undefined);
  viewer.dispose();
  close();
});

test("Automatic message motion changes the local X/Z angle without re-rasterizing text", () => {
  const { load, close } = fixture();
  const { createViewer } = load(path.join(root, "components/xr-start/render-modules/forest-viewer"));
  const viewer = createViewer();
  viewer.resize(1080,620);
  viewer.show({ ...draft, id:"orbit", growth:1 }, [{ author:draft.author, size:2, content:"愿望".repeat(60) }]);
  const plane = viewer.scene.getObjectByName("forest-note");
  const texture = plane.material.map;
  assert.ok(plane.userData.textLayout.truncated);
  assert.ok(viewer.update(0));
  const first = plane.position.clone();
  for (let i=1; i<=24; i++) viewer.update(i*40);
  assert.ok(Math.abs(plane.position.x-first.x) > .1);
  assert.ok(Math.abs(plane.position.z-first.z) > .05);
  assert.ok(Math.abs(plane.position.length()-first.length()) < 1e-5);
  assert.equal(plane.material.map, texture);
  viewer.dispose();
  close();
});

test("Only fresh horizontal hits within eight metres allow center or touch placement", () => {
  const { host, tick, tap, calls, sessions, state, events, close } = fixture();
  assert.equal(sessions[0].config.track.plane.mode, 1);
  assert.equal(sessions[0].config.track.plane.force, true);
  assert.equal(host.lockCenter(), false);
  assert.equal(calls.length, 0);
  state.hits = [hit(0, 0, 3), hit(0, 0, -9), hit(0, 2), hit(NaN),
    { transform: new Float32Array(16) }, { transform: new THREE.Matrix4().makeRotationX(.5).setPosition(0, 0, -1).elements }];
  tick();
  assert.equal(host.lockCenter(), false);
  assert.equal(host.getPlacement(), null);
  state.hits = [hit()];
  tick();
  assert.equal(events.at(-1).phase, "ready");
  assert.equal(host._plane.marker.visible, true);
  assert.deepEqual(calls.at(-1), [.5, .5]);
  state.hits = [];
  assert.equal(host.lockCenter(), false, "the old marker is not a hit");
  assert.equal(events.at(-1).name, "miss");
  state.hits = [hit(1, 0, -2)];
  tap({ clientX: 85, clientY: 550 });
  assert.deepEqual(calls.at(-1), [.25, .75]);
  assert.equal(events.at(-1).phase, "placed");
  tick();
  assert.deepEqual([...host._plane.preview.node.position.toArray()], [1, 0, -2]);
  assert.equal(host._plane.preview.node.getObjectByName("branches").isInstancedMesh, true);
  const count = events.length;
  state.hits = [hit()];
  tick(); tick();
  assert.equal(events.length, count);
  assert.deepEqual(calls.at(-1), [.25, .75], "locked hits do not follow the centre");
  tap({ x: 120, y: 300 });
  assert.deepEqual(calls.at(-1), [.4, .5]);
  tick();
  assert.deepEqual([...host._plane.preview.node.position.toArray()], [0, 0, -3]);
  host.reset();
  assert.equal(host.getPlacement(), null);
  assert.equal(host._plane.marker.visible, false);
  assert.equal(host._plane.preview, null);
  close();
});

test("Native plane transforms may scale each axis but must preserve a right-handed horizontal basis", () => {
  const { host, tick, state, close } = fixture();
  const at = matrix => ({ transform: new Float32Array(matrix.setPosition(1, 0, -2).elements) });
  state.hits = [
    at(new THREE.Matrix4().makeScale(-1, 1, 1)),
    at(new THREE.Matrix4().makeScale(1, -1, -1)),
    at(new THREE.Matrix4().makeScale(0, 1, 1)),
    at(new THREE.Matrix4().makeShear(0, 1, 0, 0, 0, 0)),
    at(new THREE.Matrix4().makeRotationX(.5).scale(new THREE.Vector3(2, 3, 4))),
  ];
  tick();
  assert.equal(host.lockCenter(), false);
  assert.equal(host.getPlacement(), null);
  for (const scale of [[1.02, 1.02, 1.02], [.5, .5, .5], [2, .25, 3]]) {
    state.hits = [at(new THREE.Matrix4().makeRotationX(.1).scale(new THREE.Vector3(...scale)))];
    tick();
    assert.equal(host.lockCenter(), true);
    tick();
    assert.deepEqual([...host._plane.preview.node.position.toArray()], [1, 0, -2]);
    assert.ok(Math.abs(host._plane.locked.normal.y - Math.cos(.1)) < 1e-6);
    assert.ok(Math.abs(host.getPlacement().distance - Math.sqrt(6)) < 1e-6);
    host.reset();
  }
  close();
});

test("A locked tree keeps its world coordinates while the offset follows the live camera", () => {
  const { host, tick, state, camera, sessions, events, close } = fixture();
  state.hits = [hit(1, 0, -2)];
  tick();
  assert.equal(host.lockCenter(), true);
  tick();
  const offset = host.getPlacement();
  const scale = host._plane.preview.node.scale.x;
  assert.ok(scale > 0 && scale < 1, "nearby saplings should fit the camera viewport");
  assert.equal(offset.right, 1); assert.equal(offset.forward, 2);
  assert.ok(Math.abs(offset.distance - Math.sqrt(6)) < 1e-6);
  camera.position.x = .5;
  camera.rotation.y = -Math.PI / 2;
  tick();
  assert.ok(Math.abs(host.getPlacement().forward - .5) < 1e-6);
  assert.ok(Math.abs(host.getPlacement().right + 2) < 1e-6);
  assert.deepEqual([...host._plane.preview.node.position.toArray()], [1, 0, -2]);
  assert.equal(host._plane.preview.node.scale.x, scale);
  camera.position.x = 11;
  tick();
  assert.equal(host.getPlacement(), null);
  assert.equal(events.at(-1).phase, "lost");
  camera.position.x = 0;
  tick();
  assert.equal(events.at(-1).phase, "placed");
  state.now += 600;
  assert.equal(host.getPlacement(), null, "a stalled native frame cannot be submitted");
  sessions[0].state = 3;
  assert.equal(host.lockCenter(), false);
  tick();
  assert.equal(events.at(-1).phase, "lost");
  sessions[0].state = 1;
  tick();
  assert.ok(host.getPlacement());
  close();
});

test("Busy or saved trees cannot move. Saved-tree taps use raycasting, and resources are released", () => {
  const { host, tick, tap, state, camera, events, change, close } = fixture();
  state.hits = [hit()];
  tick();
  host.lockCenter();
  tick();
  const preview = host._plane.preview;
  let disposed = 0;
  preview.node.getObjectByName("branches").addEventListener("dispose", () => disposed++);
  change({ draft: { ...draft } });
  tick();
  assert.equal(host._plane.preview, preview);
  change({ draft: { ...draft, species: "memory" }, busy: true });
  tick();
  assert.equal(disposed, 1);
  state.hits = [hit(1)];
  assert.equal(host.lockCenter(), false);
  host.reset();
  assert.equal(host.getPlacement().right, 0);
  change({ committed: true, busy: false });
  tick();
  assert.equal(host.lockCenter(), false);
  assert.equal(host._plane.marker.visible, false);
  const target = new THREE.Vector3(0, .1, -3).project(camera);
  tap({ x: 150, y: (1 - target.y) * 300 });
  assert.equal(events.at(-1).name, "committedtap");
  const n = events.length;
  tap({ x: 1, y: 1 });
  assert.equal(events.length, n);
  close();
  assert.equal(state.live, 0); assert.equal(state.disposed, 1);
});

test("A second tree needs its own spot, and a tap on an occupied root keeps the current preview", () => {
  const { host, tick, state, events, change, close } = fixture();
  state.hits = [hit()];
  tick();
  assert.equal(host.lockCenter(), true);
  change({ committed: true });
  tick();
  host.nextTree();
  change({ committed: false });
  tick();
  assert.equal(events.at(-1).phase, "occupied");
  assert.equal(host._plane.marker.visible, false);
  assert.equal(host.lockCenter(), false);
  assert.equal(events.at(-1).reason, "occupied");
  assert.equal(host.getPlacement(), null);
  state.hits = [hit(.7)];
  tick();
  assert.equal(events.at(-1).phase, "ready");
  assert.equal(host.lockCenter(), true);
  state.hits = [hit(.01)];
  assert.equal(host.lockCenter(), false);
  assert.equal(host.getPlacement().right, .7);
  close();
});

test("Next tree retains recent world positions, ignores taps on older trees, and evicts old GPU resources", () => {
  const { host, tick, tap, state, camera, events, change, close } = fixture();
  let disposed = 0;
  for (let i = 0; i < 8; i++) {
    state.hits = [hit(i * .6 - 2)];
    const title = "种下第" + i + "棵";
    change({ committed: false, draft: { ...draft, title } });
    tick();
    assert.equal(host.lockCenter(), true);
    tick();
    if (i === 1) {
      host.reset();
      assert.equal(host._plane.saved.length, 1);
      assert.equal(host.lockCenter(), true);
      tick();
    }
    host._plane.preview.node.getObjectByName("branches").addEventListener("dispose", () => disposed++);
    change({ committed: true });
    tick();
    if (i === 5) {
      const target = new THREE.Vector3(-.2, .1, -3).project(camera);
      const count = events.length;
      tap({ x: (1 + target.x) * 150, y: (1 - target.y) * 300 });
      assert.equal(events.length, count, "older tree must not open the latest topic");
      const pick = new THREE.Vector3(1, .1, -3).project(camera);
      tap({ x: (1 + pick.x) * 150, y: (1 - pick.y) * 300 });
      assert.equal(events.at(-1).name, "committedtap");
    }
    host.nextTree();
    assert.equal(host.getPlacement(), null);
    assert.equal(events.at(-1).phase, "scanning");
    assert.equal(host._plane.saved.length, Math.min(i + 1, 6));
    assert.equal(host._plane.saved.at(-1).node.position.x, i * .6 - 2);
    assert.equal(disposed, Math.max(i + 1 - 6, 0));
  }
  close();
  assert.equal(disposed, 8);
});

test("Nearby trees share one SLAM camera, open on tap, and do not steal sapling adjustments", () => {
  const { host, tick, tap, events, state, calls, camera, sessions, change, close } = fixture();
  const data = grove();
  data.snapshot.leaves = [{ author: draft.author, size: 2, tree_id: "visitor-tree", content: "树下见" }];
  const near = host.setNearby(data);
  assert.equal(near.length, 1);
  assert.equal(near[0].treeId, "visitor-tree");
  assert.ok(near[0].distance > 4 && near[0].distance < 5);
  tick();
  assert.equal(sessions.length, 1);
  const [tree] = host._plane.nearby.pickables();
  const note = tree.getObjectByName("forest-note");
  assert.equal(note.userData.textLayout.content, "树下见");
  const start = note.position.clone();
  tick();
  assert.ok(note.position.distanceTo(start) > 0);
  let disposed = 0;
  tree.getObjectByName("branches").addEventListener("dispose", () => disposed++);
  const trunk = tree.position.clone().add(new THREE.Vector3(0, .15, 0)).project(camera);
  const point = { x: (1 + trunk.x) * 150, y: (1 - trunk.y) * 300 };
  const hits = calls.length;
  tap(point);
  assert.deepEqual(events.at(-1), { name: "treeopen", placementId: "garden", treeId: "visitor-tree" });
  assert.equal(calls.length, hits, "a tree does not require a native plane hit");
  state.hits = [hit(-.6)];
  assert.equal(host.lockCenter(), true);
  tick();
  state.hits = [hit(.8)];
  tap(point);
  assert.equal(host.getPlacement().right, .8);
  assert.equal(events.filter(e => e.name === "treeopen").length, 1);
  change({ committed: true });
  tick();
  tap(point);
  assert.equal(events.filter(e => e.name === "treeopen").length, 2);
  const current = new THREE.Vector3(.8, .1, -3).project(camera);
  tap({ x: (1 + current.x) * 150, y: (1 - current.y) * 300 });
  assert.equal(events.at(-1).name, "committedtap");
  assert.equal(host.setNearby(null).length, 0);
  assert.equal(disposed, 1);
  assert.ok(host._plane.preview.node.parent, "clearing GPS leaves the local hit intact");
  close();
});

test("A public planting keeps its exact hit through message updates, moderation, scope changes and the next planting", () => {
  const { host, state, tick, tap, events, camera, change, close } = fixture();
  const data = grove();
  const id = data.snapshot.trees[0].id;
  const current = { ...data, excludeIds: [id] };
  const message = { author: draft.author, tree_id: id, size: 3, content: "你好，小树" };
  const trees = () => host._plane.nearby.pickables();
  const tapNote = () => {
    const note = trees()[0].getObjectByName("forest-note");
    const point = note.getWorldPosition(new THREE.Vector3()).project(camera);
    assert.ok(Math.abs(point.x) < 1 && Math.abs(point.y) < 1);
    tap({ x: (1 + point.x) * 150, y: (1 - point.y) * 300 });
  };
  state.hits = [hit(-.3, 0, -3)];
  tick();
  assert.equal(host.lockCenter(), true);
  tick();
  const preview = host._plane.preview.node;
  const origin = preview.position.clone(), scale = preview.scale.clone();
  assert.equal(preview.getObjectByName("forest-note"), undefined);
  change({ committed: true });
  data.snapshot.leaves = [message];
  assert.equal(host.setNearby(current).length, 0, "the committed tree has its own open action");
  tick();
  assert.equal(preview.parent, null, "the snapshot replaces the preview without a GPS duplicate");
  assert.equal(trees().length, 1);
  const [planted] = trees();
  assert.ok(planted.position.equals(origin) && planted.scale.equals(scale));
  const first = planted.getObjectByName("forest-note");
  assert.equal(first.userData.textLayout.content, message.content);
  let released = 0;
  first.material.map.addEventListener("dispose", () => released++);
  tapNote();
  assert.equal(events.at(-1).name, "committedtap");
  host.nextTree(id);
  change({ committed: false });
  assert.equal(host.setNearby(data)[0].treeId, id);
  tick();
  assert.equal(trees()[0], planted, "same-session trees do not flicker when the next placement starts");
  data.snapshot.leaves = [{ ...message, content: "再次相遇" }, { ...message, open_at: "2026-01-11T00:00:00Z" }];
  data.fix = { ...data.fix, latitude: data.fix.latitude + .00001 };
  host.setNearby(data);
  tick();
  assert.equal(released, 1);
  assert.equal(trees().length, 1);
  const [saved] = trees();
  assert.ok(saved.position.equals(origin) && saved.scale.equals(scale));
  assert.equal(saved.getObjectByName("forest-note").userData.textLayout.content, "再次相遇");
  tapNote();
  assert.deepEqual(events.at(-1), { name: "treeopen", treeId: id, placementId: "garden" });
  for (const unavailable of [
    { ...data, snapshot: { ...data.snapshot, trees: [] } },
    { ...data, fix: { ...data.fix, latitude: 31.003 } },
    { ...data, activity: { ...data.activity, location: { ...data.fix, latitude: 31.003 }, radius_meters: 15 } },
    null,
  ]) {
    assert.equal(host.setNearby(unavailable).length, 0);
    tick();
    assert.equal(trees().length, 0, "no message or saved model survives removal or missing location");
    host.setNearby(data);
    tick();
    assert.equal(trees().length, 1);
    assert.ok(trees()[0].position.equals(origin));
  }
  data.snapshot.leaves = [];
  host.setNearby(data);
  tick();
  assert.equal(trees()[0].getObjectByName("forest-note"), undefined);
  assert.equal(host._plane.occupied({ point: origin }), true);
  close();
});

test("Session trees use their exact placements until eviction then return to GPS discovery", () => {
  const { host, state, tick, change, close } = fixture();
  const data = grove();
  const current = { ...data, excludeIds: ["visitor-tree"] };
  assert.equal(host.setNearby(current).length, 0);
  for (let i = 0; i < 7; i++) {
    state.hits = [hit(i * .6 - 2)];
    change({ committed: false });
    tick();
    assert.equal(host.lockCenter(), true);
    change({ committed: true });
    host.nextTree(i === 0 ? "visitor-tree" : "");
    assert.equal(host.setNearby(data).length, 1);
    tick();
    const trees = host._plane.nearby.pickables();
    assert.equal(trees.length, 1);
    assert.equal(trees[0].position.x, i < 6 ? -2 : 0);
    assert.deepEqual(data.excludeIds, []);
  }
  close();
});

test("Nearby updates received before Canvas creation respect cancellation, hide and re-entry", () => {
  const { host, state, tick, hide, show, close } = fixture({ deferCanvas: true });
  const data = grove();
  assert.equal(host.setNearby(data).length, 0);
  state.open();
  tick();
  const [tree] = host._plane.nearby.pickables();
  assert.equal(tree.userData.forest.treeId, "visitor-tree");
  hide();
  assert.equal(tree.parent, null);
  assert.equal(host.setNearby(data).length, 0);
  show(); state.open(); tick();
  assert.equal(host._plane.nearby.pickables().length, 0);
  hide(); show();
  host.setNearby(data);
  host.setNearby(null);
  state.open(); tick();
  assert.equal(host._plane.nearby.pickables().length, 0);
  close();
  assert.equal(host.setNearby(data).length, 0);
});

test("Failure in the nearby layer does not release a locked planting session", async () => {
  const { host, state, tick, close } = fixture();
  state.hits = [hit()];
  tick();
  assert.equal(host.lockCenter(), true);
  host.setNearby(grove());
  host._plane.nearby.layer.mount = () => { throw new Error("nearby layer unavailable"); };
  tick();
  await Promise.resolve();
  assert.equal(host._plane.nearby.layer.active, false);
  assert.equal(host.setNearby(grove()).length, 0);
  assert.equal(host.getPlacement().forward, 3);
  assert.equal(state.live, 1);
  close();
});

test("Native errors, hide/show, retry and late starts cannot fabricate hits or retain a session", () => {
  for (const options of [{ platform: "devtools" }, { version: "v1" }, { noHit: true }]) {
    const f = fixture(options);
    assert.equal(f.events.at(-1).phase, "error");
    const count = f.events.length;
    f.host.retry();
    assert.ok(f.events.length > count);
    assert.equal(f.events.at(-1).phase, "error");
    assert.equal(f.host.getPlacement(), null);
    assert.equal(f.state.live, 0);
    f.close();
  }
  const f = fixture({ defer: true });
  f.hide();
  f.sessions[0].pending();
  assert.equal(f.sessions[0].frame, undefined);
  f.show(); f.show();
  assert.equal(f.state.live, 1);
  f.sessions[1].pending();
  f.state.hits = [hit()];
  f.tick();
  f.host.lockCenter();
  f.hide(); f.show();
  assert.equal(f.host.getPlacement(), null);
  f.host.retry();
  assert.equal(f.state.live, 1);
  f.close();
  assert.equal(f.state.live, 0);
});

test("Only develop + DevTools projects taps onto the fixed grid and tags local-only placements", () => {
  const f = fixture({ platform: "devtools", versionName: "develop" });
  assert.equal(f.sessions.length, 0);
  assert.equal(f.host._runtime.session.mode, "simulated");
  assert.equal(f.host.setNearby(grove()).length, 0);
  assert.equal(f.host._plane.nearby, undefined);
  assert.equal(f.host._plane.layer.root.getObjectByName("simulated-ground").isMesh, true);
  assert.ok(f.events.every(e => e.simulated === true));
  assert.equal(f.events.at(-1).phase, "ready");
  assert.equal(f.host.lockCenter(), true);
  const center = f.host.getPlacement();
  assert.equal(center.simulated, true);
  assert.ok(Math.abs(center.right) < 1e-5 && Math.abs(center.forward - 1.7) < 1e-5);
  f.tap({ x: 225, y: 370 });
  f.tick();
  const moved = f.host.getPlacement();
  assert.ok(moved.right > 0 && moved.forward < center.forward);
  assert.equal(moved.simulated, true);
  const tree = f.host._plane.preview.node;
  assert.equal(tree.getObjectByName("forest-note"), undefined);
  assert.ok(Math.abs(tree.position.y) < 1e-6);
  const projected = tree.position.clone().project(f.host._runtime.camera);
  assert.ok(Math.abs(projected.x - .5) < 1e-6 && Math.abs(projected.y - (1 - 370 / 300)) < 1e-6);
  f.change({ committed: true });
  f.tick();
  f.host.nextTree();
  f.change({ committed: false });
  f.tick();
  assert.equal(f.host._plane.saved[0].node, tree);
  f.close();
  assert.equal(f.state.raf, null);
  for (const platform of ["android", "ios"]) {
    const phone = fixture({ platform, versionName: "develop" });
    phone.tick();
    assert.equal(phone.host._runtime.session.mode, "slam");
    assert.equal(phone.host.lockCenter(), false);
    assert.equal(phone.host.getPlacement(), null);
    phone.state.hits = [hit()];
    assert.equal(phone.host.lockCenter(), true);
    assert.ok(!phone.host.getPlacement().simulated);
    assert.ok(phone.events.filter(e => e.name === "status").every(e => e.simulated === false));
    assert.equal(phone.host._plane.layer.root.getObjectByName("simulated-ground"), undefined);
    phone.close();
  }
});
