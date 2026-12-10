---
title: Self-hosting and LAN games
description: Running your own room server with Docker, pointing the game at it, LAN games without the internet, and an always-on headless host. Planned, not yet released.
sidebar:
  order: 3
---

:::caution[Planned]
Nothing on this page is in a release yet. It describes the plan in the [#973](https://github.com/quincarter/marvel-champions-digital-game/issues/973) epic, and each section links its
issue. This page changes as the work lands.
:::

Today every online room runs on the game's official server, on Cloudflare. The plan is to let anyone run the same
room server themselves, on a home server, a NAS, a Raspberry Pi or a computer on the same Wi-Fi.

## The portable room server ([#1393](https://github.com/quincarter/marvel-champions-digital-game/issues/1393))

The official room logic packaged as one program, `@mc/room-server`, that runs in Node or Bun with SQLite for storage
and plain WebSockets. It speaks the same protocol as the official server, so the game can't tell them apart. It hosts
many rooms, cleans up idle ones, and has health and admin endpoints (version, build, room count). It refuses a game
build that doesn't match, the same way the official server does.

## Run it with Docker ([#1394](https://github.com/quincarter/marvel-champions-digital-game/issues/1394))

- A Docker image for amd64 and arm64 (Raspberry Pi included), published to GitHub's container registry with every
  game release and tagged with the game's version, so a server always matches a game build.
- A `docker-compose.yml` with a volume for storage and the port, so `docker compose up` gives you a working server.
- A setup guide: run it, put it behind a reverse proxy for HTTPS, and back up the volume.

:::note
Whoever runs a server can read the room logs on it: the games played there, the chat and the online names.
:::

## Point the game at your server ([#1395](https://github.com/quincarter/marvel-champions-digital-game/issues/1395))

**Settings › Online › Server** chooses the official server (the default) or a custom address. The game checks the
address before saving it and shows the server's name, version and build. Hosting, joining, watching and **Live now**
then all use that server. Rooms there are listed only on that server. One tap goes back to the official server, and
single player and offline play never depend on it.

Self-hosted servers won't check accounts at first; moving your seat to another device there uses a claim code
([#886](https://github.com/quincarter/marvel-champions-digital-game/issues/886)).

## LAN games ([#956](https://github.com/quincarter/marvel-champions-digital-game/issues/956))

A LAN room is that same server running inside the desktop app, on the host's computer, so friends on the same network
can play with no internet at all.

- **Windows, macOS and Linux** apps host LAN games and find them automatically: a **LAN games** list shows every room
  on the network, live, with no setup.
- **Android** finds and joins LAN games.
- **Web and iOS** join by typing the host's address where the platform allows. Browsers can't discover devices on the
  network, and a secure web page can't open a plain connection to a local address, so this is limited at first.
- Others join from the list, a code or a QR code.

If the host leaves a LAN game, the room goes with them; at first everyone keeps playing their own copy as a
single-player game.

## An always-on headless host ([#1396](https://github.com/quincarter/marvel-champions-digital-game/issues/1396))

On a self-hosted server, the server itself can run the rules engine and be the room's host, so every player is just a
seat and the game keeps going when anyone's phone locks or drops. The game moves onto the server with host migration
([#884](https://github.com/quincarter/marvel-champions-digital-game/issues/884)). This can't run on the official server: the engine doesn't fit Cloudflare's free plan.

It is also what lets Civil War Competitive hide everything from everyone, host included ([#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924)).
