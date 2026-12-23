import type { ActivityDefinition } from "../registry";
import type * as Shared from "../../../vendor/shared/ar-data/shop/kind";
import { shopArPage } from "./ar-page";

const { shopKind }: typeof Shared = require("../../lib/shared/ar-data").shopKind;

/** Check-in at fixed points. It draws nothing in AR; the AR view only points the way. */
export const shop: ActivityDefinition = {
  // Type and the checks of the server's answer are shared with the other players.
  ...shopKind,
  arPage: shopArPage,
};
