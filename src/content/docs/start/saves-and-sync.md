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
- Installed Mod Store packs (kept apart: not exported and not synced, so install them again on a new device)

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

:::danger[Before you join an existing sync space]
Joining a sync space with a recovery code **merges** what is already on this device (games, decks, campaign runs,
unlocks) into that space, and the merged histories can't be separated afterwards. Before you join:

- **Export** a backup on this device first.
- Check the recovery code is the one for **your** space, not an old test space or someone else's.

A prompt to choose between merging and replacing is planned ([#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159)).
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

## Accounts (planned)

Optional accounts (Google, Discord, email or passkeys) are planned to sit beside recovery-code sync, so you can sign in
instead of keeping a code. See [What's next online](/online/roadmap/).

An account is never required: the game opens, plays and saves without one, and single player works with no connection
at all. Signing in is something a device does once (it then keeps its own session), not on every launch.

To keep the sync server safe from scripts, accounts will have these limits:

- **30 sign-ins a day from one network address.** A household never comes close, but players who share one public
  address (a campus, a convention, some mobile carriers) could. If a sign-in is refused, the Account page says so and
  you can try again the next day; games, saves and recovery-code sync keep working in the meantime.
- **120 device-list views an hour from one network address** (the Account page's list of your devices). Past that,
  the list says to try again later.
- **20 devices per account.** Signing in on a 21st device signs out the one you haven't used for the longest.
