// The rules are shared with the mobile web and iOS players: the Web repository's packages/ar-data/map-config.ts.
import type * as Shared from "../../vendor/shared/ar-data/map-config";

const shared: typeof Shared = require("../lib/shared/ar-data").mapConfig;
export const { parseMapConfig } = shared;
export type { MapConfig } from "../../vendor/shared/ar-data/map-config";
