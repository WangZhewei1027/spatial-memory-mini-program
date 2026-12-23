// 后端访问层：小程序只和 Web 平台的公开接口通信
// （服务端文档：spatial-memory/docs/miniapp/miniapp-api.md），不再直连数据库。
// 请求、扫码参数和历史记录与手机网页、iOS 共用（Web 仓库的 packages/ar-data/backend.ts）；
// 这里把它接到微信的请求和存储上。办公室定位实验只在开发版使用，留在本文件。
import type * as Shared from "../../vendor/shared/ar-data/backend";
import { resolveBackendBaseUrl } from "./backend-environment";
import { request, storage } from "./platform";
import { reportError } from "./report-error";

const shared: typeof Shared = require("../lib/shared/ar-data").backend;

// 开发版连接本地 Web；体验版／正式版保留线上后端。识别参考图和内容查询也使用此地址。
// 地址配置与真机开发说明见 backend-environment.ts 和 docs/local-development.md。
const API_BASE_URL = resolveBackendBaseUrl(
  wx.getAccountInfoSync().miniProgram.envVersion,
  wx.getDeviceInfo?.().platform,
);

export const { isSceneConfig, scanHistoryKey } = shared;
export const {
  loadScanHistory, saveScanHistory, recordScanHistory, CONFIG, setConfig, fetchPublicScenes, fetchScenes, fetchOrganizations,
  fetchWorkspaces, fetchTeamWorkspaces, backendRpc, fetchScenePreview, fetchActivities, postMiniapp, miniappMediaUrl,
  fetchActivityProgress, fetchActivityRecords, submitActivityRecord, fetchAnchorCandidates, fetchAnchorContent, locateSceneVpsFrame,
} = shared.createBackend({
  baseUrl: API_BASE_URL, request, storage,
  reportError: (source, error, context) => reportError(source, error, context),
});
export type { ScanConfig, ScanHistoryEntry, OrganizationSummary, WorkspaceSummary, SceneSummary, PublicScene, RpcName } from "../../vendor/shared/ar-data/backend";

const { isVector, frameLuminance } = shared;
type ApiResponse<T> = { statusCode: number; data: T };
export type OfficeVpsIntrinsics = Shared.CameraIntrinsics;

/** 开发版定位实验沿用本机开发地址，仅在本机 VPS 的专用端口传输图像。 */
export function officeVpsBaseUrl(): string {
  if (wx.getAccountInfoSync().miniProgram.envVersion !== "develop") return "";
  return API_BASE_URL.replace(/:3000$/, ":8091");
}

export interface OfficeVpsSample {
  map_id: string;
  name: string;
  camera_center: number[];
  quaternion_xyzw: number[];
}

export interface OfficeTableAnchor {
  id: "center-table";
  map_id: string;
  base_center: number[];
  up: number[];
  x_axis: number[];
  side_map_units: number;
  meters_per_unit: number;
  scale_source: "estimated";
}

export interface OfficeVpsHealth {
  map_id: string;
  sample?: OfficeVpsSample;
  table_anchor?: OfficeTableAnchor;
}

export interface OfficeVpsResult {
  map_id: string;
  frame_id: string;
  ok: boolean;
  reason: string;
  elapsed_ms: number;
  inliers?: number;
  inlier_ratio?: number;
  median_error_px?: number | null;
  camera_center?: number[];
  quaternion_xyzw?: number[];
  map_from_camera?: number[][];
}

function isQuaternion(value: unknown): value is number[] {
  return isVector(value, 4) && Math.hypot(...value) > 0;
}

function officeVpsUrl(path: string): string {
  const url = officeVpsBaseUrl();
  if (!url) throw new Error("办公室 VPS 仅在开发版中可用。");
  return url + path;
}

export async function checkOfficeVps(onTask?: (task: WechatMiniprogram.RequestTask) => void): Promise<OfficeVpsHealth> {
  const url = officeVpsUrl("/health");
  const response = await new Promise<ApiResponse<any>>((resolve, reject) => {
    const task = wx.request({ url, timeout: 8000, success: res => resolve(res),
      fail: () => reject(new Error("连接失败。请确认定位服务已启动，手机和电脑在同一 Wi-Fi，开发版已开启调试。")) });
    onTask?.(task);
  });
  const health = response.data;
  if (response.statusCode !== 200 || !health || health.ready !== true) throw new Error("定位服务尚未就绪，请稍后重试。");
  if (health.dataset !== "office-20261203-360-mvs" || typeof health.map_id !== "string" || !health.map_id) {
    throw new Error("服务加载的地图与本次办公室地图不符。");
  }
  if (health.engine !== "pycolmap-image-registrator") {
    throw new Error("请更新并重启本机 VPS 服务，加载 COLMAP Image Registrator 后再测试。");
  }
  const s = health.sample;
  const sample = s && s.map_id === health.map_id && /^frame_\d{4}\.jpg$/.test(s.name)
    && isVector(s.camera_center, 3) && isQuaternion(s.quaternion_xyzw) ? s as OfficeVpsSample : undefined;
  const anchor = health.table_anchor;
  const validAnchor = anchor && anchor.map_id === health.map_id && anchor.id === "center-table"
    && isVector(anchor.base_center, 3) && isVector(anchor.x_axis, 3) && isVector(anchor.up, 3)
    && Number.isFinite(anchor.side_map_units) && anchor.side_map_units > 0
    && Number.isFinite(anchor.meters_per_unit) && anchor.meters_per_unit > 0;
  return { map_id: health.map_id, sample, table_anchor: validAnchor ? anchor : undefined };
}

