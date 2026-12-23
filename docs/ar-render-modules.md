# AR 渲染模块与独立 Layer

渲染层、相机会话和帧循环来自 Web 仓库的共享包 `ar-runtime`（本仓库的 `lib/shared/ar-runtime.js`），手机网页和 iOS 使用同一份实现；`lib/three-runtime/` 下的同名文件只负责接入 VisionKit。`RenderLayers` 管理注册、生命周期、异步代次、节点所有权和逐层合成。`ARRuntime` 仍只创建一个 Canvas、WebGLRenderer 和 VisionKit 会话；渲染器不识别具体业务模块。装配入口为 `components/xr-start/render-modules/index.js`，与页面 UI 注册表分别管理 3D 内容和 WXML slots。

AR 视图自身（`components/xr-start/core.js`、`matching/`、`assets/`、`effects/`、`render-modules/` 和各活动的图层）来自共享包 `ar-features`，由 `npm run sync:shared` 逐文件生成到本仓库；`components/xr-start/index.js` 只是微信组件外壳，负责查找画布、读取触摸坐标并把生命周期交给 `core.js`。

## 当前模块

| ID | 内容 | 深度策略 | 内容管理 |
| --- | --- | --- | --- |
| `world` | GPS / 识别发现的普通素材及巨大模型 | shared | 普通素材串行队列、容量桶与模型缓存 |
| `scene` | 地图 Scene 和独立 Scene 预览 | shared | 独立加载队列与取消代次；整场播放、灯光与资源释放 |
| `forest` | 林路的树、叶片、树牌和环绕留言 | shared | 独立树木索引、位置参考、模型生成队列和点选 |
| `danmaku` | 活动历史留言与发送动画 | isolated | 独立请求、身份、队列、容量、避让与飞行动画 |
| `confetti` | 彩带 | isolated | 独立生成定时器、节点及回收 |

