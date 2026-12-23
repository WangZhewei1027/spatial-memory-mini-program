// Rebuilds Scene Core from the current shared package snapshot (vendor/shared).
const { buildSceneCore } = require('./shared-runtime.cjs');
console.log(`Built dependency-free Scene Core (${buildSceneCore().bytes} bytes).`);