export async function downloadOfficeVpsSample(sample: OfficeVpsSample): Promise<string> {
  if (!/^frame_\d{4}\.jpg$/.test(sample.name)) throw new Error("参考样本名称无效。");
  const url = officeVpsUrl("/query/" + sample.name);
  return new Promise((resolve, reject) => wx.downloadFile({
    url, timeout: 20000,
    success: res => res.statusCode === 200 && res.tempFilePath
      ? resolve(res.tempFilePath) : reject(new Error("参考照片尚未就绪。")),
    fail: () => reject(new Error("参考照片下载失败，请检查本机服务。")),
  }));
}

export async function uploadOfficeVpsPhoto(filePath: string, mapId: string): Promise<OfficeVpsResult> {
  const url = officeVpsUrl("/localize");
  const frameId = "miniapp-" + Date.now() + "-" + Math.random().toString(36).slice(2, 9);
  const response = await new Promise<WechatMiniprogram.UploadFileSuccessCallbackResult>((resolve, reject) => {
    wx.uploadFile({ url, filePath, name: "image", formData: { frame_id: frameId }, timeout: 60000,
      success: resolve,
      fail: () => reject(new Error("照片上传失败。请检查调试设置及局域网连接，再试一次。")) });
  });
  const errors: Record<number, string> = { 413: "照片过大，请选择小于 24 MiB 的图片。", 415: "请选择 JPEG、PNG 或 HEIC 照片。",
    422: "服务无法读取照片，请重新拍摄。", 429: "服务正在处理另一张照片，请稍后重试。" };
  if (response.statusCode !== 200) throw new Error(errors[response.statusCode] || "定位服务异常，请稍后重试。");
  let result: OfficeVpsResult;
  try { result = JSON.parse(response.data); } catch (_) { throw new Error("定位服务返回的数据无法读取。"); }
  return verifiedOfficePose(result, mapId, frameId);
}

function verifiedOfficePose(result: OfficeVpsResult, mapId: string, frameId: string) {
  if (!result || result.map_id !== mapId || result.frame_id !== frameId || typeof result.ok !== "boolean"
      || typeof result.reason !== "string" || !Number.isFinite(result.elapsed_ms)
      || (result.ok && (!isVector(result.camera_center, 3) || !isQuaternion(result.quaternion_xyzw)
        || !Array.isArray(result.map_from_camera) || result.map_from_camera.length !== 3
        || !result.map_from_camera.every(row => isVector(row, 4))))) {
    throw new Error("定位响应与当前地图、照片或位姿格式不符，请重试。");
  }
  return result;
}

export async function locateOfficeVpsFrame(
  frame: { width: number; height: number; data: ArrayBuffer },
  intrinsics: OfficeVpsIntrinsics,
  mapId: string,
  onTask: (task: WechatMiniprogram.RequestTask) => void,
): Promise<OfficeVpsResult> {
  const frameId = "camera-" + Date.now() + "-" + Math.random().toString(36).slice(2, 9);
  const { fx, fy, cx, cy } = intrinsics;
  const url = officeVpsUrl("/localize-frame?width=" + frame.width + "&height=" + frame.height
    + "&frame_id=" + frameId + "&pixel_format=gray8&fx=" + fx + "&fy=" + fy + "&cx=" + cx + "&cy=" + cy);
  const response = await new Promise<ApiResponse<any>>((resolve, reject) => {
    const task = wx.request({ url, method: "POST", header: { "content-type": "application/octet-stream" },
      timeout: 8000, data: frameLuminance(frame), success: res => resolve(res),
      fail: () => reject(new Error("未收到本机定位响应，正在重试。")) });
    onTask(task);
  });
  if (response.statusCode === 429) throw new Error("定位服务忙，正在等待下一帧。");
  if (response.statusCode !== 200) throw new Error("定位服务未接受相机帧（HTTP " + response.statusCode + "）。");
  return verifiedOfficePose(response.data, mapId, frameId);
}
