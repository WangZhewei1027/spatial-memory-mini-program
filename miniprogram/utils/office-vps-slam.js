const { THREE } = require("../lib/three-runtime/runtime");
const { captureQueryCamera, mapFromScene, alignScene } = require("./vps-pose");

// The stored anchor is the center of the bottom face. The unit mesh pivot
// is at its center, so move it up half the metric side length.
function alignTableCube(anchor, mapFromCameraRows, worldFromQueryCamera) {
  if (!anchor || !Number.isFinite(anchor.side_map_units) || anchor.side_map_units <= 0) return null;
  const table = mapFromScene({
    origin: anchor.base_center, xAxis: anchor.x_axis, up: anchor.up, metersPerUnit: anchor.meters_per_unit,
  });
  const worldFromTable = alignScene(table, anchor.meters_per_unit, mapFromCameraRows, worldFromQueryCamera);
  if (!worldFromTable) return null;
  const side = anchor.side_map_units * anchor.meters_per_unit;
  return worldFromTable.multiply(new THREE.Matrix4().makeTranslation(0, side / 2, 0))
    .scale(new THREE.Vector3().setScalar(side)).toArray();
}

module.exports = { captureQueryCamera, alignTableCube };
