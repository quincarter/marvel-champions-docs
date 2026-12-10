/**
 * The card search's data (public/data/cards.json, written by `pnpm game-pages`) and the page that shows it.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const data = JSON.parse(fs.readFileSync("public/data/cards.json", "utf8"));
const cards: any[] = data.cards;
const named = (n: string) => cards.filter((c) => c.n === n);

test("the data names the release and commit it came from", () => {
  assert.match(data.source.commit, /^[0-9a-f]{40}$/);
});

test("every entry has a unique key, and safe picture paths and dossier addresses", () => {
  assert.equal(new Set(cards.map((c) => c.k)).size, cards.length);
  for (const c of cards) if (c.i) assert.match(c.i, /^\/bundles\/cards\/[A-Za-z0-9_-]+\.(png|jpg|webp)$/, c.k);
  for (const slug of Object.values(data.heroes)) assert.match(slug as string, /^[a-z0-9-]+$/);
});

test("Rhino's main scheme has both sides, the A side with the setup text", () => {
  const a = named("The Break-In! 1 (A)");
  const b = named("The Break-In! 1 (B)");
  assert.equal(a.length, 1);
  assert.equal(b.length, 1);
  assert.match(a[0].t, /Contents/);
  assert.deepEqual(b[0].st.map((s: [string, string]) => s[0]), ["Starting threat", "Target threat", "Acceleration"]);
});

test("a main scheme stage with its own name is listed under it", () => {
  assert.ok(named("Secret Rendezvous 2 (B)").length);
  for (const n of ["The Chronopolis 3 (B)", "Inexorable Fate 3 (B)", "The Realm of Rama-Tut 3 (B)"]) assert.ok(named(n).length, n);
});

test("hero faces link their dossier and carry the hand size", () => {
  const ironheart = cards.filter((c) => c.ty === "hero" && c.n === "Ironheart");
  assert.equal(ironheart.length, 3);
  for (const c of ironheart) {
    assert.equal(data.heroes[c.h], "ironheart-riri-williams");
    assert.ok(c.st.some(([k]: [string]) => k === "Hand"));
  }
  const peni = named("Peni Parker").find((c) => c.ty === "alter_ego");
  assert.equal(data.heroes[peni.h], "sp-dr-suit-peni-parker");
});

test("Spanish pack names and encounter set names are there to search", () => {
  assert.ok(data.packs.some((p: any) => p.ne !== p.n));
  assert.ok(cards.some((c) => c.ee && c.ee !== c.e));
});

test("the card search builds its list from text nodes, never from markup", () => {
  const source = fs.readFileSync("src/components/CardSearch.astro", "utf8");
  const script = source.slice(source.indexOf("<script>"), source.indexOf("</script>"));
  for (const sink of ["innerHTML", "outerHTML", "insertAdjacentHTML", "document.write", "onerror="]) {
    assert.ok(!script.includes(sink), `CardSearch uses ${sink}`);
  }
});
