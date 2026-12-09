---
title: ¿Plantilla, registro o SDK?
description: Qué repositorio de mods usar en cada caso - la plantilla para crear un paquete, el registro para publicarlo y el SDK para herramientas.
sidebar:
  order: 3
---

El proceso de los mods tiene tres piezas. La que necesitas depende de lo que vas a hacer.

- **Crear un héroe, villano, escenario, campaña o regla casera:** [la plantilla](https://github.com/quincarter/marvel-champions-mod-template). «Use this template» te da un repositorio con la estructura de un paquete, un héroe de ejemplo, pruebas, integración continua y un kit de IA. Tu paquete vive en tu propio repositorio, a tu nombre.
- **Publicar un paquete en la Tienda de mods, o actualizarlo:** [el registro](https://github.com/quincarter/marvel-champions-mods). El registro es el único que publica en la tienda. Una pull request que añade o actualiza tu entrada `packs/<id>.yaml` es tu envío; al fusionarla se publica el paquete.
- **Corregir un paquete que no hiciste:** el repositorio del propio paquete. Abre ahí una incidencia o una pull request. Quien lo creó publica una etiqueta nueva y actualiza la entrada del registro.
- **Pedir que se añada el mod de otra persona:** una [Mod request](https://github.com/quincarter/marvel-champions-digital-game/issues/new?template=mod_request.yml) en el repositorio del juego. Incluye el permiso de quien lo creó y un enlace de descarga.
- **Comprobar o construir un paquete con tus propias herramientas:** [el SDK](https://www.npmjs.com/package/@champions-digital-game/mod-sdk), `@champions-digital-game/mod-sdk`. Los mismos `mc-pack validate`, `test` y `build` que ejecuta la integración continua de la plantilla, además de `import-marvelcdb`.

## Cómo encajan

1. Creas tu repositorio a partir de la **plantilla** y escribes el paquete.
2. La integración continua de tu repositorio lo comprueba con el **SDK** en cada push, y una etiqueta `v*` construye el
   paquete y adjunta su zip a una versión.
3. Abres una pull request en el **registro** con esa etiqueta, su commit exacto y tu permiso.
4. La integración continua del registro reconstruye el paquete en ese commit con la versión del SDK que fija tu archivo
   de bloqueo, y lo compara byte a byte con tu zip publicado.
5. Al fusionarla se aprueba, y el registro lo publica en el catálogo de la Tienda de mods, en
   `packs.champions-digital-game.com`.

Algunos paquetes de la comunidad, importados con el permiso de quienes los crearon, se guardan en el propio registro,
como carpetas `packs/<id>/`, en vez de en el repositorio de quien los creó. Se publican igual.

La guía paso a paso es [Crear un paquete](/es/mods/make-a-pack/).
