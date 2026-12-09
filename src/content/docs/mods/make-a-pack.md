---
title: Make a pack
description: How a community pack is made with the mod template and SDK, submitted to the registry, reviewed and published.
sidebar:
  order: 2
---

A pack is made in your own GitHub repository, from a template, and published through the Mod Store registry.

1. **Start from the template.** Use
   [marvel-champions-mod-template](https://github.com/quincarter/marvel-champions-mod-template) to make your repository. It has a sample hero,
   tests, and an AI kit (skills and agents) to help write cards. A pack holds `pack.json`, its cards, abilities, scenarios,
   decks, art, `CREDITS.md` and `PERMISSION.md`.
2. **Write the cards.** Card data is plain JSON, and abilities are written with the same ability DSL the base game
   uses, so the game's rules engine runs them like any other card.
3. **Check it.** Your repository's CI runs `mc-pack validate` and `mc-pack test` on every push. Run them locally with
   the SDK, [@champions-digital-game/mod-sdk](https://www.npmjs.com/package/@champions-digital-game/mod-sdk).
4. **Release it.** Pushing a `v*` tag runs `mc-pack build` and attaches the pack's zip to a release.
5. **Submit it.** Open a pull request to the registry,
   [marvel-champions-mods](https://github.com/quincarter/marvel-champions-mods), adding your `packs/<id>.yaml` entry: your repository, the tag,
   the exact commit and your permission. The registry's CI rebuilds the pack at that commit and checks it byte for
   byte against your released zip.
6. **Review and publish.** Merging the pull request approves the pack, and it appears in the Mod Store.

To update a pack, release a new tag and bump your entry in the registry. A published version is never overwritten.

The full design, the `pack.json` schema and the review process are in
[Custom content packs](https://github.com/quincarter/marvel-champions-digital-game/blob/main/docs/custom-content-packs.md), and the CLI is
described in the [mod SDK README](https://github.com/quincarter/marvel-champions-digital-game/blob/main/packages/mod-sdk/README.md).
