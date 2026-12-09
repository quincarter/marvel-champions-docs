---
title: What's next online
description: The plan for accounts, your seat on another device, finding a game, host migration, self-hosted and LAN servers, hidden information and online campaigns.
sidebar:
  order: 2
---

This is the plan for online play as of December 2026, in the order it is being built. Each item links its GitHub
issue, where the details and progress are. Plans change: the issue is the source of truth.

## Why it's shaped this way

- **The server can't run the game.** On the free Cloudflare plan the game's server has too little time per request to
  run a villain phase, so a player's device is always the referee, and the room only orders and relays the game log.
- **Every seat holds the whole log.** That makes it cheap for another player to take over as host, and it is also why
  hidden information can leak today.
- **Seats belong to devices**, not people, until accounts exist.

## The phases

| Phase | What | Issues |
| --- | --- | --- |
| 0 | Quick wins: ask Merge, Replace or Cancel before the first sync; remove games from Past games; room lists that update live | [#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159), [#1392](https://github.com/quincarter/marvel-champions-digital-game/issues/1392) |
| 1 | **Optional accounts** for cloud sync (Google, Discord, email, passkeys), beside recovery-code sync | [#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159) |
| 2 | **Your seat follows you** to another device signed in to the same account or sync code, or by a claim code | [#886](https://github.com/quincarter/marvel-champions-digital-game/issues/886) |
| 3 | **Find a game**: public rooms with filters and quick match; signing in is needed to list a room, not to browse or join | [#885](https://github.com/quincarter/marvel-champions-digital-game/issues/885) |
| 4 | **Host migration**: hand the game to another player, a named co-host, or a take-over offer when the host vanishes. Runs alongside phase 1 | [#884](https://github.com/quincarter/marvel-champions-digital-game/issues/884) |
| 5 | **Run your own room server**: a portable server with a Docker image, a custom server setting, LAN games hosted by the desktop apps, and an always-on headless host | [#973](https://github.com/quincarter/marvel-champions-digital-game/issues/973) epic: [#1393](https://github.com/quincarter/marvel-champions-digital-game/issues/1393), [#1394](https://github.com/quincarter/marvel-champions-digital-game/issues/1394), [#1395](https://github.com/quincarter/marvel-champions-digital-game/issues/1395), [#956](https://github.com/quincarter/marvel-champions-digital-game/issues/956), [#1396](https://github.com/quincarter/marvel-champions-digital-game/issues/1396) |
| 6 | **Hidden information** between Civil War Competitive teams: each seat sees only what it may, fully hidden on a self-hosted headless host | [#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924) |

**Online campaigns** ([#1391](https://github.com/quincarter/marvel-champions-digital-game/issues/1391)) are planned alongside: the host's device runs the campaign, every player keeps a
copy, and any player with the newest copy can host when you resume. Its last phase waits on accounts and on your seat
following you.

## LAN games

The plan for running your own server and LAN games is on [Self-hosting and LAN games](/online/self-hosting/).

A LAN room is a room server running on a computer on the same network. In the first version the Windows, macOS and
Linux apps host and find LAN games, Android finds and joins them, and the web and iOS versions join by address where
the platform allows.