`forest` 和 `danmaku` 两层由各自的活动定义注册（见[活动接口](activities.md#活动接口)），装配入口遍历登记表，不写活动的名字。入口把新的活动列表广播给每个活动层，用 `dispatchActivity(type, action, payload)` 把某种活动自己的动作交给它的层；点到活动层的物体时，由该层的 `pick` 给出要交给页面的动作。

GPS / 图像识别是普通内容的发现方式，不各建一套渲染器。Scene 与普通内容保留共享的空间深度。弹幕仍采用 SLAM 世界坐标，但不参与普通素材的容量、布局、斥力或透明排序；其屏幕像素可以覆盖 Scene，即便弹幕在几何上离相机更远。

活动源使用服务器记录 ID，在自己的索引内去重，不再向普通素材允许集合插入 `activity:` ID。历史留言上限 20，已发送留言上限 8；待生成历史队列上限 40，每帧至多创建一条且间隔至少 40 ms，参数见 `config.js` 的 `danmaku`。普通素材和活动素材可复用纯文字生成器，但互不持有对方的节点。

### 林路

[`activities/forest/layer.js`](../miniprogram/activities/forest/layer.js) 复用活动发现结果。对范围内的启用活动按投放获取可见树和印记，最多三个请求并行。合并预设点位与活动快照中的独立树落点，即使预设点位为空也能发现树。按距离保留 40 米内最近十棵树，每棵最多展示最近 36 片回应叶，每个有效位姿帧最多生成一棵。完整留言与其余树可在[林路页面](activities.md#林路)查看。

首个可用位姿结合 GPS 和当时的罗盘朝向建立近似的地理参考，后续依靠同一 SLAM 会话提供视差。缺少朝向时用当前相机前方作为参考方向。独立树按 `location` 放置，原有点位树按点位加 `ar_offset` 的东、北偏移放置，距离过近时保留至少 1.2 米的观看距离。重叠的树干在画面中错开，保存的落点和距离判断保持不变。定位精度和相机高度会影响实际观感，树的位置不能用于精确导航。

种植相机的 `forest-nearby` 层与地图 AR 的 `forest` 层复用筛选、排队、树模型和释放逻辑。[林路页面](../miniprogram/pages/forest/nearby.ts) 在真机相机启动后取得 WGS84 定位并监听前台位置变化，每 10 秒检查所选投放及其快照，未收到持续定位时补取位置。相机仅接收当前活动，排除本次仍保留真实平面落点的树。离开范围、定位失效或活动停用后移除对应节点。离开相机时注销监听并丢弃晚到响应。

种植页由 [`forest-plane`](../miniprogram/components/forest-plane/plane.js) 单独注册 `planting` 层。手机上通过 VisionKit 的 `hitTest` 取得落点。中心光圈仅供瞄准，轻触或点击预览时重新检测，成功后固定树根的世界坐标。预览树和已种树复用下述树形生成器。离开种植页时释放光圈、树木、阴影纹理和相机会话。

[`activities/forest/tree.js`](../miniprogram/activities/forest/tree.js) 用 Three.js 实例化网格生成树枝、不同印记的叶形、花期、枯萎和在场效果。每棵树独立生长，最近几条可见留言围绕各自的树干旋转。射线和普通素材一起按命中距离判断，所属树节点带投放与树 ID。审核隐藏、暂停、超出范围时移除节点，30 秒未更新则清理旧展示。层重置时释放实例化缓冲区、材质、几何和树牌纹理，拒绝迟到的定位上下文和活动响应。

## 注册接口

```js
const layer = runtime.layers.register({
  id: "new-activity",                 // 注册表内唯一，可在卸载后重新注册
  label: "新活动",                    // 顶部调试栏标签
  order: 150,
  space: "world",                    // world 或 view
  depth: "isolated",                 // shared 或 isolated
  lit: false,                        // 无灯光文字/粒子不创建环境光资源
  actions: { update: payload => updateContent(payload) },
  onFrame: ({ dt, now, camera, tracking }) => animate(dt, camera),
  onResize: ({ width, height }) => resizeLayout(width, height),
  onResume: () => resumeWork(),
  onPause: () => pauseWork(),
  onReset: reason => clearOwnedState(reason),
  onDispose: () => removeSubscriptions(),
});
```

模块通过 `runtime.layers.dispatch(moduleId, action, payload)` 通信。暂停、禁用、卸载后的动作不执行，未知动作不透传；相机、Renderer 和其他模块的内部状态不属于业务动作包。

句柄提供 `root`、`active`、`enabled`、`capture()`、`mount()`、`remove()`、`clear()`、`setEnabled()` 和 `dispose()`。`root` 用于局部变换和只读遍历，节点所有权必须通过 `mount/remove` 登记。一个节点只能被一个 layer 持有。

```js
const current = layer.capture();     // 在开始异步任务前捕获
const resource = await loadResource();
layer.mount(resource.node, {
  current,
  dispose: () => resource.dispose(), // 完整释放该实例及其 GPU / 媒体资源
});
```

`clear`、暂停、禁用、卸载都会使旧 `current()` 返回 false。迟到的 `mount` 立即调用清理函数，不挂入场景；卸载后用相同 ID 注册新模块也不能复活旧任务。自定义 `dispose` 负责完整资源释放，省略时默认调用 `disposeTree`。共享模型继续通过 cache handle 归还引用，不能直接销毁共享模板。

## 生命周期

- 注册：创建独立 Scene/root，通知初始尺寸；宿主已运行且模块启用时调用 `onResume`。
- 宿主开始/暂停：统一通知各模块；暂停取消在途代次、停止帧更新及绘制。通用注册表可保留已挂载节点，当前空间业务模块在 `onPause` 中清空，确保媒体、定时器和旧 SLAM 内容停止。
- `clear(reason)`：只重置该模块、释放自己的节点；其他模块不受影响。`onReset` 清理请求、队列、索引等非 Three 状态。
- `setEnabled(false)`：暂停并清空该模块；重新启用后进入新代次。UI 收起或切换底部标签不会触发这项操作。
- `dispose()`：注销单个模块；重复调用无副作用。运行时退出释放所有模块后才销毁 Renderer。
- 空间跟踪暂时丢失：暂停 world 模块的帧更新及绘制，保留原有世界位置；不等同于会话退出。view 模块使用原点相机，可以继续显示。

纯匹配模式下，重扫、命中和移动重扫清空 `world/scene`；混合模式仅移除其中匹配来源的节点和排队内容，并以匹配取消标记拒绝迟到加载，保留 GPS 节点、队列及 layer 代次。两者都保留活动请求与排队。切换发现模式、进入后台、会话错误和退出清理所有内容。Scene 的请求与素材加载队列分离，慢模型加载不会阻塞 Scene；旧 Scene 请求的完成回调不能清掉新一代的加载状态。

## 合成与诊断

每帧先绘制原生相机背景，再绘制所有 shared 模块，最后按 `order` 绘制 isolated 模块。同策略、同顺序时按注册先后排序。shared 模块限定使用 world 相机；isolated 模块在绘制前只清除深度，不清除颜色，保留自身内部的深度和透明排序。各 Scene 的背景保持透明，已有独立 Scene 灯光流程在各自 layer 内运行。

`space: "view"` 使用原点相机与当前投影，适合相机相对提示；`space: "world"` 使用同一原生 SLAM 相机。模块数量不受 Three.js 32 位 Layers 掩码限制；每个可见模块会增加绘制开销，不意味着可以无限增加同时在场的内容。无需为每层创建全屏离屏纹理。

单个模块更新或绘制失败时禁用并释放该模块，同时报告错误，其他模块继续运行；相机和 WebGL 上下文丢失仍属于整个运行时错误。层状态变化通过 `renderlayers` 事件进入页面运行时模块，再由 UI 注册表 `publishDebug` 发布到顶部；同一轮同步变化合并发送。多通道 GPU 提交统计按帧累计。

## 验证

`npm run test:render-layers` 覆盖共享/独立深度绘制顺序、view 相机、注册与重复注册、单层开关/重置/卸载、异步迟到释放、模块异常隔离，以及 Scene 独立队列的同 ID 竞态。`test:ar-runtime` 使用真实 Three 节点验证识别与弹幕共存、重扫保留、独立关闭与整体退出；`test:activities` 覆盖活动发现和审核/范围变化；`test-scene-asset` 覆盖真实组件前后台与播放资源回收。

浏览器 WebGL2 像素测试确认：普通内容与 Scene 共享遮挡，独立活动层覆盖更近的普通内容，禁用活动层恢复原画面。该测试和 Node/native API 替身不能替代真机 SLAM、原生媒体、发热及帧率验收。
