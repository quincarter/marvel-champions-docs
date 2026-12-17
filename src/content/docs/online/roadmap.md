---
title: What's next online
description: What online play got in v1.7.0, and the plan for finding a game, an always-on host and hidden information.
sidebar:
  order: 4
---

This is the plan for online play as of December 2026. Each item links its GitHub issue, where the details and progress
are. Plans change: the issue is the source of truth.

## In the game since v1.7.0

- **[Optional accounts](/start/saves-and-sync/#accounts)** for cloud sync, beside recovery codes ([#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159)).
- **[The game goes on when the host leaves](/online/rooms/#when-the-host-leaves)** ([#884](https://github.com/quincarter/marvel-champions-digital-game/issues/884)).
- **[Your seat moves to another device](/online/rooms/#move-to-another-device)** in the middle of a game ([#886](https://github.com/quincarter/marvel-champions-digital-game/issues/886)).
- **[Campaigns online](/play/campaigns/#campaigns-online)** ([#1391](https://github.com/quincarter/marvel-champions-digital-game/issues/1391)).
- **[Your own room server](/online/self-hosting/)** with Docker and an admin panel, and links that take friends to it ([#1393](https://github.com/quincarter/marvel-champions-digital-game/issues/1393),
  [#1394](https://github.com/quincarter/marvel-champions-digital-game/issues/1394), [#1395](https://github.com/quincarter/marvel-champions-digital-game/issues/1395),
  [#1454](https://github.com/quincarter/marvel-champions-digital-game/issues/1454), [#1456](https://github.com/quincarter/marvel-champions-digital-game/issues/1456)).
- **Live now** updates by itself ([#1392](https://github.com/quincarter/marvel-champions-digital-game/issues/1392)), and the lobby shows everyone's ping ([#1419](https://github.com/quincarter/marvel-champions-digital-game/issues/1419)).

## Added after v1.7.0

- **[LAN games](/online/lan-games/)**: the desktop apps host a room on your own network, with no internet
  ([#956](https://github.com/quincarter/marvel-champions-digital-game/issues/956)).

## Why it's shaped this way

- **The server can't run the game.** On the free Cloudflare plan the game's server has too little time per request to
  run a villain phase, so a player's device is always the referee, and the room only orders and relays the game log.
- **Every seat holds the whole log.** That makes it cheap for another player to take over as host, and it is also why
  hidden information can leak today.
- **A room doesn't know who you are.** When your seat moves to another device, the room only learns that it is the same
  player, never an account or a recovery code.

## What's planned

| What | Issue |
| --- | --- |
| **Signing in from the apps**: accounts on desktop, Android and iOS, and passkeys | [#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159) |
| **Find a game**: public rooms with filters and quick match; signing in is needed to list a room, not to browse or join | [#885](https://github.com/quincarter/marvel-champions-digital-game/issues/885) |
| **An always-on host**: your own server runs the game, so no player's device has to | [#1396](https://github.com/quincarter/marvel-champions-digital-game/issues/1396) |
| **Hidden information** between Civil War Competitive teams: each seat receives only what it may see | [#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924) |

The always-on host builds on the room server you can already run yourself. Its plan is on
[Run your own room server](/online/self-hosting/#an-always-on-host-planned).
