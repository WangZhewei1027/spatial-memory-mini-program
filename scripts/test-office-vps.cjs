const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const vm = require("node:vm");
const { buildSync } = require("esbuild");

const code = buildSync({
  entryPoints: [path.resolve(__dirname, "../miniprogram/pages/office-vps/office-vps.ts")],
  bundle: true, platform: "neutral", format: "cjs", write: false, external: ["./backend-development-local"],
}).outputFiles[0].text;
const map_id = "office-test";
const sample = { map_id, name: "frame_0001.jpg", camera_center: [0, 0, 0], quaternion_xyzw: [0, 0, 0, -1] };

function launch(envVersion = "develop", platform = "devtools") {
  const calls = { health: [], downloads: [], uploads: [] };
  const table_anchor = { map_id, id: "center-table", base_center: [1, 0, 2], up: [0,-1,0], x_axis: [1,0,0],
    meters_per_unit: 1, side_map_units: 0.2, scale_source: "estimated" };
  const health = { ready: true, table_anchor, dataset: "office-20261203-360-mvs", engine: "pycolmap-image-registrator", map_id, sample };
  const pose = { ok: true, reason: "localized", elapsed_ms: 40, map_id,
    camera_center: [3, 4, 0], quaternion_xyzw: [0, 0, 0, 1], map_from_camera: [[1, 0, 0, 3], [0, 1, 0, 4], [0, 0, 1, 0]], inliers: 134, inlier_ratio: 0.85, median_error_px: 1.12 };
  const wx = {
    getWindowInfo: () => ({ windowWidth: 360, windowHeight: 800, statusBarHeight: 24,
      safeArea: { top: 24, left: 0, right: 360, bottom: 780, width: 360, height: 756 } }),
    getMenuButtonBoundingClientRect: () => ({ left: 260, right: 350, top: 28, bottom: 60, width: 90, height: 32 }),
    getAccountInfoSync: () => ({ miniProgram: { envVersion } }), getDeviceInfo: () => ({ platform }), getStorageSync() {},
    request(o) { calls.health.push(o); o.success({ statusCode: 200, data: health }); },
    downloadFile(o) { calls.downloads.push(o); o.success({ statusCode: 200, tempFilePath: "sample.jpg" }); },
    uploadFile(o) { calls.uploads.push(o); o.success({ statusCode: 200, data: JSON.stringify({ frame_id: o.formData.frame_id, ...pose }) }); },
    chooseMedia(o) { o.success({ tempFiles: [{ tempFilePath: "office.jpg", size: 12000 }] }); o.complete(); },
  };
  let page;
  const clock = { now: Date.now() };
  class ClockDate extends Date { static now() { return clock.now; } }
  const timers = new Map();
  let timerId = 0;
  vm.runInNewContext(code, { wx, console, Date: ClockDate, setTimeout(callback, delay) {
    const id = ++timerId; timers.set(id, { callback, delay }); return id;
  }, clearTimeout(id) { timers.delete(id); }, Page(options) {
    page = Object.fromEntries(Object.entries(options).filter(([key, value]) => key === "data" || typeof value === "function"));
  },
    require: () => ({ apiBaseUrl: "http://192.168.2.3:3000" }) });
  page.setData = function (patch, callback) { Object.assign(this.data, patch); callback?.(); };
  return { page, wx, calls, health, pose, timers };
}

test("verified office map and request identity precede phone accuracy, duplicate suppression and repeatability", async () => {
  const { page, calls, pose } = launch("develop", "ios");
  await page.onLoad();
  assert.equal(page.data.endpoint, "http://192.168.2.3:8091");
  page.choosePhoto({ currentTarget: { dataset: { source: "camera" } } });
  page.data.referenceText = "1,2,";
  await page.locatePhoto();
  assert.match(page.data.problem, /参考 X/);
  assert.equal(calls.uploads.length, 0);
  page.data.referenceText = "0， 0， 0";
  page.data.scaleText = "0.2";
  await page.locatePhoto();
  assert.equal(page.data.referenceError, "5.000 地图单位（1.000 米）");
  assert.equal(page.data.successRate, "100%");
  assert.equal(calls.uploads[0].url, "http://192.168.2.3:8091/localize");
  assert.equal(calls.uploads[0].name, "image");
  assert.ok(!("camera" in calls.uploads[0].formData));
  await page.locatePhoto();
  assert.equal(calls.uploads.length, 1);
  page.setBaseline();
  page.data.photo = "second.jpg";
  page.data.photoDone = false;
  page.data.referenceText = "";
  page.data.scaleText = "";
  pose.camera_center = [3, 4, 0.1];
  await page.locatePhoto();
  assert.equal(page.data.repeatDistance, "0.100 地图单位");
  assert.equal(page.data.referenceError, "");
  page.clearBaseline();
  assert.equal(page.data.baselineText, "");
});

