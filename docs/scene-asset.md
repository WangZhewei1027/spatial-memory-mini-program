# Scene 播放与扫码预览

Scene、基础 Asset 属于团队，地图合集通过 Placement 引用它们。Scene 保存即生效，没有发布、版本选择或旧协议分支；地图和独立预览均读取最新保存的 `scene.document`，模型、图片、音频和视频按团队 Asset ID 解析当前 URL。修改资产后，下次加载场景使用新资源。

## 地图合集

GPS、巨大模型、商户及识别点接口返回地图 Placement，返回值的 `id` 是投放 ID。小程序使用它做去重、容量管理和获取内容；不要把它当作基础 Asset ID。既有 `workspaceId` 参数表示地图合集，`organizationId` 表示团队。

地图中的 Scene 继续进入统一素材放置队列，通过 `backendRpc("get_scene_asset", { asset_id, p_workspace_id, p_organization_id })` 请求 `/api/miniapp/assets/scene`；这里 `asset_id` 是发现接口返回的 Placement ID。没有独立内容版本。归档 Scene 不破坏已存在的地图引用，但不能新增投放。

## 微信扫码独立预览

管理端 Scene 编辑器的二维码与地图合集共享微信生成和 OSS 缓存流程。入口为 `pages/index/index?organizationId=<teamId>&sceneId=<sceneId>`。扫码或从主页选择公共场景时，小程序先记录入口，再打开 `pages/scene/scene`。Scene 不请求 GPS。已打开的场景可在「我」的浏览记录中再次打开；直接调试无参数的 Scene 页面也可恢复最近的 Scene。

预览页调用 `POST /api/miniapp/scenes/preview`，请求 `{ scene_id, organization_id, supports_vps: true }`。接口校验团队归属、团队和场景的归档状态，返回不可缓存的当前场景。已归档 Scene 的独立预览不可用。未保存的本地编辑不会进入预览。

绑定 VPS 地图的场景在清单顶层返回 `vps: { versionId, calibration: { origin, up, xAxis, metersPerUnit } }`。手机验证地图版本和当前帧编号，首次匹配成功时在地图中自动放置并播放演出。校正采用取图时同一 VisionKit 会话的相机位姿与投影，场景内的长度按米保持。

- 手机向同一后端的 `POST /api/miniapp/scenes/localize` 发送灰度帧、内参、帧编号、团队、场景与地图版本。成功响应的 `map_from_camera` 为 COLMAP 相机到地图的 3×4 行主序变换，地图检索和特征匹配由服务端完成。
- 首次寻找间隔约为上次响应后 1.2 秒，服务排队或地图载入中时为 2 秒，画面会说明原因。已定位后约 4.5 秒校正一次，服务变慢时按响应时间自动放宽，最长约 20 秒；校正请求附带 `refresh=1`，忙时先让给还没看到内容的人。各间隔带少量随机量，避免同时扫码的手机一起重试。短暂 VPS 失配时微信本地追踪继续更新视角。SLAM 失去追踪时隐藏场景、暂停演出；再次定位后恢复先前播放状态。退出页面释放采样缓冲和进行中的请求。
- 地图标定中的 `origin` 是场景原点在重建坐标系中的位置，`up` 是场景 +Y，`xAxis` 提供 +X 方向，+Z 为 +X 与 +Y 的叉积。米制比例在两套坐标系的边界使用一次。

未绑定 VPS 地图的场景沿用手动放置。

- 场景模型、文字与媒体占位对象准备后，获得有效相机帧即启用「放置场景」按钮。只有点击才显示整场，不再等待两秒自动放置。
- 显示时取 SLAM 相机的位置与水平朝向，用共享 Scene Core 的 `scenePlacementFromCamera` 对齐场景的 `content.viewerPosition`。缺省观看位置为 `(0, 1.5, 2)` 米，对应场景原点在手机前方 2 米、下方 1.5 米；手动放置、GPS 和识别点触发的 Scene 使用同一基准。Web 保存自定义观看位置后，下次加载按同一位置参数放置，实例局部坐标不变。1.5 米是约定的观看高度，不是设备实测地面；Scene 放置后留在 SLAM 世界空间，不使用平面 hitTest。
- 点击时若相机帧已超过 250ms，等待新相机画面，等新帧后可再次点击。隐藏页面、AR 错误、重试或卸载会取消加载并释放迟到的资源。
- 画布占满页面，悬浮按钮显示加载 / 定位 / 放置 / 重试状态。放置后显示两个圆形图标按钮，用于切换播放/暂停，以及从头播放。纯音频或出场后没有可点击内容时仍可操作。错误通过临时提示展示，空场景不会占用播放容量。

