/**
 * A card's errata, as the card search and the hero dossiers show it: which official document changed the card, what
 * it changed, and the other wording of its text. The English card text on both pages is the current (errata'd) text,
 * so a player holding the printed card sees why it reads differently.
 *
 * Read from the game's card data (`errata` and `text.printed` / `text.current`). The data's own `note`s are written
 * for the game's developers and are not shown.
 */

/** The errata a card search entry carries (public/data/cards.json `er`). */
export interface Errata {
  /** The document the current text comes from, such as "RRG 1.8". */
  v: string;
  /** What it changed: the data's field names, in order, each once. */
  f: string[];
  /** The printed text, when the errata changed the text. */
  p?: string;
}

/** The parts of a game card the errata is read from. */
interface ErrataCard {
  errata?: { currentVersion: string; history?: readonly { changedFields: readonly string[] }[] };
  text?: { printed?: string; current?: string };
}

/**
 * The card's errata, or none when it has never had any. `withText` is false for a face whose text is not the card's
 * own (a hero or alter-ego side read from its identity card), so no printed text is shown for it.
 */
export function errataOf(card: ErrataCard | undefined, withText = true): Errata | undefined {
  const status = card?.errata;
  if (!status?.history?.length) return undefined;
  const fields: string[] = [];
  for (const h of status.history) for (const f of h.changedFields) if (!fields.includes(f)) fields.push(f);
  const out: Errata = { v: status.currentVersion, f: fields };
  const printed = card?.text?.printed;
  if (withText && fields.includes("text") && printed && printed !== card?.text?.current) out.p = printed;
  return out;
}

const FIELDS: Record<string, [string, string]> = {
  text: ["text", "texto"],
  name: ["name", "nombre"],
  cost: ["cost", "coste"],
  aspect: ["aspect", "aspecto"],
  traits: ["traits", "rasgos"],
  keywords: ["keywords", "palabras clave"],
  statModifiers: ["stats", "estadísticas"],
  boostIcons: ["boost icons", "iconos de aumento"],
  playRestrictions: ["when it can be played", "cuándo se puede jugar"],
};

const list = (items: string[], and: string) =>
  items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`;

/**
 * The words for a card's errata, in English or Spanish, and which text to show under them. In English the card's text
 * is the current one, so the printed text follows for comparison. The Spanish card text may be the printed Spanish
 * wording, from before the errata, so Spanish pages follow it with the current English text instead.
 */
export function errataWords(e: Errata, lang: "en" | "es") {
  const l = lang === "en" ? 0 : 1;
  const what = list(
    e.f.map((f) => FIELDS[f]?.[l] ?? f),
    lang === "en" ? "and" : "y",
  );
  const textChanged = e.f.includes("text");
  return lang === "en"
    ? {
        label: "Errata",
        heading: `Errata (${e.v})`,
        line: `changed this card's ${what}.${textChanged ? " The text above is the current text." : ""}`,
        /** Which text follows: the printed one. */
        show: "printed" as const,
        textLabel: "Printed text:",
        appendix: "Appendix V: Errata",
        appendixHref: "/rules/appendix-errata/",
      }
    : {
        label: "Fe de erratas",
        heading: `Fe de erratas (${e.v})`,
        line: `cambia esta carta: ${what}.`,
        /** Which text follows: the current English one. */
        show: "current" as const,
        textLabel: "Texto actual (en inglés):",
        appendix: "Fe de erratas en la Referencia de reglas (en inglés)",
        // The rules pages are English only: Spanish pages link the English one, as the rest of the site does.
        appendixHref: "/rules/appendix-errata/",
      };
}
