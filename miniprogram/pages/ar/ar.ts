import { CONFIG } from "../../utils/backend";
import { renderSize } from "../../utils/render-size";
import { activityData, activityKindData, activityKindMethods, activityMethods } from "./modules/activities";
import { recognitionData, recognitionMethods } from "./modules/recognition";
import { runtimeData, runtimeMethods } from "./modules/runtime";
import { sensorData, sensorMethods } from "./modules/sensors";
import { uiData, uiMethods } from "./modules/ui";

Page({
  data: { width: 300, height: 300, renderWidth: 300, renderHeight: 300,
    ...activityKindData, ...activityData, ...recognitionData, ...runtimeData, ...sensorData, ...uiData },
  ...activityKindMethods, ...activityMethods, ...recognitionMethods, ...runtimeMethods, ...sensorMethods, ...uiMethods,
  onHide() {
    (this as any)._pageVisible = false;
    this.clearRecognitionHint();
    this.setData({ keyboardHeight: 0 });
    (this as any)._activityVisible = false;
    (this as any)._activityRequest = ((this as any)._activityRequest || 0) + 1;
    this.selectComponent("#main-frame")?.pauseRetrieval();
  },

  onShow() {
    (this as any)._pageVisible = true;
    this.syncUI();
    (this as any)._activityVisible = true;
    void this.refreshActivities();
    this.selectComponent("#main-frame")?.resumeRetrieval();
  },
  onLoad(_options: Record<string, string | undefined>) {
    // CONFIG 已在扫码或选择浏览记录时设置；
    // ar.ts 始终由 goToAR() 跳转进入，不应在此持久化 URL 参数，
    // 否则微信「最近使用」场景下的过期 URL 会覆盖更新的 Storage 扫码结果。
    if (!CONFIG.organizationId || !CONFIG.workspaceId) {
      wx.redirectTo({ url: "/pages/entry/entry" });
      return;
    }
    const {
      windowWidth: width,
      windowHeight: height,
      pixelRatio: dpi,
    } = wx.getSystemInfoSync();
    this.setData({ width, height, ...renderSize(width, height, dpi) });
    this.syncUI();
    this.startSensors();
  },
  onUnload() {
    (this as any)._pageVisible = false;
    this.clearRecognitionHint();
    (this as any)._unloaded = true;
    (this as any)._activityVisible = false;
    (this as any)._activityRequest = ((this as any)._activityRequest || 0) + 1;
    (this as any)._uiRegistry?.dispose();
    this.stopSensors();
  },
});
