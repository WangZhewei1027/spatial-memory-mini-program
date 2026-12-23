// 后端访问层：小程序只和 Web 平台的公开接口通信
// （服务端文档：spatial-memory/docs/miniapp/miniapp-api.md），不再直连数据库。
// 素材发现与活动参与使用独立接口；只有最终的 AR 渲染复用现有展示器。
import { resolveBackendBaseUrl } from "./backend-environment";
import { reportError } from "./report-error";
import type { ActivityLocation, ActivitySubmission } from "./activity-state";

// 开发版连接本地 Web；体验版／正式版保留线上后端。识别参考图和内容查询也使用此地址。
// 地址配置与真机开发说明见 backend-environment.ts 和 docs/local-development.md。
const API_BASE_URL = resolveBackendBaseUrl(
  wx.getAccountInfoSync().miniProgram.envVersion,
  wx.getDeviceInfo?.().platform,
);
const API_PREFIX = "/api/miniapp";

/** 兜底默认值 */
const DEFAULT_CONFIG = {
  organizationId: "41d8feec-b541-46ba-bfb0-30cb63f71170", // 东明
  workspaceId: "388bc7ed-068e-4e20-8e66-53aa1e952b98", // 东明/test
};

const SCAN_CONFIG_STORAGE_KEY = "config:scan:v1";
const SCAN_HISTORY_STORAGE_KEY = "config:scan:history:v1";
/** 历史记录最多保留条数，超出则淘汰最旧 */
const SCAN_HISTORY_MAX = 20;

