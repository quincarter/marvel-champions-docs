# Contributing to the docs

Thanks for helping. Every change is a pull request to `main`; nothing is pushed to `main` directly. CI builds the site
and checks every internal link on each pull request, and a merge to `main` deploys it to
[docs.champions-digital-game.com](https://docs.champions-digital-game.com).

Found a mistake but don't want to edit? Use **Report a mistake on this page** at the bottom of any page.

## Run it locally

You need Node.js 24 or newer and pnpm 11.24 or newer ([mise](https://mise.jdx.dev/) installs both from `mise.toml`).

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm check    # type-check, build, and check every link, as CI does
```

## Where pages live

- English: `src/content/docs/<section>/<page>.md`. Spanish: `src/content/docs/es/<section>/<page>.md`, same file name.
- Sections are folders: `start`, `play`, `online`, `mods`, `how-it-works`, `contribute`. The sidebar lists each
  folder's pages by `sidebar.order` in their front matter.
- Link between pages with absolute paths ending in `/`: `/play/modes/` in English, `/es/play/modes/` in Spanish.
- `/llms.txt`, `/llms-full.txt` and `/llms-small.txt` are generated from the English pages on every build.

## Writing

- **Both languages.** Every page has an English and a Spanish copy that say the same thing. If you can only write one,
  say so in the pull request. Spanish uses the game's own terms (its menus, in `packages/client/src/i18n/es.ts` in the
  game's repository) and the official Spanish card game terms.
- **Plain and short.** Full sentences, for a player who skims. Lead with what to do.
- **Match the game.** Name screens and buttons as the game does, in bold. When you describe how something works, link
  the code, the issue or the release that shows it.
- **Rules come from the rules.** The game follows the Rules Reference v1.8, then errata, then FFG rulings. Cite those,
  never a community site, and never present these docs as a rules authority.
- **Plans are labeled as plans.** Anything not yet in a release says "planned" and links its issue.
- **No Marvel or FFG artwork, and no copied card text** beyond what a page needs to explain a rule.

## License

The site's code and text are under the GNU Affero General Public License v3.0 or later, like the game. _Marvel
Champions: The Card Game_, its card text, artwork, characters and trademarks are the property of Fantasy Flight Games
and Marvel and are not licensed here.

## Generated pages: hero dossiers

The pages under `heroes/` (and `es/heroes/`) are not written by hand. `scripts/generate-game-pages.ts` builds them from the
game's own card data, and CI runs it against the game repository's latest release, so they always match it. They are
not committed. To see them locally, check out the game repository and run:

```sh
MC_GAME_DIR=../marvel-champions-digital-game pnpm game-pages
```

A mistake on a hero page is a mistake in the game's data: report it with **Report a mistake**, and the fix goes into
the game repository. A change to how the pages look goes into `scripts/generate-game-pages.ts`.

## Generated pages: the Rules Reference

The pages under `rules/` come from the game repository's Markdown copy of FFG's Rules Reference v1.8
(`docs/rules/mc_rulesreference_v18_compressed.md`), split by the same script into an overview, a glossary page per
letter and a page per appendix. They are English only (the Spanish site shows the English pages), and FFG's PDF is
the authority over the conversion. A conversion mistake is fixed in that Markdown file in the game repository, or in
`scripts/generate-game-pages.ts` when it's a splitting or formatting problem.

## Generated pages: Settings

`play/settings.md` (and `es/play/settings.md`) lists every setting on the in-game Settings screen, grouped by its tabs
and sections. Each title, description and option label is the game's own app text at its latest release
(`packages/client/src/i18n/en.ts` and `es.ts`), and each default is the game's own (`defaultSettings()`), so the page
says what the game says. `scripts/settings.ts` holds the rest: which message keys each row uses, which devices show it,
and a note where the game's text doesn't explain enough.

- A setting the game adds shows up as a warning in the build log (`Settings this site doesn't describe yet`): add its
  row to `CATALOG` in `scripts/settings.ts`, in the place the game draws it.
- A row whose text isn't in the release yet (added on the game's `main` since) is left out until the next release.
- A wrong description is fixed in the game's app text; a wrong note or device line, in `scripts/settings.ts`.
