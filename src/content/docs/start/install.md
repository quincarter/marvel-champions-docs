---
title: Install the game
description: Play in the browser or install the app on Windows, macOS, Linux, Steam Deck, Android, iPhone and iPad.
sidebar:
  order: 2
---

## In the browser

Open [marvel.champions-digital-game.com](https://marvel.champions-digital-game.com/). The web version always runs the
latest release and has both languages: it starts in your browser's language, and the globe button next to the music
button switches it. On a phone or tablet you can add it to your Home Screen.

## The apps

Every release on the [releases page](https://github.com/quincarter/marvel-champions-digital-game/releases/latest) has installers. File names start with
`MarvelChampions-<version>-EN-` for English cards or `-ES-` for Spanish cards. A Spanish installer replaces the English
app, and your saves carry over.

| System | File |
| --- | --- |
| Windows 11 | `-Windows-x64-Setup.exe` (per user, no admin rights) or `-Windows-x64-AllUsers.msi` |
| macOS | `-macOS-AppleSilicon-arm64.dmg` or `-macOS-Intel-x64.dmg` |
| Linux | `.AppImage`, `.deb` or `.rpm` (x64) |
| Android | `-Android.apk` ([Install on Android](/start/android/)) |
| iPhone and iPad | `-iOS-unsigned.ipa`, sideloaded ([Install on iPhone and iPad](/start/ios/)) |

The apps play single player with no internet at all, airplane mode included: card pictures, music and art come with
the install. See [Play offline](/start/offline/).

The desktop, Android and iOS apps check for a newer release when they start and show an **Update available** banner on
the Title screen. Desktop apps update themselves from that banner.

### macOS: "can't be opened"

If a build is unsigned, macOS blocks it the first time. Allow it in **System Settings → Privacy & Security → Open
Anyway**, or run:

```bash
xattr -dr com.apple.quarantine "/Applications/Marvel Champions.app"
```

### Phones and tablets

The game isn't on Google Play or the App Store, so you install the app yourself. Each has its own step-by-step page:

- [Install on Android](/start/android/): download the `.apk` and allow your browser to install it.
- [Install on iPhone and iPad](/start/ios/): sideload the `.ipa` with a free Apple ID through SideStore, AltStore or
  Sideloadly.

Or play in the browser and add it to your Home Screen.

## Play it from Steam

One **Install for Steam** script per system installs or updates the game and adds it to Steam as a non-Steam game, with
its library art, so it plays from your library and Big Picture with a controller. The script always fetches the latest
release, and running it again updates the game and the same Steam entry. Close Steam first (the script offers to).

- **Windows:** download
  [MarvelChampions-Windows-Install-for-Steam.cmd](https://github.com/quincarter/marvel-champions-digital-game/releases/latest/download/MarvelChampions-Windows-Install-for-Steam.cmd)
  and double-click it. If Windows asks, choose **More info**, then **Run anyway**.
- **macOS:** download
  [MarvelChampions-macOS-Install-for-Steam.sh](https://github.com/quincarter/marvel-champions-digital-game/releases/latest/download/MarvelChampions-macOS-Install-for-Steam.sh)
  and run `bash ~/Downloads/MarvelChampions-macOS-Install-for-Steam.sh`.
- **Linux, Steam Deck and Bazzite** (Desktop Mode on a Deck): download
  [MarvelChampions-Linux-Install-for-Steam.tar.gz](https://github.com/quincarter/marvel-champions-digital-game/releases/latest/download/MarvelChampions-Linux-Install-for-Steam.tar.gz),
  extract it and run `install-for-steam.sh`.

Every script takes `--help`, `--language es` for the Spanish cards and `--uninstall` (`-?`, `-Language es` and
`-Uninstall` on Windows). Once installed this way, the Title screen's update banner has an **Update** button that runs
the script for you, which also works in Game Mode on a Steam Deck.

## Linux launch options

The Linux app runs on WebKitGTK and sets a few environment variables itself, only when you haven't set them:

| Variable | What it does |
| --- | --- |
| `PULSE_LATENCY_MSEC=90` | A longer audio buffer, so sound doesn't crackle under PipeWire. |
| `WEBKIT_DISABLE_DMABUF_RENDERER=1` | Avoids corrupt or blank card textures on the Steam Deck and Bazzite. |
| `GDK_BACKEND=x11,wayland` | Runs through X11 (XWayland) where it can, so the page doesn't freeze when the screen sleeps. |

If the game flickers or draws wrongly, try `WEBKIT_DISABLE_COMPOSITING_MODE=1`. In Steam, put it in the game's
**Properties → Launch Options** as `WEBKIT_DISABLE_COMPOSITING_MODE=1 %command%`.

If the page stops responding for 10 seconds while the window is focused, the app restarts WebKit's page process and
reloads the game; your game in progress is under **Continue**. To report a freeze, run the game from a terminal with
`G_MESSAGES_DEBUG=all ./MarvelChampions-*-Linux-x64.AppImage 2>&1 | tee ~/mc-log.txt` and attach `mc-log.txt` to
the issue.

The full download reference is [Downloads](https://github.com/quincarter/marvel-champions-digital-game/blob/main/docs/project/downloads.md) in the game's repository.