## 播放器

运行时接收 `schemaVersion: 4/5/7/8/9` 的 composition manifest；后端将 schema 6 编辑文档编译为播放协议，不是资产内容版本。旧平铺模型为 4，带分组模型为 5，包含文字、媒体或出入场的演出为 7，透明度、音量关键帧或空间音频为 8，显式保存观看位置为 9。协议 9 必须包含有限 XYZ `viewerPosition`，水平 X/Z 不能同时为零；省略观看位置的既有场景使用共享默认位置。发布这些 Web 新功能时须配套发布本播放器，旧小程序会拒绝不支持的协议。资源、实例、关键帧数量、演出时长及分组层数不设业务上限。校验保留有限数值、正尺寸/速率、非负时间、透明度/音量 0–1、引用完整性及显式 visited 循环检测。实例独立克隆，使用米制 `position`、Euler XYZ 弧度 `rotation` 和 `scale`，不归一化尺寸。Web 旋转字段显示度，保存与两端采样使用弧度并保留多圈值。

场景播放器、播放协议检查、场景里的文字／图片／视频／音频表面和 GLB 解析都在共享包 `scene-player` 中（相邻 Web 仓库的 `packages/scene-player`），并使用零依赖的 `@spatial-memory/scene-core` 2.7.0。`lib/scene-runtime/composition.js`、`media.js` 和 `lib/three-runtime/resources.js`、`text.js` 只负责把微信的能力交给共享包：读文件、解码图片、离屏画布，以及原生音视频（`lib/scene-runtime/media-*.js`）。实例结构为 instanceRoot → `pivot` → GLB：共享包 `scene-player` 的 `groundPivot` 按包围盒把底部中心对齐到实例原点，Web 场景编辑器调用同一个函数；独立材质与淡入淡出、动画片段的选取、模型缓存与释放也来自这个包（`lib/shared/scene-player.js`）。普通地图模型的尺寸归一化不适用于 Scene，偏移在 AnimationMixer 驱动的子树之外。schema 5 清单可带 `groups`：分组是带变换和轨道的空 `THREE.Group`，实例和子分组按 `parent` 挂到对应分组下，Core 用同一时钟采样分组与实例；schema 4 平铺清单从不构建分组。每实例可选 `tracks` 保存 9 个变换通道，以及 schema 8 的 `opacity`、`volume` 数值关键帧（音量仅用于音频/视频）：`{ time, value, handles: [inX, inY, outX, outY], connectedRight }`；time 为秒，`connectedRight: false` 表示保持到下一关键帧，其余使用左右相邻帧的 Bezier 出/入柄采样。没有轨道时使用静态姿态。GLB 动画继续由 Three.AnimationMixer 求值。每个播放器持有独立 Core，`dispose` 清空订阅、绑定与内容引用；宿主释放模型、媒体资源和帧时钟。暂停不推进时间；循环保留跨边界余量；结束冻结。地图、识别命中和扫码查看的 Scene 共用同一套加载与挂载（`assets/scene.js`），放置后自动播放，轻触画面不控制播放；独立场景预览页提供播放和从头播放按钮。整场登记一个 `nodeList` 条目，容量桶最多 1 场，替换时整场回收。实例不参与普通素材斥力。任一资源、动画片段或播放中的画面解码失败会释放整场并报告错误（视频音轨失败只降级为无声）；已挂载失败场景也会退出容量队列。

### 演出素材与同一时间轴

