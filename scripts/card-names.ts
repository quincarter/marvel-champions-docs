/**
 * Card names for the site's global search, so a search for a card's exact name puts that card first.
 *
 * Cards have no pages of their own (they live in the card search, /cards/), and Pagefind ranks whole pages, so a
 * search for "suit up" listed every page that says "suit" and "up" and never the card. The search box
 * (src/components/Search.astro) looks the search up in this list and, when it is a card's whole name, shows that card
 * above Pagefind's results, linking to the card search. Only a whole name counts, so "guard" or "damage" still finds
 * the rules pages first.
 */

/**
 * A card's name in one language, what kinds of card carry it ("Event, Resource"), then its names in the other language
 * where they differ (the card search finds a card by either, so the search box does too).
 */
export type CardName = [name: string, kinds: string, ...others: string[]];

export interface CardNames {
  en: CardName[];
  es: CardName[];
}

/** The fields of a card search entry (public/data/cards.json) that the list needs. */
interface Entry {
  n: string;
  ne?: string;
  ty: string;
}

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
 * "Suit Up") share an entry, with each kind once.
 */
export function cardNames(entries: Entry[], kind: (type: string, lang: "en" | "es") => string): CardNames {
  const build = (lang: "en" | "es") => {
    const byName = new Map<string, { name: string; kinds: string[]; others: string[] }>();
    for (const e of entries) {
      const es = e.ne ?? e.n;
      const [name, other] = lang === "es" ? [es, e.n] : [e.n, es];
      const key = fold(name);
      if (!key) continue;
      const k = kind(e.ty, lang);
      const found = byName.get(key) ?? { name, kinds: [], others: [] };
      byName.set(key, found);
      if (!found.kinds.includes(k)) found.kinds.push(k);
      if (fold(other) !== key && !found.others.includes(other)) found.others.push(other);
    }
    return [...byName.values()].map((v): CardName => [v.name, v.kinds.join(", "), ...v.others]);
  };
  return { en: build("en"), es: build("es") };
}

/** The cards whose whole name, in either language, is the search, ignoring case, accents and punctuation. */
export function exactCardNames(names: CardName[], search: string): CardName[] {
  const q = fold(search);
  return q ? names.filter(([name, , ...others]) => [name, ...others].some((n) => fold(n) === q)) : [];
}
