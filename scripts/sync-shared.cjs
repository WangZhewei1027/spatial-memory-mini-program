// npm run sync:shared            copy the Web repository's shared packages and rebuild the bundles
// npm run sync:shared -- --watch do that again whenever a shared package changes
// npm run sync:shared -- --check report whether the snapshot still matches the Web checkout
// SHARED_SOURCE=/path/to/spatial-memory selects another Web checkout.
const fs = require('node:fs');
const path = require('node:path');
const shared = require('./shared-runtime.cjs');
const source = process.env.SHARED_SOURCE ? path.resolve(process.env.SHARED_SOURCE) : shared.defaultSource;

function sync() {
  const manifest = shared.syncSnapshot(source);
  const core = shared.buildSceneCore(), data = shared.buildData(), features = shared.buildFeatures(), three = shared.buildThreeRuntime();
  const state = manifest.source.uncommitted ? '（含未提交的改动，不能上传）' : '';
  console.log(`[shared] ${shared.PACKAGES.join(', ')} ← ${manifest.source.commit.slice(0, 8)}${state}`);
  console.log(`[shared] ar-features 生成 ${features.files} 个文件；scene-core.js ${core.bytes} 字节；ar-data.js ${data.bytes} 字节；three.js ${three.bytes} 字节（three@${three.version}，${three.modules} 个模块）`);
}

if (process.argv.includes('--check')) {
  const changed = shared.sourceDifferences(source);
  if (changed.length) {
    console.error(`[shared] 快照落后于 Web 仓库：${changed.join(', ')}；运行 npm run sync:shared`);
    process.exitCode = 1;
  } else console.log('[shared] 快照与 Web 仓库一致');
} else if (process.argv.includes('--watch')) {
  sync();
  let timer = null;
  for (const name of shared.PACKAGES) {
    fs.watch(path.join(source, 'packages', name), { recursive: true }, () => {
      clearTimeout(timer);
      timer = setTimeout(() => { try { sync(); } catch (error) { console.error(`[shared] ${error.message}`); } }, 150);
    });
  }
  console.log('[shared] 正在监视 Web 仓库的共享包，Ctrl+C 结束');
} else sync();
