const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs"), path = require("node:path"), vm = require("node:vm");
const { transformSync } = require("esbuild");
const root = path.resolve(__dirname, "../miniprogram");
const id = i => "12345678-1234-4123-b345-" + String(i).padStart(12, "0");
const GPS = { latitude: 31.2, longitude: 121.5 };
const mark = { id: id(1), code: "雨林", color: "jade", shape: "oval", present: false };
const other = { ...mark, id: id(2), code: "栀子" };
const now = new Date().toISOString();
const tree = { id: id(3), author: other, point_id: id(4), title: "当时的我们", hook: "你还记得吗？", species: "memory",
  created_at: now, last_active_at: now, leaf_count: 1, growth: .25, unread: 0, mine: false };
const leaf = { id: id(5), tree_id: tree.id, author: other, content: "一次相遇", branch: "海棠", created_at: now, size: 2,
  media_url: "/api/miniapp/forest/media/" + id(5), media_type: "image" };
const point = { id: id(4), point_id: id(4), name: "小广场", forest: { zone: "plant", capacity: 5, radiusMeters: 30 }, ...GPS };
const activity = { id: id(6), activity_id: id(7), workspace_id: id(8), workspace_name: "街道", name: "林路", type: "forest",
  location: null, radius_meters: null, config: { maxLength: 280, plantRadiusMeters: 30, maxAccuracyMeters: 15 },
  points: [point] };
const sample = { server_time: now, trees: [tree], leaves: [leaf], me: mark, notices: [] };
const input = (field, value) => ({ currentTarget: { dataset: { field } }, detail: { value } });
const tap = (dataset = {}) => ({ currentTarget: { dataset } });
const tick = () => new Promise(resolve => setImmediate(resolve));

function launch() {
  let page;
  const state = {
    snapshot: structuredClone(sample), list: structuredClone([activity]), actions: [], fixes: [],
    hit: null, saved: 0, heading: null, stopped: 0, listener: null, watch: null,
    clock: Date.now(), nearby: null, gpsStarts: [], gpsStops: 0,
    fix: { ...GPS, accuracy: 5 }, fail: false, orgs: [], timer: null, storage: {},
  };
  const wx = {
    getStorageSync(key) { return key === "activity:participant:v1" ? id(99) : state.storage[key] ?? ""; },
    setStorageSync(key, value) { state.storage[key] = value; },
    getRandomValues({ length, success }) { success({ randomValues: new Uint8Array(length).fill(7).buffer }); },
    showToast() {}, pageScrollTo() {}, stopPullDownRefresh() {},
    showActionSheet({ itemList, success, fail }) {
      state.menu = itemList;
      const tapIndex = itemList.indexOf(state.choice);
      if (tapIndex < 0) fail(); else success({ tapIndex });
    },
    showModal({ success }) { success({ confirm: true }); },
    startCompass() {}, stopCompass() { state.stopped++; },
    onCompassChange(fn) { state.heading = fn; }, offCompassChange(fn) { assert.equal(fn, state.heading); state.heading = null; },
    getLocation(options) {
      state.fixes.push(options.type);
      state.beforeFix?.();
      if (state.deny) options.fail({ errMsg: "getLocation:fail auth deny" });
      else options.success(state.fix);
    },
    startLocationUpdate(options) { state.gpsStarts.push(options.type); if (state.noStream) options.fail({}); },
    stopLocationUpdate() { state.gpsStops++; },
    onLocationChange(fn) { state.listener = fn; },
    offLocationChange(fn) { assert.equal(fn, state.listener); state.listener = null; },
    previewImage({ urls }) { state.image = urls[0]; },
    createInnerAudioContext() {
      return { onEnded() {}, onError() {}, play() { state.audio = this.src; }, destroy() { state.audio = null; } };
    },
  };
  const backend = {
    CONFIG: { organizationId: id(10), workspaceId: activity.workspace_id },
    loadScanHistory: () => [{ organizationId: id(11) }, { organizationId: id(11) }],
    async fetchActivities(workspace, org) {
      state.orgs.push([workspace, org]);
      return { statusCode: 200, data: org === id(11) ? [] : state.list };
    },
    forestMediaUrl: url => "https://forest.invalid" + url,
    async submitForestAction(body) {
      state.actions.push(structuredClone(body));
      if (state.hold) await state.hold;
      if (state.fail) throw new Error("网络故障");
      return { statusCode: 200, data: { data: structuredClone(state.snapshot) } };
    },
  };
  const env = vm.createContext({ wx, setTimeout, clearTimeout, console, Page(def) { page = def; },
    Date: class extends Date { static now() { return state.clock; } },
    setInterval(fn, ms) { const key = ms === 10000 ? "watch" : "timer"; state[key] = fn; return key; },
    clearInterval(key) { state[key] = null; } });
  // This kind's own endpoint is stubbed with the rest of the backend.
  const modules = new Map([[path.join(root, "utils/backend"), backend],
    [path.join(root, "activities/forest/api"), { forestMediaUrl: backend.forestMediaUrl, submitForestAction: body => backend.submitForestAction(body) }]]);
  function load(file) {
    if (modules.has(file)) return modules.get(file);
    const mod = { exports: {} }, ext = fs.existsSync(file + ".ts") ? "ts" : "js";
    const code = transformSync(fs.readFileSync(file + "." + ext, "utf8"), { format: "cjs", loader: ext }).code;
    vm.runInContext("(function(require,module,exports){" + code + "\n})", env, { filename: file })(
      spec => load(path.resolve(path.dirname(file), spec)), mod, mod.exports);
    modules.set(file, mod.exports);
    return mod.exports;
  }
  load(path.join(root, "pages/forest/forest"));
  // Use the production geographic filter and reconciliation. No GPU is needed
  // until the first tracked frame builds the models.
  const render = path.join(root, "activities/forest");
  modules.set(path.join(root, "lib/three-runtime/runtime"), {});
  modules.set(path.join(render, "tree"), {});
  const { registerNearbyForest } = load(path.join(render, "layer"));
  const layer = registerNearbyForest({
    getLocation: () => state.nearby?.fix,
    layers: { register: spec => ({ enabled: true, clear: spec.onReset }) },
  });
  page.setData = patch => Object.assign(page.data, patch);
  const phase = phase => page.onPlaneStatus({ detail: { phase } });
  page.selectComponent = selector => {
    assert.equal(selector, "#forest-plane");
    return {
      getPlacement() { return state.hit; },
      setNearby(payload) { state.nearby = payload; return layer.update(payload); },
      lockCenter() { state.hit = { right: 1, forward: 2, distance: 2.6 }; phase("placed"); },
      reset() { state.hit = null; phase("scanning"); },
      nextTree(id) { state.saved++; state.savedId = id; state.hit = null; phase("scanning"); },
    };
  };
  state.place = () => { phase("ready"); page.lockCenter(); };
  state.move = fix => { state.clock += 1100; state.fix = fix; state.listener(fix); };
  // The camera checks every ten seconds and renews the trees once they are twenty seconds old.
  state.later = () => { state.clock += 20000; return state.watch(); };
  state.scan = async () => { phase("scanning"); await tick(); };
  const start = async (entry = { placementId: activity.id, treeId: tree.id }) => {
    page.onLoad(entry); page.onShow(); await tick();
  };
  return { state, page, start, visits: load(path.join(root, "activities/forest/visits")), location: load(path.join(root, "activities/forest/location")) };
}

