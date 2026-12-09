---
title: Saves and sync
description: Where the game keeps your saves, how to back them up, move them to another device, and keep devices in sync.
sidebar:
  order: 3
---

The game keeps everything on your device, in its own built-in browser storage (IndexedDB and `localStorage`), the same
way in the browser and in every app. There is no separate save file on disk, and single player never needs the
internet.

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
