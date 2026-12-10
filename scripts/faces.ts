/**
 * Every printed face of the game's cards, read from `@mc/content`'s schema. The hero dossiers and the card search both
 * use these, so the two never disagree about which faces exist or what each is called.
 *
 * The schema cases that are more than one card with two sides (see the game's `schema/cards/identity.ts`):
 * - `progressingIdentity`: Ironheart's three identity cards, each with a hero and an alter-ego side, are one hero.
 * - `additionalHeroForms`: Ant-Man's and Wasp's inside "Giant" face (`…c`), a third face of the same identity.
 * - `separatedIdentity`: SP//dr is two physical cards: the suit (hero side 31001a, inactive support side 31001b) and
 *   Peni Parker (alter-ego side, SP//dr upgrade side). The alter-ego is not `id` with "b" for "a".
 * - `separateDecks`: Doctor Strange's Invocation deck and Hercules' Gift and Labor decks, fixed by the identity.
 * - Main scheme stages: each stage is a card with an A side (setup, When Revealed) and a B side (threat, the stage's
 *   own text). A stage can have its own name (Klaw's "Secret Rendezvous"), a letter (branching stages) and a printed
 *   card id.
 */

// The schema is the game's; this module reads it as plain data.
// oxlint-disable-next-line no-explicit-any
export type Card = any;

export type FaceRole =
  | "hero"
  | "hero_form"
  | "alter_ego"
  | "suit_inactive"
  | "pilot_upgrade"
  | "villain"
  | "main_scheme_a"
  | "main_scheme_b"
  | "card";

export interface Face {
  /**
   * Unique among all faces: the code, plus the side for a main scheme. Some schemes' data names both sides by one
   * scan stem (Kang's Arrival 11007a.jpg and 11007a.png; Skies Over New York's sides share one picture), so the code
   * alone can repeat.
   */
  key: string;
  /** The printed face's code, from its scan's file name ("12001c"), which is also its MarvelCDB code. */
  code: string;
  role: FaceRole;
  /** The card record the face belongs to. */
  cardId: string;
  name: string;
  subtitle?: string;
  /** The card type a reader would call this face ("hero", "support", "main_scheme"...). */
  type: string;
  traits: string[];
  text?: string;
  flavor?: string;
  image?: string;
  /** Stats in a fixed order; absent stats are left out. */
  stats: Record<string, string | number>;
  /** For an identity face: the identity record it belongs to, and its version number (Ironheart: 1 to 3). */
  identityId?: string;
  version?: number;
  /** For a main scheme or villain face: the stage ("1", "2a"). */
  stage?: string;
}

const withKey = (f: Omit<Face, "key">): Face => ({
  ...f,
  key: f.role === "main_scheme_a" ? `${f.code}:A` : f.role === "main_scheme_b" ? `${f.code}:B` : f.code,
});

/** A face's code from its scan's path ("/bundles/cards/12001c.png" → "12001c"). */
export function codeOf(image: string | undefined, fallback: string): string {
  return /\/([A-Za-z0-9_-]+)\.[a-z]+$/.exec(image ?? "")?.[1] ?? fallback;
}

const textOf = (f: Card): string | undefined => f?.text?.current ?? f?.text?.printed ?? undefined;

/** A scaling value ({ base, perPlayer }) in words: "7 per player", "2 + 1 per player". */
export function scaling(v: Card): string {
  if (v === undefined || v === null) return "";
  if (typeof v !== "object") return String(v);
  const base = v.base ?? 0;
  const per = v.perPlayer ?? 0;
  if (per && base) return `${base} + ${per} per player`;
  if (per) return `${per} per player`;
  return String(base);
}