- `asset` 与 `text` 二选一。文字内容、颜色、字号（米）、宽度（米）、对齐和可选背景直接保存在 Scene；不创建团队素材。换行、底边中心和纹理尺寸规则与 Web 相同，字形取决于设备字体。
- `timing` 的 `startSeconds/endSeconds` 控制出入场，结束点不包含；null 跟随场景时长。`fadeInSeconds/fadeOutSeconds` 使用共享线性包络，同时改变画面透明度和声音音量。旧模型未设 timing 时全程可见、结束定格。
- `opacity` 及同名关键帧控制可视素材的不透明度（0–1），与出入场包络相乘；`volume` 关键帧在同一播放头采样，与出入场声音包络相乘。视觉透明度不会静音视频或音频，暂停/跳转也应用当前值。
- `media.spatial` 开启位置音频，`refDistance` 为保持原音量的距离、`maxDistance` 为衰减计算的最远距离、`rolloffFactor` 为衰减强度；距离单位为米。播放器每帧使用 SLAM 相机世界位置和音源世界位置（包含场景投放、分组及位置关键帧），按共享 Core 的反距离公式衰减。最大距离以外保持该距离的增益，不会突然截断。默认关闭，旧场景音量保持不变。原生 `InnerAudioContext` / `MediaAudioPlayer` 没有可接入 WebAudio 的流式节点及声像接口，因此小程序支持距离衰减，Web 另外提供左右声像。保留保存音量、关键帧、淡入淡出与边下载边播放，不为声像切换成整文件 PCM 下载。
- `media` 支持素材内裁切、音量、静音、片段循环，音视频固定原速播放，`playbackRate` 固定为 `1`。普通音频直接将远程 URL 交给原生 `InnerAudioContext({ useWebAudioImplement: false })`，边缓冲边播放；不设置倍率，不经过完整下载和 PCM 解码。旧 WebM/Ogg/FLAC 等跨端原生格式不统一的音频保留 WebAudio 下载/解码路径，直接播放原始 PCM，不做重采样。
- 新上传视频为 H.264/AAC MP4，服务端 faststart 把索引放到头部。播放器只用 HTTP Range 读取 MP4 atom 头和 moov（上限 2 MiB），取得时长/音轨信息，再将远程 URL 交给 VideoDecoder，避免等待完整下载。旧 MP4 也可按 atom 偏移读取尾部索引；旧 WebM 或不支持 Range 的服务器保留下载后本地检查的兼容路径。网络请求失败不触发第二次整文件下载。
- 视频画面使用手动模式，以毫秒 seek 到共享 `mediaTime` 算出的源时间，合并等待中的定位请求并复制 RGBA 帧为独立纹理。视频音轨使用另一只 audio-only、PTS 模式的远程 VideoDecoder 和 MediaAudioPlayer，画面 seek 不打断声音；音量按同一包络更新，暂停立即静音，恢复与跳转重新定位音轨。已读到结尾（`ended`）的音轨解码器不再复用：循环或跳转时换一对新的解码器与播放器，避免真机上对 EOF 解码器的停止/定位/播放永不返回。播放中每步原生操作限时 6 秒，超时或失败后重建并重试，连续 2 次重建仍失败才报告“视频音轨播放失败”；音轨失败只停止声音并提示，画面与整场演出继续播放。旧容器的本地音轨保留 WebAudio 缓冲路径。无音轨或静音视频不创建音频播放器。
- 两端共用 `mediaPreloadIds`：准备全部当前有效音视频，再准备未来 5 个场景秒内最近的 2 条媒体（包含整场循环的下一轮）。未进入窗口不分配播放器；离开窗口释放媒体和待处理 Range 请求。暂停、跳转仍按当前时间重新计算窗口；未来素材只准备裁切起点，预加载不会发声。
- 音频连续播放由原生音频时钟推进，不以每帧读取的 `currentTime` 偏差触发 seek。主动跳转、重启和整场循环通过明确的定位序号同步；原生流式音频与视频音轨在片段循环边界定位，WebAudio 使用原生片段循环。暂停立即停止声音，异步 seek 的旧结果不能覆盖新的暂停或定位操作。演出时钟保留掉帧经过的真实时间，后台恢复重置帧计时基线。
- `pause/seek/restart/update` 同时更新变换、动画、可见性、透明度与媒体位置。暂停定位不会播放声音；退出或后台会停止声音，取消晚到结果并释放解码器、纹理、临时文件与音频上下文。
- 格式支持取决于微信设备的原生解码器。开发者工具不支持 VideoDecoder.start，不能用模拟器证明真机视频通过。建议用自带 H.264/AAC 样例进行真机验证，并检查长视频/多音轨的内存及取帧吞吐。

