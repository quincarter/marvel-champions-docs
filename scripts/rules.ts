/**
 * Converts the game repository's Markdown copy of FFG's Rules Reference v1.8 (docs/rules/) into the site's rules
 * pages: an overview, a page per glossary letter and a page per appendix, each glossary entry citing its PDF page.
 *
 * It fails closed: a missing section, an appendix it does not recognize, a glyph it cannot name or a page number it
 * cannot read throws, so the build stops and the last good deployment stays up rather than a truncated reference
 * going live.
 */

/**
 * The PDF's icon font, as private-use characters in the Markdown. Each becomes a named token, one per icon, so "two
 * boost icons" stays two. The names are the RRG's own (its index lists each icon with its glyph).
 */
export const GLYPHS: Record<string, string> = {
  "": "Boost",
  "": "Amplify",
  "": "Consequential Damage",
  "": "Per Player",
  "": "Wild",
  "": "Physical",
  "": "Mental",
  "": "Energy",
  "": "Star",
  "": "Crisis",
  "": "Hazard",
  "": "Acceleration",
  "": "Unique",
};

/** The appendices, recognized by their heading's words rather than by their order. */
export const APPENDICES: { slug: string; heading: RegExp; title: string; incomplete?: string }[] = [
  { slug: "deck-customization", heading: /DECK\s*CUSTOMIZATION/, title: "Appendix I: Deck Customization" },
  { slug: "setup", heading: /APPENDIX II: SETUP/, title: "Appendix II: Setup" },
  {
    slug: "card-anatomy",
    heading: /CARD\s*ANATOMY/,
    title: "Appendix III: Card Anatomy",
    incomplete:
      "This appendix is a set of labelled card pictures in the PDF. The pictures are not in this text version, so the labels below stand alone: open the PDF to see them on the cards.",
  },
  { slug: "faq", heading: /APPENDIX IV: FAQ/, title: "Appendix IV: FAQ" },
  { slug: "errata", heading: /ERRATA/, title: "Appendix V: Errata" },
  { slug: "game-environments", heading: /GAME\s*ENVIRONMENTS/, title: "Appendix VI: Game Environments (Beta)" },
];

/**
 * The icons the game's community icon font (ChampionsIcons2, public/fonts/) draws, by the letter it draws each with
 * (the game's fonts/champions-icons.css). An icon not here stays a bracketed word.
 */
export const ICON_FONT: Record<string, string> = {
  Energy: "e",
  Mental: "m",
  Physical: "p",
  Wild: "w",
  Star: "s",
  Unique: "u",
  "Per Player": "t",
  Crisis: "c",
};

/**
 * A line's icons as named tokens, the ones the icon font has drawn by it. The token stays in the page as text, so the
 * search index, llms.txt and screen readers all read "[Energy]"; CSS swaps it for the picture.
 */
export function iconize(text: string): string {
  return nameGlyphs(text).replace(/\[([A-Za-z ]+)\]/g, (token, name: string) =>
    ICON_FONT[name] ? `<span class="mc-icon" data-icon="${ICON_FONT[name]}">${token}</span>` : token,
  );
}

export interface RulesSource {
  /** The Markdown text. */
  markdown: string;
  /** A link to the PDF the Markdown was converted from, at the release the site is built from. */
  pdfUrl: string;
  /** A line naming the release and commit the text comes from. */
  sourceLine: string;
}

export interface RulesPages {
  files: Record<string, string>;
  entries: number;
  letters: number;
}

const PRIVATE_USE = /[-]/g;

/** Every icon glyph as a bracketed name, "[Energy][Energy]"; an unknown glyph throws. */
export function nameGlyphs(text: string): string {
  return text.replace(PRIVATE_USE, (g) => {
    const name = GLYPHS[g];
    if (!name) throw new Error(`Rules Reference: unknown icon glyph U+${g.charCodeAt(0).toString(16).toUpperCase()}`);
    return `[${name}]`;
  });
}

