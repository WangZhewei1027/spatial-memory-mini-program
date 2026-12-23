import { CONFIG, isSceneConfig } from "../../utils/backend";
import { renderSize } from "../../utils/render-size";
Page({
  _stateBeforeTracking: "loading",
  data: { sceneId: "", organizationId: "", width: 0, height: 0, renderWidth: 0, renderHeight: 0, state: "loading", playback: "paused", message: "正在启动 AR 相机…", invalid: false },
  onLoad(options: Record<string, string>) {
    const entry = options.sceneId || options.organizationId ? options : CONFIG;
    if (!isSceneConfig(entry)) {
      this.setData({ invalid: true, state: "error", message: "场景二维码无效，请重新扫码" });
      return;
    }
    const { windowWidth, windowHeight, pixelRatio } = wx.getSystemInfoSync();
    const height = Math.max(1, windowHeight);
    this.setData({ sceneId: entry.sceneId, organizationId: entry.organizationId, width: windowWidth, height,
      ...renderSize(windowWidth, height, pixelRatio) });
  },
  onSceneStatus(event: WechatMiniprogram.CustomEvent<{ state: string; message: string }>) {
    this.setData(event.detail);
  },
  onRenderStatus(event: WechatMiniprogram.CustomEvent<{ state: string; message: string }>) {
    const { state, message } = event.detail;
    if (state === "trackingready") return;
    if (state === "tracking") {
      this._stateBeforeTracking = this.data.state;
      this.setData({ state: "tracking", message });
      return;
    }
    if (state === "trackingrestored") {
      const previous = this._stateBeforeTracking || "loading";
      this.setData({ state: previous, message: previous === "ready" ? "" : previous === "placeable" ? "点击放置场景" : "正在加载场景…" });
      return;
    }
    this.setData(event.detail.state === "error"
      ? { state: "error", message: event.detail.message || "AR 启动失败，请重试" }
      : { state: "loading", message: message || "正在启动空间追踪，请缓慢左右移动手机…" });
  },
  onScenePlayback(event: WechatMiniprogram.CustomEvent<{ state: string }>) {
    this.setData({ playback: event.detail.state });
  },
  togglePlayback() { this.selectComponent("#preview")?.toggleScenePreviewPlayback(); },
  restart() { this.selectComponent("#preview")?.restartScenePreviewPlayback(); },
  retry() { this.selectComponent("#preview")?.retryScenePreview(); },
  place() {
    if (this.data.state === "error" || this.data.state === "empty") this.retry();
    else if (this.data.state === "placeable") this.selectComponent("#preview")?.placeScenePreview();
  },
});
