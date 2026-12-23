// The rules are shared with the mobile web and iOS players: the Web repository's packages/ar-data/forest/participant.ts.
import type * as Shared from "../../../vendor/shared/ar-data/forest/participant";
import { randomBytes, storage } from "../../utils/platform";

const shared: typeof Shared = require("../../lib/shared/ar-data").forestParticipant;

export const forestParticipantId = shared.createForestParticipant({ storage, randomBytes });
