/**
 * Generates the pages built from the game's card data: the hero dossiers (src/content/docs/heroes/ and es/heroes/)
 * and the card search's data (public/data/cards.json).
 *
 *   MC_GAME_DIR=../marvel-champions-digital-game pnpm game-pages
 *
 * MC_GAME_DIR is a checkout of quincarter/marvel-champions-digital-game; CI checks out its latest release tag, so the
 * pages always match the newest release. What this writes is not committed (see .gitignore).
 *
 * Reads `@mc/content` (the card pool, starter decks and packs), the Spanish card text and set names the game's client
 * ships, and the Spanish MarvelCDB cache for traits. Card pictures are the scans the live game serves.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const gameDir = path.resolve(process.env.MC_GAME_DIR ?? "game");
if (!fs.existsSync(path.join(gameDir, "packages/content/src/index.ts"))) {
  console.error(`MC_GAME_DIR (${gameDir}) is not a checkout of the game repository.`);
  process.exit(1);
}
const load = (rel: string) => import(pathToFileURL(path.join(gameDir, rel)).href);
const content = await load("packages/content/src/index.ts");
const { CARD_TEXT_ES } = await load("packages/client/src/content/card-text-es.ts");
const { PACK_NAMES_ES } = await load("packages/client/src/content/set-names-es.ts");

const ART = "https://marvel.champions-digital-game.com";
const docsDir = path.resolve("src/content/docs");
type Lang = "en" | "es";

// ---------- data ----------
type Card = any;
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
    `</details>`,
  ].join("\n");
}

// ---------- heroes ----------
interface Hero {
  identity: Card;
  slug: string;
}
const heroes: Hero[] = [];
const seen = new Set<string>();
for (const identity of cards.filter((c) => c.type === "hero_identity")) {
  const s = slug(`${identity.hero.faceName}-${identity.alterEgo.faceName}`);
  if (seen.has(s)) continue; // Ironheart's three printed identities share one hero
  seen.add(s);
  heroes.push({ identity, slug: s });
}
const releaseOf = (h: Hero) => packs.get(h.identity.setCode)?.releaseDate ?? "9999";
heroes.sort((a, b) => releaseOf(a).localeCompare(releaseOf(b)) || a.identity.id.localeCompare(b.identity.id));

function dossier(h: Hero, lang: Lang): string {
  const t = T[lang];
  const id = h.identity;
  const heroFace = id.hero;
  const ae = id.alterEgo;
  const code = id.id;
  const aeCode = code.replace(/a$/, "b");
  const heroName = nameOf(id, lang, code);
  const aeName = (lang === "es" && CARD_TEXT_ES[aeCode]?.n) || ae.faceName;
  const pack = packs.get(id.setCode);
  const signature = cards.filter((c) => c.aspect === `hero:${code}`);
  const obligation = id.obligationCardId ? byId.get(id.obligationCardId) : undefined;
  const nemesis = id.nemesisEncounterSetId
    ? cards.filter((c) => (c.encounterSetIds ?? []).includes(id.nemesisEncounterSetId))
    : [];
  const deck = decks.find((d) => d.identityCardId === code);
  const title = `${heroName} (${aeName})`;
  const desc =
    lang === "en"
      ? `${heroFace.faceName} / ${ae.faceName}: stats, traits, hero cards, obligation, nemesis set and starter deck.`
      : `${heroName} / ${aeName}: estadísticas, rasgos, cartas del héroe, obligación, conjunto de némesis y mazo de inicio.`;
  const face = (label: string, name: string, c: string, f: any, statLine: string, image: string | undefined) =>
    [
      `## ${label}: ${esc(name)}`,
      "",
      `<div class="dossier-face">`,
      "",
      img(c, image, t.scan(name), lang, "card-scan identity"),
      "",
      `<div>`,
      "",
      statLine,
      "",
      `**${t.traits}:** ${esc(traitList(c, f.traits, lang)) || "—"}`,
      "",
      cardText(c, f.text?.current ?? f.text?.printed, lang),
      "",
      flavorText(c, f.flavor, lang) ? `> *${esc(flavorText(c, f.flavor, lang))}*` : "",
      "",
      `</div>`,
      "",
      `</div>`,
    ].join("\n");

  const out: string[] = [
    "---",
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(desc)}`,
    "editUrl: false",
    "---",
    "",
    `**${t.from}:** ${esc(packName(id.setCode, lang))}${pack?.releaseDate ? `, ${t.released} ${pack.releaseDate}` : ""} · **${t.hp}:** ${id.hp}`,
    "",
    face(
      t.hero,
      heroName,
      code,
      heroFace,
      `**${t.atk}** ${heroFace.atk} · **${t.thw}** ${heroFace.thw} · **${t.def}** ${heroFace.def} · **${t.hand}** ${heroFace.handSize}`,
      heroFace.image ?? id.images?.front,
    ),
    "",
    face(t.alterEgo, aeName, aeCode, ae, `**${t.rec}** ${ae.rec} · **${t.hand}** ${ae.handSize}`, ae.image ?? id.images?.back),
    "",
  ];
  if (signature.length) {
    out.push(`## ${t.signature}`, "", t.signatureIntro, "");
    for (const c of signature) out.push(cardBlock(c, lang, c.quantityInSet), "");
  }
  if (obligation) out.push(`## ${t.obligation}`, "", cardBlock(obligation, lang), "");
  if (nemesis.length) {
    out.push(`## ${t.nemesis}`, "", t.nemesisIntro, "");
    for (const c of nemesis) out.push(cardBlock(c, lang, c.quantityInSet), "");
  }
  if (deck) {
    const aspects = (deck.aspects ?? []).map((a: string) => ASPECT[a]?.[lang === "en" ? 0 : 1] ?? a).join(" + ");
    const others = (deck.cards as { cardId: string; quantity: number }[]).filter(
      (e) => byId.get(e.cardId)?.aspect !== `hero:${code}`,
    );
    out.push(`## ${t.starter}`, "", t.starterIntro(aspects), "");
    for (const e of others) {
      const c = byId.get(e.cardId);
      if (!c) continue;
      out.push(`- ${e.quantity}× ${esc(nameOf(c, lang))} (${typeName(c.type, lang)}${costOf(c) !== "" ? `, ${costOf(c)}` : ""})`);
    }
    out.push("");
  }
  out.push(`## ${t.rulings}`, "", t.rulingsText(heroFace.faceName, encodeURIComponent(`"${heroFace.faceName}"`)), "");
  out.push(":::note", t.generated, ":::", "");
  return out.join("\n");
}

function index(lang: Lang): string {
  const t = T[lang];
  const prefix = lang === "en" ? "" : "/es";
  const out = ["---", `title: ${JSON.stringify(t.indexTitle)}`, `description: ${JSON.stringify(t.indexDesc)}`, "editUrl: false", "sidebar:", "  order: 0", "---", "", t.indexIntro(heroes.length), ""];
  let current = "";
  for (const h of heroes) {
    const p = h.identity.setCode;
    if (p !== current) {
      current = p;
      out.push("", `### ${esc(packName(p, lang))}`, "");
    }
    const id = h.identity;
    const ae = (lang === "es" && CARD_TEXT_ES[id.id.replace(/a$/, "b")]?.n) || id.alterEgo.faceName;
    out.push(`- [${esc(nameOf(id, lang))}](${prefix}/heroes/${h.slug}/) (${esc(ae)})`);
  }
  out.push("");
  return out.join("\n");
}

for (const lang of ["en", "es"] as const) {
  const dir = path.join(docsDir, lang === "en" ? "" : "es", "heroes");
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.md"), index(lang));
  for (const h of heroes) fs.writeFileSync(path.join(dir, `${h.slug}.md`), dossier(h, lang));
}
console.log(`Wrote ${heroes.length} hero dossiers in English and Spanish.`);

// ---------- card search data ----------
const heroSlugById = new Map(heroes.map((h) => [h.identity.id, h.slug]));
// Ironheart's other printed identities point at the dossier of the first one.
for (const identity of cards.filter((c) => c.type === "hero_identity")) {
  if (!heroSlugById.has(identity.id)) {
    const s = slug(`${identity.hero.faceName}-${identity.alterEgo.faceName}`);
    heroSlugById.set(identity.id, s);
  }
}
const codeOf = (image: string | undefined, fallback: string) => /\/(\w+)\.\w+$/.exec(image ?? "")?.[1] ?? fallback;
const flat = (traits: string[] | undefined) => traitList("", traits, "en");
interface Entry {
  id: string;
  n: string;
  ne?: string;
  s?: string;
  ty: string;
  a?: string;
  h?: string;
  tr?: string;
  tre?: string;
  c?: string;
  st?: string;
  t?: string;
  te?: string;
  p: string;
  e?: string;
  i?: string;
}
const entries: Entry[] = [];
function push(c: Card, code: string, name: string, type: string, englishText: string | undefined, traits: string[] | undefined, image: string | undefined, stats: string, suffix = "") {
  const es = CARD_TEXT_ES[code];
  const entry: Entry = { id: code, n: name + suffix, ty: type, p: c.setCode };
  if (es?.n && es.n !== name) entry.ne = es.n + suffix;
  if (c.subtitle) entry.s = c.subtitle;
  if (typeof c.aspect === "string" && c.aspect.startsWith("hero:")) {
    entry.a = "hero";
    entry.h = c.aspect.slice(5);
  } else if (c.aspect && c.aspect !== "none") entry.a = c.aspect;
  const tr = flat(traits);
  if (tr) entry.tr = tr;
  if (traitsEs.has(code)) entry.tre = traitsEs.get(code);
  const cost = costOf(c);
  if (cost !== "") entry.c = cost;
  if (stats) entry.st = stats;
  if (englishText) entry.t = englishText;
  if (es?.t && es.t !== englishText) entry.te = es.t;
  const sets = (c.encounterSetIds ?? []).map((id: string) => encounterSets.get(id) ?? id);
  if (sets.length) entry.e = sets.join(", ");
  if (image) entry.i = image;
  entries.push(entry);
}
const hp = (v: any) => (v === undefined || v === null ? "" : typeof v === "object" ? `${v.base ? v.base : ""}${v.perPlayer ? `${v.base ? "+" : ""}${v.perPlayer}/player` : ""}` || "0" : String(v));
for (const c of cards) {
  if (c.type === "hero_identity") {
    const s = `HP ${c.hp} · ATK ${c.hero.atk} THW ${c.hero.thw} DEF ${c.hero.def} · REC ${c.alterEgo.rec}`;
    push(c, c.id, c.hero.faceName, "hero", c.hero.text?.current, c.hero.traits, c.hero.image ?? c.images?.front, s);
    const ae = c.id.replace(/a$/, "b");
    push({ ...c, aspect: `hero:${c.id}` }, ae, c.alterEgo.faceName, "alter_ego", c.alterEgo.text?.current, c.alterEgo.traits, c.alterEgo.image ?? c.images?.back, `REC ${c.alterEgo.rec} · Hand ${c.alterEgo.handSize}`);
    entries[entries.length - 1].h = c.id;
    continue;
  }
  if (c.type === "villain") {
    for (const side of c.sides ?? []) {
      for (const stage of side.stages ?? []) {
        const roman = ["", "I", "II", "III", "IV", "V"][stage.stageNumber] ?? String(stage.stageNumber);
        push(c, codeOf(stage.image, c.id), side.name ?? c.name, "villain", stage.text?.current, stage.traits, stage.image, `HP ${hp(stage.hp)} · SCH ${stage.sch} ATK ${stage.atk}`, ` (${roman})`);
      }
    }
    continue;
  }
  if (c.type === "main_scheme") {
    for (const stage of c.stages ?? []) {
      push(c, codeOf(stage.image, c.id), c.name, "main_scheme", stage.text?.current, stage.traits, stage.image, `Threat ${hp(stage.targetThreat)}`, ` (${stage.stageNumber})`);
    }
    continue;
  }
  const stats = [
    c.atk !== undefined ? `ATK ${c.atk}` : "",
    c.thw !== undefined ? `THW ${c.thw}` : "",
    c.sch !== undefined ? `SCH ${c.sch}` : "",
    c.hp !== undefined ? `HP ${hp(c.hp)}` : "",
    c.boostIcons ? `Boost ${c.boostIcons}` : "",
  ].filter(Boolean).join(" ");
  push(c, c.id, c.name, c.type, c.text?.current ?? c.text?.printed, c.traits, c.images?.front, stats);
}
const packList = [...packs.values()]
  .filter((p) => entries.some((e) => e.p === p.code))
  .sort((a, b) => (a.releaseDate ?? "").localeCompare(b.releaseDate ?? ""))
  .map((p) => ({ code: p.code, n: p.name, ne: PACK_NAMES_ES[p.name] ?? p.name }));
const heroNames = Object.fromEntries(
  cards.filter((c) => c.type === "hero_identity").map((c) => [c.id, [c.hero.faceName, CARD_TEXT_ES[c.id]?.n ?? c.hero.faceName]]),
);
fs.mkdirSync(path.resolve("public/data"), { recursive: true });
fs.writeFileSync(
  path.resolve("public/data/cards.json"),
  JSON.stringify({ packs: packList, heroes: Object.fromEntries(heroSlugById), heroNames, cards: entries }),
);
console.log(`Wrote ${entries.length} cards for the card search.`);

// ---------- Rules Reference ----------
// The game repository's Markdown copy of FFG's Rules Reference v1.8 (docs/rules/), split into an overview, a page per
// glossary letter and a page per appendix, each entry citing its page in the PDF. English only: the Spanish site
// falls back to these pages.
const RRG = path.join(gameDir, "docs/rules/mc_rulesreference_v18_compressed.md");
const rulesDir = path.join(docsDir, "rules");
fs.rmSync(rulesDir, { recursive: true, force: true });
if (fs.existsSync(RRG)) {
  const lines = fs.readFileSync(RRG, "utf8").replace(/\r/g, "").split("\n");
  // A page's number line ("**_13_**") closes it, so a line is on the page of the next number line after it.
  const pageAt: number[] = new Array(lines.length);
  let next = 0;
  for (let i = lines.length - 1; i >= 0; i--) {
    const m = /^\*\*_(\d+)_\*\*$/.exec(lines[i].trim());
    if (m) next = Number(m[1]);
    pageAt[i] = next;
  }
  const isFurniture = (l: string) => /^\*\*_\d+_\*\*$/.test(l.trim()) || /^R\s*ules\s*R\s*efe\s*Rence$/i.test(l.trim());
  /** A heading's words: no bold, strikes, underlines or the PDF's icon glyphs (private-use characters). */
  const clean = (h: string) =>
    h
      .replace(/^#+\s*/, "")
      .replace(/<\/?u>/g, "")
      .replace(/~~|\*\*|_/g, "")
      .replace(/[\uE000-\uF8FF]/g, "")
      .replace(/\(\s*\)/g, "")
      .replace(/\s+/g, " ")
      .trim();
  const titleCase = (s: string) =>
    s.toLowerCase().replace(/(^|[\s(“"/-])([a-z])/g, (_, a, b) => a + b.toUpperCase()).replace(/\bOf\b|\bAnd\b|\bThe\b|\bIn\b|\bTo\b|\bOr\b/g, (w, i) => (i ? w.toLowerCase() : w));
  /** github-slugger's anchor for a heading, which Starlight uses. */
  const anchor = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
  const body = (from: number, to: number, depth: (l: string) => string) =>
    lines
      .slice(from, to)
      .filter((l) => !isFurniture(l))
      .map((l) => (l.startsWith("#") ? `${depth(l)} ${titleCase(clean(l))}` : l.replace(/[\uE000-\uF8FF]/g, "")))
      .join("\n")
      .replace(/\n{3,}/g, "\n\n");
  const officialPdf = "[FFG's official Rules Reference](https://www.fantasyflightgames.com/en/news/2026/7/23/mission-updates/)";
  const notice = `:::note\nFrom the Marvel Champions Rules Reference, version 1.8 (© 2026 Marvel, © Fantasy Flight Games), converted from its PDF for searching. The PDF is the authority: check ${officialPdf} when the wording matters. Page numbers are the PDF's.\n:::\n`;
  const find = (re: RegExp, from = 0) => lines.findIndex((l, i) => i >= from && re.test(l));
  const overview = find(/^## .*OVERVIEW/);
  const glossary = find(/^## .*GLOSSARY/);
  const appendixStarts = lines.map((l, i) => (/^#{2,3} .*APPENDIX/.test(l) ? i : -1)).filter((i) => i >= 0);
  fs.mkdirSync(rulesDir, { recursive: true });
  const page = (file: string, title: string, description: string, order: number, text: string, label?: string) =>
    fs.writeFileSync(
      path.join(rulesDir, file),
      [
        "---",
        `title: ${JSON.stringify(title)}`,
        `description: ${JSON.stringify(description)}`,
        "editUrl: false",
        "sidebar:",
        `  order: ${order}`,
        ...(label ? [`  label: ${JSON.stringify(label)}`] : []),
        "---",
        "",
        notice,
        text,
        "",
      ].join("\n"),
    );

  // Glossary: one page per letter, one section per entry.
  const entries: { title: string; start: number; end: number }[] = [];
  for (let i = glossary + 1; i < appendixStarts[0]; i++) {
    if (lines[i].startsWith("###### ")) entries.push({ title: titleCase(clean(lines[i])), start: i, end: appendixStarts[0] });
  }
  entries.forEach((e, k) => (e.end = entries[k + 1]?.start ?? appendixStarts[0]));
  const letterOf = (t: string) => t.replace(/^[^A-Za-z]+/, "").charAt(0).toUpperCase();
  const entryPage = new Map<string, string>();
  for (const e of entries) entryPage.set(e.title.replace(/[“”"]/g, "").toLowerCase(), `/rules/glossary-${letterOf(e.title).toLowerCase()}/#${anchor(e.title)}`);
  /** Turns a "See also" list into links to the entries it names. */
  const seeAlso = (l: string) =>
    l.replace(/(\*\*See(?: also)?\*\*\s*:\s*)(.*)$/, (_, lead, list: string) =>
      lead +
      list
        .split(/,\s*/)
        .map((name) => {
          const href = entryPage.get(name.replace(/[“”"]/g, "").trim().toLowerCase());
          return href ? `[${name.trim()}](${href})` : name;
        })
        .join(", "),
    );
  const letters = [...new Set(entries.map((e) => letterOf(e.title)))].sort();
  for (const letter of letters) {
    const mine = entries.filter((e) => letterOf(e.title) === letter);
    const text = mine
      .map((e) => {
        const inner = body(e.start + 1, e.end, () => "####").split("\n").map(seeAlso).join("\n").trim();
        return `## ${e.title}\n\n*Rules Reference v1.8, page ${pageAt[e.start]}*\n\n${inner}`;
      })
      .join("\n\n");
    page(
      `glossary-${letter.toLowerCase()}.md`,
      `Glossary: ${letter}`,
      `Rules Reference glossary entries starting with ${letter}: ${mine.map((e) => e.title.replace(/[“”"]/g, "")).join(", ")}.`.slice(0, 300),
      letter.charCodeAt(0),
      text,
      `Glossary: ${letter}`,
    );
  }

  page("overview.md", "Overview", "The Rules Reference's overview: the golden rules, the grim rule, component limitations and the round overview.", 1, body(overview + 1, glossary, () => "##"));

  const appendixNames = ["deck-customization", "setup", "card-anatomy", "faq", "errata", "game-environments"];
  appendixStarts.forEach((start, k) => {
    const end = appendixStarts[k + 1] ?? lines.length;
    const title = titleCase(clean(lines[start])).replace(/^Appendix ([ivx]+)/i, (_, n) => `Appendix ${n.toUpperCase()}`).replace(/\bFaq\b/, "FAQ");
    const text = body(start + 1, end, (l) => (/^#{2,3} /.test(l) ? "##" : "###")).split("\n").map(seeAlso).join("\n");
    page(`appendix-${appendixNames[k] ?? k + 1}.md`, title, `Rules Reference v1.8, ${title}.`, 100 + k, text);
  });

  fs.writeFileSync(
    path.join(rulesDir, "index.mdx"),
    [
      "---",
      'title: "Rules Reference"',
      'description: "The Marvel Champions Rules Reference v1.8, searchable: overview, glossary A to Z and the appendices (deck customization, setup, card anatomy, FAQ, errata, game environments)."',
      "editUrl: false",
      "sidebar:",
      "  order: 0",
      "---",
      "",
      notice,
      "The game follows this Rules Reference first, then errata, then FFG's rulings ([how rules are settled](/how-it-works/rules-authority/)). Use the site's search to find a keyword or a timing rule; every glossary entry gives its page in the PDF.",
      "",
      "- [Overview](/rules/overview/): the golden rules and the round overview",
      `- Glossary: ${letters.map((l) => `[${l}](/rules/glossary-${l.toLowerCase()}/)`).join(" · ")}`,
      ...appendixStarts.map((_, k) => {
        const t = titleCase(clean(lines[appendixStarts[k]])).replace(/^Appendix ([ivx]+)/i, (_, n) => `Appendix ${n.toUpperCase()}`).replace(/\bFaq\b/, "FAQ");
        return `- [${t}](/rules/appendix-${appendixNames[k] ?? k + 1}/)`;
      }),
      "",
    ].join("\n"),
  );
  console.log(`Wrote the Rules Reference: ${entries.length} glossary entries on ${letters.length} pages, ${appendixStarts.length} appendices.`);
} else {
  console.warn("No Rules Reference in the game checkout; skipping the rules pages.");
}
