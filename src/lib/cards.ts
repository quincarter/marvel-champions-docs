/**
 * The card data the card search and the card pages read (public/data/cards.json, written by `pnpm game-pages`), and
 * the words both show it with, in English and Spanish.
 */
import type { Errata } from "../../scripts/errata.ts";

export type Lang = "en" | "es";

/** One card face (scripts/generate-game-pages.ts writes these). */
export interface Entry {
  /** Unique key. */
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
  st?: [string, string | number][];
  t?: string;
  te?: string;
  p: string;
  e?: string;
  ee?: string;
  g?: string;
  i?: string;
  er?: Errata;
}

export interface Data {
  source?: { label: string };
  packs: { code: string; n: string; ne: string }[];
  heroes: Record<string, string>;
  heroNames: Record<string, [string, string]>;
  cards: Entry[];
}

export const ART = "https://marvel.champions-digital-game.com";

export const TYPES: Record<string, [string, string]> = {
  hero: ["Hero", "Héroe"],
  alter_ego: ["Alter-ego", "Álter ego"],
  ally: ["Ally", "Aliado"],
  event: ["Event", "Evento"],
  support: ["Support", "Apoyo"],
  upgrade: ["Upgrade", "Mejora"],
  resource: ["Resource", "Recurso"],
  player_side_scheme: ["Player side scheme", "Plan secundario de jugador"],
  obligation: ["Obligation", "Obligación"],
  villain: ["Villain", "Villano"],
  main_scheme: ["Main scheme", "Plan principal"],
  minion: ["Minion", "Esbirro"],
  treachery: ["Treachery", "Perfidia"],
  attachment: ["Attachment", "Accesorio"],
  side_scheme: ["Side scheme", "Plan secundario"],
  environment: ["Environment", "Entorno"],
  evidence: ["Evidence", "Prueba"],
};

export const ASPECTS: Record<string, [string, string]> = {
  aggression: ["Aggression", "Agresividad"],
  justice: ["Justice", "Justicia"],
  leadership: ["Leadership", "Liderazgo"],
  protection: ["Protection", "Protección"],
  pool: ["'Pool", "'Pool"],
  basic: ["Basic", "Básicas"],
  hero: ["Hero cards", "Cartas de héroe"],
};

export const ICONS: Record<string, [string, string]> = {
  mental: ["Mental", "Mental"],
  energy: ["Energy", "Energía"],
  physical: ["Physical", "Físico"],
  wild: ["Wild", "Universal"],
  star: ["★", "★"],
  boost: ["Boost", "Aumento"],
  per_hero: ["per player", "por jugador"],
  per_player: ["per player", "por jugador"],
  crisis: ["Crisis", "Crisis"],
  hazard: ["Hazard", "Peligro"],
  acceleration: ["Acceleration", "Aceleración"],
  amplify: ["Amplify", "Amplificación"],
};

export const WORDS = {
  en: {
    count: (n: number) => (n === 1 ? "1 card" : `${n.toLocaleString("en")} cards`),
    more: "Show more",
    dossier: "Hero dossier",
    from: "From",
    set: "Set",
    page: "Card page",
    version: "Version",
    cost: "Cost",
    search: "Card search",
    sameName: (n: string) => `Every card called ${n}`,
  },
  es: {
    count: (n: number) => (n === 1 ? "1 carta" : `${n.toLocaleString("es")} cartas`),
    more: "Mostrar más",
    dossier: "Dosier del héroe",
    from: "Viene en",
    set: "Conjunto",
    page: "Página de la carta",
    version: "Versión",
    cost: "Coste",
    search: "Buscar cartas",
    sameName: (n: string) => `Todas las cartas llamadas ${n}`,
  },
};

/** The stat line's words, in Spanish as the game's Spanish screens print them (es.ts: scenario.stageStats, seats). */
const STATS_ES: Record<string, string> = {
  ATK: "ATQ",
  THW: "INT",
  SCH: "PLA",
  DEF: "DEF",
  REC: "REC",
  HP: "Vida",
  Boost: "Aumento",
  Hand: "Mano",
  "Starting threat": "Amenaza inicial",
  "Target threat": "Amenaza objetivo",
  Acceleration: "Aceleración",
};
export const statsIn = (st: [string, string | number][], lang: Lang) =>
  st
    .map(([k, v]) => {
      const value = String(v);
      return lang === "es" ? `${STATS_ES[k] ?? k} ${value.replace(/per player/g, "por jugador")}` : `${k} ${value}`;
    })
    .join(" · ");

/** A scan path the data may carry: only the game's own card pictures, nothing that could leave the folder. */
export const SAFE_IMAGE = /^\/bundles\/cards\/[A-Za-z0-9_-]+\.(png|jpg|webp)$/;
export const SAFE_SLUG = /^[a-z0-9-]+$/;

/**
 * The card page a face belongs to: its printed code without the side letter, so a card's sides and lettered copies
 * (01001a Spider-Man and 01001b Peter Parker, Wakanda Forever! 01043a to d) share one page.
 */
export const pageCode = (id: string) => id.replace(/[a-z]$/, "");
/** A card page's address. Codes are letters, digits, `_` and `-` (the generator's data test checks it). */
export const cardHref = (id: string, lang: Lang) => `${lang === "es" ? "/es" : ""}/cards/${pageCode(id)}/`;

/** The line under a card's name: type, aspect, hero, version, cost. */
export function metaBits(c: Entry, data: Data, lang: Lang): string[] {
  const l = lang === "es" ? 1 : 0;
  const w = WORDS[lang];
  const bits = [TYPES[c.ty]?.[l] ?? c.ty];
  if (c.a && c.a !== "hero") bits.push(ASPECTS[c.a]?.[l] ?? c.a);
  if (c.h) bits.push(data.heroNames[c.h]?.[l] ?? "");
  if (c.g) bits.push(`${w.version} ${c.g}`);
  if (c.c !== undefined) bits.push(`${w.cost} ${c.c}`);
  return bits.filter(Boolean);
}

/** A card's text as lines of plain and icon parts: [icon] words come out bold, the rest stays text. */
export function textLines(text: string, lang: Lang): { s: string; icon?: boolean }[][] {
  const l = lang === "es" ? 1 : 0;
  return text.split("\n").map((line) => {
    const parts: { s: string; icon?: boolean }[] = [];
    let last = 0;
    for (const m of line.matchAll(/\[([a-z_]+)\]/g)) {
      const icon = ICONS[m[1]];
      if (!icon) continue;
      parts.push({ s: line.slice(last, m.index) });
      parts.push({ s: `[${icon[l]}]`, icon: true });
      last = m.index! + m[0].length;
    }
    parts.push({ s: line.slice(last) });
    return parts;
  });
}
