---
title: Crear un paquete
description: Cómo se crea un paquete de la comunidad con la plantilla y el SDK, se envía al registro, se revisa y se publica.
sidebar:
  order: 2
---

Un paquete se crea en tu propio repositorio de GitHub, a partir de una plantilla, y se publica a través del registro
de la Tienda de mods.

1. **Empieza con la plantilla.** Usa
   [marvel-champions-mod-template](https://github.com/quincarter/marvel-champions-mod-template) para crear tu repositorio. Trae un héroe de
   ejemplo, pruebas y un kit de IA (habilidades y agentes) que ayuda a escribir cartas. Un paquete contiene
   `pack.json`, sus cartas, habilidades, escenarios, mazos, ilustraciones, `CREDITS.md` y `PERMISSION.md`.
2. **Escribe las cartas.** Los datos de las cartas son JSON, y las habilidades se escriben con el mismo lenguaje de
   habilidades (DSL) que usa el juego base, así que el motor de reglas las ejecuta como cualquier otra carta.
3. **Compruébalo.** La integración continua de tu repositorio ejecuta `mc-pack validate` y `mc-pack test` en cada
   push. Ejecútalos en local con el SDK,
   [@champions-digital-game/mod-sdk](https://www.npmjs.com/package/@champions-digital-game/mod-sdk).
4. **Publica una versión.** Al subir una etiqueta `v*` se ejecuta `mc-pack build` y el zip del paquete se adjunta a
   una versión.
5. **Envíalo.** Abre una pull request en el registro,
   [marvel-champions-mods](https://github.com/quincarter/marvel-champions-mods), que añada tu entrada `packs/<id>.yaml`: tu repositorio, la
   etiqueta, el commit exacto y tu permiso. La integración continua del registro reconstruye el paquete en ese commit y
   lo compara byte a byte con tu zip publicado.
6. **Revisión y publicación.** Al fusionar la pull request se aprueba el paquete, y aparece en la Tienda de mods.

Para actualizar un paquete, publica una etiqueta nueva y sube la versión de tu entrada en el registro. Una versión
publicada nunca se sobrescribe.

El diseño completo, el esquema de `pack.json` y el proceso de revisión están en
[Custom content packs](https://github.com/quincarter/marvel-champions-digital-game/blob/main/docs/custom-content-packs.md) (en inglés), y la
herramienta de línea de comandos se describe en el
[README del SDK](https://github.com/quincarter/marvel-champions-digital-game/blob/main/packages/mod-sdk/README.md).
