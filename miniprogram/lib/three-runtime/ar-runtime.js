const shared = require("../shared/ar-runtime");
const { visionKit } = require("./vk-session");

/** The shared AR runtime on WeChat: VisionKit supplies the camera. */
class ARRuntime extends shared.ARRuntime {
  constructor(canvas, options) {
    super(canvas, { camera: visionKit(), ...options });
  }
}
module.exports = { ARRuntime };
