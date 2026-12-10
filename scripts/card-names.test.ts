/**
 * The card names the site search box puts above Pagefind's results (scripts/card-names.ts, and the
 * public/data/card-names-<lang>.json files `pnpm game-pages` writes from them).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { cardNames, exactCardNames, SAFE_FILE, type CardName } from "./card-names.ts";

const kind = (type: string, lang: "en" | "es") => (lang === "en" ? type : `${type}-es`);
const names = (list: CardName[]) => list.map((e) => e.n);

test("cards that share a name share one entry, each card once, with every other-language name", () => {
  const built = cardNames(
    [
      { n: "Suit Up", ne: "Ponerse los trajes", ty: "event", i: "/bundles/cards/45017.png" },
      { n: "Suit Up", ne: "Ponerse la armadura", ty: "resource", i: "/bundles/cards/56132.png" },
      { n: "Suit Up", ne: "Ponerse los trajes", ty: "event", i: "/bundles/cards/45017.png" },
      { n: "Backflip", ty: "event", i: "../../evil.png" },
    ],
    kind,
  );
  assert.deepEqual(built.en, [
    {
      n: "Suit Up",
      c: [
        { k: "event", i: "45017.png" },
        { k: "resource", i: "56132.png" },
      ],
      o: ["Ponerse los trajes", "Ponerse la armadura"],
    },
    { n: "Backflip", c: [{ k: "event" }] },
  ]);
  assert.deepEqual(built.es, [
    { n: "Ponerse los trajes", c: [{ k: "event-es", i: "45017.png" }], o: ["Suit Up"] },
    { n: "Ponerse la armadura", c: [{ k: "resource-es", i: "56132.png" }], o: ["Suit Up"] },
    { n: "Backflip", c: [{ k: "event-es" }] },
  ]);
});

test("only a card's whole name matches, in either language, ignoring case, accents and punctuation", () => {
  const list: CardName[] = [
    { n: "Suit Up", c: [{ k: "Event" }] },
    { n: "Spider-Man", c: [{ k: "Hero" }] },
    { n: "Ponerse la armadura", c: [{ k: "Recurso" }], o: ["Suit Up"] },
    { n: "Cañón sónico", c: [{ k: "Mejora" }], o: ["Sonic Cannon"] },
  ];
  assert.deepEqual(names(exactCardNames(list, "suit up")), ["Suit Up", "Ponerse la armadura"]);
  assert.deepEqual(names(exactCardNames(list, "  SPIDER MAN ")), ["Spider-Man"]);
  assert.deepEqual(names(exactCardNames(list, "canon sonico")), ["Cañón sónico"]);
  assert.deepEqual(names(exactCardNames(list, "sonic cannon")), ["Cañón sónico"]);
  assert.deepEqual(exactCardNames(list, "suit"), []);
  assert.deepEqual(exactCardNames(list, ""), []);
});

// The generated files, when `pnpm game-pages` has run (CI always runs it before the tests).
const file = (lang: string) => `public/data/card-names-${lang}.json`;
const generated = fs.existsSync(file("en")) && fs.existsSync(file("es"));
const read = (lang: string): CardName[] => JSON.parse(fs.readFileSync(file(lang), "utf8"));

test("a search for \"suit up\" finds both Suit Up cards, with their pictures, in English and in Spanish", { skip: !generated }, () => {
  const [en] = exactCardNames(read("en"), "suit up");
  assert.equal(en.n, "Suit Up");
  assert.deepEqual(en.c.map((c) => c.k).sort(), ["Event", "Resource"]);
  for (const c of en.c) assert.match(c.i ?? "", SAFE_FILE);
  const es = exactCardNames(read("es"), "suit up");
  assert.deepEqual(names(es).sort(), ["Ponerse la armadura", "Ponerse los trajes"]);
  assert.equal(exactCardNames(read("es"), "ponerse la armadura")[0].c[0].k, "Recurso");
});

test("every picture path is one the card art serves", { skip: !generated }, () => {
  for (const lang of ["en", "es"]) for (const e of read(lang)) for (const c of e.c) if (c.i) assert.match(c.i, SAFE_FILE, e.n);
});

test("rules words that are not a card's whole name add no card above the rules pages", { skip: !generated }, () => {
  for (const lang of ["en", "es"]) {
    for (const word of ["guard", "damage", "event", "suit", "up"]) assert.deepEqual(exactCardNames(read(lang), word), [], `${lang}: ${word}`);
  }
});
