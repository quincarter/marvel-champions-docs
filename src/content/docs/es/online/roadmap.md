---
title: Lo que viene en línea
description: Lo que el juego en línea ganó en la v1.7.0, y el plan para buscar partida, partidas en red local, un anfitrión siempre encendido e información oculta.
sidebar:
  order: 2
---

Este es el plan para el juego en línea a diciembre de 2026. Cada punto enlaza su incidencia de GitHub (en inglés), donde
están los detalles y el avance. Los planes cambian: la incidencia manda.

## En el juego desde la v1.7.0

- **[Cuentas opcionales](/es/start/saves-and-sync/#cuentas)** para la sincronización en la nube, junto a los códigos de
  recuperación ([#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159)).
- **[La partida sigue cuando el anfitrión se va](/es/online/rooms/#cuando-el-anfitrión-se-va)** ([#884](https://github.com/quincarter/marvel-champions-digital-game/issues/884)).
- **[Tu asiento pasa a otro dispositivo](/es/online/rooms/#pasar-a-otro-dispositivo)** en plena partida ([#886](https://github.com/quincarter/marvel-champions-digital-game/issues/886)).
- **[Campañas en línea](/es/play/campaigns/#campañas-en-línea)** ([#1391](https://github.com/quincarter/marvel-champions-digital-game/issues/1391)).
- **[Tu propio servidor de salas](/es/online/self-hosting/)** con Docker y un panel de administración, y enlaces que llevan a
  tus amigos hasta él
  ([#1393](https://github.com/quincarter/marvel-champions-digital-game/issues/1393), [#1394](https://github.com/quincarter/marvel-champions-digital-game/issues/1394), [#1395](https://github.com/quincarter/marvel-champions-digital-game/issues/1395),
  [#1454](https://github.com/quincarter/marvel-champions-digital-game/issues/1454), [#1456](https://github.com/quincarter/marvel-champions-digital-game/issues/1456)).
- **En vivo** se actualiza sola ([#1392](https://github.com/quincarter/marvel-champions-digital-game/issues/1392)) y la sala de espera muestra el ping de cada jugador ([#1419](https://github.com/quincarter/marvel-champions-digital-game/issues/1419)).

## Por qué tiene esta forma

- **El servidor no puede ejecutar el juego.** Con el plan gratuito de Cloudflare, el servidor del juego tiene muy poco
  tiempo por petición para una fase de villano, así que el árbitro siempre es el dispositivo de un jugador, y la sala
  solo ordena y reenvía el registro de la partida.
- **Cada asiento tiene el registro completo.** Eso hace fácil que otro jugador pase a ser anfitrión, y también es la
  razón por la que hoy se puede filtrar información oculta.
- **Una sala no sabe quién eres.** Cuando tu asiento pasa a otro dispositivo, la sala solo sabe que es el mismo jugador,
  nunca una cuenta ni un código de recuperación.

## Qué está previsto

| Qué | Incidencia |
| --- | --- |
| **Iniciar sesión desde las apps**: cuentas en escritorio, Android e iOS, y llaves de acceso | [#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159) |
| **Buscar partida**: salas públicas con filtros y emparejamiento rápido; hace falta iniciar sesión para publicar una sala, no para verlas ni unirse | [#885](https://github.com/quincarter/marvel-champions-digital-game/issues/885) |
| **Partidas en red local**: las apps de escritorio alojan una sala en tu propia red, sin internet | [#956](https://github.com/quincarter/marvel-champions-digital-game/issues/956) |
| **Un anfitrión siempre encendido**: tu propio servidor ejecuta la partida, así que no depende del dispositivo de nadie | [#1396](https://github.com/quincarter/marvel-champions-digital-game/issues/1396) |
| **Información oculta** entre equipos de Civil War competitivo: cada asiento recibe solo lo que puede ver | [#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924) |

Las partidas en red local y el anfitrión siempre encendido parten del servidor de salas que ya puedes ejecutar tú mismo.
Sus planes están en [Tu propio servidor de salas](/es/online/self-hosting/#partidas-en-red-local-previsto).
