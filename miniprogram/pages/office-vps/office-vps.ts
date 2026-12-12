import {
  checkOfficeVps, downloadOfficeVpsSample, officeVpsBaseUrl, uploadOfficeVpsPhoto, locateOfficeVpsFrame,
  OfficeTableAnchor, OfficeVpsHealth, OfficeVpsResult, OfficeVpsSample,
} from "../../utils/backend";
import { alignTableCube, captureQueryCamera } from "../../utils/office-vps-slam";

type Kind = "live" | "sample";
type WindowInfo = Pick<WechatMiniprogram.SystemInfo, "screenHeight" | "windowHeight" | "statusBarHeight" | "safeArea">;
interface OfficeArFrame {
  width: number;
  height: number;
  data: ArrayBuffer;
  worldFromCamera: number[];
  projectionMatrix: number[];
  capturedAt: number;
}

interface OfficeArComponent {
  requestFrame(callback: (frame: OfficeArFrame) => void): boolean;
  setCubeMatrix(matrix: number[]): boolean;
  clearCube(): void;
  stop(): void;
}

const reasons: Record<string, string> = {
  too_few_features: "画面可辨认的细节太少。请同时拍入桌角、书架或门框。",
  too_few_2d3d_matches: "与办公室地图匹配的特征不足。请换角度，带入更多固定物体。",
  pnp_failed: "匹配点无法确定相机位姿。请对准有前后层次的景物重拍。",
  quality_gate_failed: "匹配质量未达到定位门限。请靠近有纹理的固定物体重拍。",
  cheirality_failed: "匹配点的空间关系不一致。请换个角度重拍。",
  implausible_focal_length: "焦距估计异常。请使用后置主摄 1× 重拍。",
};

function positionError(a: number[], b: number[]) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}

function rotationError(a: number[], b: number[]) {
  const dot = a.reduce((sum, v, index) => sum + v * b[index], 0);
  const cos = Math.min(1, Math.abs(dot) / (Math.hypot(...a) * Math.hypot(...b)));
  return 2 * Math.acos(cos) * 180 / Math.PI;
}

function formatDistance(distance: number, metersPerUnit?: number) {
  const units = distance.toFixed(3) + " 地图单位";
  return metersPerUnit ? units + "（" + (distance * metersPerUnit).toFixed(3) + " 米）" : units;
}

function readReference(text: string, scaleText: string) {
  const values = text.trim() ? text.trim().split(/[\s,，、]+/).map(value => value ? Number(value) : NaN) : undefined;
  const scale = scaleText.trim() ? Number(scaleText.trim()) : undefined;
  if (values && (values.length !== 3 || !values.every(Number.isFinite))) throw new Error("请填写完整的参考 X, Y, Z 坐标，或留空。");
  if (scale !== undefined && (!Number.isFinite(scale) || scale <= 0)) throw new Error("米制比例必须是大于零的数。");
  return { values, scale };
}

function describeResult(result: OfficeVpsResult) {
  const metrics: string[] = [];
  if (Number.isFinite(result.inliers)) metrics.push(result.inliers + " 个内点");
  if (typeof result.inlier_ratio === "number") metrics.push("内点占 " + (result.inlier_ratio * 100).toFixed(0) + "%");
  if (typeof result.median_error_px === "number") metrics.push("重投影中位数 " + result.median_error_px.toFixed(2) + " px");
  metrics.push("服务耗时 " + (result.elapsed_ms / 1000).toFixed(2) + " s");
  return metrics.join(" · ");
}

const coordinates = (values: number[]) => values.map(n => n.toFixed(3)).join("，");

