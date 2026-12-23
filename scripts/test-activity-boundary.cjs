// Generic code must not know which kinds of activity exist. Each kind lives in
// miniprogram/activities/<kind>/ plus the components and pages named after it.
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "../miniprogram");
const KIND = /forest|shop|danmaku/i;
const SKIP = new Set(["vendor", "packages", "workers", "miniprogram_npm", "node_modules", "assets"]);

function files(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) { if (!SKIP.has(entry.name)) files(path.join(dir, entry.name), out); }
    else if (/\.(ts|js|wxml|wxss|json)$/.test(entry.name)) out.push(path.join(dir, entry.name));
  }
  return out;
}
const relative = file => path.relative(root, file).split(path.sep).join("/");
/** A kind owns its directory under activities/, and any directory that carries its name. */
function ownedByKind(file) {
  const directories = relative(file).split("/").slice(0, -1);
  return directories[0] === "activities" || directories.some(name => KIND.test(name));
}
/** What a page has to spell out: the tag of a kind's component, and where its files are. */
function withoutDeclarations(file, text) {
  if (file.endsWith(".wxml")) return text.replace(/<\/?([a-z][a-z0-9-]*)\b[^>]*>/g, (tag, name) => KIND.test(name) ? "" : tag);
  if (file.endsWith(".json")) return text.replace(/"[^"\n]*"\s*:\s*"[^"\n]*"|"[^"\n]*"/g, entry =>
    /(^|[/"])[^/"]*(forest|shop|danmaku)[^/"]*\//i.test(entry) ? "" : entry);
  return text;
}

test("the three shipped kinds are named only in their own directories", () => {
  const offenders = [];
  for (const file of files(root)) {
    if (ownedByKind(file)) continue;
    const text = withoutDeclarations(file, fs.readFileSync(file, "utf8"));
    text.split("\n").forEach((line, index) => { if (KIND.test(line)) offenders.push(`${relative(file)}:${index + 1}: ${line.trim().slice(0, 120)}`); });
  }
  assert.deepEqual(offenders, [], "generic code names a kind of activity");
});

test("the activity list is requested in one place", () => {
  const callers = files(root).filter(file => /\bfetchActivities\(/.test(fs.readFileSync(file, "utf8"))).map(relative).sort();
  // The request itself is in the shared package (Web repository, packages/ar-data/backend.ts).
  assert.deepEqual(callers, ["activities/discovery.ts"], "pages and layers go through activities/discovery");
});

test("every kind is registered once, in activities/index", () => {
  const index = fs.readFileSync(path.join(root, "activities/index.ts"), "utf8");
  const kinds = fs.readdirSync(path.join(root, "activities"), { withFileTypes: true }).filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
  assert.deepEqual(kinds, ["danmaku", "forest", "shop"]);
  for (const kind of kinds) assert.match(index, new RegExp(`from "\\./${kind}/definition"`), `${kind} is registered`);
  const registrations = files(root).filter(file => /\bregisterActivity\(/.test(fs.readFileSync(file, "utf8"))).map(relative).sort();
  assert.deepEqual(registrations, ["activities/index.ts"]);
});
