/** Public activity contracts and local presentation rules. Participant IDs identify a device, not an account. */
export interface ActivityLocation {
  latitude: number;
  longitude: number;
}

// Historical trees may still use another species. New plantings always use memory.
export const FOREST_SPECIES = ["memory", "question", "chronicle", "dialogue", "ceremony", "route"] as const;
export type ForestSpecies = typeof FOREST_SPECIES[number];
export interface ForestPointConfig {
  zone: "plant" | "observe" | "forbid";
  capacity: number;
  radiusMeters: number;
  starter?: { species: ForestSpecies; title: string; hook?: string | null } | null;
}

export interface ActivityPoint {
  forest?: ForestPointConfig;
  /** Fixed point identity owned by the activity; the same point is shared across maps. */
  id: string;
  point_id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  reward_url: string | null;
  latitude: number | null;
  longitude: number | null;
}

export interface ActivityPlacement {
  id: string;
  activity_id: string;
  workspace_id: string;
  workspace_name: string;
  type: "shop_checkin" | "danmaku" | "forest";
  name: string;
  /** Includes the map name when browsing all maps in a team. */
  display_name: string;
  config: {
    checkinRadiusMeters?: number; maxLength?: number; plantRadiusMeters?: number; maxAccuracyMeters?: number;
    wiltDays?: number; ceremonyStart?: string; ceremonyEnd?: string;
  };
  location: ActivityLocation | null;
  radius_meters: number | null;
  points: ActivityPoint[];
}

export interface ActivitySubmission {
  placement_id: string;
  kind: "danmaku" | "checkin";
  point_id?: string;
  content?: string;
  user_lat: number;
  user_lng: number;
  participant_id: string;
  idempotency_key: string;
}

const PARTICIPANT_KEY = "activity:participant:v1";
const FOREST_PARTICIPANT_KEY = "forest:participant:v1";
let sessionParticipant = "";
let forestParticipant: Promise<string> | undefined;
let discoverySequence = 0;
let appliedDiscoverySequence = 0;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** Shared by page discovery and the XR refresh, so their responses can be ordered. */
export function nextActivityDiscoverySequence(): number {
  return ++discoverySequence;
}

export function isCurrentActivityDiscovery(sequence: number): boolean {
  return Number.isInteger(sequence) && sequence > 0 && sequence >= appliedDiscoverySequence;
}

/** A newer discovery response invalidates both older menus and their pending record streams. */
export function acceptActivityDiscovery(sequence: number): boolean {
  if (!isCurrentActivityDiscovery(sequence)) return false;
  appliedDiscoverySequence = sequence;
  return true;
}

export function activityRequestKey(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (letter) => {
    const digit = Math.floor(Math.random() * 16);
    return (letter === "x" ? digit : (digit & 3) | 8).toString(16);
  });
}

/** Stable across app launches when device storage is available. Never used as authentication. */
export function activityParticipantId(): string {
  if (sessionParticipant) return sessionParticipant;
  try {
    const saved: unknown = wx.getStorageSync(PARTICIPANT_KEY);
    if (typeof saved === "string" && UUID.test(saved)) sessionParticipant = saved;
  } catch (_) {}
  if (!sessionParticipant) {
    sessionParticipant = activityRequestKey();
    try { wx.setStorageSync(PARTICIPANT_KEY, sessionParticipant); } catch (_) {}
  }
  return sessionParticipant;
}

// Forest ownership must never reuse the identifier sent in check-in query strings.
// Resolve concurrent AR and page requests to a single persisted, random UUID.
async function loadForestParticipant(): Promise<string> {
  try {
    const saved = wx.getStorageSync(FOREST_PARTICIPANT_KEY);
    if (typeof saved === "string" && UUID.test(saved)) return saved;
  } catch (_) { throw new Error("无法读取林路印记，请稍后重试。"); }
  const bytes = await new Promise<Uint8Array>((resolve, reject) => {
    const fail = () => reject(new Error("无法生成林路印记，请更新微信后重试。"));
    if (typeof wx.getRandomValues !== "function") return fail();
    wx.getRandomValues({ length: 16, fail, success: ({ randomValues }) => {
      if (randomValues?.byteLength !== 16) return fail();
      resolve(new Uint8Array(randomValues));
    } });
  });
  bytes[6] = (bytes[6] & 15) | 64;
  bytes[8] = (bytes[8] & 63) | 128;
  const id = Array.from(bytes, (byte, i) =>
    ([4, 6, 8, 10].includes(i) ? "-" : "") + byte.toString(16).padStart(2, "0")).join("");
  try { wx.setStorageSync(FOREST_PARTICIPANT_KEY, id); }
  catch (_) { throw new Error("无法保存林路印记，请检查设备存储空间后重试。"); }
  return id;
}

export function forestParticipantId(): Promise<string> {
  return forestParticipant ??= loadForestParticipant().catch(error => {
    forestParticipant = undefined;
    throw error;
  });
}

function object(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value) ? value as Record<string, unknown> : null;
}

export function validActivityLocation(value: unknown): value is ActivityLocation {
  const location = object(value);
  return !!location && typeof location.latitude === "number" && Number.isFinite(location.latitude) && Math.abs(location.latitude) <= 90 &&
    typeof location.longitude === "number" && Number.isFinite(location.longitude) && Math.abs(location.longitude) <= 180;
}

