// The rules are shared with the mobile web and iOS players: the Web repository's packages/ar-data/activities/state.ts.
import type * as Shared from "../../vendor/shared/ar-data/activities/state";
import { storage } from "./platform";

const shared: typeof Shared = require("../lib/shared/ar-data").activityState;
export const { UUID, activityRequestKey, activityObject, validActivityLocation, positiveSettings, activityDistance, withinActivityScope } = shared;
export type { ActivityLocation, ActivityPoint, ActivityPlacement, ActivitySubmission } from "../../vendor/shared/ar-data/activities/state";

export const activityParticipantId = shared.createActivityParticipant(storage);
