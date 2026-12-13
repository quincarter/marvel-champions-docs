---
title: Saves and sync
description: Where the game keeps your saves, how to back them up, move them to another device, and keep devices in sync.
sidebar:
  order: 6
---

The game keeps everything on your device, in its own built-in browser storage (IndexedDB and `localStorage`), the same
way in the browser and in every app. There is no separate save file on disk, and single-player games don't need an
internet connection. The optional features below (sync, sending to another device, sharing results) do use the
network, and only when you turn them on.

## What is saved

- Saved games, with their replays (your stats are read from these)
- Imported and player-built decks
- Campaign runs
- Unlocks, points, achievements and guide preferences
- Settings (window, resolution, power, volume)
- Installed Mod Store packs (kept apart and not synced: an export only lists them, and importing it on another device offers
  to install the missing ones again)

## Keeping a copy

Everything is under **Save data** on the Title screen.

- **Export** writes everything (except installed packs) to one file you can keep. **Import** on another device
  replaces what is there, after you confirm.
- **Send to another device** and **Receive from another device** do the same over the network, with a code or a QR
  code. The transfer is end-to-end encrypted: the server in the middle never sees your save.
- **Sync across devices** keeps your devices in step with a **recovery code** and no login. Records are compressed and
  sealed with AES-256-GCM under a key derived from your recovery code, and their names are hashed, so the sync server
  cannot read them. Sync carries games, decks, campaigns, unlocks and preferences, but not settings that describe one
  device (such as the window size).

:::caution[When this device already has saves]
Joining a sync space asks first when both sides have saves:

- **Use the synced saves** removes this device's games, campaigns and decks and puts the synced ones in their place.
- **Add this device's saves** merges them into the space, and every linked device gets them. Merged histories can't be
  separated afterwards, so check that it is **your** space and not someone else's.

**Save a backup file first** exports this device before you choose.
:::

:::caution[Keep your recovery code private]
Your recovery code is the key to your synced saves: anyone who has it can read them and sync into them. Don't post it
or share it; store it like a password.
:::

:::caution
Without an export or sync, the only copy is the one on your device. Uninstalling the app, clearing its storage, or
clearing the site's data in your browser can delete everything.
:::

## Where each app keeps it

| Platform | Folder |
| --- | --- |
| Windows | `%LOCALAPPDATA%\com.quincarter.marvelchampions\EBWebView\Default\` |
| Linux | `~/.local/share/com.quincarter.marvelchampions/` |
| macOS | `~/Library/WebKit/com.quincarter.marvelchampions/WebsiteData/` |
| Android | The app's private storage (not reachable without root) |
| iPhone and iPad | The app's sandbox (not reachable from the device) |
| Web | The browser's site data for the game's address |

These folders are a database, not files to copy by hand: copying them between machines or versions can corrupt them.
Use Export or sync instead.

## Accounts

An account is optional. Sign in with Google, Discord or a code sent to your email, and your saves sync to the account, with
no recovery code to keep. Open it with the **Profile** button on the Title screen.

- **In the browser for now.** Signing in from the desktop and phone apps is planned ([#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159)); they sync with a
  recovery code.
- **Recovery codes keep working.** You can stay on one, or move a device from its code to your account.
- **Your devices** are listed on the Account page. Rename one there, or sign it out.
- **Delete my account** removes the account, its devices and its saves in the cloud. The saves on your device stay on it.

The game opens, plays and saves without an account, and single player works with no connection at all. A device signs in
once and then stays signed in.

An account isn't end-to-end encrypted the way a recovery code is. See the game's [privacy policy](https://champions-digital-game.com/privacy/).

To keep the sync server safe from scripts, accounts have these limits:

- **30 sign-ins a day from one network address.** A household never comes close, but players who share one public
  address (a campus, a convention, some mobile carriers) could. If a sign-in is refused, the Account page says so and
  you can try again the next day; games, saves and recovery-code sync keep working in the meantime.
- **120 device-list views an hour from one network address** (the Account page's list of your devices). Past that,
  the list says to try again later.
- **20 devices per account.** Signing in on one more signs out the device you haven't used for the longest time.
