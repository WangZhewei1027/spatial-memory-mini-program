const { test } = require("node:test");
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
const { join } = require("node:path");
const component = new Function("wx", "Component", "Date", "setTimeout", "clearTimeout", buildSync({
  entryPoints: [join(__dirname, "../miniprogram/components/xr-start/index.js")],
  format: "iife", bundle: true, write: false,
}).outputFiles[0].text);
const fix = { latitude: 31, longitude: 121, accuracy: 4 };

function launch(sceneId = "") {
  let definition, now = 0;
  const fixes = [], watches = [], listeners = new Set(), timers = new Map(), loads = [];
  const wx = {
    env: { USER_DATA_PATH: "/tmp" }, getStorageSync: () => "",
    getAccountInfoSync: () => ({ miniProgram: { envVersion: "release" } }),
    getLocation: request => fixes.push(request),
    startLocationUpdate: request => watches.push(request),
    onLocationChange: fn => listeners.add(fn), offLocationChange: fn => listeners.delete(fn),
  };
  component(wx, value => { definition = value; }, class extends Date { static now() { return now; } },
    (fn, ms) => { timers.set(fn, now + ms); return fn; }, fn => timers.delete(fn));
  const host = {
    ...definition.methods, data: { sceneId }, loadMapConfig() {}, setData() {},
    pauseRetrieval() { this._retrievalPaused = true; },
    fetchNearbyAssets() { loads.push("nearby"); }, fetchHugeAssets() { loads.push("huge"); },
  };
  definition.lifetimes.attached.call(host);
  return {
    host, fixes, watches, listeners, timers, loads,
    hide() { definition.pageLifetimes.hide.call(host); },
    show() { definition.pageLifetimes.show.call(host); host._retrievalPaused = false; },
    detach() { definition.lifetimes.detached.call(host); },
    advance(ms) {
      now += ms;
      for (const [fn, due] of [...timers]) if (due <= now && timers.delete(fn)) fn();
    },
  };
}

test("主 AR 首次进入林路即使没有移动回调也能取得 WGS84 定位，等待相机就绪再加载", () => {
  const app = launch();
  app.show();
  assert.equal(app.watches.length, 1);
  assert.equal(app.fixes.length, 1);
  assert.equal(app.watches[0].type, "wgs84");
  assert.equal(app.fixes[0].type, "wgs84");
  app.watches[0].success();
  app.fixes[0].success(fix);
  assert.equal(app.host.currentGPS.longitude, fix.longitude);
  assert.equal(app.host.gpsReady, true);
  assert.deepEqual(app.loads, []);
  app.host._arReady = true;
  app.host._maybeStartFirstFetch();
  app.advance(1000);
  assert.deepEqual(app.loads, ["nearby", "huge"]);
  app.advance(6000);
  const [onLocation] = app.listeners;
  onLocation(fix);
  app.advance(3000);
  assert.equal(app.fixes.length, 1, "持续定位有更新时不额外取定位");
  app.advance(10000);
  assert.equal(app.fixes.length, 2);
  onLocation({ ...fix, latitude: 32 });
  app.fixes[1].success(fix);
  assert.equal(app.host.currentGPS.latitude, 32, "延迟的补取结果不能覆盖移动后的坐标");
  app.detach();
  assert.equal(app.listeners.size + app.timers.size, 0);
});

test("主 AR 监听不可用、定位异常或超时后可以重试，匹配模式不额外触发素材请求", () => {
  const app = launch();
  app.host.retrievalMode = "anchor";
  app.host._arReady = true;
  app.fixes[0].success({ ...fix, longitude: NaN });
  assert.equal(app.host.currentGPS, null);
  app.advance(10000);
  app.advance(10000);
  app.fixes[1].success(fix);
  assert.equal(app.host.currentGPS, null);
  app.fixes[2].success(fix);
  assert.equal(app.host.currentGPS.latitude, fix.latitude);
  app.advance(1000);
  assert.deepEqual(app.loads, []);
  app.detach();
});

test("主 AR 恢复时清除上次坐标，旧定位、旧监听和迟到的监听注册不能重启发现", () => {
  const app = launch();
  app.watches[0].success();
  const [oldListener] = app.listeners;
  app.host._arReady = true;
  oldListener(fix);
  app.hide();
  assert.equal(app.listeners.size + app.timers.size, 0);
  assert.equal(app.host.currentGPS, null);
  app.show();
  app.hide();
  app.show();
  app.watches[1].success();
  assert.equal(app.listeners.size, 0);
  app.host._arReady = true;
  app.fixes[0].success(fix);
  app.fixes[1].success(fix);
  oldListener(fix);
  app.advance(1000);
  assert.equal(app.host.currentGPS, null);
  assert.deepEqual(app.loads, []);
  app.fixes[2].success({ ...fix, latitude: 32 });
  app.advance(1000);
  assert.equal(app.host.currentGPS.latitude, 32);
  assert.deepEqual(app.loads, ["nearby", "huge"]);
  app.detach();
  app.watches[2].success();
  assert.equal(app.listeners.size + app.timers.size, 0);
});

test("独立场景预览始终不启动主 AR 定位", () => {
  const app = launch("scene");
  app.hide();
  app.show();
  app.detach();
  assert.equal(app.watches.length + app.fixes.length + app.timers.size, 0);
});