test("reference photo uses the same upload and treats opposite quaternions as the same attitude", async () => {
  const { page, calls } = launch();
  await page.onLoad();
  await page.locateSample();
  assert.equal(calls.downloads[0].url, "http://127.0.0.1:8091/query/frame_0001.jpg");
  assert.equal(calls.uploads[0].filePath, "sample.jpg");
  assert.equal(page.data.referenceError, "5.000 地图单位");
  assert.equal(page.data.angleError, "0.00°");
  assert.equal(page.data.totalLive, 0);
  assert.equal(page.data.resultKind, "sample");
  page.setBaseline();
  assert.equal(page.data.baselineText, "");
});

test("release never connects, a foreign map never receives photos, failed transport permits retry", async () => {
  const release = launch("release");
  await release.page.onLoad();
  await release.page.locateSample();
  assert.equal(release.calls.health.length, 0);
  const { page, wx, calls, health, pose } = launch();
  await page.onLoad();
  page.data.photo = "test.jpg";
  health.dataset = "other-office";
  await page.locatePhoto();
  assert.match(page.data.problem, /地图不符/);
  assert.equal(calls.uploads.length, 0);
  health.dataset = "office-20261203-360-mvs";
  const engine = health.engine;
  delete health.engine;
  await page.locatePhoto();
  assert.match(page.data.problem, /更新并重启/);
  assert.equal(calls.uploads.length, 0, "a legacy server never receives an image");
  health.engine = engine;
  const upload = wx.uploadFile;
  wx.uploadFile = o => o.fail({ errMsg: "timeout" });
  await page.locatePhoto();
  assert.equal(page.data.totalLive, 0);
  assert.equal(page.data.photoDone, false);
  wx.uploadFile = upload;
  pose.frame_id = "different-photo";
  await page.locatePhoto();
  assert.match(page.data.problem, /定位响应/);
  assert.equal(page.data.totalLive, 0);
  delete pose.frame_id;
  Object.assign(pose, { ok: false, reason: "too_few_features" });
  await page.locatePhoto();
  assert.equal(page.data.accepted, false);
  assert.equal(page.data.center, "");
  assert.equal(page.data.totalLive, 1);
  assert.equal(page.data.successRate, "0%");
});

test("cancelled and denied photo selection preserve the previous photo and unlock retry", async () => {
  const { page, wx } = launch();
  await page.onLoad();
  const tap = { currentTarget: { dataset: { source: "album" } } };
  page.data.photo = "previous.jpg";
  wx.chooseMedia = o => { o.fail({ errMsg: "chooseMedia:fail cancel" }); o.complete(); };
  page.choosePhoto(tap);
  assert.equal(page.data.problem, "");
  assert.equal(page.data.photo, "previous.jpg");
  wx.chooseMedia = o => { o.fail({ errMsg: "chooseMedia:fail auth deny" }); o.complete(); };
  page.choosePhoto(tap);
  assert.equal(page.data.needsSettings, true);
  assert.equal(page.data.busy, false);
});

test("page exit while downloading never starts an upload", async () => {
  const { page, wx, calls } = launch();
  await page.onLoad();
  let download;
  wx.downloadFile = o => { download = o; };
  const running = page.locateSample();
  await new Promise(r => setImmediate(r));
  page.onUnload();
  download.success({ statusCode: 200, tempFilePath: "temp.jpg" });
  await running;
  assert.equal(calls.uploads.length, 0);
});

const tick = () => new Promise(resolve => setImmediate(resolve));
const worldFromCamera = [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1];
function cameraFrame(width = 64, height = 80, data = new ArrayBuffer(width * height * 4), focal = 60) {
  return { width, height, data, capturedAt: Date.now(), worldFromCamera: worldFromCamera.slice(),
    projectionMatrix: [2*focal/width,0,0,0, 0,2*focal/height,0,0, 0,0,-1.02,-1, 0,0,-0.2,0] };
}

