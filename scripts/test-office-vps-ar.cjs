const assert = require('node:assert/strict');
const { test } = require('node:test');
const { THREE } = require('../miniprogram/lib/three-runtime/runtime');

let definition;
global.Component = component => { definition = component; };
require('../miniprogram/components/office-vps-ar');
delete global.Component;

function component() {
  const instance = { ...definition.methods, events: [], triggerEvent(type, detail) { this.events.push({ type, detail }); } };
  definition.lifetimes.attached.call(instance);
  return instance;
}

test('samples on demand and retains the pose of the actual GPU image while the phone moves', () => {
  const ar = component();
  const camera = new THREE.PerspectiveCamera(50, .6, .01, 300);
  camera.position.set(2, 3, 4);
  camera.updateMatrixWorld();
  ar._runtime = { camera, canvas: { width: 700, height: 1080 }, dispose() {} };
  let submissions = 0;
  let ready = false;
  ar._reader = { width: 415, height: 640, cancel() {}, dispose() {},
    begin() { submissions++; return null; }, poll() { return ready ? new ArrayBuffer(16) : null; } };
  let delivered;
  assert.equal(ar.requestFrame(frame => { delivered = frame; }), false);
  ar._stateChanged('trackingready');
  ar._captureViewport();
  assert.equal(submissions, 0);
  assert.equal(ar.requestFrame(frame => { delivered = frame; }), true);
  ar._captureViewport();
  assert.equal(submissions, 1);
  assert.equal(ar.requestFrame(() => {}), false);
  camera.position.set(8, 9, 10);
  camera.updateMatrixWorld();
  ar._captureViewport();
  assert.equal(delivered, undefined);
  ready = true;
  ar._captureViewport();
  assert.deepEqual(delivered.worldFromCamera.slice(12, 15), [2, 3, 4]);
  assert.deepEqual(delivered.projectionMatrix, camera.projectionMatrix.toArray());
  assert.equal(delivered.width, 415);
  assert.equal(submissions, 1);

  assert.equal(ar.requestFrame(() => assert.fail('stale GPU frame delivered after SLAM loss')), true);
  ar._captureViewport();
  ar._stateChanged('tracking');
  ar._captureViewport();
  ar.stop();
  ar.stop();
  assert.equal(ar.requestFrame(() => {}), false);
});

test('cube is a single world-space mesh with metric size and a fixed bottom during uncorrected frames', () => {
  const ar = component(), nodes = [];
  ar._layer = { active: true, mount(node) { nodes.push(node); return true; } };
  ar._stateChanged('trackingready');
  const matrix = new THREE.Matrix4().makeScale(.2, .2, .2).setPosition(2, .85, -3);
  assert.equal(ar.setCubeMatrix(matrix.toArray()), true);
  const cube = nodes[0];
  assert.equal(cube.material.vertexColors, true);
  assert.equal(cube.visible, true);
  const min = new THREE.Box3().setFromObject(cube).min;
  assert.ok(Math.abs(min.y - .75) < 1e-8);
  for (let i = 0; i < 60; i++) ar._captureViewport();
  assert.deepEqual(cube.matrix.toArray(), matrix.toArray());
  assert.equal(nodes.length, 1);
  ar.clearCube();
  assert.equal(cube.visible, false);
  assert.equal(ar.setCubeMatrix(matrix.toArray()), true);
  assert.equal(nodes.length, 1);
  cube.geometry.dispose();
  cube.material.dispose();
});

test('brief unavailable frame keeps the cube and request, while native loss or a sustained gap starts a new alignment', t => {
  t.mock.timers.enable({ apis: ['Date', 'setInterval'], now: 1000 });
  const ar = component();
  let tracking = true, cancelled = 0;
  ar._runtime = { session: { isTracking: () => tracking }, dispose() {} };
  ar._reader = { cancel() { cancelled++; }, dispose() {} };
  ar._cube = { visible: true };
  ar._stateChanged('trackingready');
  const capture = ar._capture = { callback() {} };
  ar._stateChanged('tracking');
  t.mock.timers.tick(160);
  ar._stateChanged('trackingrestored');
  t.mock.timers.tick(500);
  assert.equal(ar._cube.visible, true);
  assert.equal(ar._capture, capture);
  assert.equal(cancelled, 0);
  assert.deepEqual(ar.events.map(e => e.detail.tracking), [true]);

  // A native loss can occur while the runtime is already missing frames and does not re-emit "tracking".
  ar._stateChanged('tracking');
  tracking = false;
  t.mock.timers.tick(80);
  assert.equal(ar._capture, null);
  assert.equal(ar._cube.visible, false);
  assert.equal(cancelled, 1);
  tracking = true;
  ar._stateChanged('trackingrestored');
  assert.equal(ar._cube.visible, false);
  ar._cube.visible = true; // An independently re-localized anchor.
  ar._stateChanged('tracking');
  t.mock.timers.tick(400);
  assert.equal(cancelled, 2);
  assert.equal(ar._tracking, false);
  ar._stateChanged('trackingrestored');
  assert.equal(ar._cube.visible, false);
  tracking = false;
  ar._stateChanged('tracking');
  assert.equal(ar._tracking, false);
  assert.equal(cancelled, 3);

  tracking = true;
  ar._stateChanged('trackingrestored');
  ar._stateChanged('tracking');
  ar.stop();
  t.mock.timers.tick(800);
  assert.equal(cancelled, 3);
});
