# 正式 AR 运行时：MediaPipe Worker + VisionKit SLAM + Three.js

正式 `pages/ar/ar` 与独立 Scene 预览使用 VisionKit 和 Three.js 单画布。匹配模式从单个 v2 SLAM 会话取帧，在 Worker 中执行 MediaPipe 模型，命中后复用当前位姿展示；GPS 与独立 Scene 使用同一套 v2 运行时。内容显示在会话的米制世界空间中，手机移动时同步相机位姿。识别流程见[本机 MediaPipe 匹配](anchor-recognition.md)。

## 架构

```text
pages/ar/ar（地图配置就绪、识别状态、重新扫描）
  └─ components/xr-start（保留组件路径与业务队列）
       ├─ GPS / MediaPipe Worker / 素材容量与清场
       └─ lib/three-runtime/ARRuntime
            ├─ 单个 VisionKit v2 SLAM 会话：相机取帧与空间展示
            └─ 单个 WebGL2 Canvas
                 ├─ 原生 YUV 相机纹理背景
                 └─ Three 原生位姿相机 + 已注册的独立渲染模块
```

背景直接借用当前 VKFrame 的 GPU 纹理，原生帧立即消费，不跨 tick 保留。SLAM 阶段每帧同步 `viewMatrix` 与原生投影，禁止 Three 自动覆盖相机矩阵；远裁剪面按内容范围更新。匹配阶段只比较图像特征，不放置内容；图像相似度不包含深度或世界位姿。空间内容按 SLAM 就绪后的观看位置放置，不自动贴合识别物体或地面，也不跨会话保存定位。