function forestPointConfig(value: unknown): ForestPointConfig {
  const data = object(value);
  if (!data || (data.zone !== "plant" && data.zone !== "observe" && data.zone !== "forbid") ||
    typeof data.capacity !== "number" || !Number.isInteger(data.capacity) || data.capacity < 1 || data.capacity > 50 ||
    typeof data.radiusMeters !== "number" || !Number.isFinite(data.radiusMeters) || data.radiusMeters < 5 || data.radiusMeters > 200) {
    throw new Error("林路点位配置错误");
  }
  const point: ForestPointConfig = { zone: data.zone, capacity: data.capacity, radiusMeters: data.radiusMeters };
  if (data.starter != null) {
    const starter = object(data.starter);
    const species = FOREST_SPECIES.find(value => value === starter?.species);
    if (data.zone !== "plant" || !starter || !species || typeof starter.title !== "string" ||
      (starter.hook != null && typeof starter.hook !== "string")) throw new Error("林路主题树配置错误");
    point.starter = { species, title: starter.title, hook: starter.hook };
  }
  return point;
}

/** Reject malformed responses instead of accidentally turning a scoped activity into a map-wide one. */
export function parseActivityPlacements(value: unknown, showWorkspace = false): ActivityPlacement[] {
  if (!Array.isArray(value)) throw new Error("活动列表格式错误");
  return value.map((entry) => {
    const item = object(entry);
    if (!item || typeof item.id !== "string" || !UUID.test(item.id) || typeof item.activity_id !== "string" || !UUID.test(item.activity_id) ||
      typeof item.workspace_id !== "string" || !UUID.test(item.workspace_id) || typeof item.workspace_name !== "string" ||
      (item.type !== "shop_checkin" && item.type !== "danmaku" && item.type !== "forest") || typeof item.name !== "string" || !Array.isArray(item.points)) throw new Error("活动格式错误");
    let config = object(item.config);
    if (!config || (item.location !== null && !validActivityLocation(item.location)) ||
      (item.radius_meters !== null && (typeof item.radius_meters !== "number" || !Number.isFinite(item.radius_meters) || item.radius_meters <= 0)) ||
      (item.radius_meters !== null && item.location === null)) throw new Error("活动范围格式错误");
    if (item.type === "forest") {
      const settings: ActivityPlacement["config"] = {};
      for (const key of ["maxLength", "plantRadiusMeters", "maxAccuracyMeters", "wiltDays"] as const) {
        const n = config[key];
        if (n === undefined) continue;
        if (typeof n !== "number" || !Number.isFinite(n) || n < 1) throw new Error("林路配置格式错误");
        settings[key] = n;
      }
      for (const key of ["ceremonyStart", "ceremonyEnd"] as const) {
        const date = config[key];
        if (date == null) continue;
        if (typeof date !== "string" || !Number.isFinite(Date.parse(date))) throw new Error("林路花期格式错误");
        settings[key] = date;
      }
      config = settings;
    } else {
      for (const key of ["checkinRadiusMeters", "maxLength"]) {
        const setting = config[key];
        if (setting !== undefined && (typeof setting !== "number" || !Number.isFinite(setting) || setting <= 0)) throw new Error("活动配置格式错误");
      }
    }
    const points = item.points.map((entry: unknown): ActivityPoint => {
      const point = object(entry);
      if (!point || typeof point.id !== "string" || !UUID.test(point.id) || typeof point.point_id !== "string" || !UUID.test(point.point_id) ||
        typeof point.name !== "string" || !((point.latitude === null && point.longitude === null) || validActivityLocation(point))) throw new Error("打卡点格式错误");
      const text = (key: string) => typeof point[key] === "string" ? point[key] as string : null;
      if (item.type === "forest" && !validActivityLocation(point)) throw new Error("林路点位缺少坐标");
      return { ...(item.type === "forest" ? { forest: forestPointConfig(point.forest) } : {}), id: point.id, point_id: point.point_id, name: point.name, description: text("description"), image_url: text("image_url"), reward_url: text("reward_url"), latitude: point.latitude as number | null, longitude: point.longitude as number | null };
    });
    return { id: item.id, activity_id: item.activity_id, workspace_id: item.workspace_id, workspace_name: item.workspace_name,
      type: item.type as ActivityPlacement["type"], name: item.name, display_name: showWorkspace ? `${item.name} · ${item.workspace_name}` : item.name, config,
      location: item.location as ActivityLocation | null, radius_meters: item.radius_meters as number | null, points };
  });
}

export function activityDistance(a: unknown, b: unknown): number | null {
  if (!validActivityLocation(a) || !validActivityLocation(b)) return null;
  const rad = Math.PI / 180;
  const sinLat = Math.sin((b.latitude - a.latitude) * rad / 2);
  const sinLng = Math.sin((b.longitude - a.longitude) * rad / 2);
  const term = sinLat * sinLat + Math.cos(a.latitude * rad) * Math.cos(b.latitude * rad) * sinLng * sinLng;
  return 6371000 * 2 * Math.asin(Math.sqrt(Math.min(1, term)));
}

export function withinActivityScope(activity: ActivityPlacement | null, location: unknown): boolean {
  if (!activity || !validActivityLocation(location)) return false;
  if (activity.radius_meters === null) return true;
  const distance = activityDistance(location, activity.location);
  return distance !== null && distance <= activity.radius_meters;
}

export function danmakuMaxLength(activity: ActivityPlacement | null): number {
  return Math.min(500, Math.max(1, Math.floor(activity?.config.maxLength || 200)));
}
