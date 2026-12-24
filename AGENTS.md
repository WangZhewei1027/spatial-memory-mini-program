# 小程序 Agent 指南

本文件是 Codex 与 Claude Code 共用的项目指令；`CLAUDE.md` 只保留一行 `@AGENTS.md` 导入。项目入口与现行文档目录见 [README](README.md) 和 [文档索引](docs/README.md)。

## 修改前阅读

| 改动 | 文档 |
| --- | --- |
| 后端地址、开发工具、真机连接与上传 | [本地开发](docs/local-development.md) |
| 扫码、页面入口、Storage | [扫码参数](docs/scan-config-priority-strategy.md)、[持久化规则](.github/instructions/miniprogram-storage-persistence.instructions.md) |
| AR 会话、相机、资源加载 | [正式运行时](docs/visionkit-three-migration.md)、[性能与资源管理](docs/performance-optimization.md) |
| 素材队列、容量与释放 | [串行放置](docs/asset-place-queue-strategy.md)、[容量与去重](docs/node-list-queue-strategy.md) |
| 场景协议、媒体与观看位置 | [场景播放](docs/scene-asset.md)、[自动联调](docs/scene-auto-debug.md) |
| 活动与参与记录 | [活动](docs/activities.md) |
| MediaPipe 识别、Worker 与重新扫描 | [识别流程](docs/anchor-recognition.md) |

## 实现边界

- 后端请求经过 `miniprogram/utils/backend.ts`。团队与地图由扫码上下文提供；普通发现记录的 `id` 是 Placement ID，独立场景预览使用 Scene ID。
- 生产识别使用固定 MediaPipe 模型的无 SIMD CPU Worker。相机、识别与展示共用一个 VisionKit v2 SLAM 会话。取帧不等待空间位姿，内容放置等待有效位姿，重扫复用会话。Worker 生命周期与取帧调度见识别流程。Three 相机前方是 -Z。
- 正式平面交互仅用于[林路 AR 种树](docs/activities.md#在水平面上种树)。主 AR 隐藏并释放相机后，种植页单独启用 `planeHitTest`。开发者工具的模拟平面仅供体验，不提交种植。其他平面实验留在 `ignore/`。
- `components/xr-start` 的方法由各模块组合，每实例状态通过 `buildInitialState()` 初始化；异步加载完成后检查当前内容代次，退出时释放晚到资源。
- 模型模板由 `ModelCache` 引用计数管理，实例清理调用 handle 的 `release()`；共享模板的物理释放由缓存负责。
- Scene 使用保存的米制变换和共享 Core；普通地图模型归一化策略不适用于 Scene 内实例。
- 每种活动的代码放在 `miniprogram/activities/<种类>/` 和以种类命名的组件、页面里。通用代码不写活动的名字，活动列表只经 `activities/discovery.ts` 请求；`npm test` 中的边界测试会拦下违反的改动。
- 活动参与记录由服务端保存；本地 Storage 保留入口历史与匿名参与标识，不作为打卡完成的权威来源。
- 实验、历史参考与临时产物集中在项目根目录 `ignore/`，位于 `miniprogramRoot` 之外。主项目直接编译、预览与上传；正式代码的运行依赖留在 `miniprogram/`。目录清单见 `ignore/README.md`。

## 验证

检查命令以 `package.json` 为准。运行受影响回归；运行时或播放改动完成后运行 `npm test`，共享包变更同时验证 Web 的跨端脚本。

共享包（`vendor/shared/`）在相邻 Web 仓库的 `packages/` 修改并提交，再到本仓库运行 `npm run sync:shared`；不要直接改快照或生成的 bundle，上传检查会拒绝。

AR 视图的逻辑（`components/xr-start/` 下除 `index.*` 以外的文件、各活动的图层、识别规则）由共享包 `ar-features` 逐文件生成，首行写着来源。要改就改 Web 仓库的 `packages/ar-features/<对应路径>`，其中的平台能力写成 `require("#host/<名字>")`，对应关系在 `scripts/shared-runtime.cjs` 的 `FEATURE_HOST`。`components/xr-start/index.js` 是微信组件外壳，在本仓库修改。

后端请求、扫码参数、错误上报、活动列表和各活动的状态在共享包 `ar-data` 里。`utils/backend.ts`、`utils/report-error.ts`、`utils/activity-state.ts`、`activities/discovery.ts`、`activities/forest/{state,config,location,participant,visits,api}.ts` 只把它接到微信上并保持原有导出；改规则去 Web 仓库，改微信一侧的接法才改这些文件。

[手机网页版](../spatial-memory-mobile-web/README.md)和 [iOS 版](../spatial-memory-ios/README.md)读取本仓库的页面代码（各页面和组件的 `.ts`、`.js`、`.json`），界面则用 Web 仓库 [`packages/mobile-ui`](../spatial-memory/packages/mobile-ui/README.md) 里的 React 视图和样式。所以改 WXML 或 WXSS 后，到 `packages/mobile-ui` 的同名文件做同样的修改；两边不会自动同步。新用到 `wx` 接口、内置组件属性、事件或页面设置，或者增删页面、组件和事件处理函数时，到 `spatial-memory-mobile-web` 运行 `npm test`：它会指出视图里缺少或多出的部分。

Node 替身、模拟相机、开发者工具画面和真机 AR 分别记录结果；类型转译或接口成功不能替代实际相机、视频和音画同步验收。操作开发者工具时读取当前安装的 `wechatide-skill` 与对应工具帮助。