Core 提供 `play/pause/seek/advance/sync/sample/subscribe/observe/bind/dispose`，不依赖 DOM、全局 RAF、定时器或项目注册表。Core 与场景播放器一起打进 `lib/three-runtime/vendor/three.js`，上传包里只有一份；`lib/scene-runtime/vendor/scene-core.js` 转发到这份代码，`build-info.json` 记录版本和源码哈希。更新 npm pack 快照及构建步骤见相邻 Web 仓库 `packages/scene-core/README.md`。旧 schema 4/5 编辑文档与 Theatre 状态只在后端标准数据库迁移中转换和归档，小程序没有旧协议运行时分支。

`npm test` 覆盖实际 Three 播放器、地图队列、手动放置、重复点击、跟踪间断、后台取消、异步资源释放和错误重试。开发者工具的无相机联调见 [场景自动联调](scene-auto-debug.md)；VisionKit 相机背景、图像识别及实际展示效果需真机验证。

`npm run test:scene-memory` 检查反复装载后的对象回收与堆内存平台期；开发者工具可在联调页 query 加 `stressCycles=100` 检查实际 WebGL 资源计数。两端模型矩阵与媒体/文字比对脚本位于相邻 Web 仓库，通过 `npm run test:cross-runtime` 一起执行。媒体适配器独立测试为 `npm run test:scene-media`；当前模拟器与测试边界见 [自动联调](scene-auto-debug.md)。

### 流式播放的验证边界

`test-scene-audio-sync.cjs` 从实际 composition 驱动媒体，覆盖每 500ms 更新的原生时钟读数、掉帧、250ms 主动跳转、循环和异步定位。`test-scene-soundtrack-sync.cjs` 覆盖原生视频音轨与缓冲音频的连续播放、定位优先级和释放。`test-scene-media.cjs` 覆盖头部/尾部 moov 分段读取、无整文件下载、静默预热、进出窗口释放、慢 seek 不追逐时钟导致永不播放、暂停取消晚到结果、完整 dispose；跨端实适配器测试覆盖原速播放、循环/裁切/淡变与播放时跳转。schema 8 回归另外覆盖可视透明度与声音独立、音量自动化乘距离衰减、场景/分组世界变换和相机转向；所有原生声音路径继续验证无整文件下载。模拟器可验证原生音频和 WebGL 文字，但不能代替真机验证 VideoDecoder/MediaAudioPlayer 的弱网重缓冲、音画漂移及多轨吞吐。音频-only 解码器未提供可读播放时钟，视频音轨在明确的定位操作完成后开始播放；真机网络停顿后的精确同步仍须验收。

