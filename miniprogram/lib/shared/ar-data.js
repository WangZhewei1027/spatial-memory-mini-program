// Backend requests and the state they fill, shared with the mobile web and iOS players.
// The source is the Web repository's packages/ar-data, bundled by `npm run sync:shared`.
// It has no Three, so pages outside AR load it without the Three bundle.
module.exports = require("./vendor/ar-data");