/** The faces of one identity card, in the order a reader meets them. */
export function identityFaces(identity: Card, version?: number): Face[] {
  const base = { cardId: identity.id, identityId: identity.id, ...(version ? { version } : {}) };
  const faces: Face[] = [];
  const hero = identity.hero;
  faces.push(withKey({
    ...base,
    code: codeOf(hero.image ?? identity.images?.front, identity.id),
    role: "hero",
    type: "hero",
    name: hero.faceName,
    traits: [...(hero.traits ?? [])],
    text: textOf(hero),
    flavor: hero.flavor,
    image: hero.image ?? identity.images?.front,
    stats: { ATK: hero.atk, THW: hero.thw, DEF: hero.def, HP: identity.hp, Hand: hero.handSize },
  }));
  for (const form of identity.additionalHeroForms ?? []) {
    faces.push(withKey({
      ...base,
      code: codeOf(form.image, `${identity.id}-form`),
      role: "hero_form",
      type: "hero",
      name: form.faceName,
      traits: [...(form.traits ?? [])],
      text: textOf(form),
      flavor: form.flavor,
      image: form.image,
      stats: { ATK: form.atk, THW: form.thw, DEF: form.def, HP: identity.hp, Hand: form.handSize },
    }));
  }
  const ae = identity.alterEgo;
  faces.push(withKey({
    ...base,
    code: codeOf(ae.image ?? identity.images?.back, identity.id.replace(/a$/, "b")),
    role: "alter_ego",
    type: "alter_ego",
    name: ae.faceName,
    traits: [...(ae.traits ?? [])],
    text: textOf(ae),
    flavor: ae.flavor,
    image: ae.image ?? identity.images?.back,
    stats: { REC: ae.rec, HP: identity.hp, Hand: ae.handSize },
  }));
  const sep = identity.separatedIdentity;
  if (sep) {
    for (const [role, side] of [
      ["suit_inactive", sep.heroCardOtherSide],
      ["pilot_upgrade", sep.alterEgoCardOtherSide],
    ] as const) {
      faces.push(withKey({
        ...base,
        code: codeOf(side.image, `${identity.id}-${role}`),
        role,
        type: side.cardType,
        name: side.name,
        subtitle: side.subtitle,
        traits: [...(side.traits ?? [])],
        text: textOf(side),
        flavor: side.flavor,
        image: side.image,
        stats: {},
      }));
    }
  }
  return faces;
}

/** One hero: every version of a progressing identity together, weakest first, or a single identity. */
export interface HeroKit {
  /** The identity a deck names (the first version). */
  lead: Card;
  versions: Card[];
  slug: string;
}

export const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function heroKits(cards: Card[]): HeroKit[] {
  const identities = cards.filter((c) => c.type === "hero_identity");
  const byId = new Map(identities.map((c) => [c.id, c]));
  const taken = new Set<string>();
  const kits: HeroKit[] = [];
  for (const identity of identities) {
    if (taken.has(identity.id)) continue;
    const ids: string[] = identity.progressingIdentity?.versions ?? [identity.id];
    const versions = ids.map((id) => byId.get(id)).filter(Boolean);
    for (const v of versions) taken.add(v.id);
    const lead = versions[0] ?? identity;
    kits.push({ lead, versions, slug: slugify(`${lead.hero.faceName}-${lead.alterEgo.faceName}`) });
  }
  const slugs = new Set<string>();
  for (const k of kits) {
    if (slugs.has(k.slug)) throw new Error(`Two heroes share the dossier address ${k.slug}`);
    slugs.add(k.slug);
  }
  return kits;
}

/** Every face of a hero kit, version by version. */
export function kitFaces(kit: HeroKit): Face[] {
  const many = kit.versions.length > 1;
  return kit.versions.flatMap((v, i) => identityFaces(v, many ? i + 1 : undefined));
}

/** The cards of the hero's own set: identity-specific cards, minus those that belong to a separate deck. */
export function kitCards(kit: HeroKit, cards: Card[]): Card[] {
  const ids = new Set(kit.versions.map((v) => `hero:${v.id}`));
  return cards.filter((c) => ids.has(c.aspect) && !c.separateDeck && c.type !== "obligation");
}

