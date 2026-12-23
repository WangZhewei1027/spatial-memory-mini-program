import type { ActivityDefinition } from "../registry";
import type * as Shared from "../../../vendor/shared/ar-data/danmaku/kind";
import { danmakuArPage } from "./ar-page";

const { danmakuKind }: typeof Shared = require("../../lib/shared/ar-data").danmakuKind;

/** Messages left at a place. They fly into the AR view and stay around their activity. */
export const danmaku: ActivityDefinition = {
  // Type and the checks of the server's answer are shared with the other players.
  ...danmakuKind,
  // Loaded on first use: the layer needs Three, which pages outside AR never load.
  registerLayers: context => require("./layer").registerDanmaku(context),
  arPage: danmakuArPage,
};
