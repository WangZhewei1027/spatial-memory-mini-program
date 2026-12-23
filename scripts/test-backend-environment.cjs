const assert = require("node:assert/strict");
const fs = require("node:fs");
const { isIP } = require("node:net");
const path = require("node:path");
const vm = require("node:vm");
const { buildSync } = require("esbuild");

// Exercise the real backend entry point: all data APIs and recognition must agree.
// An activity's own endpoint goes through the same request path, so it is bundled with it.
const code = buildSync({
  stdin: { contents: 'export * from "./utils/backend"; export * from "./activities/forest/api";', resolveDir: path.join(__dirname, "../miniprogram"), loader: "ts" },
  bundle: true,
  platform: "neutral",
  format: "cjs",
  write: false,
  external: ["./backend-development-local"],
}).outputFiles[0].text;

const testLanUrl = "http://192.168.20.5:3000";

function loadBackend(envVersion, failRequests = false, platform, developmentUrl = testLanUrl) {
  const calls = [];
  const diagnostics = [];
  const module = { exports: {} };
  vm.runInNewContext(code, {
    module,
    exports: module.exports,
    console: { ...console, error: (...args) => diagnostics.push(args) },
    require(name) {
      assert.ok(name.endsWith("backend-development-local"));
      return { apiBaseUrl: developmentUrl };
    },
    wx: {
      getAccountInfoSync: () => ({ miniProgram: { envVersion } }),
      getDeviceInfo: () => ({ platform }),
      getStorageSync: () => undefined,
      request(options) {
        calls.push(options);
        if (typeof failRequests === "function") failRequests(options);
        else if (failRequests) options.fail(new Error("local backend unavailable"));
        else options.success({ statusCode: 200, data: [] });
      },
    },
  });
  return { backend: module.exports, calls, diagnostics };
}

