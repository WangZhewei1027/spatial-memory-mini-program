import type { ActivityDefinition } from "../registry";
import { positiveSettings } from "../../utils/activity-state";
import { shopArPage } from "./ar-page";

/** Check-in at fixed points. It draws nothing in AR; the AR view only points the way. */
export const shop: ActivityDefinition = {
  type: "shop_checkin",
  order: 30,
  label: "打卡",
  parseConfig: config => positiveSettings(config, ["checkinRadiusMeters", "maxLength"]),
  arPage: shopArPage,
};
