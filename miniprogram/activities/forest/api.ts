// The rules are shared with the mobile web and iOS players: the Web repository's packages/ar-data/forest/api.ts.
import type * as Shared from "../../../vendor/shared/ar-data/forest/api";
import { miniappMediaUrl, postMiniapp } from "../../utils/backend";

const shared: typeof Shared = require("../../lib/shared/ar-data").forestApi;

export const { submitForestAction, forestMediaUrl } = shared.createForestApi({
  postMiniapp: (path, input) => postMiniapp(path, input), miniappMediaUrl: (prefix, path) => miniappMediaUrl(prefix, path),
});
