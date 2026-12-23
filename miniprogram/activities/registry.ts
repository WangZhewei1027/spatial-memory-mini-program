/**
 * One definition per kind of activity. Generic code looks a definition up by type
 * and never names a kind. The kinds this app ships are listed in `./index`.
 * How a kind is asked for and how its answer is read is shared with the mobile web and
 * iOS players (Web repository, packages/ar-data); a definition here adds this app's panels and pages.
 */
import type * as Shared from "../../vendor/shared/ar-data/activities/kinds";
import type { ActivityKindRules } from "../../vendor/shared/ar-data/activities/kinds";
import type { ActivityPlacement } from "../utils/activity-state";
import type { createUiRegistry } from "../utils/ar-ui/registry";

/** A link a kind shows on the entry page or on the "me" page. */
export interface ActivityCard {
  id: string;
  title: string;
  description: string;
  url: string;
  /** Image path; a card without one shows the page's own arrow. */
  icon?: string;
  /** Emphasizes the description, e.g. for unread news. */
  highlight?: boolean;
  /** The first action of its page section. */
  primary?: boolean;
}

/** What the AR component gives a kind that draws in AR. */
export interface ActivityLayerContext {
  layers: any;
  config: any;
  enabled: boolean;
  getLocation(): any;
  getHeading(): number | null | undefined;
  getStyle(): string;
  /** Hands a newly loaded activity list to every kind and to the page. */
  onDiscovery(detail: { activities: ActivityPlacement[]; discoverySequence: number; error?: boolean }): void;
}

export interface ActivityLayerModule {
  /** The id its layer was registered with; actions are sent to it. */
  id: string;
  layer: { root: any; setEnabled(enabled: boolean): void };
  /** Asks this kind to reload what it shows. */
  refresh?(): unknown;
  /** Objects a tap can hit. */
  pickables?(): any[];
  /** For a tap on one of its objects: the action for this kind's panel on the page. */
  pick?(node: any): { moduleId: string; action: string; payload?: unknown } | null;
  [extra: string]: any;
}

/** One kind's state and panels on the AR page. `page` is the page instance. */
export interface ActivityArPage {
  data: Record<string, unknown>;
  methods?: Record<string, (this: any, ...args: any[]) => unknown>;
  /** The data for a new list of this kind's activities. */
  apply(page: any, activities: ActivityPlacement[]): Record<string, unknown>;
  /** The data when no list is available. */
  clear(): Record<string, unknown>;
  /** Side effects once the data is on the page. */
  applied?(page: any): void;
  /** The visitor's location or the map's settings changed. */
  contextChanged?(page: any): void;
  /** Registers this kind's panels; `sync` refreshes them from the page data. */
  register(page: any, registry: ReturnType<typeof createUiRegistry>): { sync(): void };
  /** For the diagnostics line; a kind with `countOptional` is left out at zero. */
  count?(page: any): number;
  countOptional?: boolean;
  /** True while this kind may hold the keyboard. */
  usesKeyboard?(page: any): boolean;
}

/** The rules every player shares, plus what this app shows for the kind. */
export interface ActivityDefinition extends ActivityKindRules {
  registerLayers?(context: ActivityLayerContext): ActivityLayerModule | undefined;
  arPage?: ActivityArPage;
  /** Cards on the entry page for this kind's activities on the selected map. */
  entryCards?(activities: ActivityPlacement[], scope: { organizationId: string; workspaceId?: string }): ActivityCard[];
  /** Cards on the "me" page. They do not depend on the selected map and are shown at once. */
  profileCards?(): ActivityCard[];
  /** The same cards with what has to be loaded first, such as unread news. */
  refreshProfileCards?(): Promise<ActivityCard[]>;
}

const shared: typeof Shared = require("../lib/shared/ar-data").activityKinds;
const definitions = shared.createKindTable<ActivityDefinition>();

export const registerActivity = (definition: ActivityDefinition): void => definitions.register(definition);
export const activityDefinition = (type: unknown): ActivityDefinition | undefined => definitions.find(type);
/** In display order. */
export const activityDefinitions = (): ActivityDefinition[] => definitions.all();
