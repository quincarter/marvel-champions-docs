---
title: Instalar en Android
description: Instala la app del juego para Android desde su APK en un teléfono o una tableta, conserva tus partidas al actualizar y resuelve los avisos más comunes.
sidebar:
  order: 3
  label: Android
---

El juego no está en Google Play. Cada versión trae una app para Android, un archivo `.apk` que descargas e instalas
tú mismo, lo que Android llama instalar desde un **origen desconocido**. Es gratis, no necesita cuenta y funciona en
teléfonos y tabletas con **Android 7.0 o posterior**.

Si prefieres no hacerlo, el juego también funciona en Chrome: abre
[la web del juego](https://marvel.champions-digital-game.com/) y elige **Añadir a pantalla de inicio** en el menú. Pero
la app merece la pena si juegas sin wifi: juega en solitario sin ninguna conexión
([Jugar sin conexión](/es/start/offline/)).

## Antes de empezar

- **La descarga.** En la
  [última versión](https://github.com/quincarter/marvel-champions-digital-game/releases/latest), la app para Android es
  `MarvelChampions-<versión>-ES-Android.apk` (cartas en inglés: `-EN-`). Ocupa unos 1,3 GB, porque trae todas las
  imágenes de las cartas, la música y el arte, así que usa wifi y deja unos 4 GB libres mientras se instala.
- **Cartas en español o en inglés.** Las dos son la misma app: instalar una encima de la otra cambia las cartas y
  conserva tus partidas.

## Instalar el juego

1. En el teléfono o la tableta, abre la
   [última versión](https://github.com/quincarter/marvel-champions-digital-game/releases/latest) en Chrome (o tu
   navegador de siempre) y toca el archivo `-Android.apk` en **Assets**. Espera a que termine la descarga.
2. Toca la descarga terminada, o ábrela desde **Descargas** en la app **Archivos**.
3. La primera vez, Android dice que tu navegador no puede instalar apps. Toca **Ajustes**, activa **Permitir de esta
   fuente** y vuelve atrás. (Puedes desactivarlo de nuevo cuando el juego esté instalado.)
4. Toca **Instalar**. Con un archivo de este tamaño tarda un minuto o dos.
5. Si **Google Play Protect** dice que no reconoce la app, toca **Más detalles** y luego **Instalar de todas formas**.
   Lo dice de cualquier app que no venga de Google Play.
6. Toca **Abrir**. El juego está en tu pantalla de inicio y en el cajón de aplicaciones como **Marvel Champions**.

Después puedes borrar el `.apk` de Descargas para liberar espacio.

## Actualizar a una versión nueva

Cuando sale una versión nueva, la pantalla de título del juego muestra **Actualización disponible** con un enlace
**Descargar**. Descarga el nuevo `-Android.apk` e instálalo igual: se instala encima del anterior y **conserva tus
partidas**. Todas las versiones van firmadas con la misma clave, y eso es lo que permite a Android actualizarla sin
borrar nada.

No desinstales el juego para actualizarlo: al desinstalarlo se borran sus partidas. Si tienes que hacerlo, guarda
antes una copia con **Datos guardados → Exportar** o con la sincronización
([Partidas guardadas y sincronización](/es/start/saves-and-sync/)).

## Si algo sale mal

- **«No se ha instalado la aplicación» o «Error al analizar el paquete»:** la descarga no terminó. Borra el `.apk` y
  vuelve a descargarlo con wifi.
- **«La aplicación no se ha instalado porque el paquete entra en conflicto con un paquete existente»:** hay instalada
  una app con el mismo nombre firmada con otra clave, como una versión que compilaste tú. Exporta antes tus partidas
  ([Partidas guardadas y sincronización](/es/start/saves-and-sync/)), desinstálala, instala la versión publicada e
  impórtalas.
- **«No hay suficiente espacio»:** la instalación necesita sitio para el `.apk` y para la app ya desempaquetada.
  Libera unos 4 GB y vuelve a intentarlo.
- **No hay botón Instalar, o la opción está en gris:** el dispositivo lo gestiona tu trabajo o tu centro de estudios,
  o tiene un control parental que bloquea los orígenes desconocidos. Juega en Chrome.
- **¿Sigues atascado?** Pregunta en el [Discord de la comunidad](https://discord.gg/tCy5tqu46j) o
  [abre una incidencia](https://github.com/quincarter/marvel-champions-digital-game/issues/new/choose).
