const { THREE } = require("../../lib/three-runtime/runtime");
const { validMatrix } = require("../../lib/three-runtime/vk-renderer");
const { registerNearbyForest } = require("../xr-start/render-modules/forest");
const { createTree, disposeForestNode } = require("../xr-start/render-modules/forest-tree");
const { simulatedFloor, simulatedHit } = require("./simulator");

const RANGE = 8;
const SAVED_LIMIT = 6;
const UP = new THREE.Vector3(0, 1, 0);

// Give the trunk a contact shadow after the placement marker disappears.
// A single small texture avoids a shadow map and extra light passes.
function contactShadow(normal) {
  const size = 32, pixels = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    const r = Math.hypot(i % size - 15.5, Math.floor(i / size) - 15.5) / 16;
    pixels[i * 4 + 3] = 140 * Math.max(0, 1 - r) ** 2;
  }
  const map = new THREE.DataTexture(pixels, size, size);
  map.magFilter = THREE.LinearFilter;
  map.needsUpdate = true;
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(.8, .8).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
  shadow.quaternion.setFromUnitVectors(UP, normal);
  shadow.raycast = () => {};
  return shadow;
}

// The first hit fixes the scale even if the user moves while a reply arrives.
function placeSapling(node, hit) {
  node.position.copy(hit.point);
  node.scale.setScalar(Math.min(1, hit.distance / 4.8));
}

function createMarker() {
  const marker = new THREE.Group();
  marker.name = "planting-spot";
  marker.visible = false;
  function band(inner, outer, color, opacity) {
    const mesh = new THREE.Mesh(
      new THREE.RingGeometry(inner, outer, 64).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color, opacity, transparent: true, depthWrite: false, side: THREE.DoubleSide }),
    );
    mesh.renderOrder = marker.children.length;
    marker.add(mesh);
  }
  band(0, .20, 0x0b402e, .36);
  band(.162, .183, 0x90ffbb, 1);
  band(.146, .150, 0xffffff, .94);
  band(0, .021, 0xffffff, 1);
  return marker;
}

// A native hit is column-major, with +Y normal to the surface. Place roots
// exactly at its translation. Only the marker tilts on gently sloping ground.
function horizontalHit(hits, camera) {
  for (const hit of hits) {
    const m = hit?.transform;
    if (!validMatrix(m) || Math.abs(m[15] - 1) > .001 || Math.hypot(m[3], m[7], m[11]) > .001) continue;
    const transform = new THREE.Matrix4().fromArray(m);
    const normal = new THREE.Vector3().setFromMatrixColumn(transform, 1).normalize();
    if (normal.y < Math.cos(Math.PI / 12)) continue;
    // VK can include scale. Test handedness and orthogonality on unit axes
    // so a scaled plane passes, while a collapsed, sheared or mirrored one fails.
    const xAxis = new THREE.Vector3().setFromMatrixColumn(transform, 0).normalize();
    const zAxis = new THREE.Vector3().setFromMatrixColumn(transform, 2).normalize();
    if (!(xAxis.cross(normal).dot(zAxis) > .9999)) continue;
    const point = new THREE.Vector3().setFromMatrixPosition(transform);
    const distance = point.distanceTo(camera.position);
    if (distance < .15 || distance > RANGE || point.y > camera.position.y + .05) continue;
    if (point.clone().applyMatrix4(camera.matrixWorldInverse).z >= 0) continue;
    return { point, normal, distance };
  }
  return null;
}

// Compass heading belongs to the phone at submission, not the initial tap.
// Project the fixed world position onto the current camera's horizontal axes.
function placementOffset(point, camera) {
  const delta = point.clone().sub(camera.position);
  const distance = delta.length();
  if (!Number.isFinite(distance) || distance < .15 || distance > RANGE) return null;
  const forward = camera.getWorldDirection(new THREE.Vector3());
  forward.y = 0;
  // When looking straight down, the top edge of the screen points forward.
  if (forward.lengthSq() < .0001) {
    forward.setFromMatrixColumn(camera.matrixWorld, 1);
    forward.y = 0;
  }
  forward.normalize();
  return { right: delta.z * forward.x - delta.x * forward.z, forward: delta.dot(forward), distance };
}

