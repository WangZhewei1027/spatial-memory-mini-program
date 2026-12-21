const { THREE } = require("../../lib/three-runtime/runtime");

// Only SimulatedCameraSession in a develop build in WeChat DevTools uses this
// fixed view. It never supplies a fallback for a missing native plane or pose.
function simulatedFloor(camera) {
  camera.fov = 72;
  camera.updateProjectionMatrix();
  camera.position.set(0, 1.4, 0);
  camera.lookAt(0, 0, -1.7);
  camera.updateMatrixWorld(true);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(64, 64).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      vertexShader: `
        varying vec2 floorPoint;
        void main() {
          floorPoint = position.xz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        varying vec2 floorPoint;
        void main() {
          vec2 cell = floorPoint * 4.0;
          vec2 d = abs(fract(cell + 0.5) - 0.5) / fwidth(cell);
          float line = 1.0 - smoothstep(0.0, 1.2, min(d.x, d.y));
          float fade = smoothstep(1.0, 7.0, length(floorPoint));
          vec3 base = mix(vec3(0.56, 0.71, 0.64), vec3(0.89, 0.94, 0.91), fade);
          gl_FragColor = vec4(base * (1.0 - 0.26 * line * (1.0 - fade)), 1.0);
          #include <colorspace_fragment>
        }`,
    }));
  mesh.name = "simulated-ground";
  mesh.position.y = -.002; // keep coplanar reticle and contact shadow visible
  return mesh;
}

function simulatedHit(camera, x, y, range) {
  const cursor = new THREE.Raycaster();
  cursor.setFromCamera(new THREE.Vector2(x * 2 - 1, 1 - y * 2), camera);
  const { ray } = cursor;
  if (ray.direction.y >= 0) return null;
  const distance = -ray.origin.y / ray.direction.y;
  if (!Number.isFinite(distance) || distance < .15 || distance > range) return null;
  const point = ray.at(distance, new THREE.Vector3());
  return { point, normal: new THREE.Vector3(0, 1, 0), distance };
}

module.exports = { simulatedFloor, simulatedHit };
