// Rebuilds the Three bundle from the current shared package snapshot (vendor/shared).
const { buildThreeRuntime } = require('./shared-runtime.cjs');
const { version, bytes, modules } = buildThreeRuntime();
console.log(`Built three@${version}: ${bytes} bytes; ${modules} input modules`);
