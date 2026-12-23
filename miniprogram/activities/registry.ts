/**
 * One definition per kind of activity. Generic code looks a definition up by type
 * and never names a kind. The kinds this app ships are listed in `./index`.
 */
import type { ActivityPlacement, ActivityPoint } from "../utils/activity-state";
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

export interface ActivityDefinition {
  /** The server's name for this kind. */
  type: string;
  /** Position among the AR page's panels, lists and diagnostics. */
  order: number;
  /** Short name for diagnostics. */
  label: string;
  /**
   * A flag sent with the list request. The server includes a kind that older
   * app versions cannot parse only for clients that send its flag.
   */
  listQuery?: string;
  /** Checks and returns this kind's settings; throws on a malformed response. */
  parseConfig(config: Record<string, unknown>): Record<string, any>;
  /** Checks one point and adds this kind's own fields to it. */
  parsePoint?(raw: Record<string, unknown>, point: ActivityPoint): ActivityPoint;
  registerLayers?(context: ActivityLayerContext): ActivityLayerModule | undefined;
  arPage?: ActivityArPage;
  /** Cards on the entry page for this kind's activities on the selected map. */
  entryCards?(activities: ActivityPlacement[], scope: { organizationId: string; workspaceId?: string }): ActivityCard[];
  /** Cards on the "me" page. They do not depend on the selected map and are shown at once. */
  profileCards?(): ActivityCard[];
  /** The same cards with what has to be loaded first, such as unread news. */
  refreshProfileCards?(): Promise<ActivityCard[]>;
}

const definitions = new Map<string, ActivityDefinition>();

export function registerActivity(definition: ActivityDefinition): void {
  if (!definition.type || definitions.has(definition.type)) throw new Error(`Duplicate activity kind: ${definition.type}`);
  definitions.set(definition.type, definition);
}

export function activityDefinition(type: unknown): ActivityDefinition | undefined {
  return typeof type === "string" ? definitions.get(type) : undefined;
}

/** In display order. */
export function activityDefinitions(): ActivityDefinition[] {
  return [...definitions.values()].sort((a, b) => a.order - b.order);
}
