/** The Rules Reference conversion, against the game repository's Markdown copy and against broken copies of it. */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { convertRules, iconize, nameGlyphs } from "./rules.ts";

const gameDir = path.resolve(process.env.MC_GAME_DIR ?? "game");
const markdown = fs.readFileSync(path.join(gameDir, "docs/rules/mc_rulesreference_v18_compressed.md"), "utf8");
const src = { markdown, pdfUrl: "https://example.test/rrg.pdf", sourceLine: "" };
const pages = convertRules(src);
const html = Object.values(pages.files).join("\n");
/** The pages' text as a reader or the search index gets it: the icon spans' tokens. */
const all = html.replace(/<span class="mc-icon" data-icon="[a-z]">(\[[A-Za-z ]+\])<\/span>/g, "$1");

test("icons become named tokens, one per icon", () => {
  assert.equal(nameGlyphs("Spend \uF528\uF528 and \uF520\uF520"), "Spend [Energy][Energy] and [Boost][Boost]");
  assert.equal(nameGlyphs("1\uF524 threat, \uF522 damage"), "1[Per Player] threat, [Consequential Damage] damage");
  assert.throws(() => nameGlyphs("\uF5FF"), /unknown icon glyph U\+F5FF/);
});

test("icons the icon font has are drawn with it, keeping their word", () => {
  assert.equal(iconize("\uF528\uF520"), '<span class="mc-icon" data-icon="e">[Energy]</span>[Boost]');
  assert.match(html, /<span class="mc-icon" data-icon="t">\[Per Player\]<\/span>/);
});

test("no icon glyph is dropped from the real text", () => {
  assert.doesNotMatch(all, /[\uE000-\uF8FF]/);
  assert.match(all, /generates_ \[Energy\] \[Energy\] _resources/, "a resource cost example keeps both icons");
  assert.match(all, /\[Boost\]\[Boost\]/, "two boost icons stay two");
  assert.match(all, /additional 1\[Per Player\] threat/, "a per-player value");
  assert.match(all, /\[Consequential Damage\]/);
});

test("the whole reference is there, with page numbers", () => {
  assert.equal(pages.entries, 257);
  assert.equal(pages.letters, 24);
  for (const slug of ["deck-customization", "setup", "card-anatomy", "faq", "errata", "game-environments"])
    assert.ok(pages.files[`appendix-${slug}.md`], slug);
  assert.match(pages.files["glossary-s.md"], /## Surge\n\n\*Rules Reference v1\.8, page \d+\*/);
});

test("the card anatomy appendix says its pictures are only in the PDF", () => {
  assert.match(pages.files["appendix-card-anatomy.md"], /:::caution\[Pictures not included\]/);
});

test("every page links the PDF", () => {
  for (const [file, text] of Object.entries(pages.files)) assert.ok(text.includes("https://example.test/rrg.pdf"), file);
});

const broken = (markdown: string) => () => convertRules({ ...src, markdown });
test("a missing section stops the build", () => {
  assert.throws(broken(markdown.replace(/^## .*GLOSSARY.*$/m, "## WORDS")), /no GLOSSARY heading/);
  assert.throws(broken(markdown.replace(/^## .*OVERVIEW.*$/m, "## START")), /no OVERVIEW heading/);
  assert.throws(broken(""), /page numbers/);
});

test("a renamed, missing or reordered appendix stops the build", () => {
  assert.throws(broken(markdown.replace("APPENDIX IV: FAQ", "APPENDIX IV: QUESTIONS")), /appendix 4/);
  const lines = markdown.split("\n");
  const setup = lines.findIndex((l) => /APPENDIX II: SETUP/.test(l));
  assert.throws(broken([...lines.slice(0, setup), ...lines.slice(setup + 1)].join("\n")), /5 appendices found/);
  const errata = lines.findIndex((l) => /APPENDIX V:/.test(l));
  const faq = lines.findIndex((l) => /APPENDIX IV: FAQ/.test(l));
  const swapped = [...lines];
  [swapped[faq], swapped[errata]] = [swapped[errata], swapped[faq]];
  assert.throws(broken(swapped.join("\n")), /appendix 4 is/);
});

test("out-of-order page numbers stop the build", () => {
  assert.throws(broken(markdown.replace("**_13_**", "**_99_**")), /page number/);
});

test("an icon glyph the converter does not know stops the build", () => {
  assert.throws(broken(markdown.replace(/^(## .*GLOSSARY.*)$/m, "$1\nA stray \uF5FF icon.")), /unknown icon glyph/);
});

test("text the converter would not place stops the build", () => {
  assert.throws(broken(markdown.replace(/^(## .*GLOSSARY.*)$/m, "$1\nAn introduction.")), /would be lost/);
});
