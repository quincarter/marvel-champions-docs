/**
 * The face enumerator against the game's real card data (MC_GAME_DIR, default ./game). Run with `pnpm test` after
 * checking out the game repository; CI runs it after the game-data step.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { allFaces, heroKits, identityFaces, kitCards, kitFaces, mainSchemeFaces, villainFaces, type Card } from "./faces.ts";

const gameDir = path.resolve(process.env.MC_GAME_DIR ?? "game");
const content = await import(pathToFileURL(path.join(gameDir, "packages/content/src/index.ts")).href);
const cards: Card[] = content.PLAYABLE_CARDS;
const byId = new Map(cards.map((c) => [c.id, c]));
const kits = heroKits(cards);
const kit = (leadId: string) => kits.find((k) => k.lead.id === leadId)!;
const codes = (faces: { code: string }[]) => faces.map((f) => f.code);

test("Ironheart is one dossier with all three versions, both sides each", () => {
  const k = kit("29001a");
  assert.deepEqual(k.versions.map((v) => v.id), ["29001a", "29002a", "29003a"]);
  const faces = kitFaces(k);
  assert.deepEqual(codes(faces), ["29001a", "29001b", "29002a", "29002b", "29003a", "29003b"]);
  assert.deepEqual([...new Set(faces.map((f) => f.version))], [1, 2, 3]);
  assert.equal(kits.filter((x) => x.versions.some((v) => v.id === "29002a")).length, 1);
});

test("Ant-Man and Wasp include their inside Giant face", () => {
  assert.deepEqual(codes(kitFaces(kit("12001a"))), ["12001a", "12001c", "12001b"]);
  assert.deepEqual(codes(kitFaces(kit("13001a"))), ["13001a", "13001c", "13001b"]);
  const giant = kitFaces(kit("12001a"))[1];
  assert.equal(giant.role, "hero_form");
  assert.ok(giant.traits.includes("GIANT"));
});

test("SP//dr's four faces come from the two physical cards, not from code arithmetic", () => {
  const faces = kitFaces(kit("31001a"));
  const ae = faces.find((f) => f.role === "alter_ego")!;
  assert.equal(ae.name, "Peni Parker");
  assert.notEqual(ae.code, "31001b");
  assert.equal(faces.find((f) => f.role === "suit_inactive")!.code, "31001b");
  assert.equal(faces.find((f) => f.role === "suit_inactive")!.type, "support");
  assert.equal(faces.find((f) => f.role === "pilot_upgrade")!.type, "upgrade");
  assert.equal(new Set(codes(faces)).size, 4);
});

test("Doctor Strange's Invocation deck is its own deck, not hero cards", () => {
  const strange = kit("09001a");
  const deck = strange.lead.separateDecks?.[0];
  assert.equal(deck?.name, "Invocation");
  assert.equal(deck.cards.length, 5);
  const signature = new Set(kitCards(strange, cards).map((c) => c.id));
  for (const e of deck.cards) assert.ok(!signature.has(e.cardId), `${e.cardId} listed as a hero card`);
});

test("every hero has one dossier with a unique address", () => {
  const identities = cards.filter((c) => c.type === "hero_identity");
  const extraVersions = identities.filter((c) => c.progressingIdentity && c.progressingIdentity.versions[0] !== c.id);
  assert.equal(kits.length, identities.length - extraVersions.length);
  assert.equal(new Set(kits.map((k) => k.slug)).size, kits.length);
});

test("deckbuilding requirements are data on the identity", () => {
  assert.equal(kit("04031a").lead.deckbuilding?.aspectCount, 2);
});

test("a main scheme lists every stage's A and B side, with the stage's own name", () => {
  const rhino = mainSchemeFaces(byId.get("01097a"));
  assert.ok(rhino.some((f) => f.role === "main_scheme_a"), "Rhino's A side");
  assert.ok(rhino.some((f) => f.role === "main_scheme_b"), "Rhino's B side");
  assert.ok(rhino.find((f) => f.role === "main_scheme_a")!.text?.includes("Contents"));
  const klaw = cards.find((c) => c.type === "main_scheme" && c.stages?.some((s: Card) => s.name === "Secret Rendezvous"));
  assert.ok(klaw, "Klaw's main scheme");
  assert.ok(mainSchemeFaces(klaw).some((f) => f.name === "Secret Rendezvous"));
});

test("every main scheme side has its own key", () => {
  const faces = cards.filter((c) => c.type === "main_scheme").flatMap(mainSchemeFaces);
  const seen = new Map<string, number>();
  for (const f of faces) seen.set(f.key, (seen.get(f.key) ?? 0) + 1);
  const dup = [...seen].filter(([, n]) => n > 1);
  assert.deepEqual(dup, [], "duplicate main scheme face keys");
  const sides = faces.filter((f) => f.role === "main_scheme_a").length;
  assert.ok(sides > 100, `only ${sides} A sides`);
});

test("villain stages are separate faces", () => {
  const rhino = villainFaces(byId.get("01094"));
  assert.deepEqual(rhino.map((f) => f.name), ["Rhino (I)", "Rhino (II)", "Rhino (III)"]);
});

test("every face has a code, a name and a type", () => {
  for (const f of allFaces(cards)) {
    assert.ok(f.code && f.name && f.type, JSON.stringify(f).slice(0, 200));
  }
});

test("identity faces keep the alter-ego's own code", () => {
  for (const identity of cards.filter((c) => c.type === "hero_identity")) {
    const faces = identityFaces(identity);
    assert.equal(new Set(codes(faces)).size, faces.length, identity.id);
  }
});

test("every face has a unique key", () => {
  const seen = new Map<string, number>();
  for (const f of allFaces(cards)) seen.set(f.key, (seen.get(f.key) ?? 0) + 1);
  assert.deepEqual([...seen].filter(([, n]) => n > 1), []);
});
