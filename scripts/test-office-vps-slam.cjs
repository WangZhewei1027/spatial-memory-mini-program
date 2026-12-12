const { test } = require("node:test");
const assert = require("node:assert/strict");
const { THREE } = require("../miniprogram/lib/three-runtime/runtime");
const { alignTableCube, captureQueryCamera } = require("../miniprogram/utils/office-vps-slam");

const identity = new THREE.Matrix4().toArray();
const mapOrigin = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]];
const table = { base_center: [1, 2, 4], x_axis: [1, 0, 0], up: [0, -1, 0],
  meters_per_unit: 0.5, side_map_units: 0.4 };
const point = (matrix, x, y, z) => new THREE.Vector3(x, y, z)
  .applyMatrix4(new THREE.Matrix4().fromArray(matrix)).toArray();

function close(actual, expected) {
  assert.equal(actual.length, expected.length);
  expected.forEach((value, i) => assert.ok(Math.abs(actual[i] - value) < 1e-6,
    `coordinate ${i}: ${actual[i]} differs from ${value}`));
}

test("a translated, rotated COLMAP camera places the bottom of the metric cube on the table", () => {
  // In this map camera-forward is map +X and camera-right is map -Z.
  const pose = [[0, 0, 1, 6], [0, 1, 0, 4], [-1, 0, 0, 1]];
  const capture = new THREE.Matrix4().makeTranslation(0.2, 1.4, 0.1).toArray();
  const model = alignTableCube({ ...table, base_center: [10, 5, 0], x_axis: [0, 0, -1] }, pose, capture);
  close(point(model, 0, -0.5, 0), [0.7, 0.9, -1.9]);
  close(point(model, 0, 0.5, 0), [0.7, 1.1, -1.9]);
  close(point(model, 0.5, 0, 0), [0.8, 1.0, -1.9]);
  close(point(model, 0, 0, 0.5), [0.7, 1.0, -1.8]);
  close(capture.slice(12, 15), [0.2, 1.4, 0.1]);
});

test("a delayed fix, SLAM-only translation and a second fix after a 90-degree turn agree in world space", () => {
  const fixed = alignTableCube(table, mapOrigin, identity);
  const moved = new THREE.Matrix4().makeTranslation(0.4, 0, 0);
  const center = new THREE.Vector3().fromArray(fixed, 12);
  close(center.toArray(), [0.5, -0.9, -2]);
  // With no VPS reply, the renderer retains the model and applies the current native view.
  close(center.clone().applyMatrix4(moved.invert()).toArray(), [0.1, -0.9, -2]);
  const turned = new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(1, 0, 0).toArray();
  const second = alignTableCube(table, [[0, 0, -1, 2], [0, 1, 0, 0], [1, 0, 0, 0]], turned);
  close(second, fixed);
});

// Project independent world points through VK's native matrix, then through
// the calibrated COLMAP camera. Pixel coordinates must coincide after the
// viewport is cropped by VK, scaled by blitFramebuffer, and flipped to top-left.
test("viewport intrinsics and capture pose reproduce off-center GL pixels across portrait and landscape", () => {
  const camera = new THREE.Matrix4().makeRotationY(0.33).setPosition(1, 2, 3);
  for (const roll of [0, Math.PI / 2, -Math.PI / 2, Math.PI, 0.35]) {
    const c = Math.cos(roll), s = Math.sin(roll);
    const projection = new THREE.Matrix4().set(
      1.5*c, 1.5*s, 0.2, 0, -2.1*s, 2.1*c, -0.17, 0, 0, 0, -1.01, -0.02, 0, 0, -1, 0,
    );
    for (const [width, height] of [[360, 640], [640, 359]]) {
      const capture = captureQueryCamera(camera.elements, projection.elements, width, height);
      const { fx, fy, cx, cy } = capture.intrinsics;
      close([fx, fy, cx, cy], [0.75*width, 1.05*height, 0.4*width, 0.415*height]);
      const queryFromWorld = new THREE.Matrix4().fromArray(capture.worldFromCamera).invert();
      for (const xyz of [[0.13, -0.49, -1], [-0.6, 0.28, -3], [0, 0, -1.5]]) {
        const vk = new THREE.Vector3(...xyz);
        const screen = vk.clone().applyMatrix4(projection);
        const q = vk.applyMatrix4(camera).applyMatrix4(queryFromWorld);
        close([cx + fx*q.x / -q.z, cy - fy*q.y / -q.z],
          [(screen.x + 1)*width/2, (1 - screen.y)*height/2]);
      }
    }
  }
});

test("rejects missing metrics, parallel anchor axes, broken poses, mirrored and sheared cameras", () => {
  for (const change of [{ meters_per_unit: 0 }, { side_map_units: Infinity }, { up: [1, 0, 0] },
    { base_center: [1, NaN, 3] }]) {
    assert.equal(alignTableCube({ ...table, ...change }, mapOrigin, identity), null);
  }
  assert.equal(alignTableCube(table, [[1,0,0,0], [0,1,0,0], [0,0,-1,0]], identity), null);
  assert.equal(alignTableCube(table, mapOrigin, []), null);
  const nativeProjection = new THREE.PerspectiveCamera(65, 1, 0.01, 100).projectionMatrix.elements;
  const copied = captureQueryCamera(identity, nativeProjection, 320, 480);
  assert.notStrictEqual(copied.worldFromCamera, identity);
  for (const [index, value] of [[4, 0.2], [0, -1], [15, 1]]) {
    const invalid = nativeProjection.slice();
    invalid[index] = value;
    assert.equal(captureQueryCamera(identity, invalid, 320, 480), null);
  }
  assert.equal(captureQueryCamera(identity, nativeProjection, 320, 0), null);
});
