import type { ActivityCard, ActivityDefinition } from "../registry";
import { forestArPage } from "./ar-page";
import { parseForestConfig, parseForestPoint } from "./config";
import { forestUrl } from "./navigation";
import { countForestNews } from "./visits";

const ICON = "/assets/forest.svg";

function profileCards(news: number): ActivityCard[] {
  return [
    { id: "forest-plant", title: "林路 · AR 种树", description: "用相机找一块平面，种下你的树", url: "/pages/forest/forest", icon: ICON, primary: true },
    { id: "forest-mine", title: "我的林子", description: news ? `${news} 条新动态，有人回应了你` : "查看新留言和共同照料的树",
      url: "/pages/forest/forest?tab=mine", highlight: news > 0 },
  ];
}

/** Planting and tending trees in AR. It has its own page, endpoint and participant identity. */
export const forest: ActivityDefinition = {
  type: "forest",
  order: 40,
  label: "林路",
  // Versions before this kind existed reject a list that contains it.
  listQuery: "supports_forest=1",
  parseConfig: parseForestConfig,
  parsePoint: parseForestPoint,
  // Loaded on first use: the layer needs Three, which pages outside AR never load.
  registerLayers: context => require("./layer").registerForest(context),
  arPage: forestArPage,
  entryCards(activities, { organizationId, workspaceId }) {
    return activities.filter(item => !workspaceId || item.workspace_id === workspaceId)
      .map(item => ({ id: item.id, title: item.display_name, description: "林路 · 打开 AR 相机，在真实平面上种树", url: forestUrl(organizationId, item), icon: ICON }));
  },
  profileCards: () => profileCards(0),
  refreshProfileCards: async () => profileCards(await countForestNews()),
};
