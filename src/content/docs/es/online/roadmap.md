---
title: Lo que viene en línea
description: Lo que el juego en línea ya tiene, lo que llega en la próxima versión, y el plan para un anfitrión siempre encendido, información oculta y llaves de acceso.
sidebar:
  order: 4
---

Este es el plan para el juego en línea a diciembre de 2026, después de la v1.10.0. Cada punto enlaza su incidencia de
GitHub (en inglés), donde están los detalles y el avance. Los planes cambian: la incidencia manda.

## Ya en el juego

### Añadido en la v1.10.0

- **[Un servidor de salas sin Docker](/es/online/self-hosting/#sin-docker)**: una descarga para Windows, macOS y Linux. Las
  apps de escritorio y Android [lo encuentran solas](/es/online/self-hosting/#en-tu-red-de-casa) en tu red de casa
  ([#1454](https://github.com/quincarter/marvel-champions-digital-game/issues/1454)).
- **Más en el panel de administración del servidor**: más administradores, un mensaje de bienvenida, qué mods pueden usar
  las salas y un aviso cuando sale una versión nueva ([#1454](https://github.com/quincarter/marvel-champions-digital-game/issues/1454)).
- **Tu héroe de campaña te sigue**: con la sincronización activada, recuperas tu héroe en cualquiera de tus dispositivos
  cuando se vuelve a abrir una campaña en línea ([#1481](https://github.com/quincarter/marvel-champions-digital-game/issues/1481)).
- **La sincronización lleva más cosas**: la mayoría de las opciones y tu lista de mods te siguen entre dispositivos. Si
  inicias sesión en un dispositivo que ya tiene partidas, el juego pregunta antes de mezclarlas ([#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159)).

### Añadido en la v1.9.0

- **[Buscar partida](/es/online/rooms/#buscar-partida)**: busca y filtra en **En vivo**, o pulsa **Partida rápida** para conseguir asiento en una sala abierta
  que encaje. Para publicar una sala en el servidor oficial hace falta una cuenta; para ver las salas y unirse, no
  ([#885](https://github.com/quincarter/marvel-champions-digital-game/issues/885), [#1598](https://github.com/quincarter/marvel-champions-digital-game/issues/1598), [#1599](https://github.com/quincarter/marvel-champions-digital-game/issues/1599)).
- **[Sacar a alguien de tu sala](/es/online/rooms/#sacar-a-alguien-de-tu-sala)**, y no dejarle volver si así lo quieres ([#1598](https://github.com/quincarter/marvel-champions-digital-game/issues/1598)).

### Añadido en la v1.8.0

- **[Partidas LAN](/es/online/lan-games/)**: las apps de escritorio crean una sala en tu propia red, sin internet
  ([#956](https://github.com/quincarter/marvel-champions-digital-game/issues/956)).
- **[Cuentas](/es/start/saves-and-sync/#cuentas) en todas las apps**: inicia sesión también en Windows, macOS, Linux,
  Android e iOS ([#1482](https://github.com/quincarter/marvel-champions-digital-game/issues/1482)).
- **[¿Todos a punto?](/es/online/rooms/#todos-a-punto)**: el anfitrión pregunta si todos están listos ([#1490](https://github.com/quincarter/marvel-champions-digital-game/issues/1490)).
- **Tu servidor, tus reglas**: quién puede entrar, nombres y contraseñas de las salas, límites para las salas nuevas, y tu
  propio logotipo y fondo ([#1454](https://github.com/quincarter/marvel-champions-digital-game/issues/1454)).

### Añadido en la v1.7.0

- **[Cuentas opcionales](/es/start/saves-and-sync/#cuentas)** para la sincronización en la nube, junto a los códigos de
  recuperación ([#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159)).
- **[La partida sigue cuando el anfitrión se va](/es/online/rooms/#cuando-el-anfitrión-se-va)** ([#884](https://github.com/quincarter/marvel-champions-digital-game/issues/884)).
- **[Tu asiento pasa a otro dispositivo](/es/online/rooms/#pasar-a-otro-dispositivo)** en plena partida ([#886](https://github.com/quincarter/marvel-champions-digital-game/issues/886)).
- **[Campañas en línea](/es/play/campaigns/#campañas-en-línea)** ([#1391](https://github.com/quincarter/marvel-champions-digital-game/issues/1391)).
- **[Tu propio servidor de salas](/es/online/self-hosting/)** con Docker y un panel de administración, y enlaces que llevan a
  tus amigos hasta él ([#1393](https://github.com/quincarter/marvel-champions-digital-game/issues/1393), [#1394](https://github.com/quincarter/marvel-champions-digital-game/issues/1394), [#1395](https://github.com/quincarter/marvel-champions-digital-game/issues/1395), [#1454](https://github.com/quincarter/marvel-champions-digital-game/issues/1454), [#1456](https://github.com/quincarter/marvel-champions-digital-game/issues/1456)).
- **En vivo** se actualiza sola ([#1392](https://github.com/quincarter/marvel-champions-digital-game/issues/1392)) y la sala de espera muestra el ping de cada jugador ([#1419](https://github.com/quincarter/marvel-champions-digital-game/issues/1419)).

## En la próxima versión

Esto ya está terminado y previsto para la v1.11.0:

- **Salas guardadas y copias de seguridad** en el panel de administración del servidor: copia las salas cada día o cuando
  quieras, y restáuralas en el mismo servidor o en otro ([#1454](https://github.com/quincarter/marvel-champions-digital-game/issues/1454)).
- **Más en la página Cuenta** ([#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159)):
  - Exportar tus datos, o importar un archivo de guardado a tu cuenta.
  - Añadir y quitar formas de iniciar sesión, y ver cuánto espacio en la nube ocupan tus datos.
  - Mover partidas a otra cuenta, para dos personas cuyos datos se mezclaron en una sola.

## Qué está previsto

Nada de esto está todavía en el juego ni tiene fecha.

| Qué | Incidencia |
| --- | --- |
| **Un anfitrión siempre encendido**: tu propio servidor ejecuta la partida, así que no depende del dispositivo de nadie | [#1396](https://github.com/quincarter/marvel-champions-digital-game/issues/1396) |
| **Información oculta** entre equipos de Civil War competitivo: cada asiento recibe solo lo que puede ver | [#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924) |
| **Llaves de acceso**: inicia sesión en tu cuenta con Face ID, Touch ID, Windows Hello o una llave de seguridad | [#1627](https://github.com/quincarter/marvel-champions-digital-game/issues/1627) |

El anfitrión siempre encendido parte del servidor de salas que ya puedes ejecutar tú mismo. Su plan está en
[Tu propio servidor de salas](/es/online/self-hosting/#un-anfitrión-siempre-encendido-previsto).

## Por qué tiene esta forma

- **El servidor oficial no puede ejecutar el juego.** Con el plan gratuito de Cloudflare tiene muy poco tiempo por
  petición para una fase de villano, así que el árbitro siempre es el dispositivo de un jugador, y la sala solo ordena y
  reenvía el registro de la partida.
- **Cada asiento tiene el registro completo.** Eso hace fácil que otro jugador pase a ser anfitrión, y también es la
  razón por la que hoy se puede filtrar información oculta.
- **Una sala no sabe quién eres.** Cuando tu asiento pasa a otro dispositivo, la sala solo sabe que es el mismo jugador,
  nunca una cuenta ni un código de recuperación.
