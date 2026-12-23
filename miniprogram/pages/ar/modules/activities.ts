import type { ArPageContext, DetailEvent } from "./context";
import { CONFIG } from "../../../utils/backend";
import { reportError } from "../../../utils/report-error";
import type { ActivityPlacement } from "../../../utils/activity-state";
import { acceptActivityDiscovery, nextActivityDiscoverySequence, requestActivities } from "../../../activities/discovery";
import { activityDefinitions, type ActivityArPage } from "../../../activities/registry";
import type { createUiRegistry } from "../../../utils/ar-ui/registry";

/** Every kind of activity that has something on this page, in display order. */
const kinds = () => activityDefinitions().filter(definition => definition.arPage) as (ReturnType<typeof activityDefinitions>[number] & { arPage: ActivityArPage })[];
const cleared = () => Object.assign({}, ...kinds().map(kind => kind.arPage.clear()));

/** The page data and methods each kind contributes. */
export const activityKindData: Record<string, any> = Object.assign({}, ...kinds().map(kind => kind.arPage.data));
export const activityKindMethods: Record<string, any> = Object.assign({}, ...kinds().map(kind => kind.arPage.methods || {}));

export const activityData = { activitiesLoading: false, activitiesError: "" };
export const activityMethods = {
  async refreshActivities() {
    const requestId = ((this as any)._activityRequest || 0) + 1;
    (this as any)._activityRequest = requestId;
    const workspaceId = CONFIG.workspaceId;
    const organizationId = CONFIG.organizationId;
    if (!organizationId || CONFIG.sceneId) {
      this.setData({ ...cleared(), activitiesLoading: false, activitiesError: "" });
      this.syncUI();
      return;
    }
    this.setData({ activitiesLoading: true, activitiesError: "" });
    this.syncUI();
    const discoverySequence = nextActivityDiscoverySequence();
    const stale = () => (this as any)._unloaded || requestId !== (this as any)._activityRequest || CONFIG.organizationId !== organizationId || CONFIG.workspaceId !== workspaceId;
    try {
      const activities = await requestActivities(organizationId, workspaceId);
      if (stale()) return;
      this.applyActivities(activities, discoverySequence);
    } catch (error) {
      if (stale()) return;
      if (!this.applyActivities([], discoverySequence)) return;
      console.error("[活动] 加载失败:", error);
      reportError("activities.load", error);
      this.setData({ ...cleared(), activitiesError: "活动加载失败，点击重试" });
      for (const kind of kinds()) kind.arPage.applied?.(this);
    } finally {
      if (!(this as any)._unloaded && requestId === (this as any)._activityRequest) {
        this.setData({ activitiesLoading: false });
        this.syncUI();
      }
    }
  },

  onActivitiesLoad(event: DetailEvent) {
    if ((this as any)._unloaded || (this as any)._activityVisible === false) return;
    // The XR module validates the discovery response before emitting it.
    if (!Number.isInteger(event.detail.discoverySequence)) return;
    if (this.applyActivities(event.detail.activities, event.detail.discoverySequence)) {
      this.setData({ activitiesError: event.detail.error ? "活动加载失败，点击重试" : "" });
      this.syncUI();
    }
  },

  applyActivities(activities: ActivityPlacement[], discoverySequence: number): boolean {
    if (discoverySequence < ((this as any)._appliedActivityDiscovery || 0)) return false;
    if (!acceptActivityDiscovery(discoverySequence)) return false;
    (this as any)._appliedActivityDiscovery = discoverySequence;
    this.setData(Object.assign({}, ...kinds().map(kind => kind.arPage.apply(this, activities.filter(activity => activity.type === kind.type)))));
    this.selectComponent("#main-frame")?.applyActivityAvailability?.(activities, discoverySequence);
    for (const kind of kinds()) kind.arPage.applied?.(this);
    this.syncUI();
    return true;
  },

  /** The visitor moved or the map's settings arrived: kinds re-check what depends on them. */
  onActivityContextChange() {
    for (const kind of kinds()) kind.arPage.contextChanged?.(this);
  },
} satisfies ThisType<ArPageContext>;

export function registerActivities(page: ArPageContext, registry: ReturnType<typeof createUiRegistry>) {
  const status = registry.register({ id: "activities", slot: "top" });
  const modules = kinds().map(kind => kind.arPage.register(page, registry));
  return { sync() {
    for (const module of modules) module.sync();
    const d = page.data;
    const counts = kinds().filter(kind => kind.arPage.count && (!kind.arPage.countOptional || kind.arPage.count(page) > 0))
      .map(kind => `${kind.arPage.count!(page)} ${kind.label}`).join(" / ");
    status.publishDebug([{ key: "summary", label: "活动", value: d.activitiesError ? "读取失败" : d.activitiesLoading ? "加载中" : counts, level: d.activitiesError ? "error" : "info", order: 60 }]);
  } };
}
