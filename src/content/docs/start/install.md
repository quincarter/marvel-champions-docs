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

Every release on the [releases page](https://github.com/quincarter/marvel-champions-digital-game/releases/latest) has installers, one per system for both
English and Spanish. File names start with `MarvelChampions-<version>-`.

| System | File |
| --- | --- |
| Windows 11 | `-Windows-x64-Setup.exe` (per user, no admin rights) or `-Windows-x64-AllUsers.msi` |
| macOS | `-macOS-AppleSilicon-arm64.dmg` or `-macOS-Intel-x64.dmg` |
| Linux | `.AppImage`, `.deb` or `.rpm` (x64) |
| Android | `-Android.apk` ([Install on Android](/start/android/)) |
| iPhone and iPad | `-iOS-unsigned.ipa`, sideloaded ([Install on iPhone and iPad](/start/ios/)) |

The installers hold only the game, so they are small: about 75 to 120 MB. The Linux `.AppImage` is about 260 MB, because
it brings its own WebKit. The card pictures, the music and the art download the first time you open the app.

A release also lists `-EN-` and `-ES-` copies of each installer. They are there so versions up to v1.9.0 find their
update; you don't need them. Up to v1.9.0 there was one installer per language, about 1.3 to 1.6 GB each, with
everything inside.

### First launch

The first time the app opens, it asks for your language, English or Spanish. Then it lists what to download, each part
with its size and the free space left on the device:

| Part | Size |
| --- | --- |
| Cards in your language | about 450 MB in English, about 520 MB in Spanish |
| Music (optional) | about 700 MB |
| Hero, scenario and comic art (optional) | about 230 MB |

That is about 1.4 GB in all, so use Wi-Fi and keep about 3 GB free for the downloads. Choose **Download**, then
**Play now** to start before it finishes: the cards download first, and a thin bar shows the progress while the rest
carries on in the background. On Android the app asks before it uses mobile data, and offers **Wait for Wi-Fi**.

Later, **Settings → More → Downloaded media** downloads or removes each part, and can run the first launch again.

Once the downloads are done, the apps play single player with no internet at all, airplane mode included. Even with
nothing downloaded, single player still works: the cards show their plain generated frames, and there is no music. See
[Play offline](/start/offline/).

### Updates

The desktop, Android and iOS apps check for a newer release when they start and show an **Update available** banner on
the Title screen. Desktop apps update themselves from that banner. An update is small, just the new installer, and
keeps everything you downloaded.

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

Every script takes `--help` and `--uninstall` (`-?` and `-Uninstall` on Windows). The game asks for your language the
first time it opens; `--language es` (`-Language es` on Windows) only matters for releases up to v1.9.0, which had one
installer per language. Once installed this way, the Title screen's update banner has an **Update** button that runs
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