export function convertRules(src: RulesSource): RulesPages {
  const fail = (why: string): never => {
    throw new Error(`Rules Reference: ${why}. Not publishing the rules pages.`);
  };
  nameGlyphs(src.markdown); // every glyph anywhere in the source must be one the converter can name
  const lines = src.markdown.replace(/\r/g, "").split("\n");

  // A page's number line ("**_13_**") closes it, so a line is on the page of the next number line after it.
  const pageAt: number[] = new Array(lines.length);
  let next = 0;
  let numbers = 0;
  for (let i = lines.length - 1; i >= 0; i--) {
    const m = /^\*\*_(\d+)_\*\*$/.exec(lines[i].trim());
    if (m) {
      const n = Number(m[1]);
      if (next && n >= next) fail(`page number ${n} comes before page ${next}`);
      next = n;
      numbers++;
    }
    pageAt[i] = next;
  }
  if (numbers < 40) fail(`only ${numbers} page numbers found`);

  const isFurniture = (l: string) => /^\*\*_\d+_\*\*$/.test(l.trim()) || /^R\s*ules\s*R\s*efe\s*Rence$/i.test(l.trim());
  /** A heading's words: no bold, strikes or underlines; icon glyphs named (a heading such as "Energy Resource ()"). */
  const clean = (h: string) =>
    h
      .replace(/^#+\s*/, "")
      .replace(/<\/?u>/g, "")
      .replace(/~~|\*\*|_/g, "")
      .replace(/\(\s*([-]+)\s*\)/g, "")
      .replace(/\s+/g, " ")
      .trim();
  const titleCase = (s: string) =>
    nameGlyphs(s)
      .toLowerCase()
      .replace(/(^|[\s(“"/[-])([a-z])/g, (_, a, b) => a + b.toUpperCase())
      .replace(/\bOf\b|\bAnd\b|\bThe\b|\bIn\b|\bTo\b|\bOr\b/g, (w, i) => (i ? w.toLowerCase() : w));
  /** github-slugger's anchor for a heading, which Starlight uses. */
  const anchor = (s: string) =>
    s
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s_-]/gu, "")
      .replace(/\s/g, "-");
  const body = (from: number, to: number, depth: (l: string) => string) =>
    lines
      .slice(from, to)
      .filter((l) => !isFurniture(l))
      .map((l) => (l.startsWith("#") ? `${depth(l)} ${titleCase(clean(l))}` : iconize(l)))
      .join("\n")
      .replace(/\n{3,}/g, "\n\n");

  const notice = [
    ":::note",
    `From the Marvel Champions Rules Reference, version 1.8 (© 2026 Marvel, © Fantasy Flight Games), converted from its PDF so it can be searched. The [PDF](${src.pdfUrl}) is the authority: check it when the wording matters. Page numbers are the PDF's, and icons are written as words in brackets, such as [Energy] or [Boost]. FFG announced this version in [Mission Updates](https://www.fantasyflightgames.com/en/news/2026/7/23/mission-updates/). ${src.sourceLine}`,
    ":::",
    "",
  ].join("\n");

  const find = (re: RegExp) => lines.findIndex((l) => re.test(l));
  const overview = find(/^## .*OVERVIEW/);
  const glossary = find(/^## .*GLOSSARY/);
  if (overview < 0) fail("no OVERVIEW heading");
  if (glossary < 0) fail("no GLOSSARY heading");
  if (glossary < overview) fail("GLOSSARY comes before OVERVIEW");

  const appendixLines = lines.map((l, i) => (/^#{2,3} .*APPENDIX/.test(l) ? i : -1)).filter((i) => i >= 0);
  if (appendixLines.length !== APPENDICES.length)
    fail(`${appendixLines.length} appendices found, expected ${APPENDICES.length}`);
  appendixLines.forEach((line, k) => {
    const heading = clean(lines[line]);
    if (!APPENDICES[k].heading.test(heading)) fail(`appendix ${k + 1} is "${heading}", expected ${APPENDICES[k].title}`);
  });
  if (appendixLines[0] < glossary) fail("an appendix comes before the glossary");

  const files: Record<string, string> = {};
  const page = (file: string, title: string, description: string, order: number, text: string, label?: string) => {
    files[file] = [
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
    ].join("\n");
  };

  // Glossary: one page per letter, one section per entry.
  const entries: { title: string; start: number; end: number }[] = [];
  for (let i = glossary + 1; i < appendixLines[0]; i++) {
    if (lines[i].startsWith("###### "))
      entries.push({ title: titleCase(clean(lines[i])), start: i, end: appendixLines[0] });
  }
  const firstEntry = entries[0]?.start ?? appendixLines[0];
  const stray = lines.slice(glossary + 1, firstEntry).find((l) => l.trim() && !isFurniture(l));
  if (stray !== undefined) fail(`text before the first glossary entry would be lost: "${stray.slice(0, 60)}"`);
  if (entries.length < 100) fail(`only ${entries.length} glossary entries found`);
  entries.forEach((e, k) => {
    e.end = entries[k + 1]?.start ?? appendixLines[0];
    if (!(pageAt[e.start] > 0)) fail(`no page number after "${e.title}"`);
  });
  const letterOf = (t: string) => t.replace(/^[^A-Za-z]+/, "").charAt(0).toUpperCase();
  const entryPage = new Map<string, string>();
  for (const e of entries)
    entryPage.set(
      e.title.replace(/[“”"]/g, "").toLowerCase(),
      `/rules/glossary-${letterOf(e.title).toLowerCase()}/#${anchor(e.title)}`,
    );
  /** Turns a "See also" list into links to the entries it names. */
  const seeAlso = (l: string) =>
    l.replace(
      /(\*\*See(?: also)?\*\*\s*:\s*)(.*)$/,
      (_, lead, list: string) =>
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
        const inner = body(e.start + 1, e.end, () => "####")
          .split("\n")
          .map(seeAlso)
          .join("\n")
          .trim();
        return `## ${e.title}\n\n*Rules Reference v1.8, page ${pageAt[e.start]}*\n\n${inner}`;
      })
      .join("\n\n");
    page(
      `glossary-${letter.toLowerCase()}.md`,
      `Glossary: ${letter}`,
      `Rules Reference glossary entries starting with ${letter}: ${mine.map((e) => e.title.replace(/[“”"]/g, "")).join(", ")}.`.slice(
        0,
        300,
      ),
      letter.charCodeAt(0),
      text,
      `Glossary: ${letter}`,
    );
  }

  page(
    "overview.md",
    "Overview",
    "The Rules Reference's overview: the golden rules, the grim rule, component limitations and the round overview.",
    1,
    body(overview + 1, glossary, () => "##"),
  );

  APPENDICES.forEach((a, k) => {
    const start = appendixLines[k];
    const end = appendixLines[k + 1] ?? lines.length;
    const text = body(start + 1, end, (l) => (/^#{2,3} /.test(l) ? "##" : "###"))
      .split("\n")
      .map(seeAlso)
      .join("\n");
    const intro = a.incomplete ? `:::caution[Pictures not included]\n${a.incomplete} ([PDF](${src.pdfUrl}))\n:::\n\n` : "";
    page(`appendix-${a.slug}.md`, a.title, `Rules Reference v1.8, ${a.title}.`, 100 + k, intro + text);
  });

  files["index.mdx"] = [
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
    ...APPENDICES.map((a) => `- [${a.title}](/rules/appendix-${a.slug}/)${a.incomplete ? " (text only: its pictures are in the PDF)" : ""}`),
    "",
  ].join("\n");

  return { files, entries: entries.length, letters: letters.length };
}
