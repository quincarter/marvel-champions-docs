---
title: Arquitectura
description: Cómo está hecho el juego - el motor de reglas sin interfaz, el DSL de habilidades, el cliente con Phaser y Lit, los workers, las partidas guardadas, las salas en línea y los servidores.
sidebar:
  order: 1
---

El juego se construye **empezando por el motor de reglas**: un motor determinista y sin interfaz lo decide todo, y el
cliente solo muestra su estado y envía las órdenes del jugador. El código está en
[quincarter/marvel-champions-digital-game](https://github.com/quincarter/marvel-champions-digital-game), un monorepositorio de TypeScript (pnpm workspaces, modo estricto).

## Los paquetes

Las dependencias van siempre en el sentido `client → cards → engine → content`. El motor nunca importa nada de las
cartas ni del cliente.

| Paquete | Qué hace |
| --- | --- |
| `@mc/content` | Esquemas tipados de las cartas, los datos normalizados de cada pack, los mazos de inicio y los scripts que obtienen el texto y las estadísticas de las cartas de MarvelCDB. Guarda referencias a las ilustraciones, no imágenes. |
| `@mc/engine` | El motor de reglas: estado de la partida, el bucle de fases, la secuencia de interrupciones y respuestas, las palabras clave, la fase de villano, la legalidad de los mazos, las acciones legales y un registro de órdenes que se puede reproducir. Sin dibujo y sin E/S. |
| `@mc/cards` | El DSL de habilidades que convierte el texto impreso de las cartas en definiciones de habilidades como datos que el motor ejecuta, con un módulo por héroe, aspecto y conjunto de encuentro, además de los constructores de escenarios y campañas. |
| `@mc/client` | El juego en sí: una mesa con Phaser 4 y páginas con Lit, construido con Vite y empaquetado con Tauri (escritorio) y Capacitor (Android, iOS). |
| `@mc/ui` | Componentes web de Lit solo de presentación y los tokens de diseño. Sin estado de partida. |
| `@mc/mod-sdk` | El esquema de los paquetes, el DSL y la herramienta `mc-pack` para los paquetes de la comunidad, publicado en npm. |
| `@mc/sync-worker` | El Worker de Cloudflare: sincronización entre dispositivos, cuentas, repeticiones compartidas, estadísticas globales y salas en vivo. |
| `@mc/room-server` | Las mismas salas en vivo en un solo proceso de Node con SQLite, para [tu propio servidor](/es/online/self-hosting/). Se publica como imagen de Docker y como descargas para Windows, macOS y Linux. |

## El motor

- **Determinista.** Una partida se reproduce a partir de su semilla y su registro de órdenes. Eso hace posibles las
  repeticiones, Deshacer, ver partidas y el juego en línea: cada dispositivo con el registro reconstruye la misma partida.
- **Datos simples.** El estado de la partida se puede serializar, así que se guarda en el dispositivo y viaja por la
  red sin cambios.
- **Las habilidades de las cartas también son datos.** Cientos de cartas con texto único se escriben en un pequeño DSL,
  no como código suelto, así que los sets nuevos no cambian la forma del motor. El motor nunca nombra una carta concreta.

## El cliente

El cliente son dos capas en una misma página, las dos vistas del estado del motor, nunca una autoridad sobre él:

- **Phaser 4** (con rexUI) dibuja la mesa, las cartas superpuestas y todo lo animado.
- Los componentes web de **Lit** dibujan las pantallas con mucho texto (título, opciones, mazos, preparación, salas y
  la sala de espera, Partidas jugadas, la Tienda de mods, estadísticas, Extras y las pantallas de campaña) como páginas
  con ruta sobre el lienzo. Mientras hay una página abierta, el bucle de Phaser duerme.
- Los **Web Workers** ejecutan todo lo que no dibuja: el propio motor de reglas, la búsqueda, las estadísticas, las
  repeticiones, el horneado de imágenes, la carga de paquetes y las conexiones de sala y de asiento.
- **Las partidas guardadas** se guardan en el dispositivo, en IndexedDB. Consulta
  [Partidas guardadas y sincronización](/es/start/saves-and-sync/).

## Salas en línea

El juego en línea es opcional: el modo en solitario nunca abre una conexión.

- **El dispositivo del anfitrión** ejecuta el único motor con autoridad. Envía el registro de su partida a una sala en
  el servidor.
- **La sala** es un Durable Object de Cloudflare, uno por sala, que ordena y reenvía el registro, la sala de espera,
  los asientos y el chat. Un código de 6 caracteres encuentra la sala.
- **Los espectadores** reproducen el registro en vivo en el visor de repeticiones.
- **Los invitados con asiento** proponen jugadas sobre la mesa que vieron. El motor del anfitrión juzga cada propuesta,
  y el resultado llega a todos por el registro.
- **El Multijugador épico** une varias mesas, cada una con su anfitrión y su registro, mediante un coordinador. **Civil
  War competitivo** ejecuta dos equipos en un solo motor.

El diseño completo es [Live game rooms](https://github.com/quincarter/marvel-champions-digital-game/blob/main/docs/live-game-rooms.md) (en inglés). Cuando el
anfitrión se va, el dispositivo de otro jugador toma el relevo desde el mismo registro ([Host migration](https://github.com/quincarter/marvel-champions-digital-game/blob/main/docs/host-migration.md), en
inglés). Lo que viene está en
[Lo que viene en línea](/es/online/roadmap/).

## Dónde se ejecuta

| Dirección | Qué |
| --- | --- |
| [champions-digital-game.com](https://champions-digital-game.com/) | La página principal y los informes de versión |
| [marvel.champions-digital-game.com](https://marvel.champions-digital-game.com/) | El juego en el navegador |
| `packs.champions-digital-game.com` | El catálogo de la Tienda de mods y las descargas de paquetes (Cloudflare R2) |
| [docs.champions-digital-game.com](https://docs.champions-digital-game.com/) | Esta documentación |

Todo se ejecuta en Cloudflare. Las pull requests del juego tienen una versión de prueba en Netlify.

## Los otros repositorios

| Repositorio | Qué contiene |
| --- | --- |
| [marvel-champions-content](https://github.com/quincarter/marvel-champions-content) | Las cartas escaneadas (en inglés y en español), la música y las ilustraciones, en zips en sus versiones, fuera de git por su tamaño. |
| [marvel-champions-mod-template](https://github.com/quincarter/marvel-champions-mod-template) | La plantilla con la que se crea el repositorio de un paquete. |
| [marvel-champions-mods](https://github.com/quincarter/marvel-champions-mods) | El registro de la Tienda de mods: una entrada por paquete aprobado. |
| [marvel-champions-docs](https://github.com/quincarter/marvel-champions-docs) | Este sitio. |

## Ejecutarlo en local

Necesitas Node.js 24 o posterior y pnpm 11.24 o posterior; [mise](https://mise.jdx.dev/) instala los dos a partir del
`mise.toml` del repositorio.

```bash
git clone https://github.com/quincarter/marvel-champions-digital-game.git
cd marvel-champions-digital-game
pnpm install
pnpm assets:fetch    # cartas, música e ilustraciones (unos 2 GB, una vez por equipo)
pnpm dev
```

Después abre `http://localhost:5173`. Para las salas en línea, ejecuta también el Worker de sincronización con
`pnpm dev:sync`. Las pruebas, la suite de extremo a extremo y el proceso de publicación están en
[CONTRIBUTING.md](https://github.com/quincarter/marvel-champions-digital-game/blob/main/CONTRIBUTING.md) (en inglés).
