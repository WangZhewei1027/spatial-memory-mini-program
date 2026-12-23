// VisionKit frames already have the shape the shared runtime reads.
const { syncCamera, applyHitMatrix, createCameraBackground, validMatrix } = require("../shared/ar-runtime");

module.exports = { syncVKCamera: syncCamera, applyHitMatrix, createCameraBackground, validMatrix };
