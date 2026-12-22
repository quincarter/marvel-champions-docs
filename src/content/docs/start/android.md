---
title: Install on Android
description: Install the game's Android app from its APK on a phone or tablet, keep your saves through updates, and fix the common install warnings.
sidebar:
  order: 3
  label: Android
---

The game isn't on Google Play. Every release has an Android app, an `.apk` file you download and install yourself,
which Android calls installing from an **unknown source**. It is free, it needs no account, and it works on phones and
tablets running **Android 8.0 or later**.

If you'd rather not, the game also plays in Chrome: open
[the game's site](https://marvel.champions-digital-game.com/) and choose **Add to Home screen** from the menu. The app
is worth it if you play away from Wi-Fi, though: it plays single player with no connection at all
([Play offline](/start/offline/)).

## Before you start

- **The download.** On the
  [latest release](https://github.com/quincarter/marvel-champions-digital-game/releases/latest), the Android app is
  `MarvelChampions-<version>-Android.apk`, about 50 MB. The card pictures, the music and the art download the first
  time you open the game, about 1.4 GB in all (music and art are optional), so keep about 3 GB free and open it on
  Wi-Fi the first time. On mobile data the game asks first, and offers **Wait for Wi-Fi**.
- **English or Spanish.** One app has both: the game asks for your language the first time it opens, and you can
  change it later in **Settings**.

## Install the game

1. On the phone or tablet, open the
   [latest release](https://github.com/quincarter/marvel-champions-digital-game/releases/latest) in Chrome (or your
   usual browser) and tap the `-Android.apk` file under **Assets**. Wait until the download finishes.
2. Tap the finished download, or open it from the **Files** app's **Downloads**.
3. The first time, Android says your browser isn't allowed to install apps. Tap **Settings**, turn on **Allow from
   this source**, and go back. (You can turn it off again once the game is installed.)
4. Tap **Install**.
5. If **Google Play Protect** says it doesn't recognize the app, tap **More details**, then **Install anyway**. It
   says this about any app that isn't from Google Play.
6. Tap **Open**. The game is on your Home screen and in your app drawer as **Marvel Champions**.
7. Pick your language, then what to download, and tap **Download**. **Play now** starts a game before the download
   finishes; the rest carries on in the background. See [First launch](/start/install/#first-launch).

You can delete the `.apk` from Downloads afterwards to free the space.

## Updating to a new version

When a new version is out, the game's Title screen shows **Update available** with a **Download** link. Download the
new `-Android.apk` and install it the same way: it installs over the old one and **keeps your saves** and everything
you downloaded. Every release is signed with the same key, which is what lets Android update it in place.

Don't uninstall the game to update it: uninstalling deletes its saves. If you have to, keep a copy first with
**Save data → Export** or **Sync across devices** ([Saves and sync](/start/saves-and-sync/)).

## If something goes wrong

- **"App not installed" or "There was a problem parsing the package":** the download didn't finish. Delete the `.apk`
  and download it again on Wi-Fi.
- **"App not installed as package conflicts with an existing package":** an app signed with another key is installed
  under the same name, such as a build you made yourself. Export your saves first
  ([Saves and sync](/start/saves-and-sync/)), uninstall it, install the release, then import them.
- **"Not enough storage":** the install needs room for both the `.apk` and the unpacked app, and the first launch's
  downloads need about 1.4 GB more. Free about 3 GB and try again. To save space, skip the music and art: they are
  optional, and **Settings → More → Downloaded media** removes them later too.
- **There's no Install button, or the setting is greyed out:** the device is managed by work or school, or has a
  parental control that blocks unknown sources. Play in Chrome instead.
- **Still stuck?** Ask on the [community Discord](https://discord.gg/tCy5tqu46j) or
  [open an issue](https://github.com/quincarter/marvel-champions-digital-game/issues/new/choose).