/** The faces of a main scheme: each stage's A side, then its B side. */
export function mainSchemeFaces(card: Card): Face[] {
  const faces: Face[] = [];
  for (const stage of card.stages ?? []) {
    const label = `${stage.stageNumber}${stage.stageLetter ?? ""}`;
    const name = stage.name ?? card.name;
    const common = { cardId: card.id, type: "main_scheme", name, stage: label, traits: [...(stage.traits ?? [])] };
    if (stage.aSide) {
      faces.push(withKey({
        ...common,
        code: codeOf(stage.aSide.image, `${stage.printedCardId ?? card.id}-${label}a`),
        role: "main_scheme_a",
        text: textOf(stage.aSide),
        flavor: stage.aSide.flavor,
        image: stage.aSide.image,
        stats: {},
      }));
    }
    const threat = (field: string, v: Card) =>
      (stage.printedX ?? []).includes(field) ? "X" : (stage.dashedValues ?? []).includes(field) ? "—" : scaling(v);
    faces.push(withKey({
      ...common,
      code: codeOf(stage.image, `${stage.printedCardId ?? card.id}-${label}b`),
      role: "main_scheme_b",
      text: textOf(stage),
      flavor: stage.flavor,
      image: stage.image,
      stats: {
        "Starting threat": threat("startingThreat", stage.startingThreat),
        "Target threat": threat("targetThreat", stage.targetThreat),
        Acceleration: threat("acceleration", stage.acceleration),
      },
    }));
  }
  return faces;
}

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI"];

/** A villain's stages, each its own face ("Rhino (I)"). */
export function villainFaces(card: Card): Face[] {
  const faces: Face[] = [];
  for (const side of card.sides ?? []) {
    for (const stage of side.stages ?? []) {
      faces.push(withKey({
        cardId: card.id,
        code: codeOf(stage.image, `${card.id}-${side.side ?? ""}${stage.stageNumber}`),
        role: "villain",
        type: "villain",
        name: `${side.name ?? card.name} (${ROMAN[stage.stageNumber] ?? stage.stageNumber})`,
        stage: String(stage.stageNumber),
        traits: [...(stage.traits ?? [])],
        text: textOf(stage),
        flavor: stage.flavor,
        image: stage.image,
        stats: { SCH: stage.sch, ATK: stage.atk, HP: scaling(stage.hp) },
      }));
    }
  }
  return faces;
}

/**
 * Every face of every card: what the card search lists. A reprint (a later pack's record of the same printed card,
 * which uses the original's scan and code) is listed once, under the pack that first printed it.
 */
export function allFaces(cards: Card[]): Face[] {
  const seen = new Set<string>();
  return facesOf(cards).filter((f) => !seen.has(f.key) && seen.add(f.key));
}

function facesOf(cards: Card[]): Face[] {
  const out: Face[] = [];
  for (const c of cards) {
    if (c.type === "hero_identity") {
      const version = c.progressingIdentity ? c.progressingIdentity.versions.indexOf(c.id) + 1 : undefined;
      out.push(...identityFaces(c, version || undefined));
    } else if (c.type === "villain") out.push(...villainFaces(c));
    else if (c.type === "main_scheme") out.push(...mainSchemeFaces(c));
    else {
      const stats: Record<string, string | number> = {};
      if (c.atk !== undefined) stats.ATK = c.atk;
      if (c.thw !== undefined) stats.THW = c.thw;
      if (c.sch !== undefined) stats.SCH = c.sch;
      if (c.hp !== undefined) stats.HP = scaling(c.hp);
      if (c.boostIcons) stats.Boost = c.boostIcons;
      out.push(withKey({
        cardId: c.id,
        code: codeOf(c.images?.front, c.id),
        role: "card",
        type: c.type,
        name: c.name,
        subtitle: c.subtitle,
        traits: [...(c.traits ?? [])],
        text: textOf(c),
        flavor: c.flavor,
        image: c.images?.front,
        stats,
      }));
      // A double-sided player or encounter card's back (Psi-Knife / Psi-Katana).
      if (c.flipSide) {
        const f = c.flipSide;
        out.push(withKey({
          cardId: c.id,
          code: codeOf(f.image ?? c.images?.back, `${c.id}b`),
          role: "card",
          type: f.cardType ?? c.type,
          name: f.name ?? c.name,
          subtitle: f.subtitle,
          traits: [...(f.traits ?? [])],
          text: textOf(f),
          flavor: f.flavor,
          image: f.image ?? c.images?.back,
          stats: {},
        }));
      }
    }
  }
  return out;
}
