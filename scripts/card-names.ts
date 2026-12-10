/**
 * Card names for the site's global search, so a search for a card's exact name puts that card first.
 *
 * Pagefind leaves the card pages (/cards/<code>/) out of its index, because a card's short page outranked the rules
 * pages for any word on it ("guard" listed Guard minions above the glossary). The search box
 * (src/components/Search.astro) looks the search up in this list instead and, when it is a card's whole name, shows
 * that card above Pagefind's results, with its picture, linking to its page. Only a whole name counts, so "guard" or
 * "damage" still finds the rules pages first.
 */

/**
 * One card that carries a name: its card page's code (src/lib/cards.ts `pageCode`), what kind of card it is ("Event")
 * and its picture's file name under the card art's /bundles/cards/ (the card search's path without that prefix, to
 * keep the file small), if it has one.
 */
export interface NamedCard {
  f: string;
  k: string;
  i?: string;
}

/**
 * A card name in one language, the cards that carry it, and the name in the other language where it differs (the
 * card search finds a card by either, so the search box does too).
 */
export interface CardName {
  n: string;
  c: NamedCard[];
  o?: string[];
}

export interface CardNames {
  en: CardName[];
  es: CardName[];
}

/** The fields of a card search entry (public/data/cards.json) that the list needs. */
interface Entry {
  id: string;
  n: string;
  ne?: string;
  ty: string;
  i?: string;
}

import { pageCode } from "../src/lib/cards.ts";

/** A card picture's path under the game's card art, as the card search accepts it. */
export const SAFE_IMAGE = /^\/bundles\/cards\/([A-Za-z0-9_-]+\.(png|jpg|webp))$/;
/** A picture's file name, as the list keeps it. */
export const SAFE_FILE = /^[A-Za-z0-9_-]+\.(png|jpg|webp)$/;

/** Folds a name or a search the way the card search does: no accents or case, words split on anything else. */
export const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9★]+/g, " ")
    .trim();

/**
 * One entry per name and language, in the order the cards come. Cards that share a name (two cards are called
 * "Suit Up") share an entry, each card once.
 */
export function cardNames(entries: Entry[], kind: (type: string, lang: "en" | "es") => string): CardNames {
  const build = (lang: "en" | "es") => {
    const byName = new Map<string, Required<CardName>>();
    for (const e of entries) {
      const es = e.ne ?? e.n;
      const [name, other] = lang === "es" ? [es, e.n] : [e.n, es];
      const key = fold(name);
      if (!key) continue;
      const found = byName.get(key) ?? { n: name, c: [], o: [] };
      byName.set(key, found);
      const card: NamedCard = { f: pageCode(e.id), k: kind(e.ty, lang) };
      const file = e.i ? SAFE_IMAGE.exec(e.i)?.[1] : undefined;
      if (file) card.i = file;
      // A card's other copies with the same kind and picture, or another side of the same card, add nothing.
      if (!found.c.some((c) => (c.k === card.k && c.i === card.i) || c.f === card.f)) found.c.push(card);
      if (fold(other) !== key && !found.o.includes(other)) found.o.push(other);
    }
    return [...byName.values()].map(({ n, c, o }): CardName => (o.length ? { n, c, o } : { n, c }));
  };
  return { en: build("en"), es: build("es") };
}

/** The cards whose whole name, in either language, is the search, ignoring case, accents and punctuation. */
export function exactCardNames(names: CardName[], search: string): CardName[] {
  const q = fold(search);
  return q ? names.filter((e) => [e.n, ...(e.o ?? [])].some((n) => fold(n) === q)) : [];
}

/** How close a name is to a search, for the near matches under the exact ones. Lower is closer. */
export const Near = {
  /** The name starts with the search ("suit" for Suit Up), or is the search with spaces ("ironman" for Iron Man). */
  Start: 1,
  /** Every word of the search starts a word of the name: "webbed" for Webbed Up, "man spider" for Spider-Man. */
  Words: 2,
  /** The name is a typo or two away: "sut up" for Suit Up. */
  Typo: 3,
} as const;
type Near = (typeof Near)[keyof typeof Near];

/** Edits (insert, delete, change, swap two letters) between two strings, or `max + 1` once it is more than `max`. */
export function editDistance(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let prev2: number[] = [];
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    let best = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let d = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, prev2[j - 2] + 1);
      row.push(d);
      best = Math.min(best, d);
    }
    if (best > max) return max + 1;
    prev2 = prev;
    prev = row;
  }
  return prev[b.length];
}

/** Typos allowed for a search this long: none under 4 letters, one up to 7, two from 8. */
const typos = (length: number) => (length < 4 ? 0 : length < 8 ? 1 : 2);

/** How near one name is to a folded search, or undefined when it isn't. Exact names are not near: they are exact. */
function nearness(name: string, q: string, tokens: string[]): Near | undefined {
  const n = fold(name);
  if (!n || n === q) return undefined;
  if (n.startsWith(q) || n.replace(/ /g, "") === q.replace(/ /g, "")) return Near.Start;
  const words = n.split(" ");
  if (tokens.every((t) => words.some((w) => w.startsWith(t)))) return Near.Words;
  const max = typos(q.replace(/ /g, "").length);
  if (max && editDistance(q.replace(/ /g, ""), n.replace(/ /g, ""), max) <= max) return Near.Typo;
  return undefined;
}

/**
 * The names close to a search but not exactly it, closest first and then shortest, at most `limit` of them. A search
 * under 3 letters has none: too many names start with "s".
 */
export function nearCardNames(names: CardName[], search: string, limit = 3): CardName[] {
  const q = fold(search);
  if (q.replace(/ /g, "").length < 3) return [];
  const tokens = q.split(" ");
  const found: { e: CardName; rank: Near; length: number }[] = [];
  for (const e of names) {
    const all = [e.n, ...(e.o ?? [])];
    if (all.some((n) => fold(n) === q)) continue;
    let rank: Near | undefined;
    for (const n of all) {
      const r = nearness(n, q, tokens);
      if (r !== undefined && (rank === undefined || r < rank)) rank = r;
    }
    if (rank !== undefined) found.push({ e, rank, length: e.n.length });
  }
  found.sort((a, b) => a.rank - b.rank || a.length - b.length);
  return found.slice(0, limit).map((f) => f.e);
}
