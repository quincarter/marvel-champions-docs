// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLinksValidator from "starlight-links-validator";
import starlightLlmsTxt from "starlight-llms-txt";

const REPO = "https://github.com/quincarter/marvel-champions-docs";

/**
 * A sidebar group in both languages, listing one folder of pages.
 * @param {string} label @param {string} es @param {string} directory
 */
const group = (label, es, directory) => ({ label, translations: { es }, items: [{ autogenerate: { directory } }] });

export default defineConfig({
  site: "https://docs.champions-digital-game.com",
  trailingSlash: "always",
  integrations: [
    starlight({
      title: "Marvel Champions: Digital Edition Docs",
      description:
        "How to install, play, play online, mod and contribute to Marvel Champions: Digital Edition, an unofficial fan-made digital version of Marvel Champions: The Card Game.",
      logo: { src: "./src/assets/logo.png", alt: "Marvel Champions: Digital Edition" },
      favicon: "/favicon.png",
      defaultLocale: "root",
      locales: {
        root: { label: "English", lang: "en" },
        es: { label: "Español", lang: "es" },
      },
      social: [
        { icon: "github", label: "GitHub", href: "https://github.com/quincarter/marvel-champions-digital-game" },
        { icon: "discord", label: "Discord", href: "https://discord.gg/tCy5tqu46j" },
      ],
      editLink: { baseUrl: `${REPO}/edit/main/` },
      lastUpdated: true,
      customCss: [
        "@fontsource/bangers/400.css",
        "@fontsource/public-sans/400.css",
        "@fontsource/public-sans/700.css",
        "./src/styles/theme.css",
      ],
      components: {
        EditLink: "./src/components/EditLink.astro",
        Footer: "./src/components/Footer.astro",
        Search: "./src/components/Search.astro",
      },
      sidebar: [
        group("Getting started", "Primeros pasos", "start"),
        group("Playing", "Jugar", "play"),
        group("Online", "En línea", "online"),
        {
          label: "Cards and heroes",
          translations: { es: "Cartas y héroes" },
          items: [
            { label: "Card search", translations: { es: "Buscar cartas" }, slug: "cards" },
            { ...group("Heroes", "Héroes", "heroes"), collapsed: true },
          ],
        },
        { ...group("Rules Reference", "Referencia de reglas", "rules"), collapsed: true },
        group("Mods", "Mods", "mods"),
        group("How it works", "Cómo funciona", "how-it-works"),
        group("Contributing", "Contribuir", "contribute"),
        {
          label: "Links",
          translations: { es: "Enlaces" },
          items: [
            { label: "Play in your browser", translations: { es: "Jugar en el navegador" }, link: "https://marvel.champions-digital-game.com/", attrs: { target: "_blank" } },
            { label: "Home page", translations: { es: "Página principal" }, link: "https://champions-digital-game.com/" },
            { label: "Releases", translations: { es: "Versiones" }, link: "https://champions-digital-game.com/releases/" },
            { label: "Report a bug", translations: { es: "Informar de un error" }, link: "https://github.com/quincarter/marvel-champions-digital-game/issues/new/choose" },
          ],
        },
      ],
      plugins: [
        starlightLinksValidator({ errorOnLocalLinks: true, exclude: [
            "/llms.txt",
            "/llms-full.txt",
            "/llms-small.txt",
            // The card pages are built from src/pages, which the validator can't see; scripts/card-pages.test.ts
            // checks every link to one instead.
            "/cards/*/",
            "/es/cards/*/",
          ],
        }),
        starlightLlmsTxt({
          projectName: "Marvel Champions: Digital Edition",
          description:
            "An unofficial, fan-made, non-commercial digital version of Marvel Champions: The Card Game (Fantasy Flight Games / Marvel), with a rules-accurate engine, every released product, campaigns, online rooms and community mods. These are its player and contributor docs.",
          details:
            "The game is played at https://marvel.champions-digital-game.com and its source is https://github.com/quincarter/marvel-champions-digital-game (AGPL-3.0-or-later). Rules questions are settled by the official Rules Reference Guide v1.8, then errata, then FFG rulings, never by this site. Spanish versions of every page are under /es/.",
          promote: ["index*", "start/**"],
          exclude: ["es/**"],
        }),
      ],
    }),
  ],
});
