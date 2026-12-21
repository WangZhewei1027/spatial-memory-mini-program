import * as T from "three";
import { createViewer } from "../../miniprogram/components/xr-start/render-modules/forest-viewer";
import { TREE_NAME } from "../../miniprogram/utils/forest-state";
import { createFallback } from "./fallback";

function createRenderer(canvas) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return createFallback(canvas);
  const gpu = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  return {
    setSize(w, h, dpr) {
      gpu.setPixelRatio(dpr);
      gpu.setSize(w, h, false);
    },
    render: (scene, camera) => gpu.render(scene, camera),
  };
}

export function createStage() {
  const canvas = document.querySelector("#tree");
  const renderer = createRenderer(canvas);
  const viewer = createViewer({
    createCanvas: () => document.createElement("canvas"),
    reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
  });
  let frame = 0, pending, next = 0;
  function invalidate() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function draw(now) {
    frame = 0;
    if (pending) {
      viewer.show(pending.tree, pending.leaves);
      pending = null;
    }
    if (!drag && now < next) return invalidate();
    next = now + 1000/36;
    if (viewer.update(now)) invalidate();
    renderer.render(viewer.scene, viewer.camera);
  }
  function show(growth, flowering, leaves) {
    pending = { tree:{
      id:"linlu", title:TREE_NAME, growth, flowering,
      author:{code:"小禾", color:"amber", shape:"oval"},
    }, leaves };
    invalidate();
  }
  function reset() {
    viewer.reset();
    invalidate();
  }
  let drag = null;
  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    drag = { id:event.pointerId, x:event.clientX };
  });
  canvas.addEventListener("pointermove", event => {
    if (event.pointerId !== drag?.id) return;
    viewer.rotate((event.clientX - drag.x) * 2 * Math.PI / Math.min(canvas.clientWidth, 680));
    drag.x = event.clientX;
    invalidate();
  });
  canvas.addEventListener("lostpointercapture", () => { drag = null; });
  canvas.addEventListener("keydown", event => {
    if (event.key === "Home") reset();
    else if (event.key === "ArrowLeft") viewer.rotate(-Math.PI / 12);
    else if (event.key === "ArrowRight") viewer.rotate(Math.PI / 12);
    else return;
    event.preventDefault();
    invalidate();
  });
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    viewer.resize(w, h);
    renderer.setSize(w, h, Math.min(devicePixelRatio, 2));
    invalidate();
  }
  new ResizeObserver(resize).observe(canvas);
  canvas.addEventListener("webglcontextrestored", invalidate);
  document.addEventListener("visibilitychange", invalidate);
  return { show, reset };
}
