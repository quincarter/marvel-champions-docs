/**
 * The card pages (/cards/<code>/, src/pages/cards/[code].astro): every link to one from the generated hero dossiers
 * names a page that is built. The links validator can't see pages built from src/pages, so it skips them.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { pageCode } from "../src/lib/cards.ts";

const data = "public/data/cards.json";
const generated = fs.existsSync(data);

test("every card page link in the hero dossiers names a card page that is built", { skip: !generated }, () => {
  const pages = new Set((JSON.parse(fs.readFileSync(data, "utf8")).cards as { id: string }[]).map((c) => pageCode(c.id)));
  let links = 0;
  for (const dir of ["src/content/docs/heroes", "src/content/docs/es/heroes"]) {
    for (const file of fs.readdirSync(dir)) {
      const text = fs.readFileSync(path.join(dir, file), "utf8");
      for (const m of text.matchAll(/\]\((?:\/es)?\/cards\/([^/)]+)\/\)/g)) {
        links++;
        assert.ok(pages.has(m[1]), `${dir}/${file}: /cards/${m[1]}/`);
      }
    }
  }
  assert.ok(links > 1000, `the dossiers link their cards (${links} links)`);
});
