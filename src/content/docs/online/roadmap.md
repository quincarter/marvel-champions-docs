---
title: What's next online
description: What online play has today, what comes in the next release, and the plan for an always-on host, hidden information and passkeys.
sidebar:
  order: 4
---

This is the plan for online play as of December 2026, after v1.10.0. Each item links its GitHub issue, where the details
and progress are. Plans change: the issue is the source of truth.

## In the game now

### Added in v1.10.0

- **[A room server without Docker](/online/self-hosting/#without-docker)**: a download for Windows, macOS and Linux. The
  desktop and Android apps [find it by themselves](/online/self-hosting/#on-your-home-network) on your home network
  ([#1454](https://github.com/quincarter/marvel-champions-digital-game/issues/1454)).
- **More in the room server's admin panel**: more admins, a welcome message, which mods rooms can use, and a notice when a
  new version is out ([#1454](https://github.com/quincarter/marvel-champions-digital-game/issues/1454)).
- **Your campaign hero follows you**: with sync on, you get your hero back on any of your devices when an online campaign
  is opened again ([#1481](https://github.com/quincarter/marvel-champions-digital-game/issues/1481)).
- **Sync carries more**: most settings and your list of mods follow you between devices. Signing in on a device that
  already has saves asks before it mixes them ([#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159)).

### Added in v1.9.0

- **[Find a game](/online/rooms/#find-a-game)**: search and filter **Live now**, or press **Quick match** to get a seat in an open room that fits.
  Listing a room on the official server needs an account; browsing and joining don't
  ([#885](https://github.com/quincarter/marvel-champions-digital-game/issues/885), [#1598](https://github.com/quincarter/marvel-champions-digital-game/issues/1598), [#1599](https://github.com/quincarter/marvel-champions-digital-game/issues/1599)).
- **[Remove someone from your room](/online/rooms/#remove-someone-from-your-room)**, and keep them out if you want to ([#1598](https://github.com/quincarter/marvel-champions-digital-game/issues/1598)).

### Added in v1.8.0

- **[LAN games](/online/lan-games/)**: the desktop apps host a room on your own network, with no internet
  ([#956](https://github.com/quincarter/marvel-champions-digital-game/issues/956)).
- **[Accounts](/start/saves-and-sync/#accounts) in every app**: sign in on Windows, macOS, Linux, Android and iOS too
  ([#1482](https://github.com/quincarter/marvel-champions-digital-game/issues/1482)).
- **[Ready check](/online/rooms/#ready-check)**: the host asks whether everyone is ready ([#1490](https://github.com/quincarter/marvel-champions-digital-game/issues/1490)).
- **Your server, your rules**: who can join, room names and passwords, limits for new rooms, and your own logo and
  background ([#1454](https://github.com/quincarter/marvel-champions-digital-game/issues/1454)).

### Added in v1.7.0

- **[Optional accounts](/start/saves-and-sync/#accounts)** for cloud sync, beside recovery codes ([#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159)).
- **[The game goes on when the host leaves](/online/rooms/#when-the-host-leaves)** ([#884](https://github.com/quincarter/marvel-champions-digital-game/issues/884)).
- **[Your seat moves to another device](/online/rooms/#move-to-another-device)** in the middle of a game ([#886](https://github.com/quincarter/marvel-champions-digital-game/issues/886)).
- **[Campaigns online](/play/campaigns/#campaigns-online)** ([#1391](https://github.com/quincarter/marvel-champions-digital-game/issues/1391)).
- **[Your own room server](/online/self-hosting/)** with Docker and an admin panel, and links that take friends to it
  ([#1393](https://github.com/quincarter/marvel-champions-digital-game/issues/1393), [#1394](https://github.com/quincarter/marvel-champions-digital-game/issues/1394), [#1395](https://github.com/quincarter/marvel-champions-digital-game/issues/1395), [#1454](https://github.com/quincarter/marvel-champions-digital-game/issues/1454), [#1456](https://github.com/quincarter/marvel-champions-digital-game/issues/1456)).
- **Live now** updates by itself ([#1392](https://github.com/quincarter/marvel-champions-digital-game/issues/1392)), and the lobby shows everyone's ping ([#1419](https://github.com/quincarter/marvel-champions-digital-game/issues/1419)).

## Coming in the next release

These are finished and planned for v1.11.0:

- **Stored rooms and backups** in the room server's admin panel: back the rooms up every day or when you want, and
  restore them on the same server or another one ([#1454](https://github.com/quincarter/marvel-champions-digital-game/issues/1454)).
- **More on the Account page** ([#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159)):
  - Export your data, or import a save file into your account.
  - Add and remove ways to sign in, and see how much cloud space your saves use.
  - Move games to another account, for two people whose saves got mixed in one.

## What's planned

None of these is in the game yet, and none has a date.

| What | Issue |
| --- | --- |
| **An always-on host**: your own server runs the game, so no player's device has to | [#1396](https://github.com/quincarter/marvel-champions-digital-game/issues/1396) |
| **Hidden information** between Civil War Competitive teams: each seat receives only what it may see | [#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924) |
| **Passkeys**: sign in to your account with Face ID, Touch ID, Windows Hello or a security key | [#1627](https://github.com/quincarter/marvel-champions-digital-game/issues/1627) |

The always-on host builds on the room server you can already run yourself. Its plan is on
[Run your own room server](/online/self-hosting/#an-always-on-host-planned).

## Why it's shaped this way

- **The official server can't run the game.** On the free Cloudflare plan it has too little time per request to run a
  villain phase, so a player's device is always the referee, and the room only orders and relays the game log.
- **Every seat holds the whole log.** That makes it cheap for another player to take over as host, and it is also why
  hidden information can leak today.
- **A room doesn't know who you are.** When your seat moves to another device, the room only learns that it is the same
  player, never an account or a recovery code.
