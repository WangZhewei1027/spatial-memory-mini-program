// The rules are shared with the mobile web and iOS players: the Web repository's packages/ar-data/forest/visits.ts.
import type * as Shared from "../../../vendor/shared/ar-data/forest/visits";
import { submitForestAction } from "./api";
import { forestParticipantId } from "./participant";
import { storage } from "../../utils/platform";

const shared: typeof Shared = require("../../lib/shared/ar-data").forestVisits;

export const { rememberForest, countForestNews } = shared.createForestVisits({
  storage, submitForestAction: input => submitForestAction(input), forestParticipantId: () => forestParticipantId(),
});
