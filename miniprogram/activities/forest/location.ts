// The rules are shared with the mobile web and iOS players: the Web repository's packages/ar-data/forest/location.ts.
import type * as Shared from "../../../vendor/shared/ar-data/forest/location";
import { readLocation } from "../../utils/platform";

const shared: typeof Shared = require("../../lib/shared/ar-data").forestLocation;
export const { ForestLocationDenied, forestDisplacement, forestOffset, forestFix, distanceText, mapPosition } = shared;
export type { ForestFix, ForestOffset } from "../../../vendor/shared/ar-data/forest/location";

export const locateForest = shared.createForestLocator(readLocation);
