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

Cada versión en la [página de versiones](https://github.com/quincarter/marvel-champions-digital-game/releases/latest) tiene instaladores, uno por sistema para
inglés y español. Los nombres de archivo empiezan por `MarvelChampions-<versión>-`.

| Sistema | Archivo |
| --- | --- |
| Windows 11 | `-Windows-x64-Setup.exe` (por usuario, sin permisos de administrador) o `-Windows-x64-AllUsers.msi` |
| macOS | `-macOS-AppleSilicon-arm64.dmg` o `-macOS-Intel-x64.dmg` |
| Linux | `.AppImage`, `.deb` o `.rpm` (x64) |
| Android | `-Android.apk` ([Instalar en Android](/es/start/android/)) |
| iPhone y iPad | `-iOS-unsigned.ipa`, con instalación manual ([Instalar en iPhone y iPad](/es/start/ios/)) |

Los instaladores solo llevan el juego, así que son pequeños: de unos 75 a 120 MB. El `.AppImage` de Linux ocupa unos
260 MB, porque trae su propio WebKit. Las imágenes de las cartas, la música y el arte se descargan la primera vez que
abres la app.

Cada versión también incluye copias `-EN-` y `-ES-` de cada instalador. Están ahí para que las versiones hasta la
v1.9.0 encuentren su actualización; no las necesitas. Hasta la v1.9.0 había un instalador por idioma, de unos 1,3 a
1,6 GB cada uno, con todo dentro.

### Primer inicio

La primera vez que se abre, la app te pide el idioma, inglés o español. Luego muestra lo que hay que descargar, cada
parte con su tamaño y el espacio libre que queda en el dispositivo:

| Parte | Tamaño |
| --- | --- |
| Cartas en tu idioma | unos 450 MB en inglés, unos 520 MB en español |
| Música (opcional) | unos 700 MB |
| Arte de héroes, escenarios y cómics (opcional) | unos 230 MB |

En total son unos 1,4 GB, así que usa wifi y deja unos 3 GB libres para las descargas. Elige **Descargar** y luego
**Jugar ya** para empezar antes de que termine: las cartas se descargan primero, y una barra fina muestra el progreso
mientras el resto sigue en segundo plano. En Android, la app pregunta antes de usar datos móviles y ofrece **Esperar al
wifi**.

Más adelante, **Opciones → Más → Contenido descargado** descarga o quita cada parte, y puede repetir el primer inicio.

Con las descargas hechas, las apps juegan en solitario sin ninguna conexión a internet, también en modo avión. Incluso
sin nada descargado, el modo en solitario sigue funcionando: las cartas muestran sus marcos sencillos generados y no
hay música. Consulta [Jugar sin conexión](/es/start/offline/).

### Actualizaciones

Las apps de escritorio, Android e iOS buscan una versión más reciente al arrancar y muestran un aviso de actualización
en la pantalla de título. Las apps de escritorio se actualizan solas desde ese aviso. Una actualización es pequeña,
solo el instalador nuevo, y conserva todo lo que descargaste.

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

Todos los scripts aceptan `--help` y `--uninstall` (`-?` y `-Uninstall` en Windows). El juego te pide el idioma la
primera vez que se abre; `--language es` (`-Language es` en Windows) solo sirve para las versiones hasta la v1.9.0,
que tenían un instalador por idioma. Una vez instalado así, el aviso de actualización de la pantalla de título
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