微信公开接口通过 `version: "v2", track: { plane: { mode: 1, force: true } }` 启用米制追踪。主 AR 和独立场景不订阅平面 anchor，也不请求平面命中。若 SDK 回退 v1，则报错，避免将非米制视角误当成 SLAM。参见 [createVKSession](https://developers.weixin.qq.com/miniprogram/dev/api/ai/visionkit/wx.createVKSession.html) 与 [VKSession 状态](https://developers.weixin.qq.com/miniprogram/dev/api/ai/visionkit/VKSession.html)。

[林路种植页](activities.md#在水平面上种树) 在主 AR 隐藏、相机释放后创建自己的 `ARRuntime`，仅在真机上启用 `planeHitTest`。光圈每 80 毫秒最多更新一次。位姿有效期为 400 毫秒，命中范围为 0.15 至 8 米，平面法线与向上方向夹角不超过 15°。退出相机后释放当前会话。跨会话回访依靠地理位置估算。

原生 `state === 1` 且相机矩阵有效后才放置内容。识别可在空间定位前读取像素；扫描阶段不因定位等待超时中断相机。命中内容需要位姿时才提示左右平移手机，并启动 30 秒定位超时。短暂丢失追踪只显示相机背景、保留已有世界内容，恢复后继续展示。`[SLAM] 相机会话` 只在启动、定位状态变化和错误时输出，包含 SDK 实际版本与状态。

正式会话的渲染采样上限为 30 FPS；图像匹配默认每秒一次，推理在 Worker 中执行，帧回调只同步读取并复制所需 RGBA。原生绘制与 Three 共用 GL 上下文，绘制边界重置状态缓存。历史 v2 平面和 xr-frame 桥接实验归档在 `ignore/labs/xr-three/`，未注册为小程序页面。

## 内容实现

| 内容 | 实现 |
| --- | --- |
| 文字与气泡 | 原生 Canvas 字形 RGBA、DataTexture 与程序化几何；中文、换行、emoji 与句末标点避头布局，使用当前地图样式。气泡为 60% 不透明的深色底、白色细描边环与创建时随机选择左下或右下尾巴，单一轮廓避免半透明叠加；白字带柔和阴影，保留 `text_color` / `background_color` 覆盖 |
| 图片 | 原生下载与 Canvas.createImage 解码，按原比例展示 |
| 模型 | GLTFLoader、SkeletonUtils 克隆、AnimationMixer；普通模型归一化，Scene 保留保存的局部变换 |
| 音频 | 原生渐进播放与耳机模型；按 SLAM 相机位置计算距离衰减与近距离聚焦；首次出声前统一切换为媒体通道，按官方文档 iOS 静音开关打开时仍出声，待真机验收（见[场景播放](scene-asset.md#ios-静音开关与音频通道)） |
| 视频 | 原生 VideoDecoder、RGBA DataTexture；支持 TBB 与普通视频 |
| Scene | 共享 Core 时间轴、观看位置、媒体预加载与回收；空间音频使用 SLAM 相机位置 |

气泡背景、描边与文字共用居中的透明排序基准，包围球扩大以包含尾巴，避免转动视角时背景排到文字之后造成明暗跳变；各层仍按实际深度排序，保留不同气泡与其他空间内容的遮挡关系。尾巴在单个气泡存续期间不重新随机。

文字每条最多 2000 个 UTF-16 单元、32 行，溢出省略；旧 profile/bubble/confetti 位图已从打包排除。模型、音视频格式及 Scene 协议见[场景播放](scene-asset.md)。

普通素材继续使用串行放置、分批揭示、容量桶与去重，按相机前向散布；识别模式停止斥力，保留内容世界位置；GPS 明显移动后清理并重新识别附近目标，判定条件见识别流程。GPS 模式定期刷新内容，巨大模型仍使用 GPS/罗盘估算。

普通投放、Scene、弹幕和彩带分别注册自己的 layer，复用同一渲染器和帧循环；注册接口、独立队列、深度合成与异步取消见 [AR 渲染模块](ar-render-modules.md)。

## 生命周期与兼容边界

- 地图进入或从后台返回时先从 `/api/miniapp/workspaces?ids=…&organization_id=…` 加载完整配置，校验成功后才启动当前地图的识别/GPS 流程与 SLAM；慢响应、失败或无效配置都不能先启动默认 GPS。配置不读写本地 Storage，也不继承团队配置。独立 Scene 保持原有 SLAM 启动路径。

- 隐藏/退出停止原生会话，终止识别 Worker，释放参考特征、动态内容、媒体与迟到加载；显示页面建立新会话。
- `ModelCache` 引用计数与 LRU 管理共享模板；实例只释放自己的 handle，模板由缓存物理释放。
- WebGL 上下文丢失需重新进入；扫描需要支持 Worker/WXWebAssembly，空间展示需要支持 v2 的设备；不自动回退主线程推理、云端推理或固定视角。
- 画面、模型、文字与媒体仍依赖设备 WebGL2、原生解码器及微信权限。开发者工具不能证明相机识别或真机 VideoDecoder 播放通过。
- `[ThreeAR][timings]` 默认关闭，通过 `XR_CONFIG.debugLog` 开启；它是 JS/API 调用耗时与窗口帧率，不是 GPU 完成时间。识别排查使用 `[ImageMatch]` 日志，见识别流程。

## 构建与验收

运行 `npm run build:three-runtime` 与 `npm test`。构建生成生产共享 Three bundle；测试清单以 package.json 为准。

识别测试覆盖全量候选、确认、锁定、GPS 移动刷新、参考特征缓存、重扫、取消与清理。运行时测试使用实际 Three、GLB、文字和素材队列，验证 Worker 匹配 → 当前 SLAM 位姿就绪、相机平移/旋转产生视差而内容世界坐标不变、追踪恢复与重扫释放。`npm run test:forest` 覆盖正式种植页的平面交互，实验测试单独覆盖历史平面工具。

真机检查按[识别流程验收](anchor-recognition.md#验证)与[媒体边界](scene-asset.md#流式播放的验证边界)执行。Worker 与原生 API 替身、开发者工具编译、实际手机识别分别报告。

生产渲染固定 Three 0.183.2，灯光与环境共用 Web 的 Scene Lighting 包。普通素材使用共用默认值，Scene 使用播放清单中的独立配置；共享相机画面与深度缓冲，环境纹理由 ARRuntime 统一回收。协议和验证边界见[场景播放](scene-asset.md#灯光与环境)。
