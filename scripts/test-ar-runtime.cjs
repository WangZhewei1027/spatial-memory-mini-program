const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { transformSync } = require("esbuild");
const root = path.resolve(__dirname, "../miniprogram");
const virtualFiles = new Map();
let lastJPEGOptions, component;
const wx = {
  env: { USER_DATA_PATH: "/tmp/ar-test" },
  getAccountInfoSync: () => ({ miniProgram: { envVersion: "develop" } }),
  getStorageSync: () => "",
  getRandomValues({ length, success }) { success({ randomValues: new Uint8Array(length).fill(7).buffer }); },
  setStorageSync() {},
  base64ToArrayBuffer: (value) => {
    const bytes = Buffer.from(value, "base64");
    return bytes.buffer.slice(
      bytes.byteOffset,
      bytes.byteOffset + bytes.length,
    );
  },
  getFileSystemManager: () => ({
    readFile({ filePath, success, fail }) {
      try {
        const data = fs.readFileSync(
          /^\/?(?:assets|packages)\//.test(filePath) ? path.join(root, filePath) : filePath,
        );
        success({
          data: data.buffer.slice(
            data.byteOffset,
            data.byteOffset + data.length,
          ),
        });
      } catch (e) {
        fail(e);
      }
    },
    writeFile({ filePath, data, success }) {
      virtualFiles.set(filePath, data);
      success();
    },
    unlink({ filePath }) {
      virtualFiles.delete(filePath);
    },
  }),
  createOffscreenCanvas(options) {
    const canvas = { width: options.width, height: options.height };
    const ctx = {
      font: "",
      measureText: (s) => ({ width: Array.from(s).length * 24 }),
      clearRect() {},
      fillText() {},
      createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
      putImageData() {},
      getImageData: (x, y, w, h) => ({
        data: new Uint8ClampedArray(w * h * 4),
      }),
    };
    canvas.getContext = () => ctx;
    return canvas;
  },
  canvasToTempFilePath(options) {
    lastJPEGOptions = options;
    virtualFiles.set("/tmp/export.jpg", new ArrayBuffer(4));
    options.success({ tempFilePath: "/tmp/export.jpg" });
  },
};
const runtimeLogs = [];
const context = vm.createContext({
  console: { ...console, log(...args) { runtimeLogs.push(args); }, warn() {}, error: console.error },
  setTimeout,
  clearTimeout,
  wx,
  Intl,
  Component: (value) => {
    component = value;
  },
});
const modules = new Map();
let importPackage = async (file) => load(file);
function load(file) {
  if (file.endsWith("/backend-development-local")) {
    return { apiBaseUrl: "http://192.168.20.5:3000" };
  }
  if (!path.extname(file)) file += fs.existsSync(file + ".js") ? ".js" : ".ts";
  file = path.resolve(file);
  if (modules.has(file)) return modules.get(file).exports;
  const module = { exports: {} };
  modules.set(file, module);
  let code = fs.readFileSync(file, "utf8");
  if (file.endsWith(".ts"))
    code = transformSync(code, { loader: "ts", format: "cjs" }).code;
  const localRequire = (name) => load(path.resolve(path.dirname(file), name));
  localRequire.async = (name) => importPackage(path.resolve(path.dirname(file), name));
  vm.runInContext(`(function(require,module,exports){${code}\n})`, context, {
    filename: file,
  })(
    localRequire,
    module,
    module.exports,
  );
  return module.exports;
}
const lib = (name) => load(path.join(root, "lib/three-runtime", name));
async function main() {
  const { THREE } = lib("runtime");
  const { layoutText, splitGraphemes, createTextAsset } = lib("text");
  const wrapped = layoutText("中文测试\nhello", (s) => Array.from(s).length, 3);
  assert.deepEqual(Array.from(wrapped.lines), ["中文测", "试", "hel", "lo"]);
  assert.equal(splitGraphemes("👨‍👩‍👧‍👦👍🏽").length, 2);
  // Closing punctuation moves to the next line together with its character.
  const kinsoku = layoutText("留个纪念！再来", (s) => Array.from(s).length, 4);
  assert.deepEqual(Array.from(kinsoku.lines), ["留个纪", "念！再来"]);
  const short = createTextAsset("Hi", {}, "dialog_decorated"),
    long = createTextAsset(
      "这是一段需要自动换行的文字，用于检查动态气泡尺寸和显式换行。",
      {},
      "dialog_decorated",
    );
  assert.ok(long.userData.textLayout.lines > 1);
  assert.ok(long.userData.textLayout.height > short.userData.textLayout.height);
  assert.ok(
    short.children.some((node) => node.geometry.type === "ShapeGeometry"),
  );
  // The bubble is translucent and its hairline is a ring, so no two translucent
  // layers overlap inside the body; the tail hangs below the body.
  const bubbleMeshes = short.children.filter((node) => node.geometry.type === "ShapeGeometry");
  assert.equal(bubbleMeshes.length, 2);
  for (const node of bubbleMeshes) {
    assert.equal(node.material.transparent, true);
    assert.ok(node.material.opacity > 0.2 && node.material.opacity < 0.8);
    assert.equal(node.material.depthWrite, false);
  }
  short.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(bubbleMeshes[0]);
  assert.ok(bounds.min.y < -short.userData.bubble.height / 2 - 0.05, "tail extends below the bubble body");
  const ringArea = bubbleMeshes[1].geometry.index.count / 3;
  assert.ok(ringArea > 0);
  assert.equal(short.userData.bubble.opacity, bubbleMeshes[0].material.opacity);
  const cornerBubbles = [];
  const contextMath = vm.runInContext("Math", context), originalRandom = contextMath.random;
  try {
    for (const [random, side] of [[0.25, "left"], [0.75, "right"]]) {
      contextMath.random = () => random;
      for (const [text, size] of [["Hi", 0.6], ["这是多行文字，用来检查气泡尾巴和白色描边是否对齐。", 3]]) {
        const bubble = createTextAsset(text, { text_size: size });
        cornerBubbles.push(bubble);
        assert.equal(bubble.userData.bubble.tailSide, side);
        for (const mesh of bubble.children.slice(0, 2)) {
          const vertices = mesh.geometry.attributes.position;
          let tip = { x: 0, y: Infinity };
          for (let i = 0; i < vertices.count; i++) {
            const vertex = new THREE.Vector3().fromBufferAttribute(vertices, i);
            assert.ok(vertex.distanceTo(mesh.geometry.boundingSphere.center) <= mesh.geometry.boundingSphere.radius + 1e-6,
              "the complete tail must remain inside the frustum-culling bounds");
            if (vertex.y < tip.y) tip = vertex;
          }
          assert.ok(tip.y < -bubble.userData.bubble.height / 2);
          assert.ok(side === "left" ? tip.x < 0 : tip.x > 0, "body and outline share the chosen bottom corner");
        }
      }
    }
  } finally { contextMath.random = originalRandom; }
  // Exercise Three's real transparent sorter with the same projected bounding
  // centres used by WebGLRenderer, while the production billboard faces the camera.
  // The integrated tail must not make the body paint over its own glyphs as we tilt.
  const { WebGLRenderList } = await import("../node_modules/three/src/renderers/webgl/WebGLRenderLists.js");
  const textCamera = new THREE.PerspectiveCamera(70, 1, 0.01, 100);
  textCamera.position.set(0, 0, 3);
  const drawOrder = (roots) => {
    const list = WebGLRenderList();
    for (const root of roots) {
      root.lookAt(textCamera.position);
      root.updateMatrixWorld(true);
      for (const mesh of root.children) {
        if (!mesh.geometry.boundingSphere) mesh.geometry.computeBoundingSphere();
        const centre = mesh.geometry.boundingSphere.center.clone().applyMatrix4(mesh.matrixWorld).project(textCamera);
        list.push(mesh, mesh.geometry, mesh.material, root.renderOrder, centre.z, null);
      }
    }
    list.sort();
    return list.transparent.map(item => item.object);
  };
  for (const yaw of [-25, 0, 25]) {
    for (let pitch = -30; pitch <= 30; pitch++) {
      textCamera.rotation.set(pitch * Math.PI / 180, yaw * Math.PI / 180, 0);
      textCamera.updateMatrixWorld(true);
      for (const bubble of [short, long, ...cornerBubbles]) {
        const ordered = drawOrder([bubble]);
        assert.ok(ordered.indexOf(bubble.children[0]) < ordered.indexOf(bubble.children[2]),
          `bubble background must remain behind its text at camera pitch ${pitch}, yaw ${yaw}`);
      }
      // Do not fix self-overlap by globally drawing all glyphs over all bubbles.
      // Every layer of the farther bubble still draws before the nearer one.
      const [near, far] = cornerBubbles;
      far.position.z = -2;
      const ordered = drawOrder([near, far]);
      assert.ok(Math.max(...far.children.map(mesh => ordered.indexOf(mesh))) < Math.min(...near.children.map(mesh => ordered.indexOf(mesh))));
      far.position.z = 0;
    }
  }
  for (const bubble of cornerBubbles) lib("resources").disposeTree(bubble);
  console.log("PASS left/right bubble tails, culling bounds and stable transparency across 183 camera angles with near/far bubbles");
  const plain = createTextAsset(
    "白字",
    { text_color: "#fa0", text_size: 2 },
    "plain_white",
  );
  assert.equal(plain.children.length, 1);
  assert.ok(createTextAsset("\n".repeat(1000)).userData.textLayout.truncated);
  let releasedTextures = 0;
  short.traverse((node) =>
    node.material?.map?.addEventListener("dispose", () => releasedTextures++),
  );
  lib("resources").disposeTree(short);
  assert.equal(releasedTextures, 1);
  lib("resources").disposeTree(long);
  lib("resources").disposeTree(plain);
  console.log(
    "PASS dynamic text: Chinese/newlines/emoji, geometry backgrounds, size/color, bounded texture and disposal",
  );

  const canvas = {
    createImage() {
      const image = { width: 16, height: 16 };
      Object.defineProperty(image, "src", {
        set() {
          Promise.resolve().then(() => image.onload?.());
        },
      });
      return image;
    },
  };
  const resources = lib("resources");
  const { headphonePath } = load(path.join(root, "packages/audio-assets/ready.js"));
  const gltf = await resources.loadGLTF(canvas, headphonePath);
  let meshes = 0,
    maps = 0;
  gltf.scene.traverse((node) => {
    if (node.isMesh) meshes++;
    if (node.material?.map) maps++;
  });
  assert.ok(meshes > 0);
  assert.ok(maps > 0, "actual headphone GLB embedded image must be loaded");
  assert.equal(virtualFiles.size, 0);
  assert.equal(
    resources.resolveURI(
      "../textures/a.png",
      "https://example.com/models/x/model.gltf",
    ),
    "https://example.com/models/textures/a.png",
  );
  resources.disposeTree(gltf.scene, { shared: true });
  console.log(
    "PASS actual business GLB: geometry + embedded image via native resource adapter, no browser globals/temp leaks",
  );

  const audioRoute = [];
  wx.setInnerAudioOption = (options) => {
    audioRoute.push({ obeyMuteSwitch: options.obeyMuteSwitch, mixWithOther: options.mixWithOther, speakerOn: options.speakerOn });
    Promise.resolve().then(options.success);
  };
  for (const scenario of ["ready", "failed", "cancelled"]) {
    let finishImport, failImport, current = true, imports = 0, acquisitions = 0, audioCreated = 0, entry;
    const packageReady = new Promise((resolve, reject) => { finishImport = resolve; failImport = reject; });
    importPackage = async (file) => {
      imports++;
      assert.equal(file, path.join(root, "packages/audio-assets/ready.js"));
      await packageReady;
      return load(file);
    };
    const audioMethods = load(path.join(root, "components/xr-start/assets/audio.js"))({ maxDistanceMeters: 5 });
    assert.equal(imports, 0, "loading the audio module must not download its resource package");
    wx.downloadFile = ({ success }) => {
      virtualFiles.set("/tmp/audio-test.m4a", new ArrayBuffer(1));
      success({ statusCode: 200, tempFilePath: "/tmp/audio-test.m4a" });
    };
    wx.createInnerAudioContext = () => {
      audioCreated++;
      audioRoute.push("create");
      return { onError() {}, play() {}, pause() {}, stop() {}, destroy() {} };
    };
    const cache = new resources.ModelCache(canvas);
    const host = {
      ...audioMethods,
      _modelCache: { acquire(url) { acquisitions++; return cache.acquire(url); } },
      _isAssetPlacementCurrent: () => current,
      _calcForwardPos: () => ({ x: 0, y: 0, z: -1 }),
      shadowRoot: new THREE.Group(),
      _registerNode(id, node, billboard, options) { return entry = { node, ...options }; },
    };
    const placement = host._placeAudioAsset({ id: "audio", file_url: "https://example.com/audio.webm" });
    await Promise.resolve();
    assert.equal(imports, 1);
    assert.equal(acquisitions, 0, "do not read the model until its package has downloaded");
    assert.equal(audioCreated, 0);
    if (scenario === "cancelled") current = false;
    if (scenario === "failed") failImport(new Error("package download failed"));
    else finishImport();
    await placement;
    if (scenario === "cancelled") {
      assert.equal(entry, undefined, "leaving during package loading must not place or play audio");
      assert.equal(acquisitions, 0);
      assert.equal(audioCreated, 0);
    } else {
      assert.equal(audioCreated, 1, "package failure retains audio playback with the existing marker fallback");
      assert.equal(acquisitions, scenario === "ready" ? 1 : 0);
      if (scenario === "failed") assert.equal(entry.node.children[0].geometry.type, "BoxGeometry");
      else assert.equal([...cache.items.values()][0].refs, 1);
      entry.dispose();
      resources.disposeTree(entry.node);
      if (scenario === "ready") assert.equal([...cache.items.values()][0].refs, 0);
    }
    cache.dispose();
    assert.equal(virtualFiles.size, 0, "audio temp files are released on exit and cancellation");
  }
  assert.deepEqual(audioRoute, [
    { obeyMuteSwitch: false, mixWithOther: false, speakerOn: true }, "create", "create",
  ], "map audio is routed as media once, before the first native player, so iOS silent mode does not mute it");
  delete wx.setInnerAudioOption;
  importPackage = async (file) => load(file);
  console.log("PASS audio asset package: lazy load, actual model, download fallback, cancellation cleanup and media audio route");

  const { ARRuntime } = lib("ar-runtime");
  {
    const { usesSimulatedCamera } = load(path.join(root, "utils/camera-environment"));
    const accountInfo = wx.getAccountInfoSync;
    for (const envVersion of ["develop", "trial", "release", undefined]) {
      for (const platform of ["devtools", "ios", "android", undefined]) {
        wx.getAccountInfoSync = () => ({ miniProgram: { envVersion } });
        wx.getDeviceInfo = () => ({ platform });
        assert.equal(usesSimulatedCamera(), envVersion === "develop" && platform === "devtools");
      }
    }
    wx.getAccountInfoSync = accountInfo;
    delete wx.getDeviceInfo;
    const { SimulatedCameraSession } = lib("simulated-camera");
    const pending = new Map(), errors = [];
    let id = 0, frames = 0;
    const session = new SimulatedCameraSession({
      requestAnimationFrame(callback) { pending.set(++id, callback); return id; },
      cancelAnimationFrame(handle) { pending.delete(handle); },
    }, () => { frames++; }, (state, message) => { if (state === "error") errors.push(message); });
    session.start();
    const stale = pending.get(id);
    session.stop();
    assert.equal(pending.size, 0);
    session.start();
    const before = frames;
    stale();
    assert.equal(frames, before);
    assert.equal(pending.size, 1, "a stale callback cannot restart the old camera loop");
    session.stop();
    assert.deepEqual(errors, []);
    console.log("PASS simulator camera routing by environment and platform; hide/re-entry cancels stale frames");
    const { withSimulatedBackdrop } = lib("simulated-camera"), { THREE } = lib("runtime");
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera();
    let target = null, seen = null;
    const backdrop = withSimulatedBackdrop((_renderer, current) => {
      seen = current.getObjectByName("simulated-backdrop");
      for (target of [null, {}]) { seen.onBeforeRender(null, current, camera); assert.equal(seen.material.colorWrite, target !== null); }
      throw new Error("draw failed");
    });
    assert.throws(() => backdrop.draw({ getRenderTarget: () => target }, scene, camera), /draw failed/);
    assert.ok(seen.isMesh);
    assert.equal(scene.children.length, 0, "the stand-in never stays in a content scene");
    backdrop.dispose();
    console.log("PASS simulator backdrop reaches only the off-screen copy that glass samples");
  }
  const { RenderLayers } = lib("render-layers");
  const attachLayers = (runtime) => runtime.layers = new RenderLayers({ renderer: runtime.renderer,
    camera: runtime.camera, onError: ({ error }) => { throw error; },
    createLighting: () => ({ apply() {}, dispose() {} }),
  });
  {
    let captured = 0, needsPose = false;
    const scanning = Object.assign(Object.create(ARRuntime.prototype), {
      canvas: { width: 320, height: 480 }, session: { mode: 'slam', isTracking: () => false },
      background: { draw: () => true }, renderer: {}, onState() {},
      onCameraFrame() { captured++; }, requireTracking: () => needsPose,
      startedAt: Date.now() - 60000, trackingWaitAt: Date.now() - 60000,
    });
    attachLayers(scanning); scanning.layers.start();
    scanning.frame({}, { now: 1000, acquireMs: 0 });
    assert.equal(captured, 1, 'recognition receives pixels without a SLAM pose');
    assert.equal(scanning.trackingWaitAt, null, 'scanning does not time out waiting for a pose');
    needsPose = true;
    scanning.frame({}, { now: 1034, acquireMs: 0 });
    assert.ok(Date.now() - scanning.trackingWaitAt < 1000, 'placement starts its own tracking deadline');
    scanning.trackingWaitAt = Date.now() - 31000;
    assert.throws(() => scanning.frame({}, { now: 1068, acquireMs: 0 }), /空间定位超过/);
    console.log('PASS camera pixels arrive before SLAM tracking; placement retains its tracking timeout');
  }
  {
    const display = Object.assign(Object.create(ARRuntime.prototype), {
      camera: new THREE.PerspectiveCamera(60, 1, .01, 300), renderer: { setSize() {} },
    });
    display.resize(390, 844);
    assert.equal(display.camera.aspect, 390 / 844);
    const edge = new THREE.Vector3(Math.tan(Math.PI / 6) * 390 / 844, 0, -1).project(display.camera);
    assert.ok(Math.abs(edge.x - 1) < 1e-9, "portrait display projection uses the actual canvas ratio");
    display.resize(844, 390);
    assert.equal(display.camera.aspect, 844 / 390);
  }
  {
    const { createSceneCore } = load(path.join(root, "lib/scene-runtime/vendor/scene-core"));
    const core = createSceneCore({ content: { instances: [], durationSeconds: 20, loop: false } });
    const deltas = [];
    const clockRuntime = Object.assign(Object.create(ARRuntime.prototype), {
      canvas: { width: 320, height: 480 }, scene: new THREE.Scene(), content: new THREE.Group(),
      camera: new THREE.PerspectiveCamera(),
      session: { mode: 'slam', start() {}, stop() {}, isTracking: () => true }, background: { draw: () => true },
      lighting: { apply() {} },
      renderer: { render() {}, setSize() {}, info: { render: { calls: 0 }, memory: { geometries: 0, textures: 0 } } },
      onReady() {}, onState() {}, onTick(dt) { deltas.push(dt); core.advance(dt); },
    });
    const pose = new THREE.PerspectiveCamera(60, 320 / 480, .01, 300); pose.updateMatrixWorld(true);
    const frame = { camera: { viewMatrix: pose.matrixWorldInverse.toArray(), getProjectionMatrix(near, far) {
      pose.near = near; pose.far = far; pose.updateProjectionMatrix(); return pose.projectionMatrix.toArray(); } } };
    attachLayers(clockRuntime);
    clockRuntime.start(); core.play();
    for (const now of [1000, 1350, 1750, 2050]) clockRuntime.frame(frame, { now, acquireMs: 0 });
    assert.ok(Math.abs(core.time - 1.05) < 1e-9, 'slow render frames must preserve elapsed scene time, matching native audio');
    clockRuntime.stop(); core.pause(); clockRuntime.start(); core.play();
    clockRuntime.frame(frame, { now: 90000, acquireMs: 0 });
    assert.equal(deltas.at(-1), 0, 'foreground restart discards time spent in the background');
    clockRuntime.frame(frame, { now: 90250, acquireMs: 0 });
    assert.ok(Math.abs(core.time - 1.3) < 1e-9);
    clockRuntime.frame(frame, { now: 93000, acquireMs: 0 });
    assert.equal(runtimeLogs.filter(args => args[0] === '[ThreeAR][timings]').length, 0,
      'normal scanning must not emit periodic rendering diagnostics');
    clockRuntime.debugTimings = true;
    clockRuntime.frame(frame, { now: 97000, acquireMs: 0 });
    assert.equal(runtimeLogs.filter(args => args[0] === '[ThreeAR][timings]').length, 1,
      'rendering diagnostics remain available with explicit opt-in');
    core.dispose();
    console.log('PASS real AR frame clock preserves slow frames and resets across foreground sessions');
  }
  const baseModel = new THREE.Group();
  baseModel.add(
    new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshBasicMaterial()),
  );
  let cachedDisposals = 0;
  baseModel.children[0].geometry.addEventListener(
    "dispose",
    () => cachedDisposals++,
  );
  const cache = new resources.ModelCache(canvas, 0, async () => ({
    scene: baseModel,
    animations: [],
  }));
  const a = await cache.acquire("same"),
    b = await cache.acquire("same");
  assert.notEqual(a.object, b.object);
  resources.disposeTree(a.object);
  a.release();
  assert.equal(cachedDisposals, 0);
  resources.disposeTree(b.object);
  b.release();
  assert.equal(cachedDisposals, 1);
  cache.dispose();
  console.log(
    "PASS reference-counted GLB cache: one instance cleanup cannot invalidate another",
  );

  load(path.join(root, "components/xr-start/index"));
  for (const m of fs
    .readFileSync(path.join(root, "components/xr-start/index.wxml"), "utf8")
    .matchAll(/bind[\w:]+="(\w+)"/g))
    assert.equal(typeof component.methods[m[1]], "function");
  const host = Object.assign(
    {
      data: {},
      setData(p) {
        Object.assign(this.data, p);
      },
      triggerEvent() {},
    },
    component.methods,
  );
  host.startGPSWatch = () => {};
  host.loadMapConfig = () => {};
  component.lifetimes.attached.call(host);
  host._mapConfigReady = true;
  {
    const events = [];
    const simulator = { ...host, data: { simulatedCamera: true }, _sessionActive: true,
      setData(patch) { Object.assign(this.data, patch); },
      triggerEvent(name, detail) { events.push({ name, ...detail }); },
      retrievalMode: "anchor", _ensureARSession() { throw new Error("rescan restarted the camera"); },
    };
    simulator.handleARReady();
    simulator.rescan();
    simulator._startMatchDiagnostics();
    assert.equal(simulator.data.cameraReady, true);
    assert.equal(simulator.data.arReady, true);
    assert.ok(events.some(event => event.name === "recognitionstatus" && event.message.includes("模拟画面")));
    assert.equal(simulator._imageMatcher, null);
    assert.equal(simulator._matchDiagnostics, null);
  }
  host._runtime = {
    camera: new THREE.PerspectiveCamera(),
    renderer: { render() {}, clearDepth() {} },
  };
  host._runtime.camera.updateMatrixWorld();
  host._runtime.session = { mode: "slam" };
  attachLayers(host._runtime);
  host._attachRenderModules();
  host._runtime.layers.start();
  host._arReady = true;
  host._preloadDone = true;
  host._allowedAssetIds.add("t");
  host._placeTextAsset({
    id: "t",
    file_type: "text",
    text_content: "test",
    _contentEpoch: 0,
  });
  assert.equal(host.nodeList.length, 1);
  assert.equal(host.shadowRoot.children.length, 1);
  assert.ok(host.nodeList[0].node.position.z < 0, "Three camera forward is -Z");
  host._clearRemoteAssets();
  assert.equal(host.nodeList.length, 0);
  assert.equal(host.shadowRoot.children.length, 0);
  const stale = new THREE.Group();
  host.shadowRoot.add(stale);
  let staleDisposed = 0;
  host._allowedAssetIds.add("old");
  const rejected = host._registerNode("old", stale, stale, {
    contentEpoch: 0,
    dispose() {
      staleDisposed++;
    },
  });
  assert.equal(rejected._destroyed, true);
  assert.equal(staleDisposed, 1);
  assert.equal(host.shadowRoot.children.length, 0);
  host.retrievalMode = "anchor";
  host._allowedAssetIds.add("wrong");
  host.displayAssets([
    { id: "wrong", file_type: "text", text_content: "must not appear" },
  ]);
  assert.equal(host.shadowRoot.children.length, 0);
  host._matchedAnchorId = "a";
  host._allowedAssetIds = new Set(["ok"]);
  host._placeQueue = [];
  host._placingBusy = true;
  host.displayAssets([
    { id: "ok", file_type: "text", text_content: "accepted" },
    { id: "wrong", file_type: "text" },
  ]);
  assert.equal(host._placeQueue.length, 1);
  assert.equal(host._placeQueue[0].id, "ok");
  host.displayAssets([{ id: "ok", file_type: "text" }]);
  assert.equal(
    host._placeQueue.length,
    1,
    "pending placement must not duplicate",
  );
  host._clearRemoteAssets();
  host._placingBusy = false;
  console.log(
    "PASS production component dependencies/handlers, -Z placement, full text cleanup, stale async rejection, anchor whitelist and queue dedup",
  );

  // Exercise the actual production layer, GPU buffers, camera ray and public request.
  {
    const { CONFIG } = load(path.join(root, "utils/backend"));
    const { nextActivityDiscoverySequence } = load(path.join(root, "activities/discovery"));
    const { camera, layers } = host._runtime, { forest, danmaku } = host._renderModules;
    const events = [], requests = [];
    const request = wx.request;
    wx.request = options => requests.push(options);
    const at = { latitude: 31.2, longitude: 121.5 };
    const site = { id: "oak", ...at, forest: { zone: "plant" } };
    const activity = { id: "deployment", type: "forest", workspace_id: CONFIG.workspaceId, radius_meters: null, points: [site] };
    const mark = { id: "stamp", code: "苔青", color: "jade", shape: "lobed", present: true };
    const now = new Date().toISOString();
    const base = { id: "first", point_id: site.id, title: "小时候的弄堂", author: mark, growth: .5, species: "memory",
      leaf_count: 1, created_at: now, last_active_at: now, unread: 0 };
    const neighbor = { ...base, id: "second", species: "question", flowering: true };
    const leaf = { id: "response", tree_id: base.id, size: 5, author: mark, created_at: now, content: "路边的花开了" };
    const snapshot = { server_time: new Date().toISOString(), trees: [base, neighbor], leaves: [leaf], me: mark, proposals: [],
      notices: [] };
    function available(activities) { host.applyActivityAvailability(activities, nextActivityDiscoverySequence()); }
    async function respond(data = snapshot) {
      await new Promise(resolve => setImmediate(resolve));
      const req = requests.shift();
      assert.equal(req.url.endsWith("/api/miniapp/forest"), true);
      assert.equal(req.data.action, "view");
      assert.equal(req.data.participant_id, "07070707-0707-4707-8707-070707070707");
      assert.equal(req.data.placement_id, activity.id);
      assert.equal(req.data.user_lat, undefined);
      req.success({ statusCode: 200, data: { data } });
      await new Promise(resolve => setImmediate(resolve));
    }
    danmaku.layer.setEnabled(false); // Only manual discovery in this fixture.
    host.currentGPS = at;
    available([{ ...activity, location: { ...at, latitude: 30 }, radius_meters: 20, points: [] }, { ...activity, workspace_id: "other" }]);
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(requests.length, 0);
    available([{ ...activity, points: [{ ...site, forest: { zone: "forbid" } }] }]); await respond();
    layers.update(1400, true);
    assert.equal(forest.pickables().length, 0, "legacy trees at a prohibited site stay hidden");
    available([{ ...activity, points: [{ ...site, forest: { zone: "observe" } }] }]); await respond();
    layers.update(1500, false);
    assert.equal(forest.pickables().length, 0, "a snapshot must still wait for a pose");
    layers.update(1510, true); layers.update(1520, true);
    assert.equal(forest.pickables().length, 2, JSON.stringify(layers.snapshot()));
    const [firstTreeAtSite, secondTreeAtSite] = forest.pickables();
    assert.equal(forest.layer.root.children.length, 2, "two trees at a site are independent");
    assert.ok(firstTreeAtSite.position.z < 0 && firstTreeAtSite.position.distanceTo(secondTreeAtSite.position) > 1);
    const mesh = firstTreeAtSite.getObjectByName("lobed");
    assert.equal(mesh.count, 1, "the reply is one marked leaf");
    assert.equal(firstTreeAtSite.getObjectByName("presence").count, 1, "server-confirmed co-presence lights up the stamp");
    const text = firstTreeAtSite.children[1];
    assert.match(text.userData.textLayout.content, /苔青.*弄堂/);
    const note = firstTreeAtSite.getObjectByName("forest-note");
    assert.equal(note.userData.textLayout.content, leaf.content);
    assert.equal(note.userData.textLayout.author, mark.code);
    const originalNote = note.position.clone();
    const initial = firstTreeAtSite.position.clone();
    host._compassHeading = 180;
    camera.position.x = .3; camera.updateMatrixWorld(true);
    layers.update(1550, true);
    assert.equal(initial.distanceTo(firstTreeAtSite.position), 0, "turning and moving do not drag the tree along");
    assert.ok(originalNote.distanceTo(note.position) > 0, "the actual message orbits its tree");
    forest.layer.root.updateMatrixWorld(true);
    const hit = text.getWorldPosition(new THREE.Vector3()).project(camera);
    const tapHost = { ...host, triggerEvent(name, detail) { events.push({ name, ...detail }); },
      createSelectorQuery() { return { select() { return this; }, boundingClientRect(fn) {
        fn({ width: 200, height: 200, left: 0, top: 0 }); return this;
      }, exec() {} }; } };
    tapHost.onCanvasTap({ changedTouches: [{ clientX: 100 * (hit.x + 1), clientY: 100 * (1 - hit.y) }] });
    assert.deepEqual(JSON.parse(JSON.stringify(events)), [{ name: "moduleaction", moduleId: "forest", action: "open", payload: { placementId: activity.id, treeId: base.id } }]);
    const noteHit = note.getWorldPosition(new THREE.Vector3()).project(camera);
    tapHost.onCanvasTap({ changedTouches: [{ clientX: 100 * (noteHit.x + 1), clientY: 100 * (1 - noteHit.y) }] });
    assert.equal(events.length, 2);
    assert.deepEqual(events[1], events[0], "message hits open the correct tree");
    let disposed = 0, noteReleases = 0;
    mesh.addEventListener("dispose", () => disposed++);
    note.material.map.addEventListener("dispose", () => noteReleases++);
    available([activity]);
    await respond({ ...snapshot, leaves: [{ ...leaf, content: "换一条\n回忆" }] });
    layers.update(1570, true);
    const revised = forest.pickables().find(node => node.userData.forest.treeId === base.id);
    assert.equal(noteReleases, 1);
    assert.ok(revised.position.equals(initial));
    assert.equal(revised.getObjectByName("forest-note").userData.textLayout.content, "换一条 回忆");
    available([activity]);
    await respond({ ...snapshot, trees: [{ ...base, growth: 1, wilted: true }], leaves: [] });
    layers.update(1600, true);
    assert.equal(forest.layer.root.children.length, 1, "moderation releases the hidden tree");
    assert.equal(forest.pickables()[0].getObjectByName("lobed"), undefined);
    assert.equal(forest.pickables()[0].getObjectByName("forest-note"), undefined);
    assert.equal(disposed, 1);
    const crowdedLeaves = Array.from({ length: 110 }, (_, i) => ({ ...leaf, id: "note-" + i, content: "第" + i + "句" }));
    const privateLeaves = [
      { ...leaf, id: "later", open_at: "2021-01-02T00:00:00Z", content: "未到开信时间" },
      { ...leaf, id: "invalid", open_at: "not-a-date", content: "时间无效" },
      { ...leaf, id: "hidden", status: "hidden", content: "不公开" },
      { ...leaf, id: "sealed", sealed: true, content: "未公开" },
    ];
    available([activity]);
    await respond({ ...snapshot, server_time: "2021-01-01T00:00:00Z", trees: [base], leaves: [...crowdedLeaves, ...privateLeaves] });
    layers.update(1610, true);
    const [crowdedTree] = forest.pickables();
    assert.equal(crowdedTree.getObjectByName("lobed").count, 100);
    const notes = tree => Array.from(tree.children.filter(n => n.name === "forest-note"), n => n.userData.textLayout.content);
    assert.deepEqual(notes(crowdedTree), ["第109句", "第108句", "第107句", "第106句"]);
    available([activity]);
    await respond({ ...snapshot, server_time: "2021-01-02T00:00:00Z", trees: [base], leaves: privateLeaves });
    layers.update(1620, true);
    assert.deepEqual(notes(forest.pickables()[0]), ["未到开信时间"], "only the server clock opens a letter");
    available([activity]); await new Promise(resolve => setImmediate(resolve)); available([]);
    await respond(); layers.update(1650, true);
    assert.equal(forest.pickables().length, 0, "late response cannot undo a pause");
    // Historical records must use the same branch geometry as new trees.
    const { createTree, disposeForestNode } = load(path.join(root, "activities/forest/tree"));
    const geometry = (species) => {
      const { node } = createTree({ ...base, species }, []);
      const matrices = Array.from(node.getObjectByName("branches").instanceMatrix.array);
      disposeForestNode(node);
      return matrices;
    };
    assert.deepEqual(geometry("dialogue"), geometry("memory"));
    assert.deepEqual(geometry("route"), geometry("memory"));
    // Both AR and the preview grow additional shoots as the tree collects notes.
    const mature = { ...base, growth: 1, wilted: false };
    const regular = createTree(mature, []).node;
    const full = createTree(mature, Array(100).fill({author:base.author, size:1})).node;
    assert.equal(regular.getObjectByName("branches").count, 2 + 14 * 3);
    for (const name of ["branches", "oval", "point"]) {
      assert.ok(full.getObjectByName(name).count > regular.getObjectByName(name).count);
    }
    assert.ok(new THREE.Box3().setFromObject(full).max.y > new THREE.Box3().setFromObject(regular).max.y);
    disposeForestNode(regular);
    disposeForestNode(full);
    const empty = { ...activity, points: [] };
    const free = (index, meters) => {
      const id = "10000000-0000-4000-8000-" + String(index).padStart(12, "0");
      return { ...base, id, point_id: id, location: { ...at, latitude: at.latitude + meters / 6371000 * 180 / Math.PI },
        ar_offset: { east: 0, north: 0 } };
    };
    const grove = Array.from({ length: 12 }, (_, i) => free(i, i + 2));
    const replies = grove.flatMap(tree => Array.from({ length: 6 }, (_, i) => ({
      ...leaf, id: tree.id + "-" + i, tree_id: tree.id, content: "你好" + i,
    })));
    available([empty]); await respond({ ...snapshot, trees: [...grove].reverse(), leaves: replies });
    layers.update(1700, true);
    assert.equal(forest.pickables().length, 1, "one tree per frame, without organizer sites");
    for (let i = 1; i <= grove.length; i++) layers.update(1700 + i * 40, true);
    assert.equal(forest.pickables().length, 10, "the nearest ten trees fit the GPU budget");
    for (const tree of forest.pickables()) assert.deepEqual(notes(tree), ["你好5", "你好4", "你好3", "你好2"]);
    assert.deepEqual(Array.from(forest.pickables(), n => n.userData.forest.treeId), grove.slice(0, 10).map(t => t.id));
    assert.ok(forest.pickables().every(node => Number.isFinite(new THREE.Box3().setFromObject(node).max.y)));
    host.currentGPS = { latitude: 30, longitude: at.longitude };
    layers.update(4000, true);
    assert.equal(forest.pickables().length, 0, "leave the area");
    host.currentGPS = at;
    available([activity]); await new Promise(resolve => setImmediate(resolve)); forest.layer.clear("background");
    await respond(); layers.update(4100, true);
    assert.equal(forest.pickables().length, 0);
    const initialWorkspace = CONFIG.workspaceId;
    CONFIG.workspaceId = undefined;
    available([activity]); await respond(); layers.update(4200, true);
    assert.equal(forest.pickables().length, 1, "a team-wide discovery includes this workspace");
    available([]);
    CONFIG.workspaceId = initialWorkspace;
    // Revisit in a new SLAM frame looking east. Each planting stores its own
    // metric displacement; synthetic slots would move the second tree.
    camera.position.x = 0; camera.updateMatrixWorld(true);
    host._compassHeading = 90;
    const planted = [
      { ...base, ar_offset: { east: 2, north: -1 } },
      { ...neighbor, ar_offset: { east: 5, north: 2 } },
      { ...base, id: "here", ar_offset: { east: 0, north: 0 } },
      { ...base, id: "far", ar_offset: { east: 45, north: 0 } },
    ];
    available([activity]); await respond({ ...snapshot, trees: planted });
    for (let i = 0; i < planted.length; ++i) layers.update(4300 + i * 40, true);
    assert.equal(forest.pickables().length, 3);
    const treeAt = (id, x, z) => {
      const tree = forest.pickables().find(node => node.userData.forest.treeId === id);
      assert.ok(tree && Math.hypot(tree.position.x - x, tree.position.z - z) < 1e-5, "revisit " + id);
    };
    treeAt(base.id, 1, -2);
    treeAt(neighbor.id, -2, -5);
    treeAt("here", 0, -1.2);
    camera.position.x = .5; camera.updateMatrixWorld(true); host._compassHeading = 270;
    available([activity]); await respond({ ...snapshot, trees: [{ ...base, ar_offset: { east: 4, north: 2 } }] });
    layers.update(5000, true);
    treeAt(base.id, -2, -4);
    available([]);
    camera.position.x = 0; camera.updateMatrixWorld(true); host._compassHeading = 0;
    const north = { ...site, latitude: at.latitude + 50 / 6371000 * 180 / Math.PI };
    available([{ ...activity, points: [north] }]);
    await respond({ ...snapshot, trees: [base, { ...neighbor, ar_offset: { east: 0, north: -20 } }] });
    layers.update(6000, true);
    assert.equal(forest.pickables().length, 1, "range is measured to the planted tree, not the distant site");
    treeAt(neighbor.id, 0, -30);
    available([]);
    const visible = { ...free(20, 4), zone: "observe" };
    const remote = free(21, 42);
    const farSite = { ...activity, points: [{ ...site, latitude: 30 }] };
    available([farSite]); await respond({ ...snapshot, trees: [remote, visible] });
    layers.update(6100, true); layers.update(6150, true);
    assert.equal(forest.pickables().length, 1, "no approved planting site is needed to discover a nearby tree");
    treeAt(visible.id, 0, -4);
    const held = forest.pickables()[0];
    available([empty]);
    assert.equal(forest.pickables()[0], held, "do not flicker while refreshing independent tree coordinates");
    await respond({ ...snapshot, trees: [visible] });
    layers.update(6200, true);
    assert.equal(forest.pickables()[0], held, "a refresh reuses the same tree");
    available([empty]); await new Promise(resolve => setImmediate(resolve)); available([]);
    await respond({ ...snapshot, trees: [visible] }); layers.update(6250, true);
    assert.equal(forest.pickables().length, 0, "after leaving the activity no delayed tree may return");
    available([empty]); await respond({ ...snapshot, trees: [visible] });
    layers.update(6300, true);
    treeAt(visible.id, 0, -4);
    available([]);
    // Nearly identical outdoor fixes must not collapse different authors'
    // trees onto one trunk. Walking and refreshing must preserve world poses.
    const crowded = Array.from({ length: 10 }, (_, i) => ({ ...free(30 + i, i < 5 ? 5 : 5.1),
      author: { ...mark, id: "person-" + i } }));
    const originals = JSON.stringify(crowded);
    host.currentGPS = { ...at, sampledAt: Date.now() };
    available([empty]); await respond({ ...snapshot, trees: crowded });
    for (let frame = 0; frame < 10; frame++) layers.update(6400 + frame * 40, true);
    const poses = new Map(forest.pickables().map(node => [node.userData.forest.treeId, node.position.clone()]));
    assert.equal(poses.size, 10);
    treeAt(crowded[0].id, 0, -5);
    for (const [id, p] of poses) for (const [other, q] of poses) {
      if (id !== other) assert.ok(p.distanceTo(q) >= .8, "neighbors must be individually visible");
    }
    assert.equal(JSON.stringify(crowded), originals, "rendering does not mutate saved coordinates");
    camera.position.z = -1; camera.updateMatrixWorld(true);
    host.currentGPS = { ...free(50, 1).location, sampledAt: Date.now() };
    host._compassHeading = 90;
    const grown = crowded.slice(1).reverse().map(t => ({ ...t, growth: 1 }));
    available([empty]); await respond({ ...snapshot, trees: grown });
    // A second snapshot can arrive before the next tracked pose.
    available([empty]); await respond({ ...snapshot, trees: grown });
    for (let frame = 0; frame < 9; frame++) layers.update(7000 + frame * 40, true);
    assert.equal(forest.pickables().length, 9);
    for (const node of forest.pickables()) {
      assert.ok(poses.get(node.userData.forest.treeId).equals(node.position), "GPS jitter and growth do not re-anchor the tree");
    }
    host.currentGPS = { ...at, sampledAt: Date.now() - 31000 };
    layers.update(7400, true);
    assert.equal(forest.pickables().length, 0, "stale coordinates must clear the scene even with a fresh snapshot");
    available([empty]); await new Promise(resolve => setImmediate(resolve));
    assert.equal(requests.length, 0, "do not discover trees using an expired location");
    host.currentGPS = { ...at, sampledAt: Date.now() };
    available([empty]); await respond({ ...snapshot, trees: [visible] }); layers.update(7500, true);
    treeAt(visible.id, -4, -1);
    available([]);
    camera.position.z = 0; camera.updateMatrixWorld(true);
    // The planting camera consumes the current page snapshot. Its workspace
    // need not match the main AR scan, and no network request is necessary.
    const { registerNearbyForest } = load(path.join(root, "activities/forest/layer"));
    const plantingCamera = new THREE.PerspectiveCamera();
    const plantingLayers = attachLayers({ camera: plantingCamera });
    let gps = null, heading = 0;
    const nearby = registerNearbyForest({ layers: plantingLayers, getLocation: () => gps, getHeading: () => heading });
    const pageActivity = { ...empty, id: "independent", workspace_id: "other-map" };
    const payload = { activity: pageActivity, snapshot: { ...snapshot, trees: [remote, ...grove].reverse() },
      excludeIds: [grove[0].id, grove[3].id] };
    assert.equal(nearby.update(payload).length, 0, "no GPS fix yet");
    gps = at;
    const closest = nearby.update(payload);
    const expectedTrees = grove.filter(tree => !payload.excludeIds.includes(tree.id));
    assert.deepEqual(Array.from(closest, item => item.treeId), expectedTrees.map(tree => tree.id));
    assert.deepEqual(Array.from(closest, item => Math.round(item.distance)), [3, 4, 6, 7, 8, 9, 10, 11, 12, 13]);
    plantingLayers.start();
    plantingLayers.update(1, false);
    assert.equal(nearby.pickables().length, 0);
    plantingLayers.update(50, true);
    assert.equal(nearby.pickables().length, 1);
    const firstTree = nearby.pickables()[0];
    assert.equal(firstTree.userData.forest.placementId, "independent");
    assert.equal(firstTree.userData.forest.treeId, grove[1].id);
    assert.ok(Math.abs(firstTree.position.z + 3) < 1e-5);
    for (let frame = 1; frame <= 12; frame++) plantingLayers.update(50 + frame * 35, true);
    assert.equal(nearby.pickables().length, 10);
    let released = false;
    firstTree.getObjectByName("branches").addEventListener("dispose", () => { released = true; });
    const single = { ...payload, snapshot: { ...snapshot, trees: [visible, remote] } };
    assert.equal(nearby.update(single).length, 1, "out of range trees are omitted from the preview");
    assert.equal(released, true, "no-longer-visible trees release their instance buffers");
    plantingLayers.update(500, true);
    gps = null;
    plantingLayers.update(520, true);
    assert.equal(nearby.pickables().length, 0, "a lost GPS fix takes effect even between snapshots");
    gps = at; heading = 90; plantingCamera.position.x = 6; plantingCamera.updateMatrixWorld(true);
    nearby.update(single);
    plantingLayers.update(600, true);
    assert.ok(Math.abs(nearby.pickables()[0].position.x - 2) < 1e-5, "fresh fix rebuilds the SLAM reference");
    assert.equal(nearby.update({ ...single, activity: { ...pageActivity, location: north, radius_meters: 10 } }).length, 0);
    assert.equal(nearby.pickables().length, 0, "the independent activity still enforces its own scope");
    heading = 0;
    nearby.update(single);
    plantingLayers.update(650, true);
    assert.ok(Math.abs(nearby.pickables()[0].position.z + 4) < 1e-5, "re-entry builds a fresh reference");
    nearby.update(payload);
    assert.equal(nearby.update(null).length, 0);
    plantingLayers.update(700, true);
    assert.equal(nearby.layer.root.children.length, 0, "clearing also cancels queued trees");
    nearby.update(single); plantingLayers.update(750, true);
    plantingLayers.pause(); plantingLayers.start(); plantingLayers.update(800, true);
    assert.equal(nearby.pickables().length, 0, "resuming cannot restore the previous snapshot");
    plantingLayers.dispose();
    assert.equal(nearby.update(payload).length, 0);
    assert.equal(requests.length, 0, "planting camera reads only the supplied snapshot");
    console.log("PASS planting camera GPS trees, exclusions, range, ordering, independent scope, reacquisition and disposal");
    host.currentGPS = null; host._compassHeading = null;
    camera.position.x = 0; camera.updateMatrixWorld(true);
    danmaku.layer.setEnabled(true);
    wx.request = request;
    console.log("PASS 林路 AR free planting, shared tree model, marked leaves, independent trees, ray selection, range and stale request cleanup");
  }

  // Compose the registered activity module with the real matching lifecycle.
  host.retrievalMode = "anchor";
  host._matchedAnchorId = null;
  const activityRecord = { id: "coexist-history", activity_placement_id: "activity-placement",
    file_type: "text", text_content: "Visible before matching", metadata: { latitude: 31, longitude: 121 } };
  const danmaku = host._renderModules.danmaku;
  host._placingBusy = true;
  danmaku.replaceRecords([activityRecord]);
  assert.equal(host._placeQueue.length, 0, "history never enters the ordinary asset queue");
  host._runtime.layers.update(1000, true);
  const history = danmaku.layer.root.children[0];
  assert.ok(history, "real text renderer accepts activity history while scanning");
  host.dispatchActivity("danmaku", "publish", { text: "Live while scanning", record: { id: "coexist-live", placement_id: "activity-placement" } });
  const live = danmaku.layer.root.children[1];
  assert.ok(live, "acknowledged messages render while scanning");
  const activityCurrent = danmaku.layer.capture();
  host._sessionActive = true; host._cameraReady = true;
  const recognize = host.recognizeAnchor;
  host.recognizeAnchor = () => {};
  host.rescan();
  assert.equal(activityCurrent(), true, "rescan preserves the activity lifecycle");
  assert.equal(history.parent, danmaku.layer.root);
  assert.equal(live.parent, danmaku.layer.root);
  assert.equal(host.nodeList.length, 0, "activity has its own node index and capacity");
  host._placingBusy = false;
  host._matchPhase = "tracking";
  host._pendingMatchPlacement = { epoch: host._modeEpoch, matchedAt: Date.now(), candidate: { id: "coexist-anchor" },
    assets: [{ id: "coexist-content", file_type: "text", text_content: "Matched content" }] };
  host._finishMatchPlacement();
  assert.ok(host.nodeList.some(entry => entry.assetId === "coexist-content"));
  assert.equal(history.parent, danmaku.layer.root, "matching cannot erase messages");
  await host._drainPlaceQueue();
  danmaku.replaceRecords([activityRecord, { ...activityRecord, id: "queued-activity" }]);
  host.restartRecognitionAfterMovement(host.currentGPS, { distanceMeters: 30, thresholdMeters: 20 });
  assert.equal(host.nodeList.some(entry => entry.assetId === "coexist-content"), false);
  host._runtime.layers.update(1100, true);
  assert.ok(danmaku.snapshot().records.includes("queued-activity"), "activity queue survives scan reset");
  // Turning off only the activity module leaves ordinary scene content untouched.
  host._matchedAnchorId = "coexist-anchor"; host._allowedAssetIds.add("ordinary-survivor");
  host._placeTextAsset({ id: "ordinary-survivor", file_type: "text", text_content: "World", _contentEpoch: host._contentEpoch });
  danmaku.layer.setEnabled(false);
  assert.equal(danmaku.layer.root.children.length, 0);
  assert.equal(host.nodeList.length, 1);
  danmaku.layer.setEnabled(true);
  host.pauseRetrieval();
  assert.equal(host.nodeList.length, 0);
  assert.equal(host.shadowRoot.children.length, 0);
  assert.equal(activityCurrent(), false, "backgrounding invalidates the activity generation");
  assert.equal(danmaku.snapshot().queued.length, 0);
  host.recognizeAnchor = recognize;
  host._retrievalPaused = false;
  host._runtime.layers.start();
  console.log("PASS independent activity queue/nodes, rescan/match/movement preservation, module disable and session cleanup");

  // Hybrid discovery runs GPS and matching together without clearing the other source.
  host.retrievalMode = "hybrid";
  host.currentGPS = { latitude: 31, longitude: 121, accuracy: 10, sampledAt: Date.now() };
  host._sessionActive = true; host._cameraReady = true; host._arReady = true;
  const gpsText = { id: "hybrid-gps", anchor_id: null, file_type: "text", text_content: "Nearby" };
  const linkedText = { id: "hybrid-linked", anchor_id: "hybrid-target", file_type: "text", text_content: "Recognized" };
  const hugeBase = { file_url: "/fixture.glb", latitude: 31.1, longitude: 121.1 };
  wx.request = options => {
    let data;
    if (options.url.endsWith("/assets/nearby")) data = [gpsText, linkedText, { id: "missing-association", file_type: "text" }];
    else if (options.url.endsWith("/assets/huge")) data = [{ ...hugeBase, id: "huge-gps", anchor_id: null }, { ...hugeBase, id: "huge-linked", anchor_id: "hybrid-target" }];
    else if (options.url.endsWith("/anchors/content")) data = { anchor: { id: options.data.anchor_id }, assets: [linkedText] };
    else { assert.ok(options.url.includes("/activities?")); data = []; }
    options.success({ statusCode: 200, data });
  };
  await host.fetchNearbyAssets();
  await host._drainPlaceQueue();
  assert.deepEqual(Array.from(host.nodeList, entry => entry.assetId), [gpsText.id], "linked and unknown associations never appear through hybrid GPS discovery");
  const gpsNode = host.nodeList[0].node, gpsLayerCurrent = host._renderModules.world.capture(), gpsEpoch = host._contentEpoch;
  host._arReady = false; await host.fetchHugeAssets();
  assert.deepEqual(Array.from(host._pendingHugeAssets, asset => asset.id), ["huge-gps"], "huge content follows the same association gate");
  host._arReady = true; host._matchPhase = "scanning";
  await host._acceptImageMatch({ id: "hybrid-target", reference_version: "version" });
  await host._drainPlaceQueue();
  assert.ok(host.nodeList.some(entry => entry.assetId === linkedText.id), "recognized content joins nearby content");
  assert.equal(host.nodeList.find(entry => entry.assetId === gpsText.id).node, gpsNode);
  assert.equal(host._contentEpoch, gpsEpoch); assert.equal(gpsLayerCurrent(), true);
  assert.equal(host.nodeList.find(entry => entry.assetId === linkedText.id).repulsionEnabled, false);
  host.recognizeAnchor = () => {};
  host.rescan();
  assert.deepEqual(Array.from(host.nodeList, entry => entry.assetId), [gpsText.id]);
  assert.equal(gpsNode.parent, host.shadowRoot);
  assert.equal(host._pendingHugeAssets.length, 1, "rescans preserve GPS huge models waiting for placement");
  host._failFrameRecognition(new Error("fixture matching failure"), host._modeEpoch);
  assert.equal(gpsNode.parent, host.shadowRoot, "recognition errors do not remove nearby content");

  // A late matched download must not reappear after a rescan of the same target/placement.
  host._preloadDone = false;
  const stageImage = () => {
    host._matchPhase = "tracking";
    host._pendingMatchPlacement = { epoch: host._modeEpoch, matchedAt: Date.now(), candidate: { id: "hybrid-target" },
      assets: [{ id: "hybrid-image", file_type: "image", file_url: "/fixture.png" }] };
    host._finishMatchPlacement();
    return host._pendingDisplayAssets.find(asset => asset.id === "hybrid-image");
  };
  const oldImage = stageImage();
  let hybridImage;
  host._canvas = { createImage() { return (hybridImage = { width: 24, height: 16 }); } };
  const imageWork = host._placeImageAsset(oldImage);
  await new Promise(setImmediate);
  host.rescan();
  const newImage = stageImage();
  assert.equal(host._isAssetPlacementCurrent(oldImage), false);
  assert.equal(host._isAssetPlacementCurrent(newImage), true);
  hybridImage.onload(); await imageWork;
  assert.deepEqual(Array.from(host.nodeList, entry => entry.assetId), [gpsText.id]);
  host.restartRecognitionAfterMovement(host.currentGPS, { distanceMeters: 30, thresholdMeters: 20 });
  assert.equal(host._isAssetPlacementCurrent(newImage), false);
  assert.equal(gpsNode.parent, host.shadowRoot);
  host.recognizeAnchor = recognize; host._preloadDone = true;
  host.pauseRetrieval();
  assert.equal(host.nodeList.length, 0); assert.equal(gpsLayerCurrent(), false);
  host._retrievalPaused = false; host._runtime.layers.start();
  console.log("PASS hybrid GPS/recognition filtering, coexistence, rescan/movement preservation, late same-ID cancellation and full pause cleanup");

  // Exercise real async placement, including switching away and back to the same anchor/id.
  const allow = (id) => {
    host.retrievalMode = "anchor";
    host._matchedAnchorId = "same-anchor";
    host._allowedAssetIds.add(id);
    return { id, file_url: "/fixture", _contentEpoch: host._contentEpoch };
  };
  let pendingImage;
  host._canvas = {
    createImage() {
      return (pendingImage = { width: 24, height: 16 });
    },
  };
  let textureDisposals = 0;
  const originalDispose = THREE.Texture.prototype.dispose;
  THREE.Texture.prototype.dispose = function () {
    textureDisposals++;
    return originalDispose.call(this);
  };
  const imagePlacement = host._placeImageAsset(allow("late-image"));
  await new Promise(setImmediate);
  host._clearRemoteAssets();
  allow("late-image");
  pendingImage.onload();
  await imagePlacement;
  THREE.Texture.prototype.dispose = originalDispose;
  assert.equal(textureDisposals, 1);
  assert.equal(host.shadowRoot.children.length, 0);
  let finishModel,
    modelReleases = 0;
  host._modelCache = {
    acquire: () =>
      new Promise((resolve) => {
        finishModel = resolve;
      }),
  };
  const modelPlacement = host._placeModelAsset(allow("late-model"));
  host._clearRemoteAssets();
  allow("late-model");
  finishModel({
    object: new THREE.Group(),
    animations: [],
    release() {
      modelReleases++;
    },
  });
  await modelPlacement;
  assert.equal(modelReleases, 1);
  assert.equal(host.shadowRoot.children.length, 0);
  // Unacknowledged local text is still rejected, including in matching mode.
  host.dispatchActivity("danmaku", "publish", { text: "not associated with the matched anchor" });
  assert.equal(host.shadowRoot.children.length, 0);
  host._clearRemoteAssets();
  console.log(
    "PASS late image/model downloads release resources after clearing, even with the same anchor/id; unacknowledged local content blocked",
  );

  host.currentGPS = { latitude: 31, longitude: 121, accuracy: 10, sampledAt: Date.now() };
  host._retrievalPaused = false;
  host._arReady = true;
  host.retrievalMode = "anchor";
  host._matchPhase = "scanning";
  host._sessionActive = true; host._cameraReady = true; host._arReady = false;
  wx.uploadFile = () => { throw new Error("camera upload is forbidden"); };
  wx.request = options => {
    if (options.url.includes("/api/miniapp/activities?")) { options.success({ statusCode: 200, data: [] }); return; }
    assert.ok(options.url.endsWith("/api/miniapp/anchors/content"));
    options.success({ statusCode: 200, data: {
      anchor: { id: "matched-place" }, assets: [{ id: "result-text", file_type: "text", text_content: "Anchor text" }],
    } });
  };
  let tracking = false, spatialRenders = 0, sessionStarts = 0;
  const trackingStates = [];
  const nativeCamera = new THREE.PerspectiveCamera(47, 390 / 844, .01, 300);
  nativeCamera.position.set(2, 1.6, 3);
  const nativeFrame = { get camera() {
    nativeCamera.updateMatrixWorld(true);
    return { viewMatrix: nativeCamera.matrixWorldInverse.toArray(), getProjectionMatrix(near, far) {
      nativeCamera.near = near; nativeCamera.far = far; nativeCamera.updateProjectionMatrix();
      return nativeCamera.projectionMatrix.toArray();
    } };
  } };
  host._runtime = Object.assign(Object.create(ARRuntime.prototype), host._runtime, {
    canvas: { width: 390, height: 844 }, content: host.shadowRoot,
    background: { draw: () => true },
    lighting: { apply() {} },
    renderer: { setSize() {}, render(scene, camera) { scene.updateMatrixWorld(true); camera.updateMatrixWorld(); spatialRenders++; }, info: { render: {}, memory: {} } },
    session: { mode: 'slam', start() { sessionStarts++; }, stop() {}, isTracking: () => tracking, getDiagnostics: () => ({}) },
    onReady: () => host.handleARReady(), onTick: dt => host.handleTick(dt),
    onState: (state, message) => { trackingStates.push(state); host.onARState(state, message); },
  });
  host._runtime.layers.renderer = host._runtime.renderer;
  await host._acceptImageMatch({ id: "matched-place", name: "Place", reference_version: "v1" });
  assert.equal(host._matchPhase, 'tracking');
  assert.equal(host.nodeList.length, 0);
  host._runtime.frame(nativeFrame, { now: 1000, acquireMs: 0 });
  assert.equal(host._arReady, false); assert.equal(spatialRenders, 0);
  tracking = true;
  const invalidPose = { camera: { viewMatrix: Array(16).fill(0), getProjectionMatrix: () => nativeCamera.projectionMatrix.toArray() } };
  host._runtime.frame(invalidPose, { now: 1010, acquireMs: 0 });
  assert.equal(host.nodeList.length, 0, 'singular poses must never place content');
  host._runtime.frame(nativeFrame, { now: 1034, acquireMs: 0 });
  assert.equal(host._matchedAnchorId, "matched-place");
  assert.equal(host._matchPhase, "locked");
  assert.ok(host._nextRecognitionAt > Date.now(), 'locked content still schedules a GPS movement check');
  assert.equal(host.nodeList.length, 1);
  assert.equal(host.nodeList[0].assetId, "result-text");
  assert.deepEqual(host._runtime.camera.position.toArray(), nativeCamera.position.toArray());
  const lockedPosition = host.nodeList[0].node.getWorldPosition(new THREE.Vector3()).clone();
  const firstScreenPosition = lockedPosition.clone().project(host._runtime.camera);
  host.handleTick(1 / 30);
  assert.equal(host.nodeList[0].assetId, "result-text", "the real billboard/animation tick preserves locked content");
  nativeCamera.position.x += 1;
  nativeCamera.rotation.y = .1;
  host._runtime.frame(nativeFrame, { now: 1068, acquireMs: 0 });
  assert.ok(host.nodeList[0].node.getWorldPosition(new THREE.Vector3()).distanceTo(lockedPosition) < 1e-8,
    'moving/rotating the native camera must preserve world placement');
  assert.ok(lockedPosition.clone().project(host._runtime.camera).distanceTo(firstScreenPosition) > .1,
    'world-locked content must move on screen with camera motion');
  const projection = host._runtime.camera.projectionMatrix.clone();
  host._runtime.resize(844, 390);
  assert.ok(projection.equals(host._runtime.camera.projectionMatrix), 'resize must not overwrite native camera calibration');
  const rendersBeforeLoss = spatialRenders;
  tracking = false; host._runtime.frame(nativeFrame, { now: 1100, acquireMs: 0 });
  assert.equal(spatialRenders, rendersBeforeLoss); assert.equal(host._arReady, false);
  assert.equal(host.nodeList.length, 1, 'tracking loss hides content without clearing its world anchor');
  tracking = true; host._runtime.frame(nativeFrame, { now: 1134, acquireMs: 0 });
  assert.equal(host.nodeList.length, 1, 'recovery must not place a duplicate');
  assert.ok(trackingStates.includes('trackingrestored'));
  host._runtime.frame(null, { now: 1168, acquireMs: 0 });
  assert.equal(host._arReady, false, 'a missing native frame must stop placement using a stale pose');
  host._runtime.frame(nativeFrame, { now: 1200, acquireMs: 0 });
  assert.equal(host._arReady, true); assert.equal(host.nodeList.length, 1);
  await host.recognizeAnchor();
  assert.equal(host._matchPhase, "locked", "moving must not unlock content");
  host.recognizeAnchor = async () => {};
  host.rescan();
  assert.equal(host.nodeList.length, 0);
  assert.equal(host.shadowRoot.children.length, 0);
  assert.equal(host._matchPhase, "idle");
  assert.equal(host._runtime.session.mode, 'slam');
  assert.ok(host._runtime.camera.position.distanceTo(nativeCamera.position) < 1e-8);
  host._runtime.frame(nativeFrame, { now: 1234, acquireMs: 0 });
  assert.equal(host._arReady, true);
  const startsBeforeRescan = sessionStarts;
  host.rescan();
  assert.equal(sessionStarts, startsBeforeRescan, 'rescan must reuse the live SLAM session');
  assert.equal(host._arReady, true, 'rescan preserves the established metric pose');
  host._runtime.frame(nativeFrame, { now: 1268, acquireMs: 0 });
  assert.equal(host._arReady, true);
  host.pauseRetrieval();
  assert.equal(host._matchDiagnosticTimer, null, 'leaving the scanning fixture releases its heartbeat');
  console.log("PASS Worker match -> existing SLAM pose -> world-locked Three content with camera parallax -> tracking recovery -> rescan");

  // Exercise the component's real tracking notifications, camera pose and attention
  // tick. A sub-second tracking loss must interrupt both leave and return evidence.
  {
    let attentionNow = 1000, scanStarts = 0;
    context.Date = class extends Date { static now() { return attentionNow; } };
    try {
      const attentionHost = Object.assign({ data: {}, setData() {}, triggerEvent() {} }, component.methods);
      attentionHost.startGPSWatch = () => {};
      attentionHost.loadMapConfig = () => {};
      component.lifetimes.attached.call(attentionHost);
      const camera = new THREE.PerspectiveCamera();
      camera.position.set(0, 1.5, 0); camera.updateMatrixWorld(true);
      attentionHost._runtime = { camera, session: { mode: "slam", getDiagnostics: () => ({}) } };
      attentionHost._arReady = true;
      attentionHost.retrievalMode = "anchor";
      attentionHost._matchPhase = "locked";
      attentionHost._matchedAnchorId = "shown";
      attentionHost._matchLockPose = attentionHost._cameraPose();
      // Isolate Worker startup; all pose sampling and attention decisions remain real.
      attentionHost._startReacquire = () => { scanStarts++; attentionHost._matchPhase = "reacquiring"; };
      const tick = ms => { attentionNow += ms; camera.updateMatrixWorld(true); attentionHost.handleTick(ms / 1000); };
      camera.rotation.y = Math.PI;
      tick(0);
      assert.equal(scanStarts, 0);
      attentionHost.onARState("tracking", "tracking lost");
      tick(600);
      attentionHost.onARState("trackingrestored");
      tick(0);
      assert.equal(scanStarts, 0, "600 ms without tracking cannot complete the leave delay");
      tick(200); tick(200);
      assert.equal(scanStarts, 0);
      tick(200);
      assert.equal(scanStarts, 1, "fresh valid pose samples complete the leave delay");
      camera.rotation.y = 0;
      tick(200);
      attentionHost.onARState("tracking", "tracking lost");
      tick(600);
      assert.equal(attentionHost._matchAttention.away, true, "tracking loss preserves the confirmed away state");
      attentionHost.onARState("trackingrestored");
      tick(0);
      for (let i = 0; i < 7; i++) tick(200);
      assert.equal(attentionHost._matchPhase, "reacquiring", "return delay also restarts after the outage");
      tick(200);
      assert.equal(attentionHost._matchPhase, "locked");
      assert.equal(attentionHost._matchAttention.away, false);
    } finally { delete context.Date; }
    console.log("PASS short tracking loss interrupts leave and return attention delays without losing the confirmed state");
  }

  let decoderRemoved = 0,
    audioDestroyed = 0,
    ended,
    getFrame = true;
  wx.createVideoDecoder = () => ({
    on(name, fn) {
      ended = fn;
    },
    off() {},
    start: async () => {},
    stop: async () => {},
    remove: async () => {
      decoderRemoved++;
    },
    seek: async () => {},
    getFrameData: () =>
      getFrame
        ? { data: new Uint8Array(4 * 4 * 4).buffer, width: 4, height: 4 }
        : null,
  });
  wx.createMediaAudioPlayer = () => ({
    addAudioSource: async () => {},
    start: async () => {},
    stop: async () => {},
    removeAudioSource: async () => {},
    destroy: async () => {
      audioDestroyed++;
    },
  });
  const video = lib("video").createVideo("demo.mp4", {}, (e) => {
    throw e;
  });
  await video.play();
  video.tick();
  assert.equal(video.material.uniforms.ready.value, true);
  assert.equal(video.material.uniforms.tbb.value, true);
  video.dispose();
  getFrame = false;
  video.tick();
  assert.equal(decoderRemoved, 1);
  assert.equal(audioDestroyed, 1);
  assert.equal(typeof ended, "function");
  video.material.uniforms.videoMap.value.dispose();
  video.material.dispose();
  let finishStart;
  const createDecoder = wx.createVideoDecoder;
  wx.createVideoDecoder = () => ({
    ...createDecoder(),
    start: () =>
      new Promise((resolve) => {
        finishStart = resolve;
      }),
  });
  const lateVideo = lib("video").createVideo("late.mp4");
  const starting = lateVideo.play();
  lateVideo.dispose();
  finishStart();
  await starting;
  lateVideo.tick();
  assert.equal(lateVideo.material.uniforms.ready.value, false);
  assert.equal(
    audioDestroyed,
    1,
    "late decoder start must not create a new audio player",
  );
  lateVideo.material.dispose();
  console.log(
    "PASS native video frame upload, TBB selection and decoder/audio cleanup",
  );

  for (const file of [
    "index.js",
    "assets/model.js",
    "assets/image.js",
    "assets/audio.js",
    "assets/video.js",
    "assets/text.js",
    "assets/huge.js",
    "../../activities/danmaku/layer.js",
    "effects/confetti.js",
  ]) {
    assert.doesNotMatch(
      fs.readFileSync(path.join(root, "components/xr-start", file), "utf8"),
      /getXrFrameSystem|scene\.createElement|assets\/bubble/,
    );
  }
  assert.doesNotMatch(
    fs.readFileSync(path.join(root, "components/xr-start/index.json"), "utf8"),
    /xr-frame/,
  );
  console.log(
    "PASS production rendering no longer invokes XR renderer or fixed bubble PNGs",
  );
}
main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
