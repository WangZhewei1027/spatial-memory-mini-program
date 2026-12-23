/**
 * The one place that asks the server for the activity list.
 *
 * Pages and the AR component each refresh on their own schedule, so two answers
 * can arrive out of order. Every request takes a sequence number; an answer is
 * applied only if no newer one has been applied. The rules are shared with the mobile
 * web and iOS players (Web repository, packages/ar-data/activities/discovery.ts).
 */
import "./index";
import type * as Shared from "../../vendor/shared/ar-data/activities/discovery";
import { activityDefinition, activityDefinitions } from "./registry";
import { fetchActivities } from "../utils/backend";
import { reportError } from "../utils/report-error";

const shared: typeof Shared = require("../lib/shared/ar-data").activityDiscovery;

export const { nextActivityDiscoverySequence, isCurrentActivityDiscovery, acceptActivityDiscovery, parseActivityPlacements, requestActivities } =
  shared.createActivityDiscovery({
    activityDefinition, activityDefinitions,
    fetchActivities: (workspaceId, organizationId, flags) => fetchActivities(workspaceId, organizationId, flags),
    reportError: (source, error, context) => reportError(source, error, context),
  });
