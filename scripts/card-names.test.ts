/**
 * The card names the site search box puts above Pagefind's results (scripts/card-names.ts, and the
 * public/data/card-names-<lang>.json files `pnpm game-pages` writes from them).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { cardNames, exactCardNames, type CardName } from "./card-names.ts";

const kind = (type: string, lang: "en" | "es") => (lang === "en" ? type : `${type}-es`);

test("cards that share a name share one entry, with each kind once and every other-language name", () => {
  const names = cardNames(
    [
      { n: "Suit Up", ne: "Ponerse los trajes", ty: "event" },
      { n: "Suit Up", ne: "Ponerse la armadura", ty: "resource" },
      { n: "Suit Up", ne: "Ponerse los trajes", ty: "event" },
      { n: "Backflip", ty: "event" },
    ],
    kind,
  );
  assert.deepEqual(names.en, [
    ["Suit Up", "event, resource", "Ponerse los trajes", "Ponerse la armadura"],
    ["Backflip", "event"],
  ]);
  assert.deepEqual(names.es, [
    ["Ponerse los trajes", "event-es", "Suit Up"],
    ["Ponerse la armadura", "resource-es", "Suit Up"],
    ["Backflip", "event-es"],
  ]);
});

test("only a card's whole name matches, in either language, ignoring case, accents and punctuation", () => {
  const names: CardName[] = [
    ["Suit Up", "Event"],
    ["Spider-Man", "Hero", "Spider-Man"],
    ["Ponerse la armadura", "Recurso", "Suit Up"],
    ["Cañón sónico", "Mejora", "Sonic Cannon"],
  ];
  assert.deepEqual(exactCardNames(names, "suit up").map(([n]) => n), ["Suit Up", "Ponerse la armadura"]);
  assert.deepEqual(exactCardNames(names, "  SPIDER MAN ").map(([n]) => n), ["Spider-Man"]);
  assert.deepEqual(exactCardNames(names, "canon sonico").map(([n]) => n), ["Cañón sónico"]);
  assert.deepEqual(exactCardNames(names, "sonic cannon").map(([n]) => n), ["Cañón sónico"]);
  assert.deepEqual(exactCardNames(names, "suit"), []);
  assert.deepEqual(exactCardNames(names, ""), []);
});

// The generated files, when `pnpm game-pages` has run (CI always runs it before the tests).
const file = (lang: string) => `public/data/card-names-${lang}.json`;
const generated = fs.existsSync(file("en")) && fs.existsSync(file("es"));
const read = (lang: string): CardName[] => JSON.parse(fs.readFileSync(file(lang), "utf8"));

test("a search for \"suit up\" finds both Suit Up cards, in English and in Spanish", { skip: !generated }, () => {
  const [en] = exactCardNames(read("en"), "suit up");
  assert.equal(en[0], "Suit Up");
  assert.deepEqual(en[1].split(", ").sort(), ["Event", "Resource"]);
  const es = exactCardNames(read("es"), "suit up").map(([n]) => n).sort();
  assert.deepEqual(es, ["Ponerse la armadura", "Ponerse los trajes"]);
  assert.equal(exactCardNames(read("es"), "ponerse la armadura")[0][1], "Recurso");
});

test("rules words that are not a card's whole name add no card above the rules pages", { skip: !generated }, () => {
  for (const lang of ["en", "es"]) {
    for (const word of ["guard", "damage", "event", "suit", "up"]) assert.deepEqual(exactCardNames(read(lang), word), [], `${lang}: ${word}`);
  }
});
