const THREE = require("./vendor/three");
const { probeWebGL2, createCanvasFacade, disposeRenderer } = require("../shared/ar-runtime");

module.exports = { THREE, probeWebGL2, createCanvasFacade, disposeRenderer };
