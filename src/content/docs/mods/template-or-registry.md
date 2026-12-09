---
title: Template, registry or SDK?
description: Which mod repository to use when - the mod template for making a pack, the registry for publishing it, and the SDK for tools.
sidebar:
  order: 3
---

Three places make up the mod pipeline. Which one you need depends on what you're doing.

- **Make a new hero, villain, scenario, campaign or house rule:** [the mod template](https://github.com/quincarter/marvel-champions-mod-template). "Use this template" gives you a repository with the pack layout, a sample hero, tests, CI and an AI kit. Your pack lives in your own repository, under your name.
- **Publish a pack in the Mod Store, or update one:** [the registry](https://github.com/quincarter/marvel-champions-mods). The registry is the store's only publisher. A pull request adding or bumping your `packs/<id>.yaml` entry is your submission; merging it publishes the pack.
- **Fix a pack you didn't make:** the pack's own repository. Open an issue or a pull request there. The creator releases a new tag, then bumps the registry entry.
- **Ask for someone else's mod to be added:** a [Mod request](https://github.com/quincarter/marvel-champions-digital-game/issues/new?template=mod_request.yml) in the game's repository. Include the creator's permission and a download link.
- **Check or build a pack in your own tools or scripts:** [the SDK](https://www.npmjs.com/package/@champions-digital-game/mod-sdk), `@champions-digital-game/mod-sdk`. The same `mc-pack validate`, `test` and `build` the template's CI runs, plus `import-marvelcdb`.

## How they fit together

1. You make your repository from the **template** and write the pack.
2. Your repository's CI checks it with the **SDK** on every push, and a `v*` tag builds the pack and attaches its zip to
   a release.
3. You open a pull request to the **registry** naming that tag and its exact commit, with your permission.
4. The registry's CI rebuilds the pack at that commit with the SDK version your lockfile pins, and checks it byte for
   byte against your released zip.
5. Merging approves it, and the registry publishes it to the Mod Store's catalog at `packs.champions-digital-game.com`.

Some community packs that were imported with their creators' permission are kept in the registry itself, as
`packs/<id>/` folders, instead of in a creator's repository. They are published the same way.

The step-by-step guide is [Make a pack](/mods/make-a-pack/).