Page({
  _active: false,
  _mapId: "",
  _lastLiveCenter: null as null | number[],
  _baseline: null as null | number[],
  _completedPhoto: "",
  _streamGeneration: 0,
  _tableAnchor: undefined as OfficeTableAnchor | undefined,
  _trackingEpoch: 0,
  _tracking: false,
  _anchored: false,
  _probeTimer: null as ReturnType<typeof setTimeout> | null,
  _streamPose: null as number[] | null,
  _streamReference: undefined as ReturnType<typeof readReference> | undefined,
  _frameTask: null as WechatMiniprogram.RequestTask | null,
  data: {
    endpoint: "", serviceState: "", ready: false, busy: false, working: "", hasSample: false,
    streaming: false, mountAR: false, streamRun: 0, streamStatus: "等待开始", streamProblem: "", streamSettings: false,
    streamCenter: "", streamForward: "", streamLastTime: "", streamMetrics: "", streamSize: "", streamGood: 0, streamCount: 0,
    streamError: "", streamDelta: "", streamTransportErrors: 0,
    headerTop: 24, headerHeight: 32, bottomInset: 12,
    detailsOpen: false, reprojection: "",
    photo: "", problem: "", needsSettings: false,
    referenceOpen: false, referenceText: "", scaleText: "",
    resultTitle: "", accepted: false, resultKind: "" as Kind | "", resultDetail: "", samplePhoto: "", metrics: "",
    center: "", rotation: "", referenceLabel: "", referenceError: "", angleError: "", repeatDistance: "",
    totalLive: 0, acceptedLive: 0, successRate: "", baselineText: "", photoDone: false,
  },

  onLoad() {
    // 微信页面实例只保证复制 data 和方法，运行状态归当前页面实例所有。
    this._active = true;
    this._mapId = "";
    this._completedPhoto = "";
    this._lastLiveCenter = null;
    this._baseline = null;
    this._streamGeneration = 0;
    this._tableAnchor = undefined;
    this._trackingEpoch = 0;
    this._anchored = this._tracking = false;
    this._probeTimer = null;
    this._streamPose = null;
    this._streamReference = undefined;
    this._frameTask = null;
    const menu = wx.getMenuButtonBoundingClientRect?.();
    const window = (wx as typeof wx & { getWindowInfo?: () => WindowInfo }).getWindowInfo?.();
    const headerTop = menu?.top || window?.statusBarHeight || 24;
    const headerHeight = menu?.height || 32;
    const safeBottom = window?.safeArea ? (window.screenHeight || window.windowHeight) - window.safeArea.bottom : 0;
    const endpoint = officeVpsBaseUrl();
    this.setData({ endpoint, headerTop, headerHeight,
      bottomInset: 12 + Math.max(0, safeBottom) });
    if (endpoint) return this.connect();
    this.setData({ serviceState: "请用微信开发版打开本页。" });
  },

  onHide() { this.stopStream(); },

  leavePage() {
    wx.navigateBack({ fail: () => wx.switchTab({ url: "/pages/me/me" }) });
  },

  onUnload() {
    this.stopStream();
    this._active = false;
  },

  applyHealth(health: OfficeVpsHealth) {
    const changed = !!this._mapId && this._mapId !== health.map_id;
    this._mapId = health.map_id;
    this.setData({ ready: true, hasSample: !!health.sample, serviceState: "已连接 COLMAP 定位服务" });
    if (changed) {
      this._lastLiveCenter = this._baseline = null;
      this._completedPhoto = "";
      this.setData({ totalLive: 0, acceptedLive: 0, successRate: "", baselineText: "", resultTitle: "",
        referenceText: "", scaleText: "", photoDone: false });
      throw new Error("地图版本已更新。请确认参考点后重新测试。");
    }
  },

  async connect() {
    if (this.data.busy || this.data.streaming || !this.data.endpoint) return;
    this.setData({ busy: true, ready: false, problem: "", serviceState: "正在连接本机服务…" });
    try {
      const health = await checkOfficeVps();
      if (this._active) this.applyHealth(health);
    } catch (e) {
      if (this._active) this.setData({ serviceState: "连接待确认", problem: (e as Error).message });
    } finally {
      if (this._active) this.setData({ busy: false });
    }
  },

  async startStream() {
    if (this.data.busy || this.data.streaming || !this.data.endpoint) return;
    const generation = ++this._streamGeneration;
    this._streamPose = null;
    this._anchored = false;
    this._tracking = false;
    this.setData({ streaming: true, streamRun: generation, mountAR: false, streamStatus: "正在核对地图…",
      detailsOpen: false, reprojection: "", streamProblem: "", streamSettings: false, streamLastTime: "",
      streamCenter: "", streamForward: "", streamError: "", streamDelta: "", streamMetrics: "",
      streamGood: 0, streamCount: 0, streamSize: "", streamTransportErrors: 0 });
    try {
      this._streamReference = readReference(this.data.referenceText, this.data.scaleText);
      const health = await checkOfficeVps(task => { this._frameTask = task; });
      if (generation !== this._streamGeneration) return;
      this._frameTask = null;
      this.applyHealth(health);
      this._tableAnchor = health.table_anchor;
      if (!this._tableAnchor) throw new Error("当前地图缺少会议桌锚点，请更新本机定位服务。");
      this.setData({ mountAR: true, streamStatus: "正在启动微信 AR 相机…" });
    } catch (e) {
      if (generation === this._streamGeneration) this.streamFailure((e as Error).message);
    }
  },

  arComponent(): OfficeArComponent | null {
    return this.selectComponent("#vps-ar") as unknown as OfficeArComponent | null;
  },

  currentArEvent(e: WechatMiniprogram.CustomEvent) {
    return this.data.streaming && Number(e.currentTarget.dataset.run) === this._streamGeneration;
  },

  arReady(e: WechatMiniprogram.CustomEvent) {
    if (this.currentArEvent(e) && !this._tracking) this.setData({ streamStatus: "缓慢移动手机，建立 SLAM 跟踪…" });
  },

  arTracking(e: WechatMiniprogram.CustomEvent<{ tracking: boolean }>) {
    if (!this.currentArEvent(e) || this._tracking === e.detail.tracking) return;
    this._tracking = e.detail.tracking;
    ++this._trackingEpoch;
    this.cancelProbe();
    this._anchored = false;
    this._streamPose = null;
    this.setData({ streamStatus: this._tracking ? "正在匹配办公室地图…" : "SLAM 跟踪中断，请缓慢移动手机",
      streamProblem: "", streamCenter: "", streamForward: "", streamError: "", streamDelta: "", streamMetrics: "", reprojection: "" });
    if (this._tracking) this.requestProbe();
    else this.arComponent()?.clearCube();
  },

  cancelProbe() {
    if (this._probeTimer !== null) clearTimeout(this._probeTimer);
    this._probeTimer = null;
    const task = this._frameTask;
    this._frameTask = null;
    try { task?.abort(); } catch (_) {}
  },

  scheduleProbe(delay: number) {
    const epoch = this._trackingEpoch;
    this._probeTimer = setTimeout(() => {
      this._probeTimer = null;
      if (this._tracking && this._trackingEpoch === epoch) this.requestProbe();
    }, delay);
  },

  requestProbe() {
    const component = this.arComponent();
    const epoch = this._trackingEpoch;
    if (!this._tracking || !component) return;
    const accepted = component.requestFrame((frame: OfficeArFrame) => {
      if (this._tracking && epoch === this._trackingEpoch) void this.matchFrame(frame, epoch);
    });
    if (!accepted && this._tracking && epoch === this._trackingEpoch) this.scheduleProbe(500);
  },

  async matchFrame(frame: OfficeArFrame, epoch: number) {
    const anchor = this._tableAnchor;
    if (!anchor) return;
    try {
      const camera = captureQueryCamera(frame.worldFromCamera, frame.projectionMatrix, frame.width, frame.height);
      if (!camera) throw new Error("相机标定暂不可用，等待下一帧。");
      const result = await locateOfficeVpsFrame(frame, camera.intrinsics, this._mapId, task => { this._frameTask = task; });
      if (!this._tracking || epoch !== this._trackingEpoch) return;
      const cube = result.ok && result.map_from_camera
        ? alignTableCube(anchor, result.map_from_camera, camera.worldFromCamera) : null;
      const matched = !!cube && this.arComponent()?.setCubeMatrix(cube) === true;
      if (matched) this._anchored = true;
      const center = matched ? result.camera_center : undefined;
      const pose = matched ? result.map_from_camera : undefined;
      // Only a VPS fix is an absolute map measurement for the accuracy panel.
      this._streamPose = center || null;
      const reference = this._streamReference;
      this.setData({
        streamCount: this.data.streamCount + 1, streamGood: this.data.streamGood + Number(matched),
        streamStatus: matched ? "VPS 已校准 · SLAM 跟踪中" : this._anchored ? "SLAM 维持位置" : "正在匹配办公室地图…",
        streamProblem: matched || this._anchored ? "" : reasons[result.reason] || "请朝向会议桌和周围的固定物体。",
        streamSize: frame.width + " × " + frame.height, streamMetrics: describeResult(result),
        reprojection: matched && typeof result.median_error_px === "number" ? result.median_error_px.toFixed(2) + " px" : "",
        ...(center && pose ? {
          streamLastTime: new Date(frame.capturedAt).toTimeString().slice(0, 8),
          streamCenter: coordinates(center), streamForward: coordinates(pose.map(row => row[2])),
          streamError: reference?.values ? formatDistance(positionError(center, reference.values), reference.scale) : "",
          streamDelta: this._baseline ? formatDistance(positionError(center, this._baseline), reference?.scale) : "",
        } : {}),
      });
    } catch (e) {
      if (this._tracking && epoch === this._trackingEpoch) {
        this._streamPose = null;
        this.setData({ streamStatus: this._anchored ? "SLAM 维持位置" : "正在重试 VPS",
          streamProblem: (e as Error).message, reprojection: "",
          streamTransportErrors: this.data.streamTransportErrors + 1 });
      }
    } finally {
      if (this._tracking && this._trackingEpoch === epoch) {
        this._frameTask = null;
        this.scheduleProbe(this._anchored ? 4500 : 1200);
      }
    }
  },

  toggleDetails() { this.setData({ detailsOpen: !this.data.detailsOpen }); },

  arError(e: WechatMiniprogram.CustomEvent<{ message?: string }>) {
    if (!this.currentArEvent(e)) return;
    const message = e.detail?.message || "微信 AR 相机已中断，请重新开始。";
    const denied = /auth.*den(y|ied)|permission.*denied|未授权|取消相机授权|请开启.*相机权限/i.test(message);
    this.streamFailure(denied ? "微信未获得相机权限，请在设置中允许后重试。" : message, denied);
  },

  streamFailure(message: string, settings = false) {
    this.stopStream();
    this.setData({ streamStatus: "实时定位已停止", streamProblem: message, streamSettings: settings });
  },

  stopStream() {
    if (!this.data.streaming) return;
    ++this._streamGeneration;
    ++this._trackingEpoch;
    this._tracking = this._anchored = false;
    this.cancelProbe();
    this.arComponent()?.stop();
    this._streamPose = null;
    this._streamReference = undefined;
    this._tableAnchor = undefined;
    this.setData({ streaming: false, mountAR: false, streamStatus: "已停止", streamCenter: "", streamForward: "",
      streamError: "", streamDelta: "", streamMetrics: "", streamProblem: "", streamSettings: false });
  },

  freezeStreamPoint() {
    if (!this._streamPose) return;
    this._baseline = [...this._streamPose];
    this.setData({ baselineText: coordinates(this._baseline), streamDelta: "" });
  },

  choosePhoto(e: WechatMiniprogram.TouchEvent) {
    if (this.data.busy || this.data.streaming || !this.data.endpoint) return;
    const source = e.currentTarget.dataset.source === "camera" ? "camera" : "album";
    this.setData({ busy: true, problem: "", needsSettings: false });
    wx.chooseMedia({
      count: 1, mediaType: ["image"], sourceType: [source], camera: "back", sizeType: ["compressed"],
      success: res => {
        if (!this._active) return;
        const file = res.tempFiles[0];
        if (!file?.tempFilePath) return;
        if (file.size > 24 * 1024 * 1024) {
          this.setData({ problem: "照片超过 24 MiB，请选择一张较小的照片。" });
          return;
        }
        this.setData({ photo: file.tempFilePath, photoDone: file.tempFilePath === this._completedPhoto,
          resultTitle: "", repeatDistance: "" });
      },
      fail: error => {
        if (!this._active || /cancel/i.test(error.errMsg)) return;
        const denied = /auth|den(y|ied)|permission|privacy/i.test(error.errMsg);
        this.setData({ needsSettings: denied, problem: denied
          ? "微信未获得所需权限，请在设置中允许后重试，也可以更换照片来源。"
          : "取图失败，请重新拍摄或从相册选择办公室照片。" });
      },
      complete: () => { if (this._active) this.setData({ busy: false }); },
    });
  },

  toggleReference() { this.setData({ referenceOpen: !this.data.referenceOpen }); },
  editReference(e: WechatMiniprogram.Input) { this.setData({ referenceText: e.detail.value }); },
  editScale(e: WechatMiniprogram.Input) { this.setData({ scaleText: e.detail.value }); },
  locatePhoto() { return this.run("live"); },
  locateSample() { return this.run("sample"); },

  async run(kind: Kind) {
    if (this.data.busy || this.data.streaming || !this.data.endpoint || (kind === "live" && (!this.data.photo || this.data.photoDone))) return;
    this.setData({ busy: true, working: "正在核对地图…", problem: "", needsSettings: false, resultTitle: "" });
    let checking = false;
    try {
      const manual = kind === "live" ? readReference(this.data.referenceText, this.data.scaleText) : undefined;
      checking = true;
      const health = await checkOfficeVps();
      if (!this._active) return;
      checking = false;
      this.applyHealth(health);
      let sample: OfficeVpsSample | undefined;
      let file = this.data.photo;
      if (kind === "sample") {
        sample = health.sample;
        if (!sample) throw new Error("服务还没有准备好参考样本。");
        this.setData({ working: "正在下载参考照片…" });
        file = await downloadOfficeVpsSample(sample);
        if (!this._active) return;
      }
      this.setData({ working: "正在匹配稀疏地图…" });
      const result = await uploadOfficeVpsPhoto(file, health.map_id);
      if (!this._active) return;
      const center = result.camera_center;
      const rotation = result.quaternion_xyzw;
      const reference = sample?.camera_center || manual?.values;
      const hasPose = !!(result.ok && center && rotation);
      const title = kind === "sample" ? "参考样本" : "现场照片";
      this.setData({
        resultKind: kind, samplePhoto: sample ? file : "", accepted: result.ok, resultTitle: title + (result.ok ? "已定位" : "未定位"),
        resultDetail: result.ok ? "" : reasons[result.reason] || "未获得可信位姿，请换个角度重试。",
        metrics: describeResult(result), center: hasPose ? coordinates(center!) : "",
        rotation: hasPose ? coordinates(rotation!) : "",
        referenceLabel: sample ? "相邻建图位姿插值参考" : "独立参考点",
        referenceError: hasPose && reference ? formatDistance(positionError(center!, reference), manual?.scale) : "",
        angleError: hasPose && sample ? rotationError(rotation!, sample.quaternion_xyzw).toFixed(2) + "°" : "",
        repeatDistance: hasPose && kind === "live" && this._baseline
          ? formatDistance(positionError(center!, this._baseline), manual?.scale) : "",
      });
      if (kind === "live") {
        this._completedPhoto = file;
        this._lastLiveCenter = hasPose ? center! : null;
        const totalLive = this.data.totalLive + 1;
        const acceptedLive = this.data.acceptedLive + Number(result.ok);
        this.setData({ totalLive, acceptedLive, successRate: (100 * acceptedLive / totalLive).toFixed(0) + "%", photoDone: true });
      }
    } catch (e) {
      if (this._active) {
        if (checking) this.setData({ ready: false, hasSample: false, serviceState: "连接待确认" });
        this.setData({ problem: (e as Error).message });
      }
    } finally {
      if (this._active) this.setData({ busy: false, working: "" }, () => {
        if (this._active) wx.pageScrollTo?.({ selector: this.data.problem ? "#vps-status" : "#vps-result", duration: 200 });
      });
    }
  },

  setBaseline() {
    if (!this._lastLiveCenter || this.data.resultKind !== "live" || !this.data.accepted) return;
    this._baseline = [...this._lastLiveCenter];
    this.setData({ baselineText: coordinates(this._baseline), repeatDistance: "" });
  },

  clearBaseline() {
    this._baseline = null;
    this.setData({ baselineText: "", repeatDistance: "", streamDelta: "" });
  },
});
