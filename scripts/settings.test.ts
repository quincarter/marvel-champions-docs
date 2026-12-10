/**
 * The Settings page against the game's real app text and defaults (MC_GAME_DIR, default ./game). Run with `pnpm test`
 * after checking out the game repository; CI runs it after the game-data step.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { CATALOG, screenItemIds, settingsPage, shipped, uncataloged, wordsOf, type PageInput } from "./settings.ts";

const gameDir = path.resolve(process.env.MC_GAME_DIR ?? "game");
const load = (rel: string) => import(pathToFileURL(path.join(gameDir, rel)).href);
const read = (rel: string) => fs.readFileSync(path.join(gameDir, rel), "utf8");
const { en } = await load("packages/client/src/i18n/en.ts");
const { es } = await load("packages/client/src/i18n/es.ts");
const { defaultSettings } = await load("packages/client/src/settings.ts");
const defaults = defaultSettings();
const input: PageInput = { messages: { en, es }, defaults, source: { ref: "v0.0.0", commit: "0123456789abcdef" } };
// The rows this release has the words for; a row added on the game's main since is left out of the page too.
const rows = CATALOG.flatMap((tab) => tab.sections.flatMap((s) => s.rows)).filter((row) => shipped(row, en));

test("every field the catalog reads a default from is one of the game's settings", () => {
  for (const row of rows) if (row.field) assert.ok(row.field in defaults, `${row.id}: no setting ${row.field}`);
});

test("every default the game ships is one of the row's options", () => {
  for (const row of rows) {
    if (!row.field || !row.options || row.default !== undefined) continue;
    const value = String(defaults[row.field]);
    assert.ok(row.options.some((o) => o.value === value), `${row.id}: default ${value} is not an option`);
  }
});

test("both languages describe the same settings, with every placeholder filled", () => {
  const pages = { en: settingsPage("en", input), es: settingsPage("es", input) };
  assert.equal(pages.en.rows, pages.es.rows);
  assert.ok(pages.en.rows > 60, `only ${pages.en.rows} settings`);
  for (const page of Object.values(pages)) assert.doesNotMatch(page.text, /\{\w+\}/);
  assert.match(pages.en.text, /#### Confirm before ending turn/);
  assert.match(pages.es.text, /#### Confirmar antes de terminar el turno/);
});

test("a row whose words aren't in the release is left out, not printed as a key", () => {
  const row = { id: "x", kind: "switch" as const, title: "settings.notAThing.title" };
  assert.equal(shipped(row, en), false);
  assert.equal(wordsOf("settings.notAThing.title", "en", en), undefined);
  assert.doesNotMatch(settingsPage("en", input).text, /settings\.\w+\.\w+/);
});

test("the Settings screen's rows are read from its source, and a new one is noticed", () => {
  const ids = screenItemIds(
    read("packages/client/src/view/settings-sections.ts"),
    read("packages/client/src/view/settings-rows.ts"),
    read("packages/client/src/guide/guide-prefs.ts"),
    read("packages/client/src/progression/earned-items.ts"),
  );
  assert.ok(ids.has("confirm-end-turn") && ids.has("card-size") && ids.has("lethal") && ids.has("promo-art"));
  assert.deepEqual(uncataloged(new Set([...ids, "brand-new-setting"])).includes("brand-new-setting"), true);
});
