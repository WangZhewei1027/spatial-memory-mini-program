// The rules are shared with the mobile web and iOS players: the Web repository's packages/ar-data/forest/config.ts.
import type * as Shared from "../../../vendor/shared/ar-data/forest/config";

const shared: typeof Shared = require("../../lib/shared/ar-data").forestConfig;
export const { FOREST_SPECIES, parseForestConfig, parseForestPoint } = shared;
export type { ForestSpecies, ForestPointConfig, ForestConfig } from "../../../vendor/shared/ar-data/forest/config";