class PlantingPlane {
  constructor(runtime, status) {
    this.runtime = runtime;
    this.status = status;
    this.layer = runtime.layers.register({
      id: "planting", lit: false, space: "world",
      onResume: () => {
        if (runtime.simulatedCamera) this.layer.mount(simulatedFloor(runtime.camera));
      },
      onFrame: ({ now }) => this.frame(now),
      onReset: () => {
        this.locked = this.preview = this.marker = this.plantedId = null;
        this.fix = this.heading = null;
        this.saved = [];
        this.nextScan = this.nextBuild = 0;
      },
    });
    if (!runtime.simulatedCamera) {
      this.nearby = registerNearbyForest({
        layers: runtime.layers, getLocation: () => this.fix, getHeading: () => this.heading,
        placeAtHit(node, hit) {
          placeSapling(node, hit);
          node.add(contactShadow(hit.normal));
        },
      });
    }
  }
  setNearby(payload) {
    if (!this.nearby?.layer.active) return [];
    this.fix = payload?.fix ?? null;
    this.heading = payload?.heading ?? null;
    if (!payload) return this.nearby.update(null);
    // Once the server acknowledges a planting the snapshot owns its model,
    // messages and visibility. The session retains only the exact SLAM hit.
    const anchors = new Map();
    for (const tree of this.saved) if (tree.plantedId) anchors.set(tree.plantedId, tree.hit);
    if (this.locked && payload.excludeIds?.length === 1) {
      this.plantedId = payload.excludeIds[0];
      anchors.set(this.plantedId, this.locked);
      if (this.preview) this.layer.remove(this.preview.node);
      this.preview = null;
    }
    return this.nearby.update(payload, anchors);
  }
  tracked() {
    const { session, tracking, validFrameAt } = this.runtime;
    return this.layer.active && tracking && (this.runtime.simulatedCamera || session.isTracking()) && Date.now() - validFrameAt < 400;
  }
  update(draft, committed) {
    this.committed = committed;
    if (!draft && !committed) {
      this.draft = null;
      if (this.locked) this.reset();
      return;
    }
    if (!draft) return;
    const author = draft.author || { code: "林路", shape: "oval", color: "jade" };
    const title = draft.title?.trim() || "小树苗";
    const key = JSON.stringify([draft.id, draft.species, title, author.code, author.shape, author.color, author.present]);
    if (key === this.draft?.key) return;
    this.draft = { ...draft, key, author, title, id: draft.id || "preview", growth: draft.growth || 0 };
  }
  reset() {
    if (this.committed) return;
    if (this.preview) this.layer.remove(this.preview.node);
    this.clearSpot();
  }
  nextTree(plantedId) {
    if (!this.committed || !this.locked) return;
    if (plantedId) {
      if (this.preview) this.layer.remove(this.preview.node);
      this.saved.push({ plantedId, hit: this.locked });
    } else {
      // Local-only trees never receive messages from the server.
      this.drawPreview(Date.now());
      this.saved.push(this.preview);
    }
    if (this.saved.length > SAVED_LIMIT) {
      const evicted = this.saved.shift();
      if (evicted.node) this.layer.remove(evicted.node);
    }
    this.clearSpot();
  }
  clearSpot() {
    this.locked = this.preview = this.plantedId = null;
    if (this.marker) this.marker.visible = false;
    this.nextScan = this.nextBuild = 0;
    this.status("scanning");
  }
  scan(x, y) {
    if (!this.tracked() || !(x >= 0 && x <= 1 && y >= 0 && y <= 1)) return null;
    if (this.runtime.simulatedCamera) return simulatedHit(this.runtime.camera, x, y, RANGE);
    return horizontalHit(this.runtime.session.hitTest(x, y), this.runtime.camera);
  }
  occupied(hit) {
    // Keep two trunks from sharing a root. On a tabletop the trees are
    // smaller, so allow proportionally closer taps.
    if (!hit) return false;
    const close = node => hit.point.distanceTo(node.position) < .15 * node.scale.x;
    return this.saved.some(tree => tree.node && close(tree.node)) ||
      this.nearby?.pickables().some(node => close(node) && this.saved.some(tree => tree.plantedId === node.userData.forest.treeId));
  }
  place(x, y) {
    if (!this.draft || this.committed) return "miss";
    // Always issue a new hit, even when the marker was just visible.
    const hit = this.scan(x, y);
    if (!hit) {
      if (!this.locked) {
        if (this.marker) this.marker.visible = false;
        this.status("scanning");
      }
      return "miss";
    }
    if (this.occupied(hit)) return "occupied";
    this.locked = hit;
    this.status("placed");
    return "placed";
  }
  getPlacement() {
    if (!this.locked || this.committed || !this.tracked()) return null;
    const offset = placementOffset(this.locked.point, this.runtime.camera);
    if (offset && this.runtime.simulatedCamera) offset.simulated = true;
    return offset;
  }
  pickTree(x, y) {
    // Once a sapling is locked, taps adjust its spot until reset or commit.
    if ((this.locked && !this.committed) || !this.tracked()) return null;
    const nearby = this.nearby?.pickables() || [];
    if (!nearby.length && !this.preview) return null;
    const ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(2 * x - 1, 1 - 2 * y), this.runtime.camera);
    // Include previous local trees so a tap can't open a tree behind one.
    const trees = [...nearby, ...this.saved.map(tree => tree.node).filter(Boolean)];
    if (this.preview) trees.push(this.preview.node);
    const first = ray.intersectObjects(trees, true)[0];
    for (let node = first?.object; node; node = node.parent) {
      if (node === this.preview?.node || (this.plantedId && node.userData.forest?.treeId === this.plantedId)) return { committed: true };
      if (node.userData.forest) return node.userData.forest;
    }
    return null;
  }
  trackingLost() {
    if (this.marker) this.marker.visible = false;
    this.nextScan = 0;
    this.status(this.locked ? "lost" : "scanning");
  }
  drawMarker(hit) {
    if (!this.marker) {
      this.marker = createMarker();
      this.layer.mount(this.marker);
    }
    this.marker.visible = !!hit && !this.committed;
    if (hit) {
      this.marker.position.copy(hit.point);
      this.marker.quaternion.setFromUnitVectors(UP, hit.normal);
      this.marker.scale.setScalar(Math.min(1, hit.distance / 2.2));
    }
  }
  frame(now) {
    for (const tree of this.saved) tree.label?.lookAt(this.runtime.camera.position);
    if (!this.locked) {
      if (now < this.nextScan || this.committed) return;
      this.nextScan = now + 80;
      const hit = this.scan(.5, .5);
      const occupied = this.occupied(hit);
      this.drawMarker(occupied ? null : hit);
      this.status(occupied ? "occupied" : hit ? "ready" : "scanning");
      return;
    }
    this.drawMarker(this.locked);
    this.drawPreview(now);
    const { camera } = this.runtime;
    const distance = camera.position.distanceTo(this.locked.point);
    if (!this.committed && distance > RANGE) this.status("lost", "请回到距树苗 8 米以内的位置。");
    else if (!this.committed && distance < .15) this.status("lost", "请稍微远离树苗再确认。");
    else this.status("placed");
  }
  drawPreview(now) {
    if (this.plantedId) return;
    if (this.preview?.key !== this.draft.key && (now >= this.nextBuild || this.committed)) {
      this.nextBuild = now + 180;
      const tree = createTree(this.draft, []);
      if (this.preview) this.layer.remove(this.preview.node);
      this.layer.mount(tree.node, { dispose: () => disposeForestNode(tree.node) });
      this.preview = { ...tree, key: this.draft.key };
    }
    placeSapling(this.preview.node, this.locked);
    if (this.committed && !this.preview.grounded) {
      this.preview.node.add(contactShadow(this.locked.normal));
      this.preview.grounded = true;
    }
    this.preview.label.lookAt(this.runtime.camera.position);
  }
}

module.exports = { PlantingPlane };
