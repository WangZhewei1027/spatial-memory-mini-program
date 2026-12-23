import type { ActivityDefinition } from "../registry";
import { positiveSettings } from "../../utils/activity-state";
import { danmakuArPage } from "./ar-page";

/** Messages left at a place. They fly into the AR view and stay around their activity. */
export const danmaku: ActivityDefinition = {
  type: "danmaku",
  order: 20,
  label: "留言",
  parseConfig: config => positiveSettings(config, ["checkinRadiusMeters", "maxLength"]),
  // Loaded on first use: the layer needs Three, which pages outside AR never load.
  registerLayers: context => require("./layer").registerDanmaku(context),
  arPage: danmakuArPage,
};
