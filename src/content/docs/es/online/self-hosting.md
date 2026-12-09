---
title: Servidor propio y partidas en red local
description: Ejecutar tu propio servidor de salas con Docker, conectar el juego a él, partidas en red local sin internet y un anfitrión sin pantalla siempre encendido. Previsto, aún no publicado.
sidebar:
  order: 3
---

:::caution[Previsto]
Nada de esta página está todavía en una versión publicada. Describe el plan de la épica [#973](https://github.com/quincarter/marvel-champions-digital-game/issues/973) (en inglés), y
cada sección enlaza su incidencia. Esta página cambiará a medida que llegue el trabajo.
:::

Hoy todas las salas en línea funcionan en el servidor oficial del juego, en Cloudflare. El plan es que cualquiera pueda
ejecutar ese mismo servidor de salas por su cuenta, en un servidor doméstico, un NAS, una Raspberry Pi o un ordenador
de la misma red wifi.

## El servidor de salas portátil ([#1393](https://github.com/quincarter/marvel-champions-digital-game/issues/1393))

La lógica de salas oficial empaquetada en un solo programa, `@mc/room-server`, que funciona con Node o Bun, guarda sus
datos en SQLite y usa WebSockets simples. Habla el mismo protocolo que el servidor oficial, así que el juego no nota la
diferencia. Aloja muchas salas, limpia las inactivas y tiene puntos de estado y administración (versión, compilación,
número de salas). Rechaza una versión del juego que no coincide, igual que el servidor oficial.

## Ejecutarlo con Docker ([#1394](https://github.com/quincarter/marvel-champions-digital-game/issues/1394))

- Una imagen de Docker para amd64 y arm64 (Raspberry Pi incluida), publicada en el registro de contenedores de GitHub
  con cada versión del juego y etiquetada con esa versión, para que el servidor siempre coincida con el juego.
- Un `docker-compose.yml` con un volumen para los datos y el puerto, para que `docker compose up` te dé un servidor que
  funciona.
- Una guía de instalación: ejecutarlo, ponerlo detrás de un proxy inverso para HTTPS y hacer copia del volumen.

:::note
Quien ejecuta un servidor puede leer los registros de las salas que aloja: las partidas, el chat y los nombres en línea.
:::

## Conectar el juego a tu servidor ([#1395](https://github.com/quincarter/marvel-champions-digital-game/issues/1395))

**Opciones › En línea › Servidor** elige el servidor oficial (por defecto) o una dirección personalizada. El juego
comprueba la dirección antes de guardarla y muestra el nombre, la versión y la compilación del servidor. Crear salas,
unirse, ver partidas y **En vivo** usan entonces ese servidor, y sus salas solo aparecen en él. Un toque vuelve al
servidor oficial, y el modo en solitario y sin conexión nunca dependen de él.

Al principio, los servidores propios no comprobarán cuentas; para pasar tu asiento a otro dispositivo allí se usa un
código de reclamo ([#886](https://github.com/quincarter/marvel-champions-digital-game/issues/886)).

## Partidas en red local ([#956](https://github.com/quincarter/marvel-champions-digital-game/issues/956))

Una sala en red local es ese mismo servidor funcionando dentro de la app de escritorio, en el ordenador del anfitrión,
para que los amigos de la misma red jueguen sin internet.

- Las apps de **Windows, macOS y Linux** alojan partidas en red local y las encuentran solas: una lista de **partidas en
  red local** muestra cada sala de la red, en directo, sin configurar nada.
- **Android** encuentra partidas en red local y se une a ellas.
- **Web e iOS** se unen escribiendo la dirección del anfitrión donde la plataforma lo permite. Los navegadores no pueden
  descubrir dispositivos de la red, y una página web segura no puede abrir una conexión simple a una dirección local,
  así que al principio esto es limitado.
- Los demás se unen desde la lista, con un código o con un código QR.

Si el anfitrión deja una partida en red local, la sala se va con él; al principio cada jugador sigue con su copia como
partida en solitario.

## Un anfitrión sin pantalla siempre encendido ([#1396](https://github.com/quincarter/marvel-champions-digital-game/issues/1396))

En un servidor propio, el propio servidor puede ejecutar el motor de reglas y ser el anfitrión de la sala, así que todos
los jugadores son asientos y la partida sigue aunque el teléfono de alguien se bloquee o se desconecte. La partida pasa
al servidor con el cambio de anfitrión ([#884](https://github.com/quincarter/marvel-champions-digital-game/issues/884)). No puede funcionar en el servidor oficial: el motor no cabe en
el plan gratuito de Cloudflare.

También es lo que permite que Civil War competitivo lo oculte todo a todos, anfitrión incluido ([#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924)).
