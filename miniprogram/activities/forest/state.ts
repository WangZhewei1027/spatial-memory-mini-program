// The rules are shared with the mobile web and iOS players: the Web repository's packages/ar-data/forest/state.ts.
import type * as Shared from "../../../vendor/shared/ar-data/forest/state";

const shared: typeof Shared = require("../../lib/shared/ar-data").forestState;
export const { TREE_NAME, colors, shapes, parseSnapshot, pad, shortDate, stamp, ago, forestPoints, plantingIssue, forestMap, forestNews, defaultSelection, forestView } = shared;
export type { Mark, Tree, Leaf, ForestSnapshot, Plot, Panel, Tab, Selection } from "../../../vendor/shared/ar-data/forest/state";
