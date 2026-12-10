/**
 * The card names the site search box puts above Pagefind's results (scripts/card-names.ts, and the
 * public/data/card-names-<lang>.json files `pnpm game-pages` writes from them).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { cardNames, editDistance, exactCardNames, nearCardNames, SAFE_FILE, type CardName } from "./card-names.ts";
import { pageCode } from "../src/lib/cards.ts";

const kind = (type: string, lang: "en" | "es") => (lang === "en" ? type : `${type}-es`);
const names = (list: CardName[]) => list.map((e) => e.n);

test("pageCode puts a card's sides and lettered copies on one page", () => {
  assert.equal(pageCode("01001a"), "01001");
  assert.equal(pageCode("01001b"), "01001");
  assert.equal(pageCode("45017"), "45017");
});

test("cards that share a name share one entry, each card once, with every other-language name", () => {
  const built = cardNames(
    [
      { id: "45017", n: "Suit Up", ne: "Ponerse los trajes", ty: "event", i: "/bundles/cards/45017.png" },
      { id: "56132", n: "Suit Up", ne: "Ponerse la armadura", ty: "resource", i: "/bundles/cards/56132.png" },
      { id: "45017b", n: "Suit Up", ne: "Ponerse los trajes", ty: "event", i: "/bundles/cards/45017.png" },
      { id: "01003", n: "Backflip", ty: "event", i: "../../evil.png" },
    ],
    kind,
  );
  assert.deepEqual(built.en, [
    {
      n: "Suit Up",
      c: [
        { f: "45017", k: "event", i: "45017.png" },
        { f: "56132", k: "resource", i: "56132.png" },
      ],
      o: ["Ponerse los trajes", "Ponerse la armadura"],
    },
    { n: "Backflip", c: [{ f: "01003", k: "event" }] },
  ]);
  assert.deepEqual(built.es, [
    { n: "Ponerse los trajes", c: [{ f: "45017", k: "event-es", i: "45017.png" }], o: ["Suit Up"] },
    { n: "Ponerse la armadura", c: [{ f: "56132", k: "resource-es", i: "56132.png" }], o: ["Suit Up"] },
    { n: "Backflip", c: [{ f: "01003", k: "event-es" }] },
  ]);
});

test("only a card's whole name matches, in either language, ignoring case, accents and punctuation", () => {
  const list: CardName[] = [
    { n: "Suit Up", c: [{ f: "1", k: "Event" }] },
    { n: "Spider-Man", c: [{ f: "2", k: "Hero" }] },
    { n: "Ponerse la armadura", c: [{ f: "3", k: "Recurso" }], o: ["Suit Up"] },
    { n: "Cañón sónico", c: [{ f: "4", k: "Mejora" }], o: ["Sonic Cannon"] },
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

test("every card links to a card page that is built, so clicking it opens that card", { skip: !generated }, () => {
  const cards: { id: string }[] = JSON.parse(fs.readFileSync("public/data/cards.json", "utf8")).cards;
  const pages = new Set(cards.map((c) => pageCode(c.id)));
  for (const c of cards) assert.match(c.id, /^[A-Za-z0-9_-]+$/, "a card code is safe in an address");
  for (const lang of ["en", "es"]) for (const e of read(lang)) for (const c of e.c) assert.ok(pages.has(c.f), `${e.n}: ${c.f}`);
  const [suitUp] = exactCardNames(read("en"), "suit up");
  assert.deepEqual(suitUp.c.map((c) => c.f).sort(), ["45017", "56132"]);
});

test("rules words that are not a card's whole name add no card above the rules pages", { skip: !generated }, () => {
  for (const lang of ["en", "es"]) {
    for (const word of ["guard", "damage", "event", "suit", "up"]) assert.deepEqual(exactCardNames(read(lang), word), [], `${lang}: ${word}`);
  }
});

test("near names rank by how they match: start, every word, then a typo or two, shortest first", () => {
  const list: CardName[] = [
    { n: "Suit Up", c: [{ f: "1", k: "Event" }] },
    { n: "Suit Up!", c: [{ f: "1b", k: "Event" }] },
    { n: "Webbed Up", c: [{ f: "2", k: "Upgrade" }] },
    { n: "Spider-Man", c: [{ f: "3", k: "Hero" }] },
    { n: "Spider-Man Noir", c: [{ f: "4", k: "Hero" }] },
    { n: "Guardian", c: [{ f: "5", k: "Ally" }] },
    { n: "Cañón sónico", c: [{ f: "6", k: "Mejora" }], o: ["Sonic Cannon"] },
  ];
  assert.deepEqual(names(nearCardNames(list, "suit")), ["Suit Up", "Suit Up!"]);
  assert.deepEqual(names(nearCardNames(list, "webbed")), ["Webbed Up"]);
  assert.deepEqual(names(nearCardNames(list, "man spider")), ["Spider-Man", "Spider-Man Noir"]);
  // "spiderman" is Spider-Man with no space: a near match, not an exact one.
  assert.deepEqual(names(nearCardNames(list, "spiderman")), ["Spider-Man"]);
  assert.deepEqual(names(nearCardNames(list, "sut up")), ["Suit Up", "Suit Up!"]);
  assert.deepEqual(names(nearCardNames(list, "sonic canon")), ["Cañón sónico"]);
  // An exact name (punctuation aside) is not repeated among the near ones, and short searches find nothing near.
  assert.deepEqual(names(nearCardNames(list, "suit up")), []);
  assert.deepEqual(nearCardNames(list, "su"), []);
  assert.deepEqual(names(nearCardNames(list, "guard")), ["Guardian"]);
  assert.equal(nearCardNames(list, "s", 3).length, 0);
});

test("edit distance counts a swap of two letters as one edit and stops past the limit", () => {
  assert.equal(editDistance("suit", "siut", 2), 1);
  assert.equal(editDistance("sut", "suit", 2), 1);
  assert.equal(editDistance("cyclops", "storm", 2), 3);
});

test("near names over the real data: a typo still finds the card, in both languages", { skip: !generated }, () => {
  assert.equal(nearCardNames(read("en"), "sut up")[0]?.n, "Suit Up");
  // The Spanish name is "Spiderman", so that search is an exact one.
  assert.equal(exactCardNames(read("en"), "spiderman")[0]?.n, "Spider-Man");
  assert.equal(nearCardNames(read("en"), "ironman")[0]?.n, "Iron Man");
  assert.ok(nearCardNames(read("es"), "ponerse").length > 0);
  const started = performance.now();
  for (let i = 0; i < 20; i++) nearCardNames(read("en"), "captian amercia");
  assert.ok(nearCardNames(read("en"), "captian amercia").some((e) => e.n === "Captain America"));
  assert.ok(performance.now() - started < 4000, "fast enough to run on every keystroke");
});
