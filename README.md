# Spatial Memory · 微信小程序

扫描团队、地图合集或场景二维码，在手机上体验地图内容、活动与 AR 场景。Web 后端位于相邻的 `spatial-memory` 仓库，小程序统一通过 `miniprogram/utils/backend.ts` 调用匿名 `/api/miniapp/*` 接口。

## 开始开发

1. 在项目根目录执行 `npm ci`，安装依赖并生成本机开发地址。
2. 按[本地开发说明](docs/local-development.md)启动 Web 与开发数据库，并在微信开发者工具打开本项目根目录。
3. 启用自定义处理命令，编译或预览前自动同步电脑的局域网地址。模拟器开发版使用 `127.0.0.1:3000`，真机开发版使用电脑局域网地址；体验版与正式版使用线上域名。
4. 从首页进入地图 AR 或独立 Scene。VisionKit 相机与真实放置需要手机验证；场景联调见[场景预览](docs/scene-auto-debug.md)。

地址选择失败不回退线上。网络、域名白名单和旧包更新的处理统一见本地开发说明；环境配置以当前源码为准。

## 运行结构

| 入口 | 职责 |
| --- | --- |
| `miniprogram/pages/index/` | 扫码参数、最近入口和历史切换 |
| `miniprogram/pages/ar/`、`components/xr-start/` | 地图 GPS/匹配发现、素材放置与活动展示 |
| `miniprogram/activities/` | [活动接口](docs/activities.md#活动接口)：每种活动一个目录，通用代码只遍历登记表 |
| `miniprogram/pages/forest/` | [林路](docs/activities.md#林路) AR 平面种树、活动地图、留言、共同照料和我的林子 |
| `miniprogram/pages/scene/` | 独立场景预览、VPS 地图定位、手动放置与播放控制 |
| `miniprogram/lib/three-runtime/` | Three.js 与共享包的 bundle；VisionKit、文件、图片解码和原生视频等微信侧适配 |
| `miniprogram/lib/scene-runtime/` | 场景播放器的微信侧接入：模型缓存与原生音视频（播放逻辑在共享包中） |
| `miniprogram/components/xr-start/`（`index.*` 除外）、`activities/*/{layer,source,tree,orbit,viewer}.js`、`lib/image-matcher/{policy,spec,errors}.js`、`utils/vps-pose.js` | AR 视图的逻辑，由共享包 `ar-features` 生成，文件首行有标记。在 Web 仓库修改 |
| `miniprogram/lib/shared/` | 共享包的入口。`ar-data`（后端请求、活动状态，不含 Three）单独成一个 bundle，AR 以外的页面只加载它 |
| `miniprogram/utils/platform.ts` | 共享包用到的微信能力：请求、存储、随机数、定位 |
| `ignore/` | 已移出的实验页、旧参考工程、闲置资源与临时产物；不在小程序代码根目录内 |

正式 AR 使用 MediaPipe 模型的无 SIMD Worker 识别、单个 VisionKit v2 SLAM 会话与 WebGL2 + Three.js；xr-frame 只用于桥接实验和参考示例。团队素材与独立活动分别读取；活动记录不作为普通素材写入。

## 检查与构建

```sh
npm test
npm run test:scene-memory
```

`npm test` 使用本地 fixture 和微信 API 替身，不替代真机网络、相机、原生视频解码与音画同步验收。完整脚本以 `package.json` 为准。

场景播放与渲染规则写在相邻 Web 仓库的 `packages/`，本仓库不直接修改。Web 仓库提交后运行 `npm run sync:shared`：共享包复制到 `vendor/shared/`，并重新生成 `lib/three-runtime/vendor/three.js` 和 `lib/scene-runtime/vendor/scene-core.js`。联调时用 `npm run dev:shared` 监视 Web 仓库并自动同步；`npm run check:shared` 报告快照是否落后。只改 Three 的导出清单时运行 `npm run build:three-runtime`。快照与生成的 bundle 都提交在仓库中，开发者工具无需再次构建 npm。

体验版／正式版直接上传当前项目根目录。`npm run check:upload` 检查页面、Worker、强制打包资源，以及共享包快照与 bundle 是否一致；实验目录不进入上传包。详见[上传体验版／正式版](docs/local-development.md#上传体验版正式版)。

文档入口见[文档索引](docs/README.md)。`ignore/xr-frame-demo-master/` 是上游参考工程，不属于正式小程序。
