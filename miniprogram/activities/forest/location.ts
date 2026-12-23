import { validActivityLocation, type ActivityLocation } from "../../utils/activity-state";

export interface ForestFix extends ActivityLocation { accuracy: number }
export interface ForestOffset { east: number; north: number }
export class ForestLocationDenied extends Error {}

const RAD = Math.PI / 180;
const METERS_PER_DEGREE = 6371000 * RAD;

// Metric displacement relative to a WGS84 origin. Keep the same
// tangent plane for the planting fix and the visitor's later AR session.
export function forestDisplacement(point: ActivityLocation, location: ActivityLocation): ForestOffset {
  const delta = location.longitude - point.longitude;
  const longitude = delta > 180 ? delta - 360 : delta < -180 ? delta + 360 : delta;
  return {
    east: longitude * METERS_PER_DEGREE * Math.cos(point.latitude * RAD),
    north: (location.latitude - point.latitude) * METERS_PER_DEGREE,
  };
}

// The phone's forward axis has compass bearing heading, its right axis
// heading + 90°. Never store the SLAM origin or a height from this session.
export function forestOffset(fix: ForestFix, point: ActivityLocation,
  placement: { right: number; forward: number; distance: number }, heading: number | null): ForestOffset | undefined {
  if (heading === null || !Number.isFinite(heading) || heading < 0 || heading > 360 ||
    !validActivityLocation(fix) || !validActivityLocation(point) || !Number.isFinite(fix.accuracy) || fix.accuracy <= 0 ||
    Math.abs(Math.cos(point.latitude * RAD)) < 1e-6 || !placement) return;
  const { right, forward, distance } = placement;
  if (![right, forward, distance].every(Number.isFinite) || distance < 0.15 || distance > 8 ||
    Math.hypot(right, forward) > distance + 1e-5) return;
  const fixOffset = forestDisplacement(point, fix);
  const sin = Math.sin(heading * RAD), cos = Math.cos(heading * RAD);
  return {
    east: fixOffset.east + forward * sin + right * cos,
    north: fixOffset.north + forward * cos - right * sin,
  };
}

type LocationSample = ActivityLocation & { horizontalAccuracy: number; accuracy: number };

export function forestFix(result: LocationSample): ForestFix | null {
  const accuracy = result.horizontalAccuracy > 0 ? result.horizontalAccuracy : result.accuracy;
  if (!validActivityLocation(result) || !Number.isFinite(accuracy) || accuracy <= 0) return null;
  return { latitude: result.latitude, longitude: result.longitude, accuracy };
}

function readFix(): Promise<ForestFix> {
  return new Promise((resolve, reject) => wx.getLocation({
    type: "wgs84", isHighAccuracy: true, highAccuracyExpireTime: 5000,
    success(result) {
      const fix = forestFix(result);
      if (fix) resolve(fix);
      else reject(new Error("定位精度未知，请到开阔处重试。"));
    },
    fail(error) {
      const message = "暂时无法定位，请检查位置权限。你仍可以浏览林路。";
      reject(/auth deny|auth denied|permission denied/i.test(error?.errMsg)
        ? new ForestLocationDenied(message) : new Error(message));
    },
  }));
}

// The first reading after opening GPS is often far coarser than the next ones.
// With a target, read up to three times and keep the most accurate fix.
export async function locateForest(target = Infinity): Promise<ForestFix> {
  let best = await readFix();
  for (let i = 0; i < 2 && best.accuracy > target; i++) {
    const next = await readFix().catch(() => null);
    if (next && next.accuracy < best.accuracy) best = next;
  }
  return best;
}

export function distanceText(meters: number | null) {
  if (meters === null) return "";
  return meters >= 1000 ? (meters / 1000).toFixed(1) + " 公里" : Math.round(meters) + " 米";
}

// WeChat's map tiles use GCJ-02. This conversion is for display only: the
// original coordinates and the device's WGS84 fix go to the participation API.
export function mapPosition({ latitude, longitude }: ActivityLocation): ActivityLocation {
  if (longitude < 72.004 || longitude > 137.8347 || latitude < 0.8293 || latitude > 55.8271)
    return { latitude, longitude };
  const x = longitude - 105, y = latitude - 35;
  const wave = (n: number) => Math.sin(n * Math.PI);
  const common = (20 * wave(6 * x) + 20 * wave(2 * x)) * 2 / 3;
  const north = -100 + 2*x + 3*y + 0.2*y*y + 0.1*x*y + 0.2*Math.sqrt(Math.abs(x)) + common +
    (20*wave(y) + 40*wave(y / 3) + 160*wave(y / 12) + 320*wave(y / 30)) * 2 / 3;
  const east = 300 + x + 2*y + 0.1*x*x + 0.1*x*y + 0.1*Math.sqrt(Math.abs(x)) + common +
    (20*wave(x) + 40*wave(x / 3) + 150*wave(x / 12) + 300*wave(x / 30)) * 2 / 3;
  const radians = latitude * Math.PI / 180;
  const eccentricity = 0.006693421622965943;
  const scale = 1 - eccentricity * Math.sin(radians) ** 2;
  const radius = 6378245 / Math.sqrt(scale);
  return {
    latitude: latitude + north * 180 / (Math.PI * radius * (1 - eccentricity) / scale),
    longitude: longitude + east * 180 / (Math.PI * radius * Math.cos(radians)),
  };
}
