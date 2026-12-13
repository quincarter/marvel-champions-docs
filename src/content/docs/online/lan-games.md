---
title: LAN games
description: Play together on your own network with no internet, account or password. Which apps and browsers can host, find and join a LAN game, and what to do when a room doesn't show up.
sidebar:
  order: 2
---

Play together on one network, with **no internet, no account and no password**. One player hosts from the desktop app, and
the others join from their own devices.

## What works where

| Where you play | Host | Finds games by itself | Join by link |
| --- | --- | --- | --- |
| Windows, macOS and Linux app | Yes | Yes | Yes |
| Android app | No | Yes | Yes |
| iPhone and iPad app | No | No | Not tested yet |
| Website in Chrome or Edge | No | No | Yes |
| Website in Firefox or Safari | No | No | No |

- **The apps need no internet.** The website has to load first, so a browser needs internet for that.
- **Every browser on an iPhone or iPad counts as Safari**, Chrome too. They block a LAN game without asking you.
- **Chrome and Edge ask** whether the site may use your local network. Press **Allow**.
- Everyone needs the same version of the game.

## Host a game

1. Open **Play online** in the Windows, macOS or Linux app and press **Host on this network**.
2. If your computer's firewall asks about **Node.js** or **marvel-champions-node**, allow it on private networks. Otherwise
   nobody can reach your room.
3. Set up the table as in any [online room](/online/rooms/#host-or-join-a-room).

The room runs on your computer. If you close it or close the app, the room ends for everyone, and each player keeps their
own copy of the game as a single-player save.

## Join a game

- **In the desktop or Android app:** open **Play online**. Rooms on your network appear under **LAN games**; press **Join**.
  Typing the room's code works too.
- **In Chrome or Edge:** open the link the host sends you with **Copy link**. On an Android phone, scan the host's **QR code**.
- **On Android 17 or later**, the app asks to use your local network. Press **Look for LAN games** and allow it.

## If a room doesn't show up

- Check that both devices are on the same network. A guest Wi-Fi often keeps its devices apart.
- On the host's computer, let `marvel-champions-node` through the firewall for private networks: TCP port 8790 and UDP port
  47624.
- Turn off any VPN, on both devices.
- Some networks don't let devices find each other. Paste the host's link in the code field instead.
- If you pressed **Block** in Chrome or Edge, click the icon beside the address and allow the local network there.

## LAN game or your own server?

A LAN game is for playing in the same place, with nothing to set up. For friends elsewhere, use
[online rooms](/online/rooms/). For rooms that stay open when the host's app is closed, or a password,
[run your own room server](/online/self-hosting/).

Anyone on your network can see and join a LAN game, so host on a network you trust.