官方接口依据（2026-10-29 核对）：[VideoDecoder.start 支持 HTTP(S)](https://developers.weixin.qq.com/miniprogram/dev/api/media/video-decoder/VideoDecoder.start.html)、[InnerAudioContext 格式支持](https://developers.weixin.qq.com/miniprogram/dev/api/media/audio/InnerAudioContext.html)、[原生音频驱动及释放](https://developers.weixin.qq.com/miniprogram/dev/api/media/audio/wx.createInnerAudioContext.html)、[MediaAudioPlayer API](https://developers.weixin.qq.com/miniprogram/dev/api/media/audio/MediaAudioPlayer.html)。

### iOS 静音开关与音频通道

AR 声音按媒体播放：iOS 静音开关打开时仍应出声，并且走扬声器。`wx.setInnerAudioOption` 的 `obeyMuteSwitch` 默认是 `true`，即遵循静音开关，这就是此前静音模式下无声的原因。`lib/three-runtime/audio-output.js` 在每个运行时第一次创建声音前调用一次 `wx.setInnerAudioOption({ obeyMuteSwitch: false, mixWithOther: false, speakerOn: true })`，该选项对整个小程序全局生效，各播放点不再单独设置。这个调用不放在 `App.onLaunch`，只扫码或浏览无声内容时不会改动音频设置；文档没有说明设置调用本身是否会打断其他 App 的声音。调用失败会在下一次出声前重试；1 秒内没有回调就不再等待，也不重复调用；不支持该接口时照常播放。

| 出声路径 | 接口 | 静音开关 |
| --- | --- | --- |
| 地图音频素材（`components/xr-start/assets/audio.js`）、Scene 普通音频（`media-audio.js`） | `InnerAudioContext`（`useWebAudioImplement: false`） | 文档明确受 `setInnerAudioOption` 控制；`InnerAudioContext.obeyMuteSwitch` 从基础库 2.3.0 起不生效 |
| Scene 旧格式音频、旧容器视频音轨（`media-audio-buffered.js`） | `WebAudioContext` | 文档写明 `setInnerAudioOption` 不兼容 WebAudio，也没有给出其他开关；静音模式下的行为未确认 |
| Scene 视频音轨（`media-video-audio.js`）、地图视频（`lib/three-runtime/video.js`） | `VideoDecoder` + `MediaAudioPlayer` | 文档未提静音开关和 `setInnerAudioOption`；行为未确认 |
| Scene 视频画面（`media-video.js`） | `VideoDecoder`（`abortAudio: true`） | 不出声 |

项目不使用 `<video>` 组件或背景音频。WebAudio 和视频音轨路径也会先调用该选项（不影响播放），但它们是否随之在静音模式下出声，只能在真机上确认。`speakerOn: true` 时客户端忽略 `mixWithOther`，强制与其他音频互斥，因此 AR 声音开始播放时会停止其他 App 的音乐。混播需要改用听筒，不适合 AR 外放。`mixWithOther: false` 只是把这一实际行为写明。

`test-audio-output.cjs` 覆盖选项取值、全局只设置一次、失败重试与超时、各路径在创建原生播放器前完成设置，以及等待期间退出时不创建播放器；`test-ar-runtime.cjs` 覆盖地图音频。静音开关的实际效果只能在 iPhone 上验证：开关开/关 × 地图音频、Scene 音频、Scene 视频音轨、地图视频和旧格式音频，并观察其他 App 的音乐是在 AR 出声时才停止，而不是一打开小程序就停止。

官方依据（2026-11-17 核对）：[wx.setInnerAudioOption](https://developers.weixin.qq.com/miniprogram/dev/api/media/audio/wx.setInnerAudioOption.html)（选项、默认值、全局生效、`speakerOn` 与 `mixWithOther` 的关系、不兼容 WebAudio）、[InnerAudioContext.obeyMuteSwitch 废弃说明](https://developers.weixin.qq.com/miniprogram/dev/api/media/audio/InnerAudioContext.html)、[wx.createMediaAudioPlayer](https://developers.weixin.qq.com/miniprogram/dev/api/media/audio/wx.createMediaAudioPlayer.html)、[wx.createWebAudioContext](https://developers.weixin.qq.com/miniprogram/dev/api/media/audio/wx.createWebAudioContext.html)。

生产配置：媒体 OSS/CDN 域名须同时加入微信后台的 `request 合法域名`（MP4 Range 索引请求）和 `downloadFile 合法域名`（旧素材兼容路径及图片/模型）。开发者工具关闭域名校验不能替代体验版/正式版配置。

## 灯光与环境

播放 schema 10 支持完整 `content.lighting`，可同时包含 `viewerPosition`。在分配资源前校验颜色、枚举、数值范围和完整字段；旧版本不能携带灯光设置。现有 4/5/7/8/9 场景继续播放并使用共用默认灯光。

生产 Three 固定为 0.183.2，与 Web 相同。共享包 `scene-lighting` 与 `scene-player` 的快照（`vendor/shared/`）随 `build:three-runtime` 打入 runtime，共用 sRGB、无色调映射、曝光 1、无阴影、无 MSAA、预计算的摄影棚环境贴图和文字栅格化。环境贴图随包发布，不在手机上生成，因此不依赖半浮点渲染目标；带透明玻璃的模型会先复制相机画面，透过玻璃看到实景。灯光与环境方向随 Scene 放置旋转，多场景分次绘制且共享深度缓冲，独立灯光不会串扰；相机背景仍由 VisionKit 绘制。环境贴图由 ARRuntime 拥有并释放。Web 新灯光配置上线前先发布此播放器。

Web `test:cross-runtime` 包含相同 GPU 和投影下的实际两端 renderer 像素对比；真机还需验证相机背景、反光/粗糙/玻璃模型与多 Scene 同屏。Node 替身和浏览器 GPU 对比不替代原生手机验收。
