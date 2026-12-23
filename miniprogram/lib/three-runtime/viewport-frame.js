const shared = require("../shared/ar-runtime");

class ViewportFrameReader extends shared.ViewportFrameReader {
  constructor(gl) {
    super(gl, { cameraName: "VisionKit" });
  }
}
module.exports = { ViewportFrameReader };
