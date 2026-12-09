---
title: Fix or add a docs page
description: How to correct a mistake on this site, suggest a change without editing, or write a new page, in English and Spanish.
sidebar:
  order: 1
---

Anyone can improve these docs. Every change goes through a pull request on
[quincarter/marvel-champions-docs](https://github.com/quincarter/marvel-champions-docs), so it is reviewed before it goes live.

## Tell us about a mistake

At the bottom of every page, **Report a mistake on this page** opens a short GitHub form with the page already filled
in. Say what's wrong and, if you know, what it should say. You need a GitHub account; if you don't have one, mention it
on the [Discord](https://discord.gg/tCy5tqu46j).

## Fix it yourself

1. At the bottom of the page, choose **Edit page**. GitHub opens the page's Markdown in its editor and makes a copy of
   the repository for you (a fork) if you need one.
2. Make your change and choose **Commit changes**, then **Propose changes**.
3. Open the pull request. Its checks build the site and check every link. A maintainer reviews it and merges it, and
   the site updates.

## Write a new page

Pages are Markdown files in `src/content/docs/`: the English page at `<section>/<page>.md` and its Spanish copy at
`es/<section>/<page>.md`. The sidebar lists each folder's pages by their `sidebar.order`. To run the site locally:

```bash
git clone https://github.com/quincarter/marvel-champions-docs.git
cd marvel-champions-docs
pnpm install
pnpm dev
```

See [CONTRIBUTING.md](https://github.com/quincarter/marvel-champions-docs/blob/main/CONTRIBUTING.md) for the writing conventions.

## Both languages

Every page has an English and a Spanish copy. If you can only write one, that's fine: say so in the pull request, and
the other is added before it merges. A page with no Spanish copy yet shows the English page under `/es/` with a notice.
