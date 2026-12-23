// 渲染分辨率：3x 屏取物理像素的一半，省下 75% 的像素填充量。
// 低于 1.5 倍逻辑像素时模型和文字边缘会明显发虚，2x 屏因此不能同样减半。
const HALF = 0.5;
const MIN_RATIO = 1.5;

export function renderSize(width: number, height: number, pixelRatio: number) {
  const ratio = Math.min(pixelRatio, Math.max(MIN_RATIO, pixelRatio * HALF));
  return { renderWidth: Math.round(width * ratio), renderHeight: Math.round(height * ratio) };
}