test("树详情页的容器不会套用树形插图的固定宽高和阴影", () => {
  const wxml = fs.readFileSync(path.join(root, "pages/forest/forest.wxml"), "utf8");
  const container = wxml.match(/<view wx:else class="(forest [^"]+)"/)[1];
  const illustration = wxml.match(/<template name="staticTree">\s*<view [^>]*class="([^" ]+)/)[1];
  const detailClasses = container.replace("{{cursor.panel}}", "tree").split(/\s+/);
  assert.ok(!detailClasses.includes(illustration), "详情页与树形插图不能共享 " + illustration + " 类");
});

test("林路只保留发现与我的林子，旧入口与操作不能再触发兑换或关联种植", async () => {
  const wxml = fs.readFileSync(path.join(root, "pages/forest/forest.wxml"), "utf8");
  // The "me" page shows the cards this kind defines.
  const me = fs.readFileSync(path.join(root, "activities/forest/definition.ts"), "utf8");
  assert.doesNotMatch(wxml + me, /种子|积分|贡献|幼苗|母树|连根|成林|关联的树|polyline=|data-action="(?:collect|exchange)"/);
  assert.deepEqual([...new Set([...wxml.matchAll(/data-tab="([^"]+)"/g)].map(m => m[1]))], ["discover", "mine"]);
  assert.match(wxml, /wx:elif="{{!simulated && view}}"[\s\S]+>种在这里<\/button>/);
  assert.doesNotMatch(wxml.slice(wxml.indexOf("cursor.panel === 'tree'")), /bindtap="plant"/);
  const { page, state, start } = launch();
  await start({ tab: "store" });
  assert.equal(page.data.cursor.tab, "discover");
  page.changeTab(tap({ tab: "mine" }));
  page.changeTab(tap({ tab: "store" }));
  assert.equal(page.data.cursor.tab, "mine");
  await page.quick(tap({ action: "collect" }));
  await page.quick(tap({ action: "exchange" }));
  assert.deepEqual(state.actions.map(a => a.action), ["view"]);
});

test("旧树在地图和 3D 详情独立展示，原关联树下线后仍能访问", async () => {
  const { page, state, start } = launch();
  const kept = { ...standalone(312), parent_id: tree.id, connected: true, forest: true };
  state.snapshot.trees.push(kept);
  state.snapshot.leaves.push({ ...leaf, id: id(313), tree_id: kept.id, content: "在湖边" });
  Object.assign(state.snapshot, { seeds: 0, credits: 0, inventory: {}, progress: 2, pending_seeds: 1 });
  await start({ tab: "discover" });
  const view = page.data.view;
  assert.equal(view.map.markers.length, 2);
  assert.equal(view.items.length, 2);
  assert.ok(!("lines" in view.map));
  for (const key of ["seeds", "credits", "pending", "progress", "allSeeds", "parent", "children"]) assert.ok(!(key in view));
  page.openTree(tap({ id: kept.id }));
  state.snapshot.trees.shift();
  await page.refresh();
  assert.equal(page.data.view.current.id, kept.id);
  assert.equal(page.data.view.preview.leaves[0].content, "在湖边");
  for (const key of ["parent_id", "connected", "forest", "childCount"]) {
    assert.ok(!(key in page.data.view.current));
    assert.ok(!(key in page.data.view.preview.tree));
  }
});

test("没有余额字段或历史余额为零时都可连续独立种下记忆树", async () => {
  const { page, state, start } = launch();
  await start({ placementId: activity.id });
  for (const n of [340, 341]) {
    state.place();
    const created = { ...standalone(n), mine: true, author: mark };
    state.snapshot.trees.push(created);
    state.snapshot.planted_tree_id = created.id;
    state.snapshot.seeds = 0;
    await page.submit();
    assert.equal(page.data.plantedId, created.id);
    const body = state.actions.at(-1);
    assert.equal(body.action, "plant");
    assert.equal(body.species, "memory");
    assert.equal("parent_id" in body, false);
    assert.equal("tree_id" in body, false);
    page.nextTree();
    assert.equal(page.data.cursor.treeId, "");
  }
  assert.deepEqual(state.actions.map(a => a.action), ["view", "plant", "plant"]);
  assert.notEqual(state.actions[1].idempotency_key, state.actions[2].idempotency_key);
});

test("只有详情使用 3D 树，列表和不支持 WebGL 2 的设备保留树形插图", () => {
  const page = path.join(root, "pages/forest/forest");
  const wxml = fs.readFileSync(page + ".wxml", "utf8");
  assert.equal(JSON.parse(fs.readFileSync(page + ".json", "utf8")).usingComponents["forest-view"], "/components/forest-view/index");
  assert.equal((wxml.match(/<forest-view\b/g) || []).length, 1);
  assert.match(wxml, /<template name="items">\s*<view [^>]+>\s*<template is="staticTree"/);
  assert.match(wxml, /cursor.panel === 'tree'[^>]+>\s*<view class="hero">\s*<forest-view model="{{view.preview}}">\s*<view [^>]+><template is="staticTree"/);
  const component = fs.readFileSync(path.join(root, "components/forest-view/index.wxml"), "utf8");
  assert.match(component, /wx:if="{{fallback}}"[^>]*><slot/);
  assert.match(component, /<canvas\b[^>]+type="webgl2"[^>]+bindtouchmove="drag"/);
});

test("详情树按时间展示最近一百片，独立于列表分页，不混入隐藏或其他树的留言", async () => {
  const { page, state, start } = launch();
  const another = { ...tree, id: id(71) };
  state.snapshot.trees.push(another);
  state.snapshot.trees[0].leaf_count = 105;
  const rows = Array.from({ length: 105 }, (_, i) => ({ ...leaf, id: id(100 + i), content: "叶片" + i,
    created_at: new Date(Date.parse(now) - (105 - i) * 1000).toISOString() }));
  state.snapshot.leaves = [
    ...rows.slice(70), ...rows.slice(0, 70),
    { ...leaf, id: id(72), tree_id: another.id, content: "另一棵树" },
    { ...leaf, id: id(73), status: "hidden", content: "已隐藏" },
  ];
  await start();
  const { preview, leaves } = page.data.view;
  assert.equal(leaves.length, 20);
  assert.equal(preview.tree.id, tree.id);
  assert.equal(preview.tree.growth, tree.growth);
  assert.equal(preview.tree.leaf_count, 105);
  assert.deepEqual(Array.from(preview.leaves, l => l.content), rows.slice(-100).reverse().map(l => l.content));
  assert.deepEqual(Object.keys(preview.leaves[0]).sort(), ["author", "content", "sealed", "size"]);
  page.showMore();
  assert.equal(page.data.view.leaves.length, 40);
  assert.deepEqual(page.data.view.preview, preview);
  page.openTree(tap({ id: another.id }));
  assert.equal(page.data.view.preview.tree.id, another.id);
  assert.equal(page.data.view.preview.leaves.length, 1);
  assert.equal(page.data.view.preview.leaves[0].content, "另一棵树");
  page.back();
  assert.equal(page.data.view.preview, null);
});

test("密封信在服务端到期之前只显示印记，详情模型不接收正文或附件", async () => {
  const { page, state, start } = launch();
  const openAt = new Date(Date.parse(now) + 10000).toISOString();
  state.snapshot.leaves[0].open_at = openAt;
  await start();
  const { preview, leaves } = page.data.view;
  assert.equal(preview.leaves[0].sealed, true);
  assert.equal(preview.leaves[0].author.id, other.id);
  assert.equal(preview.leaves[0].content, null);
  assert.equal(leaves[0].content, null);
  assert.equal(leaves[0].media_url, null);
  state.snapshot.server_time = openAt;
  await page.refresh();
  assert.equal(page.data.view.preview.leaves[0].sealed, false);
  assert.equal(page.data.view.preview.leaves[0].content, leaf.content);
});

test("树详情只有一个单行留言框，键盘确认和发送按钮共用处理方法", () => {
  const wxml = fs.readFileSync(path.join(root, "pages/forest/forest.wxml"), "utf8");
  const detail = wxml.slice(wxml.indexOf("cursor.panel === 'tree'"), wxml.indexOf("cursor.panel === 'profile'"));
  const fields = detail.match(/<input\b[^>]*>/g) || [];
  assert.equal(fields.length, 1);
  assert.match(fields[0], /data-field="text"/);
  assert.match(fields[0], /bind:?input="edit"/);
  assert.match(fields[0], /value="{{text}}"/);
  assert.match(fields[0], /bind:?confirm="submit"/);
  assert.match(fields[0], /maxlength="[^"]*config.maxLength/);
  assert.match(detail, /<button\b[^>]*bind:?tap="submit"[^>]*>\s*发送\s*<\/button>/);
  assert.doesNotMatch(wxml, /<textarea\b|data-field="(?:title|branchText|onsite|answer|delayed)"|data-action="nutrient"|bind:?tap="(?:compose|photo|record)"/);
});

test("林路直接打开 AR，未参加活动仍可连续种体验树，退出即清除", async () => {
  const { page, state, start } = launch();
  state.list = [];
  await start({});
  assert.equal(page.data.cursor.panel, "plant");
  assert.equal(page.data.cameraActive, true);
  assert.equal(page.data.sapling.species, "memory");
  assert.equal(state.heading, null);
  page.keepLocalTree();
  assert.equal(page.data.localTree, false);
  state.place();
  assert.equal(page.data.sapling.title, "记忆树");
  page.keepLocalTree();
  assert.equal(page.data.localTree, true);
  page.nextTree();
  assert.equal(state.saved, 1);
  assert.equal(page.data.localTree, false);
  assert.equal(page.data.phase, "scanning");
  state.place();
  page.keepLocalTree();
  page.onHide();
  assert.equal(page.data.cameraActive, false);
  assert.equal(page.data.localTree, false);
  assert.deepEqual(state.fixes, []);
  assert.deepEqual(state.actions, []);
});

test("零预置点可直接种记忆树，无需填写标题或问题，保存后可以从地图和详情回访", async () => {
  const { page, state, start } = launch();
  state.list[0].points = [];
  Object.assign(state.snapshot, { trees: [], leaves: [], proposals: [{ name: "旧申请", status: "pending" }] });
  await start({ placementId: activity.id });
  assert.equal(page.data.view.sites.length, 0);
  assert.equal(page.data.view.proposals, undefined);
  state.heading({ direction: 0 });
  state.place();
  const root = { ...GPS, latitude: 31.200018, longitude: 121.500011 };
  const planted = { ...tree, id: id(201), point_id: id(201), location: root, zone: "plant", ar_offset: { east: 0, north: 0 },
    title: "记忆树", hook: null, author: mark, mine: true };
  Object.assign(state.snapshot, { trees: [planted], planted_tree_id: planted.id });
  await page.submit();
  assert.deepEqual(state.actions.map(a => a.action), ["view", "plant"]);
  const body = state.actions[1];
  assert.equal(body.species, "memory");
  assert.equal("title" in body, false);
  assert.equal("hook" in body, false);
  assert.equal("point_id" in body, false);
  assert.equal("parent_id" in body, false);
  assert.deepEqual(body.ar_offset, { east: 1, north: 2 });
  assert.equal(page.data.plantedId, planted.id);
  page.showPlanted();
  assert.equal(page.data.view.current.id, planted.id);
  assert.equal(page.data.view.current.title, "记忆树");
  assert.equal(page.data.view.current.readOnly, false);
  page.back();
  assert.equal(page.data.view.map.markers.length, 1);
  assert.equal(page.data.view.map.circles.length, 0);
  assert.equal(page.data.view.sites[0].latitude, root.latitude);
  page.marker({ detail: { markerId: 1 } });
  assert.equal(page.data.view.items[0].id, planted.id);
  await page.refresh();
  assert.equal(page.data.view.sites.length, 1);
  assert.equal(state.list[0].points.length, 0);
  page.openTree(tap({ id: planted.id }));
  planted.zone = "observe";
  await page.refresh();
  assert.equal(page.data.view.current.readOnly, true);
  state.snapshot.trees = [];
  await page.refresh();
  assert.equal(page.data.view.current, null);
  assert.equal(page.data.view.sites.length, 0);
});

test("没有树和预设点时仍能看到活动范围，可从空地图进入 AR", async () => {
  const { page, state, start, location } = launch();
  Object.assign(state.list[0], { location: GPS, radius_meters: 120, points: [] });
  state.snapshot.trees = [];
  await start({ tab: "discover" });
  assert.equal(page.data.view.map.markers.length, 0);
  assert.equal(page.data.view.map.circles[0].radius, 120);
  assert.equal(page.data.view.map.longitude, location.mapPosition(GPS).longitude);
  page.plant();
  assert.equal(page.data.cameraActive, true);
  assert.equal(page.data.sapling.species, "memory");
});

test("模拟平面不定位，真机能看附近的树，体验树不额外定位或写入活动", async () => {
  for (const simulated of [false, true]) {
    const { page, state, start } = launch();
    await start({ placementId: activity.id });
    page.onPlaneStatus({ detail: { phase: "ready", simulated } });
    await tick();
    state.hit = { right: 1, forward: 2, distance: 2.6, simulated };
    page.onPlaneStatus({ detail: { phase: "placed", simulated } });
    if (simulated) {
      await page.submit();
      assert.match(page.data.problem, /模拟平面/);
    }
    page.keepLocalTree();
    assert.equal(page.data.localTree, true);
    assert.deepEqual(state.fixes, simulated ? [] : ["wgs84"]);
    assert.equal(page.data.nearby.length, simulated ? 0 : 1);
    assert.deepEqual(state.actions.map(a => a.action), ["view"]);
  }
});

const standalone = (number, latitude = GPS.latitude) => ({
  ...tree, id: id(number), point_id: id(number), location: { ...GPS, latitude },
  ar_offset: { east: 0, north: 0 }, zone: "plant", title: "记忆 " + number,
});

test("没有预置点也会在走近时看见其他人的树，走远、丢失定位或离开相机立即清场", async () => {
  const { page, state, start } = launch();
  const peer = standalone(101), far = standalone(102, 31.201);
  state.list[0].points = [];
  state.snapshot.trees = [far, peer];
  state.fix.latitude -= .001;
  await start({ placementId: activity.id });
  await state.scan();
  assert.deepEqual(state.gpsStarts, ["wgs84"]);
  assert.equal(page.data.nearby.length, 0);
  state.heading({ direction: 112 });
  state.move({ ...GPS, latitude: 31.1997, accuracy: 6 });
  assert.equal(state.nearby.heading, 112);
  assert.equal(page.data.nearby.length, 1);
  assert.equal(page.data.nearby[0].treeId, peer.id);
  assert.match(page.data.nearby[0].label, /33 米.*记忆 101.*栀子/);
  state.move({ ...GPS, latitude: 31.1996, accuracy: 6 });
  assert.equal(page.data.nearby.length, 0);
  page.onNearbyTree({ detail: { placementId: activity.id, treeId: peer.id } });
  assert.equal(page.data.cursor.panel, "plant");
  state.move({ ...GPS, accuracy: 0 });
  assert.equal(state.nearby, null);
  assert.equal(page.data.gpsUnavailable, true);
  state.move({ ...GPS, accuracy: 4 });
  const delayed = state.listener;
  page.onNearbyTree({ detail: { placementId: id(998), treeId: peer.id } });
  assert.equal(page.data.cursor.panel, "plant");
  page.onNearbyTree({ detail: { placementId: activity.id, treeId: peer.id } });
  assert.equal(page.data.view.current.id, peer.id);
  assert.equal(page.data.view.current.mine, false);
  assert.equal(page.data.cameraActive, false);
  assert.equal(state.gpsStops, 1);
  assert.equal(state.listener, null);
  assert.equal(state.watch, null);
  delayed({ ...GPS, accuracy: 4 });
  assert.equal(state.nearby, null);
  assert.deepEqual(state.actions.map(a => a.action), ["view"]);
  assert.equal("user_lat" in state.actions[0], false);
  page.back();
  assert.equal(page.data.cameraActive, true);
  assert.equal(page.data.cursor.treeId, "");
  await state.scan();
  assert.equal(page.data.nearby[0].treeId, peer.id);
});

test("停在原地可发现他人的新树，按距离排列，隐藏或活动范围改变会清场", async () => {
  const { page, state, start } = launch();
  state.list[0].points = [];
  state.snapshot.trees = [];
  await start({});
  await state.scan();
  assert.equal(page.data.nearby.length, 0);
  state.snapshot.trees = [standalone(112, 31.20025), standalone(111)];
  const reads = state.actions.length;
  await state.watch();
  assert.equal(state.actions.length, reads, "刚获取过的快照不重复请求");
  await state.later();
  assert.equal(page.data.nearby[0].treeId, id(111));
  assert.equal(page.data.nearby[1].treeId, id(112));
  page.holdNearby();
  state.move({ ...GPS, latitude: 31.20025, accuracy: 4 });
  assert.equal(page.data.nearby[0].treeId, id(112));
  assert.equal(page.data.nearbyOptions[0].treeId, id(111));
  page.releaseNearby();
  state.move({ ...GPS, accuracy: 4 });
  assert.deepEqual(state.orgs.at(-1), [activity.workspace_id, id(10)]);
  assert.ok(state.actions.every(a => a.action === "view" && !("user_lat" in a) && !("user_lng" in a)));
  state.snapshot.trees.shift();
  await state.later();
  assert.equal(page.data.nearby.length, 1);
  Object.assign(state.list[0], { location: { ...GPS, latitude: 31.201 }, radius_meters: 20 });
  await state.later();
  assert.equal(page.data.nearby.length, 0);
  assert.match(page.data.nearbyHint, /活动范围/);
  state.list[0].location = GPS;
  await state.later();
  assert.equal(page.data.nearby.length, 1);
  state.fail = true;
  await state.later();
  assert.equal(state.nearby, null);
  state.fail = false;
  await state.later();
  page.selectNearby({ detail: { value: "0" } });
  assert.equal(page.data.view.current.title, "记忆 111");
});

test("拒绝定位仍能试种，恢复权限后可看附近，持续定位不可用时周期补取", async () => {
  const { page, state, start } = launch();
  state.deny = true;
  await start({ placementId: activity.id });
  await state.scan();
  assert.equal(page.data.gpsUnavailable, true);
  assert.equal(page.data.problem, "");
  assert.equal(page.data.cameraActive, true);
  await state.watch();
  assert.equal(state.fixes.length, 1, "拒绝授权后不重复请求");
  state.deny = false;
  state.noStream = true;
  page.retryNearby();
  await tick();
  assert.equal(page.data.nearby.length, 1);
  assert.equal(state.listener, null);
  state.fix.latitude += .001;
  state.clock += 10000;
  await state.watch();
  assert.equal(page.data.nearby.length, 0);
  state.place();
  page.keepLocalTree();
  assert.equal(page.data.localTree, true);
  assert.ok(state.actions.every(a => a.action === "view"));
});

test("附近刷新保留预览，种植成功后按树 ID 去重，离开时丢弃迟到响应", async () => {
  const { page, state, start } = launch();
  await start({ placementId: activity.id });
  await state.scan();
  state.place();
  state.snapshot.trees.push(standalone(116));
  await state.later();
  assert.equal(page.data.phase, "placed");
  assert.equal(page.data.sapling.title, "记忆树");
  page.onNearbyTree({ detail: { treeId: tree.id, placementId: activity.id } });
  assert.equal(page.data.cursor.panel, "plant");
  const own = { ...standalone(117), author: mark, title: "记忆树", hook: null, mine: true };
  state.snapshot.trees.push(own);
  state.snapshot.planted_tree_id = own.id;
  await page.submit();
  assert.equal(page.data.plantedId, own.id);
  assert.equal(state.nearby.excludeIds[0], own.id);
  assert.ok(!page.data.nearby.some(item => item.treeId === own.id));
  page.nextTree();
  assert.equal(state.savedId, own.id);
  let release;
  state.hold = new Promise(resolve => { release = resolve; });
  const loading = state.later();
  await tick();
  page.onHide();
  release();
  await loading;
  assert.equal(state.nearby, null);
  assert.equal(state.listener, null);
  assert.equal(page.data.nearby.length, 0);
});

test("种植回执优先于迟到的附近树，停用活动后移除定位和树", async () => {
  const { page, state, start } = launch();
  await start({ placementId: activity.id });
  await state.scan();
  let release;
  state.hold = new Promise(resolve => { release = resolve; });
  const old = state.later();
  await tick();
  state.hold = null;
  state.place();
  const mine = { ...standalone(120), author: mark, title: "记忆树", mine: true };
  state.snapshot.trees.push(mine);
  state.snapshot.planted_tree_id = mine.id;
  await page.submit();
  state.snapshot.trees = [];
  release();
  await old;
  assert.equal(page.data.plantedId, mine.id);
  assert.equal(page.data.view.current.id, mine.id);
  state.list = [];
  await state.later();
  assert.equal(state.nearby, null);
  assert.equal(state.listener, null);
  assert.equal(state.watch, null);
  assert.equal(page.data.view, null);
  assert.match(page.data.problem, /已暂停/);
});

test("定位前后都必须有有效平面，模拟命中不能冒充真机", async () => {
  const { page, state, start } = launch();
  await start({ placementId: activity.id });
  await page.submit();
  assert.match(page.data.problem, /水平面/);
  assert.equal(state.fixes.length, 0);
  state.place();
  state.beforeFix = () => { state.hit = null; };
  await page.submit();
  assert.match(page.data.problem, /水平面/);
  assert.equal(page.data.retryPlant, false);
  state.beforeFix = null;
  state.place();
  state.hit.simulated = true;
  await page.submit();
  assert.match(page.data.problem, /模拟平面/);
  assert.deepEqual(state.actions.map(a => a.action), ["view"]);
});

test("AR 落点与请求键一起重试，退出相机后按服务端返回的树 ID 打开详情", async () => {
  const { page, state, start } = launch();
  await start({ placementId: activity.id });
  state.heading({ direction: 90 });
  state.place();
  state.fail = true;
  await Promise.all([page.submit(), page.submit()]);
  assert.equal(page.data.retryPlant, true);
  assert.equal(state.actions.length, 2);
  const request = state.actions[1];
  assert.equal("point_id" in request, false);
  assert.ok(Math.abs(request.ar_offset.east - 2) < 1e-8);
  assert.ok(Math.abs(request.ar_offset.north + 1) < 1e-8);
  assert.ok(request.idempotency_key);
  state.fail = false;
  page.onHide();
  assert.equal(state.heading, null);
  state.hit = null;
  state.fix.latitude += .1;
  state.snapshot.trees.push({ ...tree, id: id(444), point_id: id(444), location: GPS, mine: true, author: mark, title: "记忆树", hook: null });
  state.snapshot.server_time = new Date(Date.parse(now) + 7200000).toISOString();
  page.onShow();
  await tick();
  state.snapshot.planted_tree_id = id(444);
  await page.submit();
  assert.deepEqual(state.actions.filter(a => a.action === "plant"), [request, request]);
  assert.deepEqual(state.fixes, ["wgs84", "wgs84"]); // Camera discovery + the original planting only.
  assert.equal(page.data.retryPlant, false);
  assert.equal(page.data.cursor.panel, "tree");
  assert.equal(page.data.view.current.id, id(444));
  assert.equal(page.data.cameraActive, false);
});

test("林路入口从服务端恢复印记和历史留言。进入页面不主动发送位置", async () => {
  const { page, state, start, location } = launch();
  await start();
  assert.equal(state.actions[0].action, "view");
  assert.equal(typeof state.actions[0].participant_id, "string");
  assert.notEqual(state.actions[0].participant_id, id(99));
  assert.equal(state.fixes.length, 0);
  assert.equal(page.data.view.current.title, tree.title);
  assert.equal(page.data.view.leaves[0].content, leaf.content);
  assert.equal(page.data.view.leaves[0].media_url, "https://forest.invalid" + leaf.media_url);
  assert.equal(page.data.view.me.code, mark.code);
  const gcj = location.mapPosition(GPS);
  assert.ok(gcj.longitude > 121.504 && gcj.longitude < 121.505);
  assert.ok(gcj.latitude > 31.197 && gcj.latitude < 31.199);
  page.back();
  assert.equal(page.data.view.map.markers.length, 1);
  assert.equal(page.data.view.map.markers[0].longitude, gcj.longitude);
  assert.equal(page.data.view.sites[0].longitude, GPS.longitude);
});

test("从浏览的树切换到独立种植，仍验证精度、活动范围和限制区", async () => {
  const { page, state, start } = launch();
  Object.assign(state.list[0], { location: GPS, radius_meters: 30 });
  await start();
  page.plant();
  assert.equal(page.data.cursor.treeId, "");
  assert.equal(page.data.view.current, null);
  state.place();
  state.fix.accuracy = 35;
  await page.submit();
  assert.match(page.data.problem, /定位误差/);
  state.fix = { ...GPS, latitude: 31.20024, accuracy: 6 };
  await page.submit();
  assert.match(page.data.problem, /活动范围/);
  state.fix = { ...GPS, latitude: 31.2002, accuracy: 6 };
  await page.submit();
  assert.match(page.data.problem, /边界/);
  assert.equal(state.actions.length, 1);
  state.fix = { ...GPS, accuracy: 4 };
  state.snapshot.trees.push({ ...tree, id: id(23), point_id: id(23), location: GPS, title: "记忆树", hook: null, mine: true, author: mark });
  await page.submit();
  const plant = state.actions.at(-1);
  assert.equal(plant.action, "plant");
  assert.equal("parent_id" in plant, false);
  assert.equal("title" in plant, false);
  assert.equal("hook" in plant, false);
  assert.equal(plant.user_lng, GPS.longitude);
  assert.equal("point_id" in plant, false);
  assert.equal("ar_offset" in plant, false);
  assert.equal(page.data.view.current.id, id(23));
  assert.equal(page.data.plantedId, id(23));
  assert.equal(page.data.cameraActive, true);
  page.showPlanted();
  assert.equal(page.data.cameraActive, false);
  assert.equal(state.stopped, 1);
  assert.ok(state.fixes.every(f => f === "wgs84"));
  page.back();
  state.list[0].points.push({ ...point, id: id(24), point_id: id(24), forest: { ...point.forest, zone: "observe" } });
  await page.refresh();
  page.plant();
  state.place();
  await page.submit();
  assert.match(page.data.problem, /观察区/);
  assert.equal(state.actions.length, 3);
});

test("详情直接发送单行留言，重入只发一次，成功清空输入并留在同一棵树", async () => {
  const { page, state, start } = launch();
  await start();
  page.edit(input("text", "  你好\r\n春天\n来"));
  const confirm = { detail: { value: "  你好\r\n春天\n来了  " } };
  const reply = { ...leaf, id: id(32), author: mark, content: "你好 春天 来了", branch: null, media_type: null, media_url: null };
  state.snapshot.leaves.push(reply);
  await Promise.all([page.submit(confirm), page.submit(tap())]);
  assert.deepEqual(state.actions.map(a => a.action), ["view", "leaf"]);
  const request = state.actions.at(-1);
  assert.ok(request.idempotency_key);
  assert.deepEqual(request, {
    action: "leaf", placement_id: activity.id, participant_id: state.actions[0].participant_id,
    tree_id: tree.id, content: reply.content, idempotency_key: request.idempotency_key,
  });
  assert.equal(state.fixes.length, 0);
  assert.equal(page.data.text, "");
  assert.equal(page.data.cursor.panel, "tree");
  assert.equal(page.data.view.current.id, tree.id);
  assert.equal(page.data.view.leaves.length, 2);
  assert.ok(page.data.view.leaves.some(l => l.id === reply.id && l.content === reply.content));
  assert.equal(page.data.view.preview.leaves[0].content, reply.content);
  await page.submit();
  assert.equal(state.actions.length, 2);
});

test("空白及超过活动字数限制的留言不提交，刚好达到上限可以发送", async () => {
  const { page, state, start } = launch();
  state.list[0].config.maxLength = 4;
  await start();
  for (const value of ["", "  \t\r\n ", "一二三四五"]) {
    page.edit(input("text", value));
    await page.submit();
    assert.equal(state.actions.length, 1);
  }
  page.edit(input("text", "春暖花开"));
  await page.submit();
  assert.equal(state.actions.at(-1).content, "春暖花开");
});

test("历史图片和语音仍可查看，定时信保持密封，离开详情停止播放", async () => {
  const { page, state, start } = launch();
  const audio = { ...leaf, id: id(51), branch: "晚风", media_type: "audio", media_url: "/api/miniapp/forest/media/" + id(51) };
  const sealed = { ...leaf, id: id(52), content: null, branch: null, media_url: null, media_type: null,
    open_at: new Date(Date.parse(now) + 3600000).toISOString() };
  state.snapshot.leaves.push(audio, sealed);
  await start();
  const entries = page.data.view.leaves;
  assert.equal(entries.length, 3);
  const letter = entries.find(l => l.id === sealed.id);
  assert.equal(letter.sealed, true);
  assert.equal(letter.content, null);
  assert.equal(letter.media_url, null);
  page.preview(tap({ src: entries.find(l => l.id === leaf.id).media_url }));
  assert.equal(state.image, "https://forest.invalid" + leaf.media_url);
  await page.audio(tap({ src: entries.find(l => l.id === audio.id).media_url }));
  assert.equal(state.audio, "https://forest.invalid" + audio.media_url);
  page.back();
  assert.equal(state.audio, null);
  assert.deepEqual(state.actions.map(a => a.action), ["view"]);
});

test("我的林子去重访问过的团队，能改印记、点亮在场和邀请照料", async () => {
  const { page, state, start } = launch();
  Object.assign(state.snapshot.trees[0], { mine: true, author: mark });
  await start({ tab: "mine" });
  assert.equal(state.orgs.length, 2);
  assert.equal(page.data.view.people[0].code, other.code);
  assert.equal(page.data.view.items.length, 1);
  page.profile();
  page.edit(input("code", "月光"));
  await page.submit();
  assert.equal(state.actions.at(-1).code, "月光");
  page.openTree(tap({ id: tree.id }));
  assert.equal(page.data.view.partnerOptions[0].id, other.id);
  await page.quick(tap({ action: "invite", id: other.id }));
  assert.equal(state.actions.at(-1).person_id, other.id);
  await page.quick(tap({ action: "presence" }));
  assert.equal(state.actions.at(-1).accuracy, 5);
});

test("点位只读与归档、活动停用、过期响应均不能恢复原内容", async () => {
  const { page, state, start } = launch();
  state.list[0].points[0].forest.zone = "observe";
  await start();
  assert.equal(page.data.view.current.readOnly, true);
  page.edit(input("text", "观察区禁止留言"));
  await page.submit();
  assert.deepEqual(state.actions.map(a => a.action), ["view"]);
  state.list[0].points[0].forest.zone = "forbid";
  await page.refresh();
  assert.equal(page.data.view.current, null);
  assert.equal(page.data.view.items.length, 0);
  state.list = [];
  await page.refresh();
  assert.equal(page.data.view, null);
  state.list = [activity];
  let release;
  state.hold = new Promise(r => { release = r; });
  const refresh = page.refresh();
  await tick();
  page.onUnload();
  release();
  await refresh;
  assert.equal(page.data.view, null);
  assert.equal(state.timer, null);
});

test("旧点位距手机很远不影响平面种植，点击地图筛选不会覆盖实际落点", async () => {
  const { page, state, start } = launch();
  state.list[0].points[0].latitude += .05;
  await start({ tab: "discover" });
  page.marker({ detail: { markerId: 1 } });
  assert.equal(page.data.cursor.pointId, point.id);
  page.plant();
  state.place();
  state.heading({ direction: 0 });
  state.fail = true;
  await page.submit();
  const body = state.actions.at(-1);
  assert.equal(body.action, "plant");
  assert.equal(body.species, "memory");
  assert.equal("point_id" in body, false);
  assert.equal(body.ar_offset.north, 2);
});

test("AR 直达树详情时只清除该树的未读，浏览列表和离开详情后不自动清除", async () => {
  const { page, state, start } = launch();
  Object.assign(state.snapshot.trees[0], { mine: true, author: mark, unread: 1 });
  state.snapshot.trees.push({ ...state.snapshot.trees[0], id: id(42), unread: 5 });
  await start();
  assert.deepEqual(state.actions.map(a => a.action), ["view", "read"]);
  assert.equal(state.actions[1].tree_id, tree.id);
  assert.equal(page.data.loading, false);
  assert.equal(page.data.busy, false);
  assert.equal(state.fixes.length, 0);
  page.back();
  await page.refresh();
  assert.deepEqual(state.actions.map(a => a.action), ["view", "read", "view"]);
});

test("无关树的留言不计入我的未读，未开封的信不能用于共管邀请", async () => {
  const { page, state, start } = launch();
  state.snapshot.trees[0].unread = 10;
  await start({ tab: "mine" });
  assert.equal(page.data.view.unread, 0);
  Object.assign(state.snapshot.trees[0], { mine: true, author: mark });
  Object.assign(state.snapshot.leaves[0], { content: null, open_at: new Date(Date.now() + 100000).toISOString() });
  await page.refresh();
  assert.equal(page.data.view.unread, 10);
  page.openTree(tap({ id: tree.id }));
  await tick();
  assert.equal(page.data.view.partnerOptions.length, 0);
  assert.equal(state.actions.at(-1).action, "read");
});

test("刷新保留输入，换树或换活动会清理留言草稿和旧快照", async () => {
  const { page, state, start } = launch();
  state.list.push({ ...activity, name: "另一条林路", id: id(9) });
  state.snapshot.trees.push(standalone(77));
  await start();
  page.edit(input("text", "春日"));
  await page.refresh();
  assert.equal(page.data.text, "春日");
  page.openTree(tap({ id: id(77) }));
  assert.equal(page.data.text, "");
  page.edit(input("text", "夏夜"));
  await page.submit();
  assert.equal(state.actions.at(-1).tree_id, id(77));
  assert.equal(state.actions.at(-1).content, "夏夜");
  page.edit(input("text", "秋风"));
  page.back();
  state.snapshot.trees = [];
  state.snapshot.leaves = [];
  await page.chooseActivity(input("", 1));
  assert.equal(state.actions.at(-1).placement_id, id(9));
  assert.equal(page.data.view.treeCount, 0);
  assert.equal(page.data.cursor.treeId, "");
  assert.equal(page.data.text, "");
});

test("留言提交时离开页面，迟到回执不能清空草稿，重新提交沿用原请求", async () => {
  const { page, state, start } = launch();
  await start();
  page.edit(input("text", "路过此地"));
  let release;
  state.hold = new Promise(resolve => { release = resolve; });
  const delayed = page.submit();
  await tick();
  const request = state.actions.at(-1);
  assert.equal(request.action, "leaf");
  page.onHide();
  release();
  await delayed;
  assert.equal(page.data.text, "路过此地");
  state.snapshot.trees[0].unread = 1;
  page.onShow();
  await tick();
  assert.deepEqual(state.actions.map(a => a.action), ["view", "leaf", "view"]);
  await page.submit();
  assert.deepEqual(state.actions.filter(a => a.action === "leaf"), [request, request]);
  assert.equal(page.data.text, "");
});

test("受限范围留言和浇水重新取位置，网络失败后保留草稿并复用完整请求重试", async () => {
  const { page, state, start } = launch();
  Object.assign(state.list[0], { location: GPS, radius_meters: 200 });
  Object.assign(state.snapshot.trees[0], { mine: true, author: mark });
  await start();
  await page.quick(tap({action:"water"}));
  assert.equal(state.actions.at(-1).user_lat, GPS.latitude);
  state.fix.latitude += 0.0001;
  page.edit(input("text", "你好"));
  state.fail = true;
  await Promise.all([page.submit(), page.submit()]);
  assert.deepEqual(state.actions.map(a => a.action), ["view", "water", "leaf"]);
  const request = state.actions.at(-1);
  assert.equal(request.user_lat, state.fix.latitude);
  assert.equal(request.user_lng, state.fix.longitude);
  assert.equal(request.accuracy, state.fix.accuracy);
  assert.ok(request.idempotency_key);
  assert.equal(page.data.text, "你好");
  state.fix.latitude += 0.001;
  state.fail = false;
  await page.submit();
  assert.deepEqual(state.actions.filter(a => a.action === "leaf"), [request, request]);
  assert.equal(state.fixes.length, 2);
  assert.equal(page.data.text, "");
});

test("种下后留在相机里就能留第一句话，发出后仍在相机中，再种一棵从头开始", async () => {
  const { page, state, start } = launch();
  await start({ placementId: activity.id });
  await state.scan();
  state.place();
  const mine = { ...standalone(501), author: mark, mine: true };
  state.snapshot.trees.push(mine);
  state.snapshot.planted_tree_id = mine.id;
  await page.submit();
  assert.equal(page.data.greeted, false);
  await page.submit();
  assert.match(page.data.problem, /写一句话/);
  page.edit(input("text", "你好，路过的人"));
  state.snapshot.leaves.push({ ...leaf, id: id(502), tree_id: mine.id, author: mark, content: "你好，路过的人", media_url: null });
  await page.submit();
  const sent = state.actions.at(-1);
  assert.deepEqual([sent.action, sent.tree_id, sent.content], ["leaf", mine.id, "你好，路过的人"]);
  assert.equal(page.data.greeted, true);
  assert.equal(page.data.cameraActive, true);
  assert.equal(page.data.cursor.panel, "plant");
  assert.ok(state.nearby.snapshot.leaves.some(l => l.id === id(502)), "相机里的树立即带上这句话");
  page.nextTree();
  assert.equal(page.data.greeted, false);
  assert.equal(page.data.text, "");
});

test("列表直接显示最新一句话，未到期的信不会露出，没有留言的树也能分辨", async () => {
  const { page, state, start } = launch();
  const at = seconds => new Date(Date.parse(now) + seconds * 1000).toISOString();
  state.snapshot.trees.push(standalone(511));
  state.snapshot.leaves.push(
    { ...leaf, id: id(512), author: mark, content: "刚刚的话", created_at: at(-5), media_url: null },
    { ...leaf, id: id(513), content: null, created_at: at(-1), open_at: at(3600), media_url: null });
  state.snapshot.leaves[0].created_at = at(-60);
  await start({ tab: "discover" });
  const rows = new Map(page.data.view.items.map(item => [item.id, item.latest]));
  assert.equal(rows.get(tree.id).content, "刚刚的话");
  assert.equal(rows.get(tree.id).author.code, mark.code);
  assert.equal(rows.get(id(511)), null);
});

test("开场白与回复只填入输入框，由本人发送，只有称呼没有内容时不发送", async () => {
  const { page, state, start } = launch();
  await start();
  assert.ok(page.data.view.openers.length);
  page.suggest(tap({ text: page.data.view.openers[0] }));
  assert.equal(page.data.text, page.data.view.openers[0]);
  assert.equal(state.actions.length, 1);
  page.reply(tap({ code: other.code }));
  assert.equal(page.data.text, "@栀子 ");
  assert.equal(page.data.typing, true);
  await page.submit();
  assert.equal(state.actions.length, 1);
  page.edit(input("text", "@栀子 我也在"));
  state.snapshot.leaves.push({ ...leaf, id: id(521), author: mark, content: "@栀子 我也在", media_url: null });
  await page.submit();
  assert.equal(state.actions.at(-1).content, "@栀子 我也在");
  assert.equal(page.data.view.openers.length, 0, "说过话之后不再给出开场白");
});

test("只能撤回自己的话，移除自己树上的留言，举报别人，取消时不提交", async () => {
  const { page, state, start } = launch();
  const own = { ...leaf, id: id(531), author: mark, content: "写错了", media_url: null };
  state.snapshot.leaves.push(own);
  await start();
  await page.manageEntry(tap({ id: own.id }));
  assert.deepEqual([...state.menu], ["撤回这条留言"]);
  assert.equal(state.actions.length, 1);
  await page.manageEntry(tap({ id: leaf.id }));
  assert.deepEqual([...state.menu], ["举报这条留言"]);
  await page.manageEntry(tap({ id: id(999) }));
  state.choice = "撤回这条留言";
  state.snapshot.leaves.pop();
  await page.manageEntry(tap({ id: own.id }));
  assert.deepEqual([state.actions.at(-1).action, state.actions.at(-1).entry_id], ["remove", own.id]);
  assert.equal(page.data.view.current.id, tree.id);
  state.choice = "举报这棵树";
  state.snapshot.trees = [];
  await page.manageEntry(tap({ id: tree.id }));
  assert.equal(state.actions.at(-1).action, "report");
  assert.equal(page.data.cursor.panel, "browse");
  assert.equal(page.data.problem, "", "主动移除后不提示树无法访问");

  const mine = launch();
  Object.assign(mine.state.snapshot.trees[0], { mine: true, author: mark });
  await mine.start();
  await mine.page.manageEntry(tap({ id: leaf.id }));
  assert.deepEqual([...mine.state.menu], ["从我的树上移除", "举报这条留言"]);
  await mine.page.manageEntry(tap({ id: tree.id }));
  assert.deepEqual([...mine.state.menu], ["移除这棵树"]);
});

test("分享直达同一棵树，卡片不带别人的留言；在场名单忽略无效印记", async () => {
  const { page, state, start } = launch();
  assert.equal(page.onShareAppMessage().path, "/pages/forest/forest");
  state.snapshot.here = [{ ...other, present: true }, { id: 1 }];
  await start();
  const card = page.onShareAppMessage();
  for (const part of [activity.id, activity.workspace_id, id(10), "treeId=" + tree.id]) assert.ok(card.path.includes(part));
  assert.ok(!card.title.includes(leaf.content));
  assert.deepEqual(Array.from(page.data.view.here, m => m.code), [other.code]);
  page.back();
  assert.doesNotMatch(page.onShareAppMessage().path, /treeId/);
});

test("首次定位偏差大时多取几次并采用最准的一次", async () => {
  const { page, state, start } = launch();
  await start({ placementId: activity.id });
  state.place();
  const readings = [60, 28, 9];
  state.beforeFix = () => { state.fix = { ...GPS, accuracy: readings.shift() ?? 80 }; };
  state.fixes.length = 0;
  await page.submit();
  assert.equal(state.actions.at(-1).action, "plant");
  assert.equal(state.actions.at(-1).accuracy, 9);
  assert.equal(state.fixes.length, 3);
});

test("参与过的林路才统计新动态，暂停或断网的林路不影响其他结果", async () => {
  const { page, state, start, visits } = launch();
  assert.equal(await visits.countForestNews(), 0);
  assert.equal(state.actions.length, 0, "没有参与过时不发请求");
  await start();
  assert.deepEqual(state.storage["forest:visits:v1"], undefined, "只浏览不记录");
  await page.quick(tap({ action: "water" }));
  assert.deepEqual([...state.storage["forest:visits:v1"]], [activity.id]);
  Object.assign(state.snapshot.trees[0], { watered: true, unread: 3 });
  state.snapshot.trees.push({ ...standalone(541), unread: 9 });
  assert.equal(await visits.countForestNews(), 3);
  state.fail = true;
  assert.equal(await visits.countForestNews(), 0);
});

test("林路暂停时可直接选择另一条，断网只显示能看懂的说明", async () => {
  const { page, state, start } = launch();
  await start();
  state.list = [{ ...state.list[0], id: id(9), activity_id: id(9), name: "另一条林路" }];
  await page.refresh();
  assert.match(page.data.problem, /已暂停/);
  assert.equal(page.data.needsPermission, false);
  assert.deepEqual(page.data.names.length, 1);
  await page.chooseActivity(tap({ index: 0 }));
  assert.equal(state.actions.at(-1).placement_id, id(9));
  assert.ok(page.data.view);
  assert.equal(page.data.problem, "");
  page.showProblem(new TypeError("undefined is not an object"));
  assert.equal(page.data.problem, "请求失败，请稍后重试。");
  state.deny = true;
  await page.locate();
  assert.equal(page.data.needsPermission, true);
});
