import { fetchActivities, submitForestAction } from "../../utils/backend";
import { forestParticipantId, parseActivityPlacements, type ActivityPlacement } from "../../utils/activity-state";
import { ForestLocationDenied, forestFix, locateForest, type ForestFix } from "../../utils/forest-location";
import { parseSnapshot } from "../../utils/forest-state";
import { sharesMapSensors } from "./plane";

export type ForestActivity = ActivityPlacement & { organizationId: string };
export type NearbyItem = { treeId: string; label: string };

// "我" can include activities from several teams. Refresh only the selected
// placement, including changes to its boundary and legacy planting sites.
export async function loadNearby(activity: ForestActivity, active = () => true) {
  const { organizationId, workspace_id, id } = activity;
  const response = await fetchActivities(workspace_id, organizationId);
  if (response.statusCode !== 200) throw new Error("活动加载失败");
  const current = parseActivityPlacements(response.data, false).find(a =>
    a.id === id && a.type === "forest" && a.workspace_id === workspace_id);
  if (!current || !active()) return null;
  const participant_id = await forestParticipantId();
  if (!active()) return null;
  const view = await submitForestAction({ action: "view", placement_id: id, participant_id });
  if (view.statusCode === 404) return null;
  if (view.statusCode !== 200) throw new Error("附近的树加载失败");
  return { activity: { ...current, organizationId }, snapshot: parseSnapshot((view.data as {data?: unknown})?.data) };
}

// A stationary phone may not produce change events. Seed the camera with
// an explicit WGS84 fix and renew it when the foreground feed falls silent.
export function watchNearby(onFix: (fix: ForestFix | null) => void, refresh: () => Promise<void>) {
  let active = true, denied = false, loading = false, listening = false;
  let lastFix = 0, revision = 0;
  const changed = (sample: WechatMiniprogram.OnLocationChangeCallbackResult) => {
    if (!active) return;
    ++revision;
    const fix = forestFix(sample);
    if (fix && Date.now() - lastFix < 1000) return;
    lastFix = fix ? Date.now() : 0;
    onFix(fix);
  };
  async function read() {
    if (!active || denied) return;
    const before = ++revision;
    let fix: ForestFix;
    try {
      fix = await locateForest();
    } catch (error) {
      if (!active || before !== revision) return;
      denied = error instanceof ForestLocationDenied;
      lastFix = 0;
      onFix(null);
      return;
    }
    if (!active || before !== revision) return;
    lastFix = Date.now();
    onFix(fix);
    if (!listening && wx.startLocationUpdate && wx.onLocationChange) {
      listening = true;
      wx.onLocationChange(changed);
      const options = { type: "wgs84", fail() {
        if (!active) return;
        wx.offLocationChange?.(changed);
        listening = false;
      } };
      wx.startLocationUpdate(options);
    }
  }
  void read();
  const timer = setInterval(async () => {
    if (!active) return;
    if (Date.now() - lastFix >= 10000) void read();
    if (lastFix && Date.now() - lastFix >= 30000) { lastFix = 0; onFix(null); }
    if (!lastFix || loading) return;
    loading = true;
    try { await refresh(); } finally { loading = false; }
  }, 10000);
  return {
    stop() {
      active = false;
      clearInterval(timer);
      if (listening) {
        wx.offLocationChange?.(changed);
        if (!sharesMapSensors()) wx.stopLocationUpdate?.({});
      }
    },
  };
}
