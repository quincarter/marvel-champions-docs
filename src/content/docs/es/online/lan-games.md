---
title: Partidas LAN
description: Juega con amigos en tu propia red, sin internet, sin cuenta y sin contraseña. Qué apps y navegadores pueden crear, encontrar y unirse a una partida LAN, y qué hacer si una sala no aparece.
sidebar:
  order: 2
---

Jugad juntos en una misma red, **sin internet, sin cuenta y sin contraseña**. Un jugador crea la sala desde la app de
escritorio y los demás se unen desde sus dispositivos.

## Qué funciona en cada sitio

| Dónde juegas | Crear | Encuentra partidas sola | Unirse con un enlace |
| --- | --- | --- | --- |
| App de Windows, macOS y Linux | Sí | Sí | Sí |
| App de Android | No | Sí | Sí |
| App de iPhone y iPad | No | No | Sin probar todavía |
| Sitio web en Chrome o Edge | No | No | Sí |
| Sitio web en Firefox o Safari | No | No | No |

- **Las apps no necesitan internet.** El sitio web tiene que cargarse antes, así que un navegador lo necesita para eso.
- **Todos los navegadores del iPhone y del iPad cuentan como Safari**, también Chrome. Bloquean las partidas LAN sin
  preguntarte.
- **Chrome y Edge preguntan** si el sitio puede usar tu red local. Pulsa **Permitir**.
- Todos necesitan la misma versión del juego.

## Crear una partida

1. Abre **Jugar en línea** en la app de Windows, macOS o Linux y pulsa **Crear en esta red**.
2. Si el cortafuegos del ordenador pregunta por **Node.js** o **marvel-champions-node**, permítelo en redes privadas. Si
   no, nadie podrá llegar a tu sala.
3. Prepara la mesa como en cualquier [sala en línea](/es/online/rooms/#crear-una-sala-o-unirte).

La sala funciona en tu ordenador. Si la cierras, o cierras la app, la sala termina para todos, y cada jugador conserva su
copia de la partida como partida en solitario.

## Unirse a una partida

- **En la app de escritorio o de Android:** abre **Jugar en línea**. Las salas de tu red aparecen en **Partidas LAN**; pulsa
  **Unirse**. También sirve escribir el código de la sala.
- **En Chrome o Edge:** abre el enlace que el anfitrión te envía con **Copiar enlace**. En un teléfono Android, escanea el
  **Código QR** del anfitrión.
- **En Android 17 o posterior**, la app pide permiso para usar tu red local. Pulsa **Buscar partidas LAN** y acéptalo.

## Si una sala no aparece

- Comprueba que los dos dispositivos están en la misma red. Una wifi de invitados suele separar los dispositivos.
- En el ordenador del anfitrión, permite `marvel-champions-node` en el cortafuegos para redes privadas: el puerto TCP 8790 y
  el puerto UDP 47624.
- Apaga cualquier VPN, en los dos dispositivos.
- Algunas redes no dejan que los dispositivos se encuentren. Pega el enlace del anfitrión en el campo del código.
- Si pulsaste **Bloquear** en Chrome o Edge, haz clic en el icono que está junto a la dirección y permite ahí la red local.

## ¿Partida LAN o tu propio servidor?

Una partida LAN es para jugar en el mismo sitio, sin preparar nada. Para amigos que están en otro lugar, usa las
[salas en línea](/es/online/rooms/). Para salas que siguen abiertas cuando se cierra la app del anfitrión, o con
contraseña, [ejecuta tu propio servidor de salas](/es/online/self-hosting/).

Cualquiera en tu red puede ver una partida LAN y unirse a ella, así que créala en una red de confianza.
