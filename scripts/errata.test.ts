/**
 * Card errata on the card search and the hero dossiers (scripts/errata.ts, and the `er` field `pnpm game-pages`
 * writes into public/data/cards.json).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { errataOf, errataWords } from "./errata.ts";

const suitUp = {
  errata: { currentVersion: "RRG 1.8", history: [{ changedFields: ["text"] }] },
  text: { printed: "attached to that ally", current: "attached to an ally" },
};

test("a card with errata says which document changed what, with the printed text", () => {
  assert.deepEqual(errataOf(suitUp), { v: "RRG 1.8", f: ["text"], p: "attached to that ally" });
  const en = errataWords(errataOf(suitUp)!, "en");
  assert.equal(`${en.heading}: ${en.line}`, "Errata (RRG 1.8): changed this card's text. The text above is the current text.");
  assert.equal(en.show, "printed");
  // The Spanish card text may be the printed wording, so Spanish pages show the current English text instead.
  const es = errataWords(errataOf(suitUp)!, "es");
  assert.equal(`${es.heading}: ${es.line}`, "Fe de erratas (RRG 1.8): cambia esta carta: texto.");
  assert.equal(es.show, "current");
});

test("each changed field is named once, and a face that is not the card's own text shows no printed text", () => {
  const card = {
    errata: { currentVersion: "RRG 1.8", history: [{ changedFields: ["name", "text"] }, { changedFields: ["text"] }] },
    text: { printed: "a", current: "b" },
  };
  assert.deepEqual(errataOf(card, false), { v: "RRG 1.8", f: ["name", "text"] });
  assert.equal(errataWords(errataOf(card)!, "en").line, "changed this card's name and text. The text above is the current text.");
});

test("no errata, or an erratum that left the text alone, shows no printed text", () => {
  assert.equal(errataOf({ text: { printed: "a", current: "a" } }), undefined);
  assert.equal(errataOf({ errata: { currentVersion: "RRG 1.8", history: [] } }), undefined);
  const stats = { errata: { currentVersion: "RRG 1.8", history: [{ changedFields: ["statModifiers"] }] }, text: { printed: "a", current: "a" } };
  assert.deepEqual(errataOf(stats), { v: "RRG 1.8", f: ["statModifiers"] });
  assert.equal(errataWords(errataOf(stats)!, "en").line, "changed this card's stats.");
});

const file = "public/data/cards.json";
const generated = fs.existsSync(file);

test("the card search data carries Suit Up's errata and its printed text", { skip: !generated }, () => {
  const cards: { id: string; er?: { v: string; f: string[]; p?: string } }[] = JSON.parse(fs.readFileSync(file, "utf8")).cards;
  const suit = cards.find((c) => c.id === "45017");
  assert.equal(suit?.er?.v, "RRG 1.8");
  assert.match(suit?.er?.p ?? "", /attached to that ally/);
  assert.ok(cards.filter((c) => c.er).length >= 30, "about 45 cards have errata");
});