async function main() {
  // Use the real scene entry and backend; stand in only for WeChat transport/GPU.
  // A public IP can work in curl or debug mode but is not a legal server domain.
  for (const env of ["trial", "release"]) {
    const manifest = { assetId: "scene" };
    const { backend } = loadBackend(env, (options) => {
      const url = new URL(options.url);
      if (url.protocol !== "https:" || isIP(url.hostname)) {
        options.fail({ errMsg: "request:fail url not in domain list" });
      } else options.success({ statusCode: 200, data: manifest });
    }, "ios", "");
    const module = { exports: {} };
    vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../miniprogram/components/xr-start/scene-preview.js"), "utf8"), {
      module,
      require: (name) => ({ "../../utils/backend": backend,
        "../../utils/report-error": { visitorMessage: (error, fallback) => error.message || fallback } })[name],
    });
    const events = [];
    const host = {
      ...module.exports,
      data: { sceneId: "scene", sceneOrganizationId: "org" },
      _allowedAssetIds: new Set(),
      _isAssetPlacementCurrent: () => true,
      async _loadScenePlayer(asset, data) { assert.equal(data, manifest); return {}; },
      triggerEvent(name, event) { events.push(event); },
    };
    await host._beginScenePreview();
    assert.equal(events.at(-1).state, "tracking", `${env}: ${events.at(-1).message}`);
    console.log(`PASS ${env}: scene preview reaches tracking with public-IP requests rejected`);
  }

  for (const [env, base, platform] of [
    ["develop", testLanUrl],
    ["develop", testLanUrl, "ios"],
    ["develop", testLanUrl, "android"],
    ["develop", "http://127.0.0.1:3000", "devtools"],
    ["trial", "https://www.spatialmemory.online"],
    ["release", "https://www.spatialmemory.online"],
    ["trial", "https://www.spatialmemory.online", "devtools"],
    ["release", "https://www.spatialmemory.online", "devtools"],
  ]) {
    const { backend, calls } = loadBackend(env, false, platform);
    await backend.fetchOrganizations(["org"]);
    await backend.fetchWorkspaces(["workspace"]);
    await backend.fetchScenePreview("scene", "org");
    for (const name of ["get_nearby_assets", "get_scene_asset", "get_huge_assets"]) {
      await backend.backendRpc(name, { p_workspace_id: "workspace" });
    }
    // Activity discovery adds the flags of the kinds this version can show.
    await backend.fetchActivities("workspace", "org", ["supports_forest=1"]);
    await backend.fetchActivityRecords("placement", { latitude: 31, longitude: 121 }, 50);
    await backend.fetchActivityProgress("placement", "participant");
    await backend.submitActivityRecord({ placement_id: "placement" });
    await backend.submitForestAction({ placement_id: "placement", action: "view", participant_id: "private" });
    assert.equal(calls.at(-1).method, "POST");
    const mediaPath = "/api/miniapp/forest/media/00000000-0000-4000-8000-000000000002";
    assert.equal(backend.forestMediaUrl(mediaPath), base + mediaPath);
    assert.equal(backend.forestMediaUrl("/api/miniapp/forest/media/%2e%2e/other"), "");
    assert.equal(backend.forestMediaUrl(mediaPath + "?source=participant"), "");
    assert.equal(backend.forestMediaUrl("https://example.org/photo.jpg"), "");
    await backend.fetchAnchorCandidates({ workspace_id: "workspace" });
    await backend.fetchAnchorContent({ workspace_id: "workspace", anchor_id: "target" });
    assert.match(calls.at(-1).header["X-Client-Id"], /^[A-Za-z0-9_-]{16,64}$/);
    assert.equal(calls.at(-1).header["X-Client-Id"], calls.at(-2).header["X-Client-Id"]);
    assert.deepEqual(calls.map((call) => call.url), [
      `${base}/api/miniapp/organizations?ids=org`,
      `${base}/api/miniapp/workspaces?ids=workspace`,
      `${base}/api/miniapp/scenes/preview`,
      `${base}/api/miniapp/assets/nearby`,
      `${base}/api/miniapp/assets/scene`,
      `${base}/api/miniapp/assets/huge`,
      `${base}/api/miniapp/activities?workspace_id=workspace&organization_id=org&supports_forest=1`,
      `${base}/api/miniapp/activity-records?placement_id=placement&user_lat=31&user_lng=121&max_distance_meters=50`,
      `${base}/api/miniapp/activity-progress?placement_id=placement&participant_id=participant`,
      `${base}/api/miniapp/activity-records`,
      `${base}/api/miniapp/forest`,
      `${base}/api/miniapp/anchors/candidates`,
      `${base}/api/miniapp/anchors/content`,
    ]);
    console.log(`PASS ${env}: all data APIs and recognition use ${base}`);
  }

  {
    let echo = "correct", refresh = null;
    const { backend } = loadBackend("trial", options => {
      const url = new URL(options.url);
      assert.equal(url.origin, "https://www.spatialmemory.online");
      assert.equal(url.pathname, "/api/miniapp/scenes/localize");
      assert.equal(url.searchParams.get("version_id"), "map-r1");
      assert.equal(options.header["Content-Type"], "application/octet-stream");
      assert.deepEqual(Array.from(new Uint8Array(options.data)), [77, 149]);
      assert.equal(url.searchParams.get("refresh"), refresh);
      if (typeof echo === "number") return options.success({ statusCode: echo, data: { error: "正在载入场景地图…" } });
      options.success({ statusCode: 200, data: { ok: true,
        frame_id: echo === "frame" ? "stale" : url.searchParams.get("frame_id"),
        version_id: echo === "map" ? "map-r2" : "map-r1",
        map_from_camera: [[1,0,0,0], [0,1,0,0], [0,0,1,0]],
      } });
    }, "ios");
    const send = corrects => backend.locateSceneVpsFrame("scene", "org", "map-r1",
      { width: 2, height: 1, data: Uint8Array.from([255,0,0,255,0,254,0,255]).buffer },
      { fx: 2, fy: 2, cx: 1, cy: 0.5 }, () => {}, corrects);
    assert.equal((await send()).length, 3);
    refresh = "1"; assert.equal((await send(true)).length, 3); refresh = null;
    for (echo of [422, 429, 503]) await assert.rejects(send(),
      error => error.statusCode === echo && error.message === "正在载入场景地图…");
    echo = 409; await assert.rejects(send(), /地图已更新/);
    for (echo of ["frame", "map"]) await assert.rejects(send(), /定位结果/);
    console.log("PASS VPS frames use the normal backend, packed luma and matching map/frame IDs");
  }

  const { backend, calls } = loadBackend("develop", true);
  // Visitors read Chinese; the platform's text stays available for diagnosis.
  await assert.rejects(backend.submitActivityRecord({ placement_id: "placement" }), error =>
    /^网络连接失败/.test(error.message) && /unavailable/.test(error.errMsg));
  assert.equal(calls.length, 2, "failed local writes must not retry against production");
  assert.equal(calls[0].url, `${testLanUrl}/api/miniapp/activity-records`);
  // The only follow-up is a best-effort error report to the same local backend.
  assert.equal(calls[1].url, `${testLanUrl}/api/errors`);
  assert.equal(calls[1].method, "POST");
  assert.equal(calls[1].data.method, "miniprogram:backend.request");
  assert.match(calls[1].data.message, /unavailable/);
  assert.equal(calls[1].data.context.endpoint, `${testLanUrl}/api/miniapp/activity-records`);
  console.log("PASS failed requests are reported once to the same backend's /api/errors");
  for (const errMsg of ["request:fail url not in domain list", "request:fail ssl hand shake error", "request:fail timeout"]) {
    const { backend, diagnostics } = loadBackend("trial", (options) => options.fail({ errMsg }), "ios");
    for (const request of [
      () => backend.fetchOrganizations(["org"]),
      () => backend.fetchScenes(["scene"], "org"),
      () => backend.fetchScenePreview("scene", "org"),
    ]) {
      await assert.rejects(request(), (error) => error.errMsg === errMsg && error.message ===
        (errMsg.includes("timeout") ? "网络较慢，没有收到回应，请再试一次。" : "网络连接失败，请检查网络后再试一次。"),
        "native wx.request errors keep their cause while the page gets a readable message");
    }
    assert.equal(diagnostics.length, 3, "name request failures remain diagnosable even when the caller catches them");
    assert.ok(diagnostics.every(([, detail]) => detail.message === errMsg && !detail.endpoint.includes("?")));
  }
  console.log("PASS native domain, TLS and timeout failures retain their cause for scene and name requests");
  assert.throws(() => loadBackend("develop", false, "ios", ""), /未检测到电脑局域网地址/);
  for (const [env, platform, lan, base] of [
    ["develop", "devtools", "", "http://127.0.0.1:3000"],
    ["trial", "ios", "", "https://www.spatialmemory.online"],
    ["release", "ios", "", "https://www.spatialmemory.online"],
    ["develop", "ios", "http://10.20.30.40:3000", "http://10.20.30.40:3000"],
  ]) {
    const { backend, calls } = loadBackend(env, false, platform, lan);
    await backend.fetchAnchorCandidates({});
    assert.equal(calls[0].url, `${base}/api/miniapp/anchors/candidates`);
  }
  for (const env of [undefined, "", "unknown"]) {
    assert.throws(() => loadBackend(env), /无法确定小程序环境/);
  }
  console.log("PASS local failures and unknown environments never fall back to production");
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
