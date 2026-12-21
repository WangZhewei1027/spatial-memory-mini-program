const { test } = require("node:test");
const assert = require("node:assert/strict");
const { buildSync } = require("esbuild");
const path = require("node:path");

function load(name) {
  const compiled = buildSync({ entryPoints: [path.join(__dirname, "../miniprogram/utils/", name + ".ts")],
    format: "cjs", bundle: true, write: false });
  const module = { exports: {} };
  new Function("module", compiled.outputFiles[0].text)(module);
  return module.exports;
}

const { forestOffset, forestDisplacement } = load("forest-location");
const { parseSnapshot } = load("forest-state");
const point = { latitude: 31.2, longitude: 121.5 };
const fix = { ...point, accuracy: 3 };
const hit = { forward: 2, right: 1, distance: 2.5 };
const close = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, a + " ≠ " + b);

test("水平命中方向以设备罗盘为准，返回值相对于指定的 WGS84 原点", () => {
  for (const [heading, east, north] of [[0, 1, 2], [90, 2, -1], [180, -1, -2], [270, -2, 1], [360, 1, 2]]) {
    const offset = forestOffset(fix, point, hit, heading);
    close(offset.east, east);
    close(offset.north, north);
  }
  const moved = { ...fix, latitude: fix.latitude + 0.0001, longitude: fix.longitude - 0.0001 };
  const angled = forestOffset(moved, point, hit, 45);
  const delta = 6371000 * 0.0001 * Math.PI / 180;
  close(angled.east, -delta * Math.cos(point.latitude * Math.PI / 180) + 3 / Math.sqrt(2));
  close(angled.north, delta + 1 / Math.sqrt(2));
  const crossed = forestDisplacement({ latitude: 0, longitude: 179.99995 }, { latitude: 0, longitude: -179.99995 });
  close(crossed.east, delta);
  close(crossed.north, 0);
});

test("罗盘、位置或命中不可用时不生成伪造的地理偏移", () => {
  for (const heading of [null, undefined, NaN, Infinity, -1, 361]) {
    assert.equal(forestOffset(fix, point, hit, heading), undefined);
  }
  for (const invalid of [null, { ...hit, distance: .1 }, { ...hit, distance: 8.1 }, { ...hit, forward: NaN },
    { ...hit, right: Infinity }, { ...hit, right: 5 }]) {
    assert.equal(forestOffset(fix, point, invalid, 0), undefined);
  }
  assert.equal(forestOffset({ ...fix, accuracy: 0 }, point, hit, 0), undefined);
  assert.equal(forestOffset(fix, { ...point, latitude: 90 }, hit, 0), undefined);
});

test("历史快照兼容空偏移，异常坐标不能进入 AR 渲染", () => {
  const me = { id: "a", code: "小叶", color: "jade", shape: "oval" };
  const now = new Date().toISOString();
  const snapshot = offset => ({ server_time: now, me, leaves: [], notices: [], proposals: [],
    trees: [{ id: "t", title: "问候", species: "dialogue", author: me, growth: 0, leaf_count: 0, unread: 0,
      created_at: now, last_active_at: now, ar_offset: offset }] });
  for (const offset of [undefined, null, { east: 0, north: 0 }, { east: -3, north: 5 }]) {
    assert.deepEqual(parseSnapshot(snapshot(offset)).trees[0].ar_offset, offset);
  }
  for (const offset of [{ east: "3", north: 4 }, { east: NaN, north: 0 }, { east: 100, north: 100 }]) {
    assert.throws(() => parseSnapshot(snapshot(offset)), /林路数据有误/);
  }
});
