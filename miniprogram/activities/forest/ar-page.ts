import type { ActivityArPage } from "../registry";
import type { ActivityPlacement } from "../../utils/activity-state";
import { CONFIG } from "../../utils/backend";
import { forestUrl } from "./navigation";

type ForestEntry = Pick<ActivityPlacement, "id" | "workspace_id" | "display_name"> & { organizationId?: string };

/** The AR page lists the selected map's forests; planting happens on this kind's own page. */
export const forestArPage: ActivityArPage = {
  data: { forestActivities: [] as ForestEntry[] },
  methods: {
    openForest(placementId: string, treeId?: string) {
      if (this._unloaded || this._activityVisible === false || !this.data.mapConfigReady || !CONFIG.organizationId || CONFIG.sceneId) return;
      const activity = (this.data.forestActivities as ForestEntry[]).find(item => item.id === placementId && item.organizationId === CONFIG.organizationId &&
        (!CONFIG.workspaceId || item.workspace_id === CONFIG.workspaceId));
      if (activity) wx.navigateTo({ url: forestUrl(CONFIG.organizationId, activity, treeId) });
    },
  },
  apply(_page, activities) {
    return { forestActivities: activities
      .filter(a => !CONFIG.workspaceId || CONFIG.workspaceId === a.workspace_id)
      .map(({ id, workspace_id, display_name }) => ({ id, workspace_id, display_name, organizationId: CONFIG.organizationId })) };
  },
  clear: () => ({ forestActivities: [] }),
  register(page, registry) {
    const open = (payload: { placementId?: string; treeId?: string }) => page.openForest(payload?.placementId, payload?.treeId);
    const forest = registry.register({ id: "forest", slot: "bottom", order: 40,
      navigation: { label: "林路", icon: "forest" }, autoExpand: false,
      // With a single forest the tab opens it directly, without a list of one.
      onSelect() {
        if (page.data.forestActivities.length !== 1) return false;
        page.openForest(page.data.forestActivities[0].id);
        return true;
      },
      actions: { open } });
    return { sync() { forest.update({ enabled: page.data.mapConfigReady && page.data.forestActivities.length > 0 }); } };
  },
  count: page => page.data.forestActivities.length,
  countOptional: true,
};
