---
title: Instalar el juego
description: Juega en el navegador o instala la app en Windows, macOS, Linux, Steam Deck, Android, iPhone y iPad.
sidebar:
  order: 2
---

## En el navegador

Abre [marvel.champions-digital-game.com](https://marvel.champions-digital-game.com/). La versión web siempre ejecuta
la última versión e incluye los dos idiomas: empieza en el idioma de tu navegador, y el botón del globo, junto al de la
música, lo cambia. En un teléfono o una tableta puedes añadirla a tu pantalla de inicio.

## Las apps

Cada versión en la [página de versiones](https://github.com/quincarter/marvel-champions-digital-game/releases/latest) tiene instaladores. Los nombres de archivo empiezan por
`MarvelChampions-<versión>-EN-` para las cartas en inglés o `-ES-` para las cartas en español. Un instalador en
español reemplaza la app en inglés y conserva tus partidas guardadas.

| Sistema | Archivo |
| --- | --- |
| Windows 11 | `-Windows-x64-Setup.exe` (por usuario, sin permisos de administrador) o `-Windows-x64-AllUsers.msi` |
| macOS | `-macOS-AppleSilicon-arm64.dmg` o `-macOS-Intel-x64.dmg` |
| Linux | `.AppImage`, `.deb` o `.rpm` (x64) |
| Android | `-Android.apk` ([Instalar en Android](/es/start/android/)) |
| iPhone y iPad | `-iOS-unsigned.ipa`, con instalación manual ([Instalar en iPhone y iPad](/es/start/ios/)) |

Las apps juegan en solitario sin ninguna conexión a internet, también en modo avión: las imágenes de las cartas, la
música y el arte vienen con la instalación. Consulta [Jugar sin conexión](/es/start/offline/).

Las apps de escritorio, Android e iOS buscan una versión más reciente al arrancar y muestran un aviso de actualización
en la pantalla de título. Las apps de escritorio se actualizan solas desde ese aviso.

### macOS: «no se puede abrir»

Si una versión no está firmada, macOS la bloquea la primera vez. Permítela en **Ajustes del Sistema → Privacidad y
seguridad → Abrir igualmente**, o ejecuta:

```bash
xattr -dr com.apple.quarantine "/Applications/Marvel Champions.app"
```

### Teléfonos y tabletas

El juego no está en Google Play ni en la App Store, así que la app la instalas tú. Cada una tiene su página paso a
paso:

- [Instalar en Android](/es/start/android/): descarga el `.apk` y permite que tu navegador lo instale.
- [Instalar en iPhone y iPad](/es/start/ios/): instala el `.ipa` con un Apple ID gratuito mediante SideStore, AltStore
  o Sideloadly.

O juega en el navegador y añádelo a tu pantalla de inicio.

## Jugar desde Steam

Un script **Install for Steam** por sistema instala o actualiza el juego y lo añade a Steam como juego que no es de
Steam, con sus ilustraciones de biblioteca, para jugarlo desde tu biblioteca y en Big Picture con mando. El script
siempre descarga la última versión, y al ejecutarlo otra vez actualiza el juego y la misma entrada de Steam. Cierra
Steam antes (el script se ofrece a hacerlo).

- **Windows:** descarga
  [MarvelChampions-Windows-Install-for-Steam.cmd](https://github.com/quincarter/marvel-champions-digital-game/releases/latest/download/MarvelChampions-Windows-Install-for-Steam.cmd)
  y haz doble clic. Si Windows pregunta, elige **Más información** y luego **Ejecutar de todas formas**.
- **macOS:** descarga
  [MarvelChampions-macOS-Install-for-Steam.sh](https://github.com/quincarter/marvel-champions-digital-game/releases/latest/download/MarvelChampions-macOS-Install-for-Steam.sh)
  y ejecuta `bash ~/Downloads/MarvelChampions-macOS-Install-for-Steam.sh`.
- **Linux, Steam Deck y Bazzite** (en el modo escritorio de la Deck): descarga
  [MarvelChampions-Linux-Install-for-Steam.tar.gz](https://github.com/quincarter/marvel-champions-digital-game/releases/latest/download/MarvelChampions-Linux-Install-for-Steam.tar.gz),
  descomprímelo y ejecuta `install-for-steam.sh`.

Todos los scripts aceptan `--help`, `--language es` para las cartas en español y `--uninstall` (`-?`,
`-Language es` y `-Uninstall` en Windows). Una vez instalado así, el aviso de actualización de la pantalla de título
tiene un botón **Actualizar** que ejecuta el script por ti, también en el modo juego de una Steam Deck.

## Opciones de inicio en Linux

La app de Linux usa WebKitGTK y define ella misma algunas variables de entorno, solo si no las has definido tú:

| Variable | Qué hace |
| --- | --- |
| `PULSE_LATENCY_MSEC=90` | Un búfer de audio más largo, para que el sonido no chisporrotee con PipeWire. |
| `WEBKIT_DISABLE_DMABUF_RENDERER=1` | Evita texturas de cartas corruptas o en blanco en la Steam Deck y Bazzite. |
| `GDK_BACKEND=x11,wayland` | Usa X11 (XWayland) cuando puede, para que la página no se congele cuando la pantalla se suspende. |

Si el juego parpadea o se dibuja mal, prueba `WEBKIT_DISABLE_COMPOSITING_MODE=1`. En Steam, ponlo en
**Propiedades → Opciones de lanzamiento** del juego como `WEBKIT_DISABLE_COMPOSITING_MODE=1 %command%`.

Si la página deja de responder durante 10 segundos con la ventana activa, la app reinicia el proceso de la página de
WebKit y recarga el juego; tu partida en curso está en **Continuar**. Para informar de un bloqueo, ejecuta el juego
desde una terminal con `G_MESSAGES_DEBUG=all ./MarvelChampions-*-Linux-x64.AppImage 2>&1 | tee ~/mc-log.txt` y
adjunta `mc-log.txt` a la incidencia.

La referencia completa de descargas es [Downloads](https://github.com/quincarter/marvel-champions-digital-game/blob/main/docs/project/downloads.md) (en inglés), en el
repositorio del juego.
