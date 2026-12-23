---
title: Architecture
description: How the game is built - the headless rules engine, the card ability DSL, the Phaser and Lit client, workers, saves, online rooms and the servers.
sidebar:
  order: 1
---

The game is built **rules-engine-first**: a deterministic, headless rules engine decides everything, and the client
only shows its state and sends the player's commands. The source is
[quincarter/marvel-champions-digital-game](https://github.com/quincarter/marvel-champions-digital-game), a TypeScript monorepo (pnpm workspaces, strict mode).

## The packages

The dependency direction is strictly `client → cards → engine → content`. The engine never imports from the cards or
the client.

| Package | What it does |
| --- | --- |
| `@mc/content` | Typed card schemas and normalized card data for every pack, starter decks, and the scripts that ingest card text and stats from MarvelCDB. It stores references to artwork, not images. |
| `@mc/engine` | The rules engine: game state, the phase loop, interrupt and response timing, keywords, the villain phase, deck legality, legal actions and a replayable command log. No rendering and no I/O. |
| `@mc/cards` | The ability DSL that turns printed card text into plain-data ability definitions the engine runs, one module per hero kit, aspect and encounter set, plus scenario and campaign builders. |
| `@mc/client` | The game itself: a Phaser 4 table and Lit pages, built with Vite and packaged with Tauri (desktop) and Capacitor (Android, iOS). |
| `@mc/ui` | Presentational Lit web components and the design tokens. No game state. |
| `@mc/mod-sdk` | The pack schema, the DSL and the `mc-pack` CLI for community packs, published to npm. |
| `@mc/sync-worker` | The Cloudflare Worker: device sync, accounts, shared replays, global stats and live game rooms. |
| `@mc/room-server` | The same live game rooms in one Node process over SQLite, for [running your own server](/online/self-hosting/). It ships as a Docker image and as downloads for Windows, macOS and Linux. |

## The engine

- **Deterministic.** A game is reproducible from its seed and its command log. That is what makes replays, Undo,
  watching and online play possible: every device that has the log can rebuild the same game.
- **Plain data.** Game state is serializable, so it saves to the device and travels over the network unchanged.
- **Card abilities are data too.** Hundreds of uniquely worded cards are written in one small DSL, not as one-off code,
  so new sets don't change the engine's shape. The engine never names a specific card.

## The client

The client is two layers on one page, both views of the engine's state, never an authority over it:

- **Phaser 4** (with rexUI) draws the table, the card overlays and everything animated.
- **Lit** web components draw the text-heavy screens (Title, Settings, decks, setup, rooms and the lobby, Past games,
  the Mod Store, stats, Extras and the campaign screens) as routed pages over the canvas. While a page is up, Phaser's
  loop sleeps.
- **Web Workers** run everything that doesn't draw: the rules engine itself, search, stats, replays, picture baking,
  pack loading, and the online room and seat connections.
- **Saves** are kept on the device in IndexedDB. See [Saves and sync](/start/saves-and-sync/).

## Online rooms

Online play is opt-in: single player never opens a connection.

- The **host's device** runs the only authoritative engine. It streams its game log to a room on the server.
- The **room** is a Cloudflare Durable Object, one per room, that orders and relays the log, the lobby, seats and chat.
  A 6-character code finds the room.
- **Watchers** replay the log live in the replay viewer.
- **Seated guests** propose moves against the table they saw. The host's engine judges each proposal, and the result
  reaches everyone through the log.
- **Epic Multiplayer** joins several tables, each with its own host and log, through a pod coordinator. **Civil War
  Competitive** runs two teams in one engine.

The full design is [Live game rooms](https://github.com/quincarter/marvel-champions-digital-game/blob/main/docs/live-game-rooms.md). When the host leaves,
another player's device takes over from the same log ([Host migration](https://github.com/quincarter/marvel-champions-digital-game/blob/main/docs/host-migration.md)). The plan for what comes next is
[What's next online](/online/roadmap/).

## Where it runs

| Address | What |
| --- | --- |
| [champions-digital-game.com](https://champions-digital-game.com/) | The landing page and release reports |
| [marvel.champions-digital-game.com](https://marvel.champions-digital-game.com/) | The game in the browser |
| `packs.champions-digital-game.com` | The Mod Store catalog and pack downloads (Cloudflare R2) |
| [docs.champions-digital-game.com](https://docs.champions-digital-game.com/) | These docs |

All of them run on Cloudflare. Pull requests to the game get a Netlify preview build.

## The other repositories

| Repository | What it holds |
| --- | --- |
| [marvel-champions-content](https://github.com/quincarter/marvel-champions-content) | Card scans (English and Spanish), music and art, as zip bundles on its releases, kept out of git because of their size. |
| [marvel-champions-mod-template](https://github.com/quincarter/marvel-champions-mod-template) | The template a creator makes their pack repository from. |
| [marvel-champions-mods](https://github.com/quincarter/marvel-champions-mods) | The Mod Store registry: one entry per approved pack. |
| [marvel-champions-docs](https://github.com/quincarter/marvel-champions-docs) | This site. |

## Run it locally

You need Node.js 24 or newer and pnpm 11.24 or newer; [mise](https://mise.jdx.dev/) installs both from the repository's
`mise.toml`.

```bash
git clone https://github.com/quincarter/marvel-champions-digital-game.git
cd marvel-champions-digital-game
pnpm install
pnpm assets:fetch    # card art, music and art (about 2 GB, once per machine)
pnpm dev
```

Then open `http://localhost:5173`. For online rooms, also run the sync Worker with `pnpm dev:sync`. Tests, the
end-to-end suite and the release flow are in [CONTRIBUTING.md](https://github.com/quincarter/marvel-champions-digital-game/blob/main/CONTRIBUTING.md).
