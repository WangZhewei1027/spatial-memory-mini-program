// Text layout and the speech bubble are shared with the Web (packages/scene-player).
// WeChat supplies the canvas that rasterizes the glyphs.
const shared = require("../shared/scene-player");

function createTextAsset(text, config = {}, style = "dialog_decorated", createCanvas = (options) => wx.createOffscreenCanvas(options)) {
  return shared.createTextAsset(text, config, style, createCanvas);
}

module.exports = {
  createTextAsset,
  layoutText: shared.layoutText,
  splitGraphemes: shared.splitGraphemes,
  roundedShape: shared.roundedShape,
  traceBubble: shared.traceBubble,
  BUBBLE: shared.BUBBLE,
};
