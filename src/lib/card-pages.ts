/**
 * The card pages' paths: one page per printed code without its side letter (src/lib/cards.ts `pageCode`), read from
 * the card search data `pnpm game-pages` writes before the build.
 */
import fs from "node:fs";
import path from "node:path";
import { pageCode, type Data, type Entry, type Lang } from "./cards.ts";

let cached: Data | undefined;
function load(): Data {
  const file = path.resolve("public/data/cards.json");
  if (!fs.existsSync(file)) throw new Error("No public/data/cards.json: run `pnpm game-pages` before building.");
  cached ??= JSON.parse(fs.readFileSync(file, "utf8")) as Data;
  return cached;
}

export function cardPagePaths(lang: Lang) {
  const data = load();
  const pages = new Map<string, Entry[]>();
  for (const c of data.cards) {
    const code = pageCode(c.id);
    pages.set(code, [...(pages.get(code) ?? []), c]);
  }
  return [...pages].map(([code, faces]) => ({ params: { code }, props: { lang, faces, data } }));
}