export interface ScanConfig {
  organizationId?: string;
  workspaceId?: string;
  sceneId?: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isSceneConfig(config: ScanConfig): config is ScanConfig & { organizationId: string; sceneId: string } {
  return UUID.test(config.sceneId || "") && UUID.test(config.organizationId || "");
}

/** 一条历史扫码记录 */
export interface ScanHistoryEntry extends ScanConfig {
  organizationId: string;
  /** 展示用名称，由 index 拉取后回填 */
  orgName?: string;
  workspaceName?: string;
  sceneName?: string;
  /** 最近使用时间戳，用于排序 */
  ts: number;
}

/** 场景与地图合集分别去重，即便它们的 UUID 相同。 */
export function scanHistoryKey(config: ScanConfig): string {
  return `${config.organizationId || ""}|${config.sceneId ? `scene:${config.sceneId}` : `map:${config.workspaceId || ""}`}`;
}

/** 读取持久化的上次扫码参数 */
function loadPersistedScanConfig(): ScanConfig {
  try {
    const saved = wx.getStorageSync(SCAN_CONFIG_STORAGE_KEY);
    if (saved && typeof saved === "object" && typeof saved.organizationId === "string" && saved.organizationId) {
      if (saved.sceneId && !isSceneConfig(saved)) return {};
      // 必须显式包含 workspaceId 键（即便值为 undefined），
      // 否则 spread 合并时 DEFAULT_CONFIG.workspaceId 会静默渗入。
      // 背景：undefined 值会被 JSON 序列化丢弃，Storage 里不存在该 key，
      // 导致 { ...DEFAULT_CONFIG, ...savedObject } 无法覆盖 workspaceId。
      return {
        organizationId: saved.organizationId as string,
        workspaceId: saved.sceneId ? undefined : (saved.workspaceId as string) || undefined,
        sceneId: saved.sceneId || undefined,
      };
    }
    return {};
  } catch (e) {
    console.error("[storage] config read failed", e);
    reportError("storage", e, { operation: "config read failed" });
    return {};
  }
}

/** 持久化扫码参数 */
function persistScanConfig(config: ScanConfig) {
  try {
    wx.setStorageSync(SCAN_CONFIG_STORAGE_KEY, config);
  } catch (e) {
    console.error("[storage] config write failed", e);
    reportError("storage", e, { operation: "config write failed" });
  }
}

/** 读取历史扫码记录，按最近使用时间倒序 */
export function loadScanHistory(): ScanHistoryEntry[] {
  try {
    const saved = wx.getStorageSync(SCAN_HISTORY_STORAGE_KEY);
    if (Array.isArray(saved)) {
      return saved
        .filter((e) => e && typeof e === "object" && typeof e.organizationId === "string" && e.organizationId && (!e.sceneId || isSceneConfig(e)))
        .sort((a, b) => (b.ts || 0) - (a.ts || 0));
    }
    return [];
  } catch (e) {
    console.error("[storage] history read failed", e);
    reportError("storage", e, { operation: "history read failed" });
    return [];
  }
}

/**
 * 覆写整份历史记录。
 * 用于批量回填/刷新名称等场景（保留各条目原有 ts 与顺序）。
 */
export function saveScanHistory(list: ScanHistoryEntry[]): void {
  try {
    wx.setStorageSync(
      SCAN_HISTORY_STORAGE_KEY,
      list.slice(0, SCAN_HISTORY_MAX),
    );
  } catch (e) {
    console.error("[storage] history save failed", e);
    reportError("storage", e, { operation: "history save failed" });
  }
}

/**
 * 写入/更新一条历史记录。
 * 同一团队和目标去重（更新名称与时间戳并置顶），超出上限淘汰最旧。
 */
export function recordScanHistory(entry: {
  organizationId?: string;
  workspaceId?: string;
  sceneId?: string;
  orgName?: string;
  workspaceName?: string;
  sceneName?: string;
}): void {
  if (!entry.organizationId) return;
  if (entry.sceneId && !isSceneConfig(entry)) return;
  try {
    const list = loadScanHistory();
    const key = scanHistoryKey(entry);
    const filtered = list.filter(
      (e) => scanHistoryKey(e) !== key,
    );
    const prev = list.find(
      (e) => scanHistoryKey(e) === key,
    );
    filtered.unshift({
      organizationId: entry.organizationId,
      workspaceId: entry.sceneId ? undefined : entry.workspaceId || undefined,
      sceneId: entry.sceneId || undefined,
      // 名称缺省时沿用旧记录，避免覆盖已有展示名
      orgName: entry.orgName ?? prev?.orgName,
      workspaceName: entry.workspaceName ?? prev?.workspaceName,
      sceneName: entry.sceneName ?? prev?.sceneName,
      ts: Date.now(),
    });
    wx.setStorageSync(
      SCAN_HISTORY_STORAGE_KEY,
      filtered.slice(0, SCAN_HISTORY_MAX),
    );
  } catch (e) {
    console.error("[storage] history write failed", e);
    reportError("storage", e, { operation: "history write failed" });
  }
}

// 优先级：扫码参数 > storage 上次扫码参数 > 兜底默认值
// 此处初始化时先合并 storage（模块加载时生效，onLoad 中若有扫码参数会进一步覆盖）
export const CONFIG: ScanConfig = {
  ...DEFAULT_CONFIG,
  ...loadPersistedScanConfig(),
};

/** 从页面 query 参数更新 CONFIG；若有扫码参数则持久化到 Storage */
export function setConfig(params: ScanConfig, names?: Pick<ScanHistoryEntry, "sceneName">) {
  const hasScanParams = !!(params.organizationId || params.workspaceId || params.sceneId);
  if (!hasScanParams) return;
  // Scene 必须携带自己的团队，不能从上一个地图入口借用团队 ID。
  if (params.sceneId) {
    if (!isSceneConfig(params)) return;
    CONFIG.organizationId = params.organizationId;
    CONFIG.sceneId = params.sceneId;
    CONFIG.workspaceId = undefined;
  } else {
    CONFIG.sceneId = undefined;
    if (params.organizationId) {
      CONFIG.organizationId = params.organizationId;
      // 新 orgId 未携带 workspaceId 时，清除旧 workspaceId，避免跨组织错配
      if (!params.workspaceId) CONFIG.workspaceId = undefined;
    }
    if (params.workspaceId) CONFIG.workspaceId = params.workspaceId;
  }
  persistScanConfig({ ...CONFIG });
  // 在网络请求和页面跳转前落盘，真机调试无启动参数时也可恢复。
  recordScanHistory({ ...CONFIG, ...names });
}

type ApiResponse<T> = { statusCode: number; data: T };

// Keep the existing anonymous recognition ID so visitors on venue Wi-Fi do not
// share one per-client limit. This is a rate-limit hint, never an identity proof.
let recognitionClientId = "";
function recognitionHeaders() {
  if (!recognitionClientId) {
    try { recognitionClientId = wx.getStorageSync("anchorMatchClientId") || ""; } catch (_) {}
    if (!/^[A-Za-z0-9_-]{16,64}$/.test(recognitionClientId)) {
      recognitionClientId = Date.now().toString(36) + Array.from({ length: 4 }, () => Math.random().toString(36).slice(2, 8)).join("");
      try { wx.setStorageSync("anchorMatchClientId", recognitionClientId); } catch (_) {}
    }
  }
  return { "X-Client-Id": recognitionClientId };
}

/** wx.request 的 Promise 封装（公开接口，无需鉴权头） */
function requestApi<T>(
  path: string,
  method: "GET" | "POST",
  data?: Record<string, any>,
  headers: Record<string, string> = {},
): Promise<ApiResponse<T>> {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${API_BASE_URL}${path}`,
      method,
      timeout: 20000,
      header: { "Content-Type": "application/json", ...headers },
      data,
      success: (res) => resolve(res as ApiResponse<T>),
      fail: (error: { errMsg?: string; message?: string }) => {
        const message = error.errMsg || error.message || "unknown";
        const endpoint = `${API_BASE_URL}${path.split("?")[0]}`;
        console.error("[backend] request failed", { method, endpoint, message });
        reportError("backend.request", message, { method: method, endpoint });
        // Pages show Error.message to visitors. errMsg keeps the platform's own text.
        reject(Object.assign(new Error(/time ?out/i.test(message) ? "网络较慢，没有收到回应，请再试一次。" : "网络连接失败，请检查网络后再试一次。"), { errMsg: message }));
      },
    });
  });
}

function request<T>(
  path: string,
  method: "GET" | "POST",
  data?: Record<string, any>,
  headers?: Record<string, string>,
): Promise<ApiResponse<T>> {
  return requestApi(`${API_PREFIX}${path}`, method, data, headers);
}

export interface OrganizationSummary {
  id: string;
  name: string;
}

export interface WorkspaceSummary {
  id: string;
  name: string;
  organization_id: string;
  config: import("./map-config").MapConfig;
}

export interface SceneSummary {
  id: string;
  name: string;
}

export interface PublicScene {
  id: string;
  organization_id: string;
  name: string | null;
  thumbnail: { kind: "image" | "video"; url: string } | null;
}

export async function fetchPublicScenes(offset: number, limit: number) {
  const response = await requestApi<{ data: PublicScene[]; page: { hasMore: boolean } }>(
    `/api/templates?type=scene&limit=${limit}&offset=${offset}`,
    "GET",
  );
  const { data, page } = response.data ?? {};
  if (response.statusCode !== 200 || !Array.isArray(data) || typeof page?.hasMore !== "boolean" ||
      data.some((scene) => !scene || !isSceneConfig({ sceneId: scene.id, organizationId: scene.organization_id }))) {
    throw new Error("公共场景目录响应无效");
  }
  return { scenes: data, hasMore: page.hasMore };
}

/** 按团队刷新已扫码 Scene 的名称，不加载模型或场景内容。 */
export function fetchScenes(ids: string[], organizationId: string): Promise<ApiResponse<SceneSummary[]>> {
  return request(`/scenes?ids=${encodeURIComponent(ids.join(","))}&organization_id=${encodeURIComponent(organizationId)}`, "GET");
}

/** 按 id 批量取组织名称（最多 50 个） */
export function fetchOrganizations(
  ids: string[],
): Promise<ApiResponse<OrganizationSummary[]>> {
  return request(`/organizations?ids=${encodeURIComponent(ids.join(","))}`, "GET");
}

/** 按 id 批量取未归档地图名称与配置（最多 50 个）；运行时附带团队范围。 */
export function fetchWorkspaces(
  ids: string[],
  organizationId?: string,
): Promise<ApiResponse<WorkspaceSummary[]>> {
  return request(`/workspaces?ids=${encodeURIComponent(ids.join(","))}${organizationId ? `&organization_id=${encodeURIComponent(organizationId)}` : ""}`, "GET");
}

/** Team-only entries must choose one active map before starting AR. */
export function fetchTeamWorkspaces(organizationId: string): Promise<ApiResponse<WorkspaceSummary[]>> {
  return request(`/workspaces?organization_id=${encodeURIComponent(organizationId)}`, "GET");
}

/** Public playback endpoints: response ids identify placements, not source assets. */
const RPC_PATHS = {
  get_nearby_assets: "/assets/nearby",
  get_scene_asset: "/assets/scene",
  get_huge_assets: "/assets/huge",
} as const;

export type RpcName = keyof typeof RPC_PATHS;

/** Request public map content. Team and collection scopes are checked by the backend. */
export function backendRpc<T = any>(
  fnName: RpcName,
  data: Record<string, any>,
): Promise<ApiResponse<T>> {
  return request<T>(RPC_PATHS[fnName], "POST", data);
}

/** Direct saved-scene preview. It never changes the selected map collection. */
export function fetchScenePreview(sceneId: string, organizationId: string, supportsVps = false): Promise<ApiResponse<any>> {
  return request("/scenes/preview", "POST", { scene_id: sceneId, organization_id: organizationId, supports_vps: supportsVps });
}

/**
 * Activities belong to the selected map deployment, independent of the asset catalog.
 * `flags` are the capability flags of the kinds this version can show.
 * Call this through `activities/discovery`, which also parses and orders the answers.
 */
export function fetchActivities(workspaceId: string | undefined, organizationId: string, flags: readonly string[] = []): Promise<ApiResponse<unknown>> {
  const workspace = workspaceId ? `workspace_id=${encodeURIComponent(workspaceId)}&` : "";
  return request(`/activities?${workspace}organization_id=${encodeURIComponent(organizationId)}${flags.map(flag => `&${flag}`).join("")}`, "GET");
}

/** For a feature that owns its endpoint. Keep device IDs and media in the body, out of logs and query strings. */
export function postMiniapp<T = unknown>(path: string, input: Record<string, unknown>): Promise<ApiResponse<T>> {
  return request(path, "POST", input);
}

/** The absolute URL of a media file the server issued under one feature's prefix, or "" for any other path. */
export function miniappMediaUrl(prefix: string, path: string): string {
  const base = `${API_PREFIX}${prefix}`;
  return typeof path === "string" && path.startsWith(base) && UUID.test(path.slice(base.length))
    ? API_BASE_URL + path : "";
}

export function fetchActivityProgress(placementId: string, participantId: string): Promise<ApiResponse<{ point_ids?: unknown; error?: string }>> {
  return request(`/activity-progress?placement_id=${encodeURIComponent(placementId)}&participant_id=${encodeURIComponent(participantId)}`, "GET");
}

export function fetchActivityRecords(placementId: string, location: ActivityLocation, radiusMeters: number): Promise<ApiResponse<unknown>> {
  return request(`/activity-records?placement_id=${encodeURIComponent(placementId)}&user_lat=${location.latitude}&user_lng=${location.longitude}&max_distance_meters=${radiusMeters}`, "GET");
}

export function submitActivityRecord(input: ActivitySubmission): Promise<ApiResponse<{ id?: string; error?: string }>> {
  return request("/activity-records", "POST", input);
}

/** Image matching only exchanges reference metadata and content. Camera images stay on device. */
export function fetchAnchorCandidates(data: Record<string, any>): Promise<ApiResponse<any>> {
  return request("/anchors/candidates", "POST", data, recognitionHeaders());
}
export function fetchAnchorContent(data: Record<string, any>): Promise<ApiResponse<any>> {
  return request("/anchors/content", "POST", data, recognitionHeaders());
}

interface VpsFrame {
  width: number;
  height: number;
  data: ArrayBuffer;
}

function frameLuminance(frame: VpsFrame): ArrayBuffer {
  const rgba = new Uint8Array(frame.data);
  if (rgba.length !== frame.width * frame.height * 4) throw new Error("相机画面尺寸异常。");
  const gray = new Uint8Array(frame.width * frame.height);
  for (let i = 0, offset = 0; i < gray.length; i++, offset += 4) {
    gray[i] = (77 * rgba[offset] + 150 * rgba[offset + 1] + 29 * rgba[offset + 2] + 128) >> 8;
  }
  return gray.buffer;
}

export async function locateSceneVpsFrame(
  sceneId: string, organizationId: string, versionId: string,
  frame: VpsFrame, intrinsics: OfficeVpsIntrinsics, onTask: (task: WechatMiniprogram.RequestTask) => void,
  refresh = false,
) {
  const frameId = "scene-" + Date.now() + "-" + Math.random().toString(36).slice(2, 9);
  const parameters = { scene_id: sceneId, organization_id: organizationId, version_id: versionId,
    frame_id: frameId, width: frame.width, height: frame.height, ...intrinsics,
    ...(refresh ? { refresh: 1 } : {}) };
  const query = Object.entries(parameters).map(([key, value]) => key + "=" + encodeURIComponent(value)).join("&");
  const response = await new Promise<ApiResponse<any>>((resolve, reject) => {
    const task = wx.request({ url: API_BASE_URL + API_PREFIX + "/scenes/localize?" + query,
      method: "POST", data: frameLuminance(frame), header: { "Content-Type": "application/octet-stream", ...recognitionHeaders() },
      timeout: 20000, success: resolve, fail: () => reject(new Error("定位服务连接失败，正在重试…")) });
    onTask(task);
  });
  if (response.statusCode !== 200) {
    const message = response.statusCode === 409 ? "场景地图已更新，请重新加载场景" :
      response.statusCode === 404 ? "该场景或定位地图已不可用" :
      // The server explains whether this phone is queued, or the map is still loading or outdated.
      [422, 429, 503].includes(response.statusCode) && typeof response.data?.error === "string" ? response.data.error :
      "定位服务暂不可用，正在重试…";
    throw Object.assign(new Error(message), { statusCode: response.statusCode });
  }
  const result = response.data;
  if (result?.frame_id !== frameId || result.version_id !== versionId || typeof result.ok !== "boolean"
    || (result.ok && (!Array.isArray(result.map_from_camera) || result.map_from_camera.length !== 3
      || !result.map_from_camera.every((row: unknown) => isVector(row, 4))))) {
    throw new Error("定位结果与本次相机帧不符，正在重试…");
  }
  return result.ok ? result.map_from_camera as number[][] : null;
}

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

export interface OfficeVpsIntrinsics {
  fx: number;
  fy: number;
  cx: number;
  cy: number;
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

function isVector(value: unknown, size: number): value is number[] {
  return Array.isArray(value) && value.length === size && value.every(Number.isFinite);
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
