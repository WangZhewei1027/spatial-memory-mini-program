// Camera picture, pose, render layers and the frame loop, shared with the mobile web
// and iOS players. The source is the Web repository's packages/ar-runtime, bundled
// next to Three by `npm run sync:shared`.
module.exports = require("../three-runtime/vendor/three").AR;
