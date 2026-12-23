/**
 * The kinds of activity this app ships. This is the only list: adding a kind
 * means adding its directory and one line here.
 */
import { registerActivity } from "./registry";
import { danmaku } from "./danmaku/definition";
import { forest } from "./forest/definition";
import { shop } from "./shop/definition";

for (const definition of [danmaku, shop, forest]) registerActivity(definition);
