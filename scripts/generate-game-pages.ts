/**
 * Generates the pages built from the game's data: the hero dossiers (src/content/docs/heroes/ and es/heroes/), the
 * card search's data (public/data/cards.json), the Rules Reference and the Settings page (play/settings.md and
 * es/play/settings.md).
 *
 *   MC_GAME_DIR=../marvel-champions-digital-game pnpm game-pages
 *
 * MC_GAME_DIR is a checkout of quincarter/marvel-champions-digital-game; CI checks out its latest release tag, so the
 * dossiers always match the newest release. The generated pages are not committed (see .gitignore).
 *
 * Reads `@mc/content` (the card pool, starter decks and packs), the Spanish card text and set names the game's client
 * ships, and the Spanish MarvelCDB cache for traits. Card pictures are the scans the live game serves.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import { convertRules } from "./rules.ts";
import { screenItemIds, settingsPage, uncataloged } from "./settings.ts";
import { cardNames } from "./card-names.ts";
import { errataOf, errataWords, type Errata } from "./errata.ts";
import { cardHref } from "../src/lib/cards.ts";
import { allFaces, heroKits, identityFaces, kitCards, kitFaces, type Card, type Face, type HeroKit } from "./faces.ts";

const gameDir = path.resolve(process.env.MC_GAME_DIR ?? "game");
if (!fs.existsSync(path.join(gameDir, "packages/content/src/index.ts"))) {
  console.error(`MC_GAME_DIR (${gameDir}) is not a checkout of the game repository.`);
  process.exit(1);
}
const load = (rel: string) => import(pathToFileURL(path.join(gameDir, rel)).href);
const content = await load("packages/content/src/index.ts");
const { CARD_TEXT_ES } = await load("packages/client/src/content/card-text-es.ts");
const { PACK_NAMES_ES, SET_NAMES_ES } = await load("packages/client/src/content/set-names-es.ts");

const ART = "https://marvel.champions-digital-game.com";

/** Which game release and commit the pages come from, so a mistake on a page can be traced to the data. */
const commit = (() => {
  try {
    return execFileSync("git", ["-C", gameDir, "rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  } catch {
    return "";
  }
})();
const ref = process.env.MC_GAME_REF || (() => {
  try {
    return execFileSync("git", ["-C", gameDir, "describe", "--tags", "--exact-match"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
})();
export const SOURCE = { ref, commit, label: `${ref || "an untagged checkout"}${commit ? ` (${commit.slice(0, 9)})` : ""}` };
const docsDir = path.resolve("src/content/docs");
type Lang = "en" | "es";

// ---------- data ----------
const cards: Card[] = content.PLAYABLE_CARDS;
const byId = new Map<string, Card>(cards.map((c) => [c.id, c]));
const packs = new Map<string, { code: string; name: string; releaseDate?: string }>();
const decks: any[] = [];
const encounterSets = new Map<string, string>();
for (const [key, value] of Object.entries(content)) {
  if (key.endsWith("_ENCOUNTER_SETS") && Array.isArray(value)) for (const e of value) if (e?.id) encounterSets.set(e.id, e.name ?? e.id);
  if (key.endsWith("_PACK") && value && typeof value === "object" && "code" in value) packs.set((value as any).code, value as any);
  if (key.endsWith("_STARTER_DECKS") && Array.isArray(value)) decks.push(...value);
}

const traitsEs = new Map<string, string>();
const esRaw = path.join(gameDir, "packages/content/raw/marvelcdb/es");
for (const file of fs.existsSync(esRaw) ? fs.readdirSync(esRaw) : []) {
  if (!file.endsWith(".json")) continue;
  for (const c of JSON.parse(fs.readFileSync(path.join(esRaw, file), "utf8")).cards ?? []) {
    for (const face of [c, c.linked_card].filter(Boolean)) {
      if (face.traits && face.real_traits && face.traits !== face.real_traits) traitsEs.set(face.code, face.traits);
    }
  }
}

// ---------- words ----------
const TYPE: Record<string, [string, string]> = {
  hero: ["Hero", "Héroe"],
  alter_ego: ["Alter-ego", "Álter ego"],
  ally: ["Ally", "Aliado"],
  event: ["Event", "Evento"],
  support: ["Support", "Apoyo"],
  upgrade: ["Upgrade", "Mejora"],
  resource: ["Resource", "Recurso"],
  player_side_scheme: ["Player side scheme", "Plan secundario de jugador"],
  obligation: ["Obligation", "Obligación"],
  minion: ["Minion", "Esbirro"],
  side_scheme: ["Side scheme", "Plan secundario"],
  attachment: ["Attachment", "Accesorio"],
  treachery: ["Treachery", "Perfidia"],
  environment: ["Environment", "Entorno"],
  villain: ["Villain", "Villano"],
  main_scheme: ["Main scheme", "Plan principal"],
  evidence: ["Evidence", "Prueba"],
};
const ASPECT: Record<string, [string, string]> = {
  aggression: ["Aggression", "Agresividad"],
  justice: ["Justice", "Justicia"],
  leadership: ["Leadership", "Liderazgo"],
  protection: ["Protection", "Protección"],
  basic: ["Basic", "Básicas"],
  pool: ["'Pool", "'Pool"],
};
const T = {
  en: {
    hero: "Hero",
    alterEgo: "Alter-ego",
    stats: "Stats",
    traits: "Traits",
    hp: "Hit points",
    hpShort: "HP",
    hand: "Hand size",
    atk: "ATK",
    thw: "THW",
    def: "DEF",
    rec: "REC",
    from: "From",
    released: "released",
    signature: "Hero cards",
    signatureIntro: "The cards that come with this hero. Every deck built for the hero includes them.",
    obligation: "Obligation",
    nemesis: "Nemesis set",
    nemesisIntro: "Shuffled into the encounter deck when this hero's nemesis appears.",
    starter: "Starter deck",
    starterIntro: (a: string) => `The pack's ready-to-play deck pairs the hero cards with ${a} cards:`,
    cost: "Cost",
    rulings: "Rulings",
    version: "Version",
    versionsIntro: (n: number) => `This hero is ${n} identity cards that replace each other during the game, weakest first. They share one hit point dial.`,
    separatedIntro: "This identity is split across two physical cards: the suit (hero side and inactive support side) and the pilot (alter-ego side and upgrade side). They share one hit point dial.",
    formsIntro: "This identity is a foldable, three-sided card: an alter-ego form and two hero forms. Changing form can go to either hero form.",
    deckbuilding: "Deckbuilding requirements",
    deckbuildingIntro: "Printed on the identity, these replace the usual deck customization rules where they differ.",
    separateDeck: (n: string) => `${n} deck`,
    separateDeckIntro: (d: Card) => `A deck the hero brings to every game besides the player deck. It is fixed, not built.${d.topCardFaceup ? " Its top card stays faceup." : ""}`,
    source: (s: { ref: string; commit: string }) =>
      s.commit ? `Source: the game's [${s.ref || s.commit.slice(0, 9)}](https://github.com/quincarter/marvel-champions-digital-game/tree/${s.commit}) data.` : "",
    rulingsText: (name: string, q: string) =>
      `The game follows the Rules Reference v1.8, errata and FFG's rulings, in that order ([how rules are settled](/how-it-works/rules-authority/)). Search the rulings the game repository keeps for [${name}](https://github.com/search?q=repo%3Aquincarter%2Fmarvel-champions-digital-game+path%3Adocs%2Frulings+${q}&type=code).`,
    scan: (n: string) => `Card scan of ${n}`,
    indexTitle: "Heroes",
    indexDesc: "A dossier for every hero in the game: identity, stats, hero cards, obligation, nemesis set and starter deck.",
    indexIntro: (n: number) =>
      `${n} heroes, by the pack they come in. Each page is generated from the game's own card data, so it matches the latest release.`,
    generated: "This page is generated from the game's card data at its latest release. To fix a mistake on it, report it: the fix goes into the game's data.",
  },
  es: {
    hero: "Héroe",
    alterEgo: "Álter ego",
    stats: "Estadísticas",
    traits: "Rasgos",
    hp: "Puntos de vida",
    hpShort: "Vida",
    hand: "Tamaño de mano",
    atk: "ATQ",
    thw: "INT",
    def: "DEF",
    rec: "REC",
    from: "Viene en",
    released: "publicado el",
    signature: "Cartas del héroe",
    signatureIntro: "Las cartas que vienen con este héroe. Todo mazo construido para él las incluye.",
    obligation: "Obligación",
    nemesis: "Conjunto de némesis",
    nemesisIntro: "Se baraja en el mazo de Encuentros cuando aparece el némesis de este héroe.",
    starter: "Mazo de inicio",
    starterIntro: (a: string) => `El mazo listo para jugar de la caja junta las cartas del héroe con cartas de ${a}:`,
    cost: "Coste",
    rulings: "Aclaraciones de reglas",
    version: "Versión",
    versionsIntro: (n: number) => `Este héroe son ${n} cartas de identidad que se sustituyen durante la partida, de la más débil a la más fuerte. Comparten un mismo marcador de vida.`,
    separatedIntro: "Esta identidad está repartida en dos cartas físicas: el traje (cara de héroe y cara de apoyo inactiva) y la piloto (cara de álter ego y cara de mejora). Comparten un mismo marcador de vida.",
    formsIntro: "Esta identidad es una carta plegable de tres caras: una forma de álter ego y dos formas de héroe. Al cambiar de forma se puede ir a cualquiera de las dos formas de héroe.",
    deckbuilding: "Requisitos de construcción del mazo",
    deckbuildingIntro: "Impresos en la identidad, sustituyen a las reglas habituales de personalización del mazo donde difieren.",
    separateDeck: (n: string) => `Mazo de ${n}`,
    separateDeckIntro: (d: Card) => `Un mazo que el héroe lleva a cada partida además de su mazo de jugador. Es fijo, no se construye.${d.topCardFaceup ? " Su carta superior está siempre boca arriba." : ""}`,
    source: (s: { ref: string; commit: string }) =>
      s.commit ? `Fuente: los datos del juego en [${s.ref || s.commit.slice(0, 9)}](https://github.com/quincarter/marvel-champions-digital-game/tree/${s.commit}).` : "",
    rulingsText: (name: string, q: string) =>
      `El juego sigue la Referencia de reglas v1.8, las erratas y las aclaraciones de FFG, en ese orden ([cómo se deciden las reglas](/es/how-it-works/rules-authority/)). Busca las aclaraciones que guarda el repositorio del juego sobre [${name}](https://github.com/search?q=repo%3Aquincarter%2Fmarvel-champions-digital-game+path%3Adocs%2Frulings+${q}&type=code) (en inglés).`,
    scan: (n: string) => `Carta de ${n}`,
    indexTitle: "Héroes",
    indexDesc: "Un dosier de cada héroe del juego: identidad, estadísticas, cartas del héroe, obligación, conjunto de némesis y mazo de inicio.",
    indexIntro: (n: number) =>
      `${n} héroes, según la caja en la que vienen. Cada página se genera con los datos de cartas del propio juego, así que coincide con la última versión.`,
    generated: "Esta página se genera con los datos de cartas del juego en su última versión. Para corregir un error, infórmalo: la corrección va a los datos del juego.",
  },
};

// ---------- helpers ----------
const slug = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\*/g, "\\*").replace(/_/g, "\\_");
const ICONS: Record<string, [string, string]> = {
  mental: ["Mental", "Mental"],
  energy: ["Energy", "Energía"],
  physical: ["Physical", "Físico"],
  wild: ["Wild", "Universal"],
  star: ["★", "★"],
  boost: ["Boost", "Aumento"],
  per_hero: ["per player", "por jugador"],
  per_player: ["per player", "por jugador"],
  unique: ["Unique", "Único"],
  crisis: ["Crisis", "Crisis"],
  hazard: ["Hazard", "Peligro"],
  acceleration: ["Acceleration", "Aceleración"],
  amplify: ["Amplify", "Amplificación"],
  cost: ["Cost", "Coste"],
};
const icons = (s: string, lang: Lang) =>
  s.replace(/\[([a-z_]+)\]/g, (m, k) => (ICONS[k] ? `**[${ICONS[k][lang === "en" ? 0 : 1]}]**` : m));
const text = (s: string | undefined, lang: Lang) =>
  s ? icons(esc(s), lang).replace(/\n/g, "  \n") : "";

function nameOf(card: Card, lang: Lang, code = card.id): string {
  return (lang === "es" && CARD_TEXT_ES[code]?.n) || card.name;
}
function cardText(code: string, english: string | undefined, lang: Lang): string {
  return text((lang === "es" && CARD_TEXT_ES[code]?.t) || english, lang);
}
function flavorText(code: string, english: string | undefined, lang: Lang): string {
  return (lang === "es" && CARD_TEXT_ES[code]?.f) || english || "";
}
function traitList(code: string, english: string[] | undefined, lang: Lang): string {
  if (lang === "es" && traitsEs.has(code)) return traitsEs.get(code)!;
  return (english ?? []).map((t) => t.charAt(0) + t.slice(1).toLowerCase().replace(/ (\w)/g, (_, c) => " " + c.toUpperCase()) + ".").join(" ");
}
function img(code: string, image: string | undefined, alt: string, lang: Lang, cls = "card-scan"): string {
  if (!image) return "";
  const en = `${ART}/card-art${image}`;
  const src = lang === "es" ? `${ART}/card-art-es${image}` : en;
  const fallback = lang === "es" ? ` onerror="this.onerror=null;this.src='${en}'"` : "";
  return `<img class="${cls}" src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async"${fallback} />`;
}
function packName(code: string, lang: Lang): string {
  const name = packs.get(code)?.name ?? code;
  return lang === "es" ? (PACK_NAMES_ES[name] ?? name) : name;
}
function typeName(type: string, lang: Lang) {
  return TYPE[type]?.[lang === "en" ? 0 : 1] ?? type;
}
function costOf(c: Card) {
  return c.cost === undefined || c.cost === null ? "" : c.costStar ? `${c.cost}★` : String(c.cost);
}
function cardBlock(c: Card, lang: Lang, qty?: number): string {
  const t = T[lang];
  const bits = [typeName(c.type, lang)];
  const cost = costOf(c);
  if (cost !== "") bits.push(`${t.cost} ${cost}`);
  if (c.atk !== undefined && c.type === "ally") bits.push(`${t.atk} ${c.atk}`, `${t.thw} ${c.thw}`, `${t.hpShort} ${c.hp}`);
  const traits = traitList(c.id, c.traits, lang);
  const head = `**${esc(nameOf(c, lang))}**${c.subtitle ? ` (${esc(c.subtitle)})` : ""}${qty && qty > 1 ? ` ×${qty}` : ""}`;
  const body = cardText(c.id, c.text?.current ?? c.text?.printed, lang);
  return [
    `<details class="dossier-card"><summary>`,
    "",
    `${head} · ${bits.join(" · ")}${traits ? ` · *${esc(traits)}*` : ""}`,
    "",
    `</summary>`,
    "",
    img(c.id, c.images?.front, nameOf(c, lang), lang),
    "",
    body,
    "",
    ...errataNote(c, lang),
    `[${lang === "es" ? "Página de la carta" : "Card page"}](${cardHref(c.id, lang)})`,
    "",
    `</details>`,
  ].join("\n");
}

/** A dossier card's errata, under its text: what changed, the printed text, and the rules appendix that lists it. */
function errataNote(c: Card, lang: Lang): string[] {
  const er = errataOf(c);
  if (!er) return [];
  const w = errataWords(er, lang);
  const out = [`**${esc(w.heading)}:** ${esc(w.line)} [${w.appendix}](${w.appendixHref})`, ""];
  const text = w.show === "printed" ? er.p : er.f.includes("text") ? c.text?.current : undefined;
  if (text) out.push(`${w.textLabel} ${esc(text)}`, "");
  return out;
}

// ---------- heroes ----------
const kits = heroKits(cards);
const releaseOf = (k: HeroKit) => packs.get(k.lead.setCode)?.releaseDate ?? "9999";
kits.sort((a, b) => releaseOf(a).localeCompare(releaseOf(b)) || a.lead.id.localeCompare(b.lead.id));

const ROLE: Record<string, [string, string]> = {
  hero: ["Hero", "Héroe"],
  hero_form: ["Other hero form", "Otra forma de héroe"],
  alter_ego: ["Alter-ego", "Álter ego"],
  suit_inactive: ["Suit, inactive support side", "Traje, cara de apoyo inactiva"],
  pilot_upgrade: ["Pilot, upgrade side", "Piloto, cara de mejora"],
};
const STAT_ES: Record<string, string> = { ATK: "ATQ", THW: "INT", HP: "Vida", Hand: "Mano", REC: "REC", DEF: "DEF" };
const statLine = (stats: Record<string, string | number>, lang: Lang) =>
  Object.entries(stats)
    .filter(([k]) => k !== "HP")
    .map(([k, v]) => `**${lang === "es" ? (STAT_ES[k] ?? k) : k === "Hand" ? T.en.hand : k}** ${v}`)
    .join(" · ");

/** The identity's deckbuilding requirements in words, from the game's `IdentityDeckbuilding`. */
function deckbuildingLines(d: Card, lang: Lang): string[] {
  if (!d) return [];
  const es = lang === "es";
  const lines: string[] = [];
  const types = (t: string | string[] | undefined) =>
    t === undefined ? (es ? "cartas" : "cards") : (Array.isArray(t) ? t : [t]).map((x) => typeName(x, lang)).join("/");
  if (d.aspectCount) lines.push(es ? `Elige ${d.aspectCount} aspectos.` : `Choose ${d.aspectCount} aspects.`);
  if (d.equalCardsPerAspect) lines.push(es ? "El mismo número de cartas de cada aspecto." : "An equal number of cards from each aspect.");
  for (const p of d.offAspectPackages ?? [])
    lines.push(
      es
        ? `Todas las copias de exactamente ${p.titles} cartas de ${types(p.cardType)} ${p.trait} de otros aspectos, o ninguna.`
        : `The maximum copies of exactly ${p.titles} ${p.trait} ${types(p.cardType)} cards from other aspects, or none at all.`,
    );
  const a = d.offAspectAllowance;
  if (a) {
    const what = [a.anyTrait?.join("/"), types(a.cardType)].filter(Boolean).join(" ");
    const icon = a.printedResource ? (es ? ` con un recurso [${a.printedResource}] impreso` : ` with a printed [${a.printedResource}] resource`) : "";
    const max = a.maxCards ? (es ? `hasta ${a.maxCards} ` : `up to ${a.maxCards} `) : "";
    const per = a.maxCardsPerAspect ? (es ? ` (hasta ${a.maxCardsPerAspect} de cada aspecto)` : ` (up to ${a.maxCardsPerAspect} from each aspect)`) : "";
    lines.push(es ? `Puede incluir ${max}${what}${icon} de cualquier aspecto${per}.` : `May include ${max}${what}${icon} from any aspect${per}.`);
  }
  if (d.maxCopiesPerTitle)
    lines.push(es ? `No más de ${d.maxCopiesPerTitle} copia de cada carta que no sea del héroe.` : `No more than ${d.maxCopiesPerTitle} copy of any card outside the hero's own.`);
  for (const c of d.copyLimits ?? [])
    lines.push(es ? `Como mucho ${c.max} copia(s) de cada carta de este tipo: ${JSON.stringify(c.filter)}.` : `At most ${c.max} copies of each card matching ${JSON.stringify(c.filter)}.`);
  if (d.alliesShareTrait) lines.push(es ? "Todos los aliados que no son del héroe comparten un rasgo." : "All non-identity-specific allies share a trait.");
  for (const u of d.unmodeled ?? []) lines.push(es ? `${u} (aún no comprobado por el juego)` : `${u} (not checked by the game yet)`);
  return lines;
}

function faceSection(f: Face, lang: Lang, depth: string): string {
  const t = T[lang];
  const name = nameOf({ name: f.name }, lang, f.code);
  const label = ROLE[f.role]?.[lang === "en" ? 0 : 1] ?? f.role;
  const stats = statLine(f.stats, lang);
  return [
    `${depth} ${label}: ${esc(name)}`,
    "",
    `<div class="dossier-face">`,
    "",
    img(f.code, f.image, t.scan(name), lang, "card-scan identity"),
    "",
    `<div>`,
    "",
    stats ? stats + "\n" : "",
    `**${t.traits}:** ${esc(traitList(f.code, f.traits, lang)) || "—"}`,
    "",
    cardText(f.code, f.text, lang),
    "",
    flavorText(f.code, f.flavor, lang) ? `> *${esc(flavorText(f.code, f.flavor, lang))}*` : "",
    "",
    `</div>`,
    "",
    `</div>`,
    "",
  ].join("\n");
}

function dossier(k: HeroKit, lang: Lang): string {
  const t = T[lang];
  const id = k.lead;
  const faces = kitFaces(k);
  const heroFace = faces.find((f) => f.role === "hero")!;
  const aeFace = faces.find((f) => f.role === "alter_ego")!;
  const heroName = nameOf({ name: heroFace.name }, lang, heroFace.code);
  const aeName = nameOf({ name: aeFace.name }, lang, aeFace.code);
  const pack = packs.get(id.setCode);
  const signature = kitCards(k, cards);
  const obligation = id.obligationCardId ? byId.get(id.obligationCardId) : undefined;
  const nemesis = id.nemesisEncounterSetId
    ? cards.filter((c) => (c.encounterSetIds ?? []).includes(id.nemesisEncounterSetId))
    : [];
  const deck = decks.find((d) => k.versions.some((v) => v.id === d.identityCardId));
  const title = `${heroName} (${aeName})`;
  const desc =
    lang === "en"
      ? `${heroFace.name} / ${aeFace.name}: stats, traits, hero cards, obligation, nemesis set and starter deck.`
      : `${heroName} / ${aeName}: estadísticas, rasgos, cartas del héroe, obligación, conjunto de némesis y mazo de inicio.`;
  const out: string[] = [
    "---",
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(desc)}`,
    "editUrl: false",
    "---",
    "",
    `**${t.from}:** ${esc(packName(id.setCode, lang))}${pack?.releaseDate ? `, ${t.released} ${pack.releaseDate}` : ""} · **${t.hp}:** ${id.hp}`,
    "",
  ];
  if (k.versions.length > 1) {
    out.push(t.versionsIntro(k.versions.length), "");
    k.versions.forEach((v, i) => {
      out.push(`## ${t.version} ${i + 1}`, "");
      for (const f of faces.filter((x) => x.version === i + 1)) out.push(faceSection(f, lang, "###"));
    });
  } else {
    if (id.separatedIdentity) out.push(t.separatedIntro, "");
    if (id.additionalHeroForms?.length) out.push(t.formsIntro, "");
    for (const f of faces) out.push(faceSection(f, lang, "##"));
  }
  const rules = deckbuildingLines(id.deckbuilding, lang);
  if (rules.length) {
    out.push(`## ${t.deckbuilding}`, "", t.deckbuildingIntro, "", ...rules.map((r) => `- ${esc(r)}`), "");
  }
  if (signature.length) {
    out.push(`## ${t.signature}`, "", t.signatureIntro, "");
    for (const c of signature) out.push(cardBlock(c, lang, c.quantityInSet), "");
  }
  for (const sd of id.separateDecks ?? []) {
    out.push(`## ${t.separateDeck(sd.name)}`, "", t.separateDeckIntro(sd), "");
    for (const e of sd.cards) {
      const c = byId.get(e.cardId);
      if (c) out.push(cardBlock(c, lang, e.quantity), "");
    }
  }
  if (obligation) out.push(`## ${t.obligation}`, "", cardBlock(obligation, lang), "");
  if (nemesis.length) {
    out.push(`## ${t.nemesis}`, "", t.nemesisIntro, "");
    for (const c of nemesis) out.push(cardBlock(c, lang, c.quantityInSet), "");
  }
  if (deck) {
    const aspects = (deck.aspects ?? []).map((a: string) => ASPECT[a]?.[lang === "en" ? 0 : 1] ?? a).join(" + ");
    const own = new Set(signature.map((c) => c.id));
    const others = (deck.cards as { cardId: string; quantity: number }[]).filter((e) => !own.has(e.cardId));
    out.push(`## ${t.starter}`, "", t.starterIntro(aspects), "");
    for (const e of others) {
      const c = byId.get(e.cardId);
      if (!c) continue;
      out.push(`- ${e.quantity}× ${esc(nameOf(c, lang))} (${typeName(c.type, lang)}${costOf(c) !== "" ? `, ${costOf(c)}` : ""})`);
    }
    out.push("");
  }
  out.push(`## ${t.rulings}`, "", t.rulingsText(heroFace.name, encodeURIComponent(`"${heroFace.name}"`)), "");
  out.push(":::note", `${t.generated} ${t.source(SOURCE)}`, ":::", "");
  return out.join("\n");
}

function index(lang: Lang): string {
  const t = T[lang];
  const prefix = lang === "en" ? "" : "/es";
  const out = ["---", `title: ${JSON.stringify(t.indexTitle)}`, `description: ${JSON.stringify(t.indexDesc)}`, "editUrl: false", "sidebar:", "  order: 0", "---", "", `${t.indexIntro(kits.length)} ${t.source(SOURCE)}`, ""];
  let current = "";
  for (const k of kits) {
    const p = k.lead.setCode;
    if (p !== current) {
      current = p;
      out.push("", `### ${esc(packName(p, lang))}`, "");
    }
    const faces = identityFaces(k.lead);
    const h = faces.find((f) => f.role === "hero")!;
    const a = faces.find((f) => f.role === "alter_ego")!;
    out.push(`- [${esc(nameOf({ name: h.name }, lang, h.code))}](${prefix}/heroes/${k.slug}/) (${esc(nameOf({ name: a.name }, lang, a.code))})`);
  }
  out.push("");
  return out.join("\n");
}

for (const lang of ["en", "es"] as const) {
  const dir = path.join(docsDir, lang === "en" ? "" : "es", "heroes");
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.md"), index(lang));
  for (const k of kits) fs.writeFileSync(path.join(dir, `${k.slug}.md`), dossier(k, lang));
}
console.log(`Wrote ${kits.length} hero dossiers in English and Spanish, from ${SOURCE.label}.`);

// ---------- card search data ----------
/** Which dossier a card belongs to: an identity's own faces and its hero cards, by any version's id. */
const kitOf = new Map<string, HeroKit>();
for (const k of kits) for (const v of k.versions) kitOf.set(v.id, k);
interface Entry {
  /** Unique key (`Face.key`). */
  k: string;
  /** Printed code. */
  id: string;
  n: string;
  ne?: string;
  s?: string;
  ty: string;
  a?: string;
  /** The dossier's lead identity, for a hero's own card or face. */
  h?: string;
  tr?: string;
  tre?: string;
  c?: string;
  /** Stats as [name, value] pairs, in English; the page words them in Spanish. */
  st?: [string, string | number][];
  t?: string;
  te?: string;
  p: string;
  e?: string;
  ee?: string;
  g?: string;
  i?: string;
  /** The card's errata, when it has any (scripts/errata.ts). */
  er?: Errata;
}
const entries: Entry[] = [];
const ROLE_SUFFIX: Record<string, [string, string]> = {
  main_scheme_a: [" (A)", " (A)"],
  main_scheme_b: [" (B)", " (B)"],
};
const faces = allFaces(cards);
/** A main scheme stage's Spanish name, from whichever of its two sides the Spanish text has. */
const stageNameEs = new Map<string, string>();
for (const f of faces) if (f.stage && CARD_TEXT_ES[f.code]?.n) stageNameEs.set(`${f.cardId}|${f.stage}`, CARD_TEXT_ES[f.code].n);
for (const f of faces) {
  const c = byId.get(f.cardId);
  const es = { ...CARD_TEXT_ES[f.code] };
  if (!es.n && f.stage) es.n = stageNameEs.get(`${f.cardId}|${f.stage}`);
  const stage = f.stage && f.type === "main_scheme" ? ` ${f.stage}` : "";
  const suffix = `${stage}${ROLE_SUFFIX[f.role]?.[0] ?? ""}`;
  const entry: Entry = { k: f.key, id: f.code, n: f.name + suffix, ty: f.role === "alter_ego" ? "alter_ego" : f.type, p: c.setCode };
  if (es?.n && es.n !== f.name) entry.ne = es.n + suffix;
  if (f.subtitle) entry.s = f.subtitle;
  if (f.version) entry.g = String(f.version);
  const owner = f.identityId ?? (typeof c.aspect === "string" && c.aspect.startsWith("hero:") ? c.aspect.slice(5) : undefined);
  const kit = owner ? kitOf.get(owner) : undefined;
  if (kit) entry.h = kit.lead.id;
  if (f.identityId || (typeof c.aspect === "string" && c.aspect.startsWith("hero:"))) entry.a = "hero";
  else if (c.aspect && c.aspect !== "none") entry.a = c.aspect;
  const tr = traitList("", f.traits, "en");
  if (tr) entry.tr = tr;
  if (traitsEs.has(f.code)) entry.tre = traitsEs.get(f.code);
  if (f.role === "card") {
    const cost = costOf(c);
    if (cost !== "") entry.c = cost;
  }
  const st = Object.entries(f.stats).filter(([, v]) => v !== undefined && v !== "");
  if (st.length) entry.st = st as [string, string | number][];
  if (f.text) entry.t = f.text;
  if (es?.t && es.t !== f.text) entry.te = es.t;
  const sets = (c.encounterSetIds ?? []).map((id: string) => encounterSets.get(id) ?? id);
  if (sets.length) {
    entry.e = sets.join(", ");
    const setsEs = sets.map((n: string) => SET_NAMES_ES[n] ?? n).join(", ");
    if (setsEs !== entry.e) entry.ee = setsEs;
  }
  if (f.image) entry.i = f.image;
  const er = errataOf(c, f.role === "card");
  if (er) entry.er = er;
  entries.push(entry);
}
const packList = [...packs.values()]
  .filter((p) => entries.some((e) => e.p === p.code))
  .sort((a, b) => (a.releaseDate ?? "").localeCompare(b.releaseDate ?? ""))
  .map((p) => ({ code: p.code, n: p.name, ne: PACK_NAMES_ES[p.name] ?? p.name }));
const heroNames: Record<string, [string, string]> = {};
const heroSlugs: Record<string, string> = {};
for (const k of kits) {
  const h = identityFaces(k.lead)[0];
  heroNames[k.lead.id] = [h.name, CARD_TEXT_ES[h.code]?.n ?? h.name];
  heroSlugs[k.lead.id] = k.slug;
}
fs.mkdirSync(path.resolve("public/data"), { recursive: true });
fs.writeFileSync(
  path.resolve("public/data/cards.json"),
  JSON.stringify({ source: SOURCE, packs: packList, heroes: heroSlugs, heroNames, cards: entries }),
);
console.log(`Wrote ${entries.length} card faces for the card search.`);
// The names alone, one file per language, for the site search box (src/components/Search.astro), which loads its
// language's file on the first search.
for (const [lang, names] of Object.entries(cardNames(entries, typeName))) {
  fs.writeFileSync(path.resolve(`public/data/card-names-${lang}.json`), JSON.stringify(names));
}

// ---------- Rules Reference ----------
// FFG's Rules Reference v1.8 from the game repository's Markdown copy (docs/rules/). English only: the Spanish site
// falls back to these pages. scripts/rules.ts throws on anything it does not recognize, which stops the build.
const RRG = path.join(gameDir, "docs/rules/mc_rulesreference_v18_compressed.md");
if (!fs.existsSync(RRG)) throw new Error(`No Rules Reference at ${RRG}. Not publishing the rules pages.`);
const rulesPages = convertRules({
  markdown: fs.readFileSync(RRG, "utf8"),
  pdfUrl: `https://github.com/quincarter/marvel-champions-digital-game/raw/${SOURCE.commit || "main"}/docs/rules/mc_rulesreference_v18_compressed.pdf`,
  sourceLine: T.en.source(SOURCE),
});
const rulesDir = path.join(docsDir, "rules");
fs.rmSync(rulesDir, { recursive: true, force: true });
fs.mkdirSync(rulesDir, { recursive: true });
for (const [file, text] of Object.entries(rulesPages.files)) fs.writeFileSync(path.join(rulesDir, file), text);
console.log(`Wrote the Rules Reference: ${rulesPages.entries} glossary entries on ${rulesPages.letters} pages.`);

// ---------- Settings ----------
// Every setting on the in-game Settings screen, in the game's own words and with its own defaults (scripts/settings.ts).
const { en: EN_TEXT } = await load("packages/client/src/i18n/en.ts");
const { es: ES_TEXT } = await load("packages/client/src/i18n/es.ts");
const { defaultSettings } = await load("packages/client/src/settings.ts");
const readGame = (rel: string) => fs.readFileSync(path.join(gameDir, rel), "utf8");
const missing = uncataloged(
  screenItemIds(
    readGame("packages/client/src/view/settings-sections.ts"),
    readGame("packages/client/src/view/settings-rows.ts"),
    readGame("packages/client/src/guide/guide-prefs.ts"),
    readGame("packages/client/src/progression/earned-items.ts"),
  ),
);
// A setting the game added that this site doesn't describe yet: say so in the build log, and in CI as a warning.
if (missing.length) console.warn(`::warning::Settings this site doesn't describe yet: ${missing.join(", ")} (scripts/settings.ts)`);
for (const lang of ["en", "es"] as const) {
  const page = settingsPage(lang, {
    messages: { en: EN_TEXT, es: ES_TEXT },
    defaults: defaultSettings(),
    source: SOURCE,
  });
  const dir = path.join(docsDir, lang === "en" ? "play" : "es/play");
  fs.writeFileSync(path.join(dir, "settings.md"), page.text);
  if (lang === "en") {
    console.log(`Wrote the Settings page: ${page.rows} settings${page.unshipped.length ? `, leaving out ${page.unshipped.join(", ")} (not in ${SOURCE.label} yet)` : ""}.`);
  }
}
