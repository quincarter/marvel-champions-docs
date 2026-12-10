---
title: Lo que viene en línea
description: El plan para cuentas, tu asiento en otro dispositivo, buscar partida, cambio de anfitrión, servidores propios y en red local, información oculta y campañas en línea.
sidebar:
  order: 2
---

Este es el plan para el juego en línea a diciembre de 2026, en el orden en que se construye. Cada punto enlaza su
incidencia de GitHub (en inglés), donde están los detalles y el avance. Los planes cambian: la incidencia manda.

## Por qué tiene esta forma

- **El servidor no puede ejecutar el juego.** Con el plan gratuito de Cloudflare, el servidor del juego tiene muy poco
  tiempo por petición para una fase de villano, así que el árbitro siempre es el dispositivo de un jugador, y la sala
  solo ordena y reenvía el registro de la partida.
- **Cada asiento tiene el registro completo.** Eso hace fácil que otro jugador pase a ser anfitrión, y también es la
  razón por la que hoy se puede filtrar información oculta.
- **Los asientos pertenecen a dispositivos**, no a personas, hasta que haya cuentas.

## Las fases

| Fase | Qué | Incidencias |
| --- | --- | --- |
| 0 | Mejoras rápidas: preguntar Combinar, Reemplazar o Cancelar antes de la primera sincronización; quitar partidas de Partidas jugadas; listas de salas que se actualizan solas | [#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159), [#1392](https://github.com/quincarter/marvel-champions-digital-game/issues/1392) |
| 1 | **Cuentas opcionales** para la sincronización (Google, Discord, correo, llaves de acceso), junto al código de recuperación | [#1159](https://github.com/quincarter/marvel-champions-digital-game/issues/1159) |
| 2 | **Tu asiento te sigue** a otro dispositivo con la misma cuenta o código de sincronización, o con un código de reclamo | [#886](https://github.com/quincarter/marvel-champions-digital-game/issues/886) |
| 3 | **Buscar partida**: salas públicas con filtros y emparejamiento rápido; hace falta iniciar sesión para publicar una sala, no para verlas ni unirse | [#885](https://github.com/quincarter/marvel-champions-digital-game/issues/885) |
| 4 | **Cambio de anfitrión**: pasar la partida a otro jugador, un coanfitrión con nombre, o una oferta para tomar el relevo cuando el anfitrión desaparece. Avanza a la vez que la fase 1 | [#884](https://github.com/quincarter/marvel-champions-digital-game/issues/884) |
| 5 | **Tu propio servidor de salas**: un servidor portátil con imagen de Docker, una opción de servidor personalizado, partidas en red local alojadas por las apps de escritorio y un anfitrión sin pantalla siempre encendido | Épica [#973](https://github.com/quincarter/marvel-champions-digital-game/issues/973): [#1393](https://github.com/quincarter/marvel-champions-digital-game/issues/1393), [#1394](https://github.com/quincarter/marvel-champions-digital-game/issues/1394), [#1395](https://github.com/quincarter/marvel-champions-digital-game/issues/1395), [#956](https://github.com/quincarter/marvel-champions-digital-game/issues/956), [#1396](https://github.com/quincarter/marvel-champions-digital-game/issues/1396) |
| 6 | **Información oculta** entre equipos de Civil War competitivo: cada asiento ve solo lo que puede ver, totalmente oculto con un anfitrión sin pantalla en un servidor propio | [#924](https://github.com/quincarter/marvel-champions-digital-game/issues/924) |

**Las campañas en línea** ([#1391](https://github.com/quincarter/marvel-champions-digital-game/issues/1391)) se preparan en paralelo: el dispositivo del anfitrión ejecuta la campaña,
cada jugador guarda una copia y cualquier jugador con la copia más reciente puede ser anfitrión al continuar. Su última
fase espera a las cuentas y a que tu asiento te siga.

## Partidas en red local

El plan para tu propio servidor y las partidas en red local está en [Servidor propio y partidas en red local](/es/online/self-hosting/).

Una sala en red local es un servidor de salas que se ejecuta en un ordenador de la misma red. En la primera versión,
las apps de Windows, macOS y Linux alojan y encuentran partidas en red local, Android las encuentra y se une, y las
versiones web e iOS se unen escribiendo la dirección donde la plataforma lo permite.
