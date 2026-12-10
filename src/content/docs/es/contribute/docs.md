---
title: Corregir o añadir una página
description: Cómo corregir un error de este sitio, sugerir un cambio sin editar o escribir una página nueva, en inglés y en español.
sidebar:
  order: 1
---

Cualquiera puede mejorar esta documentación. Cada cambio pasa por una pull request en
[quincarter/marvel-champions-docs](https://github.com/quincarter/marvel-champions-docs), así que se revisa antes de publicarse.

## Avísanos de un error

Al final de cada página, **Informar de un error en esta página** abre un formulario corto de GitHub con la página ya
indicada. Di qué está mal y, si lo sabes, qué debería decir. Necesitas una cuenta de GitHub; si no tienes, coméntalo en
el [Discord](https://discord.gg/tCy5tqu46j).

## Corrígelo tú

1. Al final de la página, elige **Editar página**. GitHub abre el Markdown de la página en su editor y, si hace falta,
   crea una copia del repositorio para ti (un fork).
2. Haz tu cambio y elige **Commit changes** y luego **Propose changes**.
3. Abre la pull request. Sus comprobaciones construyen el sitio y revisan cada enlace. Un responsable la revisa y la
   fusiona, y el sitio se actualiza.

## Escribir una página nueva

Las páginas son archivos Markdown en `src/content/docs/`: la página en inglés en `<sección>/<página>.md` y su copia
en español en `es/<sección>/<página>.md`. La barra lateral muestra las páginas de cada carpeta según su
`sidebar.order`. Para ejecutar el sitio en local:

```bash
git clone https://github.com/quincarter/marvel-champions-docs.git
cd marvel-champions-docs
pnpm install
pnpm dev
```

Las normas de redacción están en [CONTRIBUTING.md](https://github.com/quincarter/marvel-champions-docs/blob/main/CONTRIBUTING.md).

## Los dos idiomas

Cada página tiene una copia en inglés y otra en español. Si solo puedes escribir una, no pasa nada: dilo en la pull
request y la otra se añade antes de fusionarla. Una página que aún no tiene copia en español muestra la página en
inglés bajo `/es/` con un aviso.