function arHarness(page) {
  const ar = {
    cube: null, pending: null, stopped: false,
    requestFrame(callback) { this.pending = callback; return true; },
    setCubeMatrix(matrix) { this.cube = matrix; return true; },
    clearCube() { this.cube = null; },
    stop() { this.cube = this.pending = null; this.stopped = true; },
    track(tracking) { this.pending = null;
      page.arTracking({ currentTarget: { dataset: { run: page.data.streamRun } }, detail: { tracking } }); },
    capture(frame = cameraFrame()) {
      const pending = this.pending;
      assert.ok(pending, "a new camera sample was requested");
      this.pending = null;
      pending(frame);
    },
  };
  page.selectComponent = () => ar;
  return ar;
}

test("fullscreen viewer has one SLAM camera and no image overlay or point-cloud legend", () => {
  const dir = path.resolve(__dirname, "../miniprogram/pages/office-vps");
  const wxml = fs.readFileSync(path.join(dir, "office-vps.wxml"), "utf8");
  const style = fs.readFileSync(path.join(dir, "office-vps.wxss"), "utf8");
  const config = JSON.parse(fs.readFileSync(path.join(dir, "office-vps.json")));
  assert.equal(config.navigationStyle, "custom");
  assert.equal(config.usingComponents["office-vps-ar"], "/components/office-vps-ar/index");
  assert.match(wxml, /class="finder"/);
  assert.match(style, /\.finder\s*\{\s*position: fixed;/);
  assert.match(wxml, /id="vps-ar"/);
  assert.doesNotMatch(wxml, /<camera|overlayPath|地图投影|匹配特征/);
  assert.match(wxml, /bindtap="stopStream"/);
});

test("timestamped fix anchors the table; VPS misses and network failures retain it until real SLAM loss", async t => {
  const { page, wx, pose, timers } = launch();
  const ar = arHarness(page);
  t.after(() => page.onUnload());
  const request = wx.request, pending = [];
  wx.request = o => {
    if (o.method !== "POST") return request(o);
    const query = new URL(o.url).searchParams;
    const send = {
      aborted: false, abort() { this.aborted = true; },
      resolve(body) { o.success({ statusCode: 200, data: { ...pose, ...body, frame_id: query.get("frame_id") } }); },
      reject() { o.fail({}); }, query, body: o.data,
    };
    pending.push(send); return send;
  };
  await page.onLoad();
  page.data.referenceText = "0,0,0";
  const starting = page.startStream();
  assert.equal(page.data.streaming, true);
  await starting;
  assert.equal(page.data.mountAR, true);
  assert.equal(pending.length, 0);
  ar.track(true);
  const frame = cameraFrame();
  new Uint8Array(frame.data).set([255, 0, 0, 255]);
  ar.capture(frame);
  assert.equal(ar.pending, null);
  assert.equal(timers.size, 0, "the capture loop waits for the in-flight request");
  assert.equal(pending[0].query.get("pixel_format"), "gray8");
  assert.equal(pending[0].query.has("overlay"), false);
  assert.equal(Number(pending[0].query.get("fx")), 60);
  assert.equal(Number(pending[0].query.get("cy")), 40);
  assert.equal(pending[0].body.byteLength, frame.width * frame.height);
  assert.equal(new Uint8Array(pending[0].body)[0], 77);
  pending[0].resolve({});
  await tick();
  assert.equal(page.data.streamGood, 1);
  assert.ok(ar.cube && ar.cube.length === 16);
  assert.equal(page.data.streamError, "5.000 地图单位");
  const firstCube = ar.cube;
  page.freezeStreamPoint();
  assert.ok(page.data.baselineText);
  function nextCapture() {
    const [[id, { callback, delay }]] = timers;
    timers.delete(id);
    callback(); ar.capture();
    return delay;
  }
  assert.ok(nextCapture() >= 4000, "fixed tracking uses infrequent network probes");
  pending[1].resolve({ ok: false, reason: "too_few_features" });
  await tick();
  assert.equal(page.data.streamStatus, "SLAM 维持位置");
  assert.equal(ar.cube, firstCube);
  assert.ok(page.data.streamCenter, "last absolute coordinates remain available in details");
  nextCapture(); pending[2].reject(); await tick();
  assert.equal(ar.cube, firstCube);
  assert.equal(page.data.streamTransportErrors, 1);
  nextCapture();
  ar.track(false);
  assert.equal(pending[3].aborted, true);
  assert.equal(ar.cube, null);
  ar.track(true); ar.capture();
  pending[3].resolve({});
  await tick();
  assert.equal(ar.cube, null, "previous tracking epoch cannot restore a stale world anchor");
  pending[4].resolve({});
  await tick();
  assert.ok(ar.cube);
  nextCapture();
  page.onHide();
  assert.equal(ar.stopped, true);
  assert.equal(page.data.streaming, false);
  assert.equal(pending[5].aborted, true);
  pending[5].resolve({});
  await tick();
  assert.equal(ar.cube, null);
  assert.equal(timers.size, 0);
});

test("missing or foreign anchors, pending health and native errors never leave a camera running", async () => {
  const { page, wx, health } = launch();
  const ar = arHarness(page);
  await page.onLoad();
  health.table_anchor.map_id = "other-map"; await page.startStream();
  assert.equal(page.data.streaming, false);
  assert.match(page.data.streamProblem, /桌锚点/);
  health.table_anchor.map_id = map_id;
  const normalRequest = wx.request;
  let healthRequest, aborted = false;
  wx.request = o => { healthRequest = o; return { abort() { aborted = true; } }; };
  const start = page.startStream();
  page.onHide(); healthRequest.success({ statusCode: 200, data: health }); await start;
  assert.ok(aborted); assert.equal(page.data.mountAR, false);
  wx.request = normalRequest;
  await page.startStream();
  page.arError({ currentTarget: { dataset: { run: page.data.streamRun } }, detail: { message: "auth denied" } });
  assert.equal(page.data.streaming, false);
  assert.equal(page.data.streamSettings, true);
  assert.ok(ar.stopped);
});

test("real page, local 360 map and withheld photo", { skip: process.env.OFFICE_VPS_LIVE !== "1" }, async t => {
  const { page, wx } = launch();
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "miniapp-office-vps-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  wx.request = o => fetch(o.url).then(async r => o.success({ statusCode: r.status, data: await r.json() })).catch(o.fail);
  wx.downloadFile = o => fetch(o.url).then(async r => {
    const tmp = path.join(dir, "reference.jpg");
    fs.writeFileSync(tmp, Buffer.from(await r.arrayBuffer()));
    o.success({ statusCode: r.status, tempFilePath: tmp });
  }).catch(o.fail);
  wx.uploadFile = o => {
    const data = new FormData();
    data.append(o.name, new Blob([fs.readFileSync(o.filePath)], { type: "image/jpeg" }), "photo.jpg");
    data.append("frame_id", o.formData.frame_id);
    return fetch(o.url, { method: "POST", body: data }).then(async r => o.success({ statusCode: r.status, data: await r.text() })).catch(o.fail);
  };
  await page.onLoad();
  assert.ok(page.data.hasSample, page.data.problem || "服务还没有参考样本");
  await page.locateSample();
  assert.ok(page.data.accepted, page.data.problem || page.data.resultDetail);
  assert.ok(page.data.referenceError && page.data.angleError);
  t.diagnostic(page.data.referenceError + "，" + page.data.angleError + "；" + page.data.metrics);
  if (process.env.OFFICE_VPS_FFMPEG) {
    const { execFileSync } = require("node:child_process");
    const pixels = execFileSync(process.env.OFFICE_VPS_FFMPEG, ["-loglevel", "error", "-i", path.join(dir, "reference.jpg"),
      "-vf", "scale=640:480", "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgba", "pipe:1"], { maxBuffer: 6 * 1024 * 1024 });
    const originalRequest = wx.request;
    let sent, result;
    wx.request = o => {
      if (o.method !== "POST") return originalRequest(o);
      assert.equal(new URL(o.url).searchParams.get("pixel_format"), "gray8");
      const abort = new AbortController();
      sent = fetch(o.url, { method: o.method, headers: o.header, body: o.data, signal: abort.signal })
        .then(async r => { result = await r.json(); o.success({ statusCode: r.status, data: result }); }).catch(o.fail);
      return { abort: () => abort.abort() };
    };
    const ar = arHarness(page);
    t.after(() => page.onUnload());
    await page.startStream();
    ar.track(true);
    ar.capture(cameraFrame(640, 480, pixels.buffer.slice(pixels.byteOffset, pixels.byteOffset + pixels.byteLength), 650 * 640/960));
    await sent;
    await tick();
    assert.equal(page.data.streamGood, 1, page.data.streamProblem);
    assert.ok(ar.cube && ar.cube.length === 16);
    assert.equal(result.overlay, undefined);
    t.diagnostic("办公室留出帧定位并放置方块，" + page.data.streamSize + "，" + page.data.streamMetrics);
  }
});
