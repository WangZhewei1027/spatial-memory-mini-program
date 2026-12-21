import { BackSide, Color, FrontSide, Matrix4, Vector3 } from "three";

// Split a polygon along a camera-parallel plane. This works in view space
// for clipping and in projected space for leaves that cross a note.
function split(points, depth) {
  const low = [], high = [];
  let a = points[points.length - 1];
  for (const b of points) {
    if ((a.z < depth && b.z > depth) || (a.z > depth && b.z < depth)) {
      const hit = a.clone().lerp(b, (depth - a.z) / (b.z - a.z));
      low.push(hit);
      high.push(hit);
    }
    if (b.z <= depth) low.push(b);
    if (b.z >= depth) high.push(b);
    a = b;
  }
  return [low, high];
}

export function createFallback(canvas) {
  const ctx = canvas.getContext("2d");
  const light = new Vector3();
  const view = new Matrix4(), model = new Matrix4(), instance = new Matrix4();
  const base = new Color(), tint = new Color(), paint = new Color(), vertex = new Color();
  const normal = new Vector3(), edge = new Vector3();
  const images = new WeakMap();
  const vertices = [], projected = [];

  // DataTexture stores the original canvas RGBA rows. Only upload a new
  // bitmap when the shared note texture changes, never on camera movement.
  function bitmap(texture) {
    const cached = images.get(texture);
    if (cached && cached.version === texture.version) return cached.canvas;
    const { width, height, data } = texture.image;
    const target = cached?.canvas ?? document.createElement("canvas");
    target.width = width;
    target.height = height;
    const context = target.getContext("2d");
    const pixels = context.createImageData(width, height);
    pixels.data.set(data);
    context.putImageData(pixels, 0, 0);
    images.set(texture, { version: texture.version, canvas: target });
    return target;
  }

  function render(scene, camera) {
    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);
    scene.updateMatrixWorld();
    camera.updateWorldMatrix(true, false);
    const key = scene.children.find(child => child.isDirectionalLight);
    if (key) light.subVectors(key.position, key.target.position);
    else light.set(1, 2, 1);
    light.transformDirection(camera.matrixWorldInverse);
    const faces = [], notes = [], meshes = [];
    let cursor = 0;
    function project(p) {
      const point = projected[cursor] ??= new Vector3();
      cursor++;
      point.copy(p).applyMatrix4(camera.projectionMatrix);
      point.x = (1 + point.x) * width / 2;
      point.y = (1 - point.y) * height / 2;
      return point;
    }

    // A billboard has constant camera-space depth, so its projected corners
    // give an exact affine image transform even under perspective.
    scene.traverseVisible(mesh => {
      if (!mesh.isMesh || !mesh.material.visible) return;
      if (mesh.name !== "forest-note") {
        meshes.push(mesh);
        return;
      }
      const { opacity, map } = mesh.material;
      if (!map?.image?.data || opacity <= 0) return;
      view.multiplyMatrices(camera.matrixWorldInverse, mesh.matrixWorld);
      const z = view.elements[14];
      if (z > -camera.near || z < -camera.far) return;
      const { width: w, height: h } = mesh.geometry.parameters;
      const corner = (x, y) => project(edge.set(x, y, 0).applyMatrix4(view));
      const a = corner(-w/2, h/2), b = corner(w/2, h/2), c = corner(-w/2, -h/2);
      const left = Math.min(a.x, b.x, c.x, b.x + c.x - a.x);
      const right = Math.max(a.x, b.x, c.x, b.x + c.x - a.x);
      const top = Math.min(a.y, b.y, c.y, b.y + c.y - a.y);
      const bottom = Math.max(a.y, b.y, c.y, b.y + c.y - a.y);
      if (right < 0 || left > width || bottom < 0 || top > height) return;
      notes.push({ depth: a.z, left, right, top, bottom, a, b, c, opacity, image: bitmap(map) });
    });
    notes.sort((a, b) => b.depth - a.depth);
    faces.push(...notes);

    function queue(points, fill, stroke) {
      const depth = points.reduce((sum, p) => sum + p.z, 0) / points.length;
      faces.push({ points, depth, fill, stroke });
    }
    function add(points, color) {
      let near = -Infinity, far = Infinity;
      for (const p of points) {
        near = Math.max(near, p.z);
        far = Math.min(far, p.z);
      }
      if (far > -camera.near || near < -camera.far) return;
      const stroke = points.length === 3;
      if (near > -camera.near) points = split(points, -camera.near)[0];
      if (far < -camera.far) points = split(points, -camera.far)[1];
      if (points.length < 3) return;
      let polygon = points.map(project);
      let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
      let min = Infinity, max = -Infinity;
      for (const p of polygon) {
        left = Math.min(left, p.x);
        right = Math.max(right, p.x);
        top = Math.min(top, p.y);
        bottom = Math.max(bottom, p.y);
        min = Math.min(min, p.z);
        max = Math.max(max, p.z);
      }
      if (right < 0 || left > width || bottom < 0 || top > height) return;
      const fill = color.getStyle();
      for (const note of notes) {
        if (note.depth <= min) break;
        if (note.depth >= max || left > note.right || right < note.left ||
          top > note.bottom || bottom < note.top) continue;
        const [front, back] = split(polygon, note.depth);
        queue(back, fill, stroke);
        polygon = front;
        max = note.depth;
      }
      queue(polygon, fill, stroke);
    }

    for (const mesh of meshes) {
      const { geometry, material } = mesh;
      const { position, color } = geometry.attributes;
      const index = geometry.index?.array;
      const count = mesh.isInstancedMesh ? mesh.count : 1;
      view.multiplyMatrices(camera.matrixWorldInverse, mesh.matrixWorld);
      vertices.length = position.count;
      for (let i = 0; i < count; i++) {
        model.copy(view);
        base.copy(material.color);
        if (mesh.isInstancedMesh) {
          mesh.getMatrixAt(i, instance);
          model.multiply(instance);
          if (mesh.instanceColor) {
            mesh.getColorAt(i, tint);
            base.multiply(tint);
          }
        }
        for (let j = 0; j < position.count; j++) {
          const point = vertices[j] ??= new Vector3();
          point.fromBufferAttribute(position, j).applyMatrix4(model);
        }
        // The tree generator builds each leaf from one continuous, hole-free
        // outline. Drawing that contour removes seams on the curved edges.
        if (geometry.type === "ShapeGeometry") {
          add(vertices, base);
          continue;
        }
        for (let j = 0; j < (index?.length ?? position.count); j += 3) {
          const a = index ? index[j] : j, b = index ? index[j+1] : j+1, c = index ? index[j+2] : j+2;
          normal.subVectors(vertices[b], vertices[a]).cross(edge.subVectors(vertices[c], vertices[a])).normalize();
          const facing = camera.isPerspectiveCamera ? -normal.dot(vertices[a]) : normal.z;
          if ((material.side === FrontSide && facing <= 0) || (material.side === BackSide && facing >= 0)) continue;
          if (facing < 0) normal.negate();
          paint.copy(base);
          if (material.vertexColors && color) {
            tint.fromBufferAttribute(color, a).add(vertex.fromBufferAttribute(color, b))
              .add(vertex.fromBufferAttribute(color, c));
            paint.multiply(tint.multiplyScalar(1 / 3));
          }
          paint.multiplyScalar(.64 + .56 * Math.max(0, normal.dot(light)));
          add([vertices[a], vertices[b], vertices[c]], paint);
        }
      }
    }

    faces.sort((a, b) => b.depth - a.depth);
    ctx.lineJoin = "round";
    ctx.lineWidth = 1;
    for (const face of faces) {
      if (face.image) {
        const { a, b, c, image, opacity } = face;
        ctx.save();
        ctx.globalAlpha = opacity;
        ctx.setTransform((b.x - a.x) / image.width, (b.y - a.y) / image.width,
          (c.x - a.x) / image.height, (c.y - a.y) / image.height, a.x, a.y);
        ctx.drawImage(image, 0, 0);
        ctx.restore();
        continue;
      }
      ctx.beginPath();
      for (const p of face.points) ctx.lineTo(p.x, p.y);
      ctx.closePath();
      ctx.fillStyle = ctx.strokeStyle = face.fill;
      ctx.fill();
      // Half a device pixel of overlap hides subpixel cracks between branches.
      if (face.stroke) ctx.stroke();
    }
  }

  return {
    setSize(w, h, dpr = 1) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    },
    render,
  };
}
