/**
 * The Settings reference (play/settings.md and es/play/settings.md), built from the game's own words at its latest
 * release: every title, description and option label is the app text the game ships (`packages/client/src/i18n/en.ts`
 * and `es.ts`), and every default is the game's own (`defaultSettings()` in `packages/client/src/settings.ts`). What
 * the game can't say for itself (which devices show a row, what a door opens) is written here, in both languages.
 *
 * `CATALOG` follows the in-game Settings screen: its tabs and sections (`view/settings-sections.ts`), in draw order. A
 * row whose words the release doesn't have yet (a setting added on main since) is left out until the release ships it.
 * `uncataloged` lists the Settings screen's rows this catalog doesn't describe, so a new setting is noticed.
 */

export type Lang = "en" | "es";
export interface L {
  readonly en: string;
  readonly es: string;
}
/** A message key from the game's app text, or words written here in both languages. */
export type Words = string | L;
export type Messages = Readonly<Record<string, string>>;

export interface Option {
  readonly value: string;
  readonly label: Words;
  /** What the option does, where the game says it on the option itself. */
  readonly detail?: Words;
}

export interface Row {
  /** The row's id on the Settings screen (`SettingsItemId`). */
  readonly id: string;
  /** switch: on or off. choice: one of `options`. page: opens another screen. action: does something once. */
  readonly kind: "switch" | "choice" | "page" | "action";
  readonly title: Words;
  readonly detail?: Words;
  /** Fills the `{name}` placeholders in the title and detail. */
  readonly vars?: Readonly<Record<string, Words>>;
  readonly options?: readonly Option[];
  /** The `Settings` field whose `defaultSettings()` value is the default. */
  readonly field?: string;
  /** The default where no field says it: an option's value, a switch's "on"/"off", or words. */
  readonly default?: string | L;
  /** Which devices show the row, when not every one does. */
  readonly where?: L;
  /** More than the game's own description says: a message key, or words (which may hold Markdown links). */
  readonly note?: Words;
  /** Where on this site to read more. */
  readonly link?: L;
}

export interface Section {
  readonly id: string;
  /** The section's heading key, or none where the tab has only this section and doesn't repeat its name. */
  readonly title?: Words;
  readonly intro?: L;
  readonly rows: readonly Row[];
}

export interface Tab {
  readonly id: string;
  readonly label: Words;
  readonly intro?: L;
  readonly sections: readonly Section[];
}

const both = (en: string, es: string): L => ({ en, es });
const opts = (...list: [string, Words, Words?][]): Option[] =>
  list.map(([value, label, detail]) => (detail === undefined ? { value, label } : { value, label, detail }));
const plain = (values: readonly string[]): Option[] => values.map((value) => ({ value, label: both(value, value) }));
const OFF = "settings.optionOff";
const ON = "settings.optionOn";
const OFF_ON_PHONES = both("On, but Off on a phone.", "Sí, pero No en un teléfono.");

// Where a row shows, when not everywhere.
const W = {
  desktopApp: both("The desktop app (Windows, macOS and Linux).", "La app de escritorio (Windows, macOS y Linux)."),
  window: both(
    "The desktop app (Windows, macOS and Linux), the one build that can change its own window.",
    "La app de escritorio (Windows, macOS y Linux), la única versión que puede cambiar su propia ventana.",
  ),
  windowsApp: both("The Windows desktop app.", "La app de escritorio de Windows."),
  mouse: both("Desktop, with a mouse. Phones and tablets use long press instead.", "Escritorio, con ratón. Los teléfonos y tabletas usan la pulsación larga."),
  newTables: both("The Playmat and Face-off tables.", "Las mesas Tapete y Cara a cara."),
  phone: both("Phones.", "Teléfonos."),
  touch: both("Touch screens: phones, tablets and touch laptops.", "Pantallas táctiles: teléfonos, tabletas y portátiles táctiles."),
  web: both(
    "The browser version, which carries the card pictures in both languages. Each app build carries its own language's.",
    "La versión del navegador, que lleva las imágenes de las cartas en los dos idiomas. Cada app lleva las de su idioma.",
  ),
  steamDeck: both("The desktop app on SteamOS or Bazzite (a Steam Deck or another handheld).", "La app de escritorio en SteamOS o Bazzite (una Steam Deck u otra portátil)."),
  android: both(
    "The Android app, which can tell when the phone is in power saving mode.",
    "La app de Android, que sabe cuándo el teléfono está en modo de ahorro de energía.",
  ),
  couch: both(
    "Screens big enough to draw everything larger, such as a TV or a large monitor.",
    "Pantallas lo bastante grandes para dibujarlo todo más grande, como una tele o un monitor grande.",
  ),
  hiDensity: both(
    "Screens with more than one pixel per point (most phones, tablets and laptops). A 1x screen has nothing below Native to offer.",
    "Pantallas con más de un píxel por punto (la mayoría de teléfonos, tabletas y portátiles). Una pantalla 1x no tiene nada por debajo de Nativa.",
  ),
  controls: both(
    "Everywhere except the phone apps, which show it once a controller is connected.",
    "En todas partes salvo en las apps de teléfono, que lo muestran cuando hay un mando conectado.",
  ),
  steamScript: both("A game installed with the Install for Steam script.", "Un juego instalado con el script de instalación para Steam."),
  steamAdd: both(
    "The desktop app, when Steam is installed and the game isn't in its library yet.",
    "La app de escritorio, cuando Steam está instalado y el juego aún no está en su biblioteca.",
  ),
  houseRules: both("One row for each house rule an installed pack brings.", "Una fila por cada regla de la casa que trae un paquete instalado."),
  notGuest: both(
    "Hidden while you're a seated guest in someone else's online room.",
    "Oculto mientras estás sentado como invitado en la sala en línea de otra persona.",
  ),
} as const;

export const CATALOG: readonly Tab[] = [
  {
    id: "gameplay",
    label: "settings.tab.gameplay",
    sections: [
      {
        id: "gameplay",
        title: "settings.section.gameplay",
        rows: [
          { id: "confirm-end-turn", kind: "switch", title: "settings.confirmEndTurn.title", detail: "settings.confirmEndTurn.detail", field: "confirmBeforeEndTurn" },
          { id: "not-offered-notices", kind: "switch", title: "settings.notOffered.title", detail: "settings.notOffered.detail", field: "notOfferedNotices" },
          { id: "loss-callouts", kind: "switch", title: "settings.lossCallouts.title", detail: "settings.lossCallouts.detail", field: "lossCallouts" },
          {
            id: "same-name-conflict",
            kind: "switch",
            title: "settings.sameName.title",
            detail: "settings.sameName.detail",
            field: "sameNameHeroAllyConflict",
            note: both(
              "This is the printed rule. Turning it off is a house rule for new games.",
              "Es la regla impresa. Desactivarla es una regla de la casa para partidas nuevas.",
            ),
          },
          {
            id: "deck-signature",
            kind: "choice",
            title: "settings.signature.title",
            detail: "settings.signature.detail",
            field: "deckSignatureCards",
            options: opts(["free", "settings.signature.free"], ["standard", "settings.signature.standard"], ["hidden", "settings.signature.hidden"]),
            link: both("/play/decks/", "/es/play/decks/"),
          },
          { id: "deck-copy-limits", kind: "switch", title: "settings.copyLimits.title", detail: "settings.copyLimits.detail", field: "deckCopyLimits" },
          {
            id: "deck-list-on-open",
            kind: "choice",
            title: "settings.deckListOnOpen.title",
            detail: "settings.deckListOnOpen.detail",
            field: "deckListOnOpen",
            options: opts(
              ["all", "settings.deckListOnOpen.all"],
              ["precon", "settings.deckListOnOpen.precon"],
              ["build", "settings.deckListOnOpen.build"],
              ["community", "settings.deckListOnOpen.community"],
              ["last", "settings.deckListOnOpen.last"],
            ),
            note: both("Precons is offered only while Show preconstructed decks is on.", "Precons solo se ofrece mientras Mostrar mazos preconstruidos está activado."),
          },
          { id: "show-precon-decks", kind: "switch", title: "settings.showPrecons.title", detail: "settings.showPrecons.detail", field: "showPreconDecks" },
          {
            id: "random-hero-from",
            kind: "choice",
            title: "settings.randomHeroFrom.title",
            detail: "settings.randomHeroFrom.detail",
            field: "randomHeroFrom",
            options: opts(["any", "settings.randomHeroFrom.any"], ["precon", "settings.randomHeroFrom.precon"], ["built", "settings.randomHeroFrom.built"]),
          },
          { id: "extra-modular-sets", kind: "switch", title: "settings.extraModular.title", detail: "settings.extraModular.detail", field: "allowExtraModularSets" },
        ],
      },
      {
        id: "cards-left",
        title: "settings.section.cardsLeft",
        rows: [
          { id: "deck-counts-hero", kind: "switch", title: "settings.deckCountsHero.title", detail: "settings.deckCountsHero.detail", field: "deckCountsHero" },
          { id: "deck-counts-encounter", kind: "switch", title: "settings.deckCountsEncounter.title", detail: "settings.deckCountsEncounter.detail", field: "deckCountsEncounter" },
          { id: "deck-boost-average", kind: "switch", title: "settings.boostAverage.title", detail: "settings.boostAverage.detail", field: "deckBoostAverage" },
        ],
      },
      {
        id: "villain",
        title: "settings.section.villain",
        intro: both(
          "How the villain phase plays out on screen. None of these change what happens in the game, only how you watch it.",
          "Cómo se ve la fase de villano en pantalla. Ninguna de estas opciones cambia lo que pasa en la partida, solo cómo la ves.",
        ),
        rows: [
          {
            id: "villain-auto",
            kind: "choice",
            title: "settings.villainAuto.title",
            detail: "settings.villainAuto.detail",
            field: "villainAutoAdvance",
            options: opts(
              ["off", OFF, "settings.villainAuto.offDetail"],
              ["afterPause", "settings.villainAuto.afterPause", "settings.villainAuto.afterPauseDetail"],
              ["on", ON, "settings.villainAuto.onDetail"],
            ),
          },
          { id: "villain-hold", kind: "switch", title: "settings.villainHold.title", detail: "settings.villainHold.detail", field: "holdEncounterCards" },
          {
            id: "villain-spotlight",
            kind: "choice",
            title: "settings.villainSpotlight.title",
            detail: "settings.villainSpotlight.detail",
            field: "boostSpotlight",
            options: opts(
              ["off", OFF, "settings.villainSpotlight.offDetail"],
              ["click", "settings.villainSpotlight.click", "settings.villainSpotlight.clickDetail"],
              ["auto", "settings.villainSpotlight.auto", "settings.villainSpotlight.autoDetail"],
            ),
          },
          {
            id: "villain-spotlight-time",
            kind: "choice",
            title: "settings.spotlightTime.title",
            detail: "settings.spotlightTime.detail",
            field: "boostSpotlightTime",
            options: plain(["1.5s", "2s", "2.5s", "3s", "4s", "5s"]),
            where: both("Shown while Spotlight boost cards is on Auto.", "Se muestra mientras Destacar cartas de Aumento está en Auto."),
          },
          { id: "villain-flip", kind: "switch", title: "settings.villainFlip.title", detail: "settings.villainFlip.detail", field: "flipEncounterCards" },
          {
            id: "villain-flip-speed",
            kind: "choice",
            title: "settings.flipSpeed.title",
            detail: "settings.flipSpeed.detail",
            field: "flipEncounterSpeed",
            options: opts(["slow", "settings.slow", "settings.flipSpeed.slowDetail"], ["normal", "settings.normal"], ["off", OFF, "settings.flipSpeed.offDetail"]),
          },
          {
            id: "villain-speed",
            kind: "choice",
            title: "settings.beatSpeed.title",
            detail: "settings.beatSpeed.detail",
            field: "villainBeatSpeed",
            options: opts(["slow", "settings.slow", "settings.beatSpeed.slowDetail"], ["normal", "settings.normal"], ["fast", "settings.fast", "settings.beatSpeed.fastDetail"]),
          },
          {
            id: "villain-recap-view",
            kind: "choice",
            title: "settings.recapView.title",
            detail: "settings.recapView.detail",
            field: "villainRecapView",
            options: opts(["grid", "villainRecap.view.grid", "settings.recapView.gridDetail"], ["list", "villainRecap.view.list", "settings.recapView.listDetail"]),
            where: W.newTables,
            link: both("/play/table-layouts/#villain-phase-recap", "/es/play/table-layouts/#resumen-de-la-fase-del-villano"),
          },
          { id: "villain-dock", kind: "switch", title: "settings.villainDock.title", detail: "settings.villainDock.detail", field: "villainDockTable" },
          { id: "villain-peril", kind: "switch", title: "settings.villainPeril.title", detail: "settings.villainPeril.detail", field: "perilHidesHands" },
        ],
      },
    ],
  },
  {
    id: "cards",
    label: "settings.tab.cards",
    sections: [
      {
        id: "cards",
        rows: [
          {
            id: "card-size",
            kind: "choice",
            title: "settings.cardSize.title",
            detail: "settings.cardSize.detail",
            field: "cardSize",
            options: opts(["standard", "settings.cardSize.standard"], ["same", "settings.cardSize.same"], ["large", "settings.large"], ["xlarge", "settings.cardSize.xlarge"]),
          },
          { id: "large-schemes", kind: "switch", title: "settings.largeSchemes.title", detail: "settings.largeSchemes.detail", field: "largeSchemes" },
          { id: "scheme-stack", kind: "switch", title: "settings.schemeStack.title", detail: "settings.schemeStack.detail", field: "schemeStack" },
          {
            id: "scheme-fan-background",
            kind: "choice",
            title: "settings.fanBackground.title",
            detail: "settings.fanBackground.detail",
            field: "schemeFanBackground",
            options: opts(["0", "settings.fanBackground.none"], ["25", both("25%", "25 %")], ["50", both("50%", "50 %")], ["75", both("75%", "75 %")], ["100", "settings.fanBackground.solid"]),
          },
          {
            id: "threat-meter-style",
            kind: "choice",
            title: "settings.threatMeterStyle.title",
            detail: "settings.threatMeterStyle.detail",
            field: "threatMeterStyle",
            options: opts(
              ["box", "settings.threatMeterStyle.box"],
              ["tall", "settings.threatMeterStyle.tall"],
              ["beside", "settings.threatMeterStyle.beside"],
              ["outline", "settings.threatMeterStyle.outline"],
            ),
          },
          {
            id: "play-area-order",
            kind: "choice",
            title: "settings.playAreaOrder.title",
            detail: "settings.playAreaOrder.detail",
            field: "playAreaOrder",
            options: opts(
              ["played", "settings.playAreaOrder.played"],
              ["type", "settings.playAreaOrder.type"],
              ["cost", "settings.playAreaOrder.cost"],
              ["name", "settings.playAreaOrder.name"],
            ),
          },
          { id: "play-area-hint", kind: "switch", title: "settings.playAreaHint.title", detail: "settings.playAreaHint.detail", field: "playAreaHint" },
          {
            id: "drag-from-hand",
            kind: "switch",
            title: "settings.dragFromHand.title",
            detail: "settings.dragFromHand.detail",
            default: OFF_ON_PHONES,
            link: both("/play/table-layouts/#drag-to-attack-thwart-and-play", "/es/play/table-layouts/#arrastrar-para-atacar-intervenir-y-jugar"),
          },
          {
            id: "drag-to-target",
            kind: "switch",
            title: "settings.dragToTarget.title",
            detail: "settings.dragToTarget.detail",
            vars: { tables: both("Playmat and Face-off", "Tapete y Cara a cara") },
            default: OFF_ON_PHONES,
            link: both("/play/table-layouts/#drag-to-attack-thwart-and-play", "/es/play/table-layouts/#arrastrar-para-atacar-intervenir-y-jugar"),
          },
          {
            id: "hero-art",
            kind: "choice",
            title: "settings.heroArt.title",
            detail: "settings.heroArt.detail",
            field: "heroArt",
            options: opts(["game", "seats.heroArt.game"], ["card", "seats.heroArt.card"], ["promo", "seats.heroArt.promo"]),
            note: both("Promo art is offered once you've earned a hero's promo card.", "Arte promocional se ofrece cuando has ganado la carta promocional de un héroe."),
          },
          {
            id: "card-language",
            kind: "choice",
            title: "settings.cardLanguage.title",
            detail: "settings.cardLanguage.detail",
            options: opts(["en", both("English", "English")], ["es", both("Español", "Español")]),
            default: both("Your browser's language: Español for Spanish, English otherwise.", "El idioma de tu navegador: Español si es español, English si no."),
            where: W.web,
          },
          {
            id: "card-hover",
            kind: "choice",
            title: "settings.cardHover.title",
            detail: "settings.cardHover.detail",
            field: "cardHoverScale",
            options: opts(["off", OFF], ["1.5x", both("1.5×", "1,5×")], ["2x", both("2×", "2×")], ["2.5x", both("2.5×", "2,5×")], ["3x", both("3×", "3×")], ["4x", both("4×", "4×")]),
            where: W.mouse,
          },
          {
            id: "inspect-card",
            kind: "choice",
            title: "settings.inspectCard.title",
            detail: "settings.inspectCard.detail",
            field: "inspectCard",
            options: opts(["large", "settings.inspectCard.large"], ["sideBySide", "settings.inspectCard.sideBySide"]),
            where: W.phone,
          },
          {
            id: "long-press-card",
            kind: "choice",
            title: "settings.longPressCard.title",
            detail: "settings.longPressCard.detail",
            field: "longPressCard",
            options: opts(["inspect", "settings.longPressCard.inspect"], ["peek", "settings.longPressCard.peek"]),
            where: W.touch,
          },
          { id: "hover-hero", kind: "switch", title: "settings.hoverHero.title", detail: "settings.hoverHero.detail", field: "hoverHeroCard" },
          { id: "hover-villain", kind: "switch", title: "settings.hoverVillain.title", detail: "settings.hoverVillain.detail", field: "hoverVillainCard" },
          { id: "large-card-text", kind: "switch", title: "settings.largeCardText.title", detail: "settings.largeCardText.detail", field: "largeCardText" },
        ],
      },
    ],
  },
  {
    id: "display",
    label: "settings.tab.display",
    sections: [
      {
        id: "table-view",
        title: "tableView.title",
        rows: [
          {
            id: "table-layout",
            kind: "choice",
            title: "tableView.layout",
            detail: "tableView.detail",
            options: opts(["classic", both("Classic", "Clásica")], ["playmat", both("Playmat", "Tapete")], ["face-off", both("Face-off", "Cara a cara")]),
            default: "classic",
            note: "tableView.classicOnly",
            link: both("/play/table-layouts/", "/es/play/table-layouts/"),
          },
          {
            id: "table-density",
            kind: "choice",
            title: "settings.tableDensity.title",
            detail: "settings.tableDensity.detail",
            field: "tableDensity",
            options: opts(["desktop", "settings.tableDensity.desktop"], ["tablet", "settings.tableDensity.tablet"]),
            note: both("It changes nothing on the Classic table.", "No cambia nada en la mesa Clásica."),
          },
          {
            id: "minion-layout",
            kind: "choice",
            title: "tableView.minions",
            detail: "tableView.minions.detail",
            field: "minionLayout",
            options: opts(["auto", "tableView.minions.auto"], ["stack", "tableView.minions.stack"], ["row", "tableView.minions.row"], ["grid", "tableView.minions.grid"]),
            where: W.newTables,
          },
          {
            id: "form-picker",
            kind: "choice",
            title: "tableView.forms",
            detail: "tableView.forms.detail",
            field: "formPicker",
            options: opts(["panels", "tableView.forms.panels"], ["cards", "tableView.forms.cards"], ["buttons", "tableView.forms.buttons"]),
            where: W.newTables,
          },
          { id: "card-labels", kind: "switch", title: "settings.cardLabels.title", detail: "settings.cardLabels.detail", field: "cardLabels" },
        ],
      },
      {
        id: "window",
        title: "settings.section.window",
        intro: W.window,
        rows: [
          {
            id: "display-mode",
            kind: "choice",
            title: "settings.displayMode.title",
            detail: "settings.displayMode.detail",
            field: "displayMode",
            options: opts(["windowed", "settings.displayMode.windowed"], ["borderless", "settings.displayMode.borderless"], ["fullscreen", "settings.displayMode.fullscreen"]),
            note: both("On a Steam Deck the game starts in Fullscreen.", "En una Steam Deck el juego empieza en Pantalla completa."),
          },
          {
            id: "resolution",
            kind: "choice",
            title: "settings.resolution.title",
            detail: "settings.resolution.detailScaled",
            field: "resolution",
            options: [{ value: "native", label: "settings.native" }],
            note: both(
              "The list offers Native and the common sizes that fit your screen; pick one and press Apply. In Fullscreen the screen itself switches to that resolution until you leave Fullscreen, switch apps or quit. In a window it's the window's size.",
              "La lista ofrece Nativa y los tamaños habituales que caben en tu pantalla; elige uno y pulsa Aplicar. En Pantalla completa, la propia pantalla cambia a esa resolución hasta que salgas de Pantalla completa, cambies de aplicación o salgas del juego. En ventana es el tamaño de la ventana.",
            ),
          },
          {
            id: "steam-deck",
            kind: "action",
            title: both("Steam Deck", "Steam Deck"),
            detail: "settings.steamDeck.detail",
            where: W.steamDeck,
            note: both("Press Use to put the window back the way a Deck starts.", "Pulsa Usar para dejar la ventana como empieza una Deck."),
          },
        ],
      },
      {
        id: "screen",
        title: "settings.section.screen",
        rows: [
          {
            id: "render-scale",
            kind: "choice",
            title: "settings.renderScale.title",
            detail: "settings.renderScale.detailScaled",
            vars: { size: both("a lower resolution", "una resolución más baja") },
            field: "renderScale",
            options: opts(["native", "settings.native"], ["2x", both("2x", "2x")], ["1.5x", both("1.5x", "1,5x")], ["1x", both("1x", "1x")]),
            default: both(
              "Native, or what the game recommends for your device's hardware (the row names its recommendation).",
              "Nativa, o lo que el juego recomienda para el hardware de tu dispositivo (la fila nombra su recomendación).",
            ),
            where: W.hiDensity,
            note: both("Lower is lighter on the GPU, memory and battery.", "Más baja exige menos a la GPU, la memoria y la batería."),
          },
          {
            id: "frame-rate",
            kind: "choice",
            title: "settings.frameRate.title",
            detail: "settings.frameRate.detailScreen",
            vars: { rate: both("", "") },
            field: "frameRate",
            options: opts(["screen", "settings.frameRate.screen"], ["60", both("60 fps", "60 fps")], ["30", both("30 fps", "30 fps")]),
            default: both(
              "Screen, or what the game recommends for your device's hardware. 30 fps while Lighter play in power saving applies.",
              "Pantalla, o lo que el juego recomienda para el hardware de tu dispositivo. 30 fps mientras se aplica Juego más ligero en ahorro de energía.",
            ),
            note: both("60 fps is offered only on screens faster than 60 Hz.", "60 fps solo se ofrece en pantallas de más de 60 Hz."),
          },
        ],
      },
      {
        id: "motion",
        title: "settings.section.motion",
        rows: [
          {
            id: "couch-mode",
            kind: "choice",
            title: "settings.couchMode.title",
            detail: "settings.couchMode.detail",
            field: "couchMode",
            options: [{ value: "off", label: OFF }, ...plain(["125%", "150%", "175%", "200%", "250%", "300%"])],
            where: W.couch,
            note: both("Only the sizes that still fit your screen are offered.", "Solo se ofrecen los tamaños que siguen cabiendo en tu pantalla."),
          },
          {
            id: "power-saving",
            kind: "switch",
            title: "settings.powerSaving.title",
            detail: "settings.powerSaving.detail",
            vars: { fps: both("30", "30") },
            field: "powerSavingAdjust",
            where: W.android,
          },
          { id: "dark-mode", kind: "switch", title: "settings.darkMode.title", detail: "settings.darkMode.detail", field: "darkMode" },
          {
            id: "reduced-motion",
            kind: "switch",
            title: "settings.reducedMotion.title",
            detail: "settings.reducedMotion.detail",
            field: "reducedMotion",
            default: both("On if your device asks for reduced motion, otherwise Off.", "Sí si tu dispositivo pide movimiento reducido; si no, No."),
          },
          {
            id: "token-motion",
            kind: "choice",
            title: "settings.tokenMotion.title",
            detail: "settings.tokenMotion.detail",
            field: "firstPlayerTokenMotion",
            options: opts(
              ["toss", "settings.tokenMotion.toss"],
              ["slide", "settings.tokenMotion.slide"],
              ["bounce", "settings.tokenMotion.bounce"],
              ["spin", "settings.tokenMotion.spin"],
              ["instant", "settings.tokenMotion.instant"],
            ),
            note: both("With Reduced motion on, the token is always placed without moving.", "Con Movimiento reducido activado, la ficha siempre se coloca sin moverse."),
          },
          {
            id: "sharper-text",
            kind: "switch",
            title: "settings.sharperText.title",
            detail: "settings.sharperText.detail",
            default: "on",
          },
          { id: "faded-campaign-art", kind: "switch", title: "settings.fadedArt.title", detail: "settings.fadedArt.detail", field: "fadedCampaignArt" },
          {
            id: "fade-color",
            kind: "choice",
            title: "settings.fadeColor.title",
            detail: "settings.fadeColor.detail",
            field: "campaignFadeColor",
            options: opts(
              ["grey", "settings.fadeColor.grey"],
              ["blue", "settings.fadeColor.blue"],
              ["red", "settings.fadeColor.red"],
              ["purple", "settings.fadeColor.purple"],
              ["green", "settings.fadeColor.green"],
            ),
          },
        ],
      },
    ],
  },
  {
    id: "sound",
    label: "settings.tab.sound",
    intro: both(
      "On a phone the Settings tabs have room for five, so Sound sits at the bottom of Display instead of a tab of its own.",
      "En un teléfono las pestañas de Opciones solo caben cinco, así que Sonido va al final de Pantalla en lugar de tener su propia pestaña.",
    ),
    sections: [
      {
        id: "sound",
        rows: [
          { id: "sound", kind: "switch", title: "settings.sound.title", detail: "settings.sound.detail", field: "sound" },
          {
            id: "game-volume",
            kind: "choice",
            title: "settings.gameVolume.title",
            detail: "settings.gameVolume.detail",
            options: volumeOptions(),
            default: "100",
            where: W.windowsApp,
          },
          {
            id: "music-volume",
            kind: "choice",
            title: "settings.musicVolume.title",
            detail: "settings.musicVolume.detail",
            options: volumeOptions(),
            default: "100",
            note: both("A device's own volume moves the music and the effects together.", "El volumen del propio dispositivo mueve la música y los efectos a la vez."),
          },
          {
            id: "effects-volume",
            kind: "choice",
            title: "settings.effectsVolume.title",
            detail: "settings.effectsVolume.detail",
            options: volumeOptions(),
            default: "100",
            note: both("Picking a level plays a sample at it.", "Al elegir un nivel suena un ejemplo a ese volumen."),
          },
          { id: "music-shuffle", kind: "switch", title: "settings.musicShuffle.title", detail: "settings.musicShuffle.detail", field: "musicShuffle" },
        ],
      },
    ],
  },
  {
    id: "guide",
    label: "settings.tab.guide",
    intro: both(
      "How much the game teaches while you play ([guided mode](/play/modes/#guided-mode)).",
      "Cuánto te enseña el juego mientras juegas ([modo guiado](/es/play/modes/#la-guía)).",
    ),
    sections: [
      {
        id: "guide",
        rows: [
          {
            id: "guide-level",
            kind: "choice",
            title: "settings.guide.level",
            options: opts(
              ["full", "settings.guide.full", "settings.guide.fullDetail"],
              ["hints", "settings.guide.hints", "settings.guide.hintsDetail"],
              ["off", "settings.guide.off", "settings.guide.offDetail"],
            ),
            default: "full",
            note: both("Your first game asks which you'd like.", "Tu primera partida te pregunta cuál prefieres."),
          },
          {
            id: "play-tutorial",
            kind: "page",
            title: "settings.guide.playTutorial",
            detail: "settings.guide.tutorialDetail",
            note: both("Once you've finished it, the row reads Replay the tutorial.", "Cuando lo terminas, la fila dice Repetir el tutorial."),
          },
          { id: "aspect-lessons", kind: "page", title: "settings.guide.aspectLessons", detail: "settings.guide.aspectLessonsDetail" },
          { id: "schemeFinish", kind: "switch", title: "settings.warning.schemeFinish.title", detail: "settings.warning.schemeFinish.detail", default: "on" },
          { id: "lethal", kind: "switch", title: "settings.warning.lethal.title", detail: "settings.warning.lethal.detail", default: "on" },
          { id: "schemeClose", kind: "switch", title: "settings.warning.schemeClose.title", detail: "settings.warning.schemeClose.detail", default: "on" },
          { id: "flipDanger", kind: "switch", title: "settings.warning.flipDanger.title", detail: "settings.warning.flipDanger.detail", default: "on" },
          { id: "wastedPay", kind: "switch", title: "settings.warning.wastedPay.title", detail: "settings.warning.wastedPay.detail", default: "on" },
        ],
      },
    ],
  },
  {
    id: "more",
    label: "settings.tab.more",
    sections: [
      {
        id: "more",
        title: "settings.section.more",
        rows: [
          {
            id: "unlocks",
            kind: "page",
            title: "settings.unlocks.title",
            detail: both(
              "Your champion points, which waves are open and what unlocks next. Unlock everything, free picks and print-and-play live here too.",
              "Tus puntos de campeón, qué ciclos están abiertos y qué se desbloquea después. Aquí también están Desbloquear todo, la elección libre y Print and Play.",
            ),
            link: both("/play/campaigns/#scenarios-unlock-one-by-one", "/es/play/campaigns/#los-escenarios-se-desbloquean-uno-a-uno"),
          },
          { id: "stats", kind: "page", title: "settings.stats.title", detail: "settings.stats.detail", link: both("/play/modes/#your-games", "/es/play/modes/#tus-partidas") },
          { id: "save-data", kind: "page", title: "settings.saveData.title", detail: "settings.saveData.detail", link: both("/start/saves-and-sync/", "/es/start/saves-and-sync/") },
          {
            id: "controls",
            kind: "page",
            title: "settings.controls.title",
            detail: "settings.controls.detail",
            where: W.controls,
            note: both("Its own settings are listed [below](#controls).", "Sus propias opciones están [más abajo](#controles)."),
            link: both("/play/controls/", "/es/play/controls/"),
          },
          { id: "discord-presence", kind: "switch", title: "settings.discord.title", detail: "settings.discord.detail", field: "discordPresence", where: W.desktopApp },
          { id: "live-watch", kind: "switch", title: "live.setting.title", detail: "live.setting.detail", field: "liveWatch", link: both("/online/rooms/", "/es/online/rooms/") },
          {
            id: "online-name",
            kind: "action",
            title: "online.nameSetting",
            detail: "online.nameSettingDetail",
            default: both("No name until you set one.", "Ningún nombre hasta que pongas uno."),
            link: both("/online/rooms/", "/es/online/rooms/"),
          },
          {
            id: "room-server",
            kind: "action",
            title: "online.roomServerSetting",
            detail: "online.roomServerSettingDetail",
            default: both("Official.", "Oficial."),
            link: both("/online/self-hosting/", "/es/online/self-hosting/"),
          },
          { id: "steam-install", kind: "action", title: "settings.steamInstall.title", detail: "settings.steamInstall.detail", where: W.steamScript },
          { id: "steam-add", kind: "action", title: "steamAdd.row.title", detail: "steamAdd.row.detail", where: W.steamAdd },
          { id: "rules", kind: "page", title: "settings.rules.title", detail: "settings.rules.detail", link: both("/rules/", "/rules/") },
        ],
      },
      {
        id: "achievements",
        title: "settings.section.achievements",
        rows: [
          {
            id: "achievement-popup-time",
            kind: "choice",
            title: "settings.popupTime.title",
            detail: "settings.popupTime.detail",
            field: "achievementPopupTime",
            options: opts(["off", OFF], ["3s", both("3 s", "3 s")], ["5s", both("5 s", "5 s")], ["8s", both("8 s", "8 s")], ["10s", both("10 s", "10 s")]),
            note: "settings.popupTime.detailOff",
          },
          {
            id: "achievement-popup-place",
            kind: "choice",
            title: "settings.popupPlace.title",
            detail: "settings.popupPlace.detail",
            field: "achievementPopupPlace",
            options: opts(["titleBar", "settings.popupPlace.titleBar"], ["top", "settings.top"], ["middle", "settings.popupPlace.middle"], ["bottom", "settings.bottom"]),
          },
          {
            id: "achievement-popup-size",
            kind: "choice",
            title: "settings.popupSize.title",
            detail: "settings.popupSize.detail",
            field: "achievementPopupSize",
            options: opts(["small", "settings.popupSize.small"], ["medium", "settings.popupSize.medium"], ["large", "settings.large"]),
          },
        ],
      },
      {
        id: "custom",
        title: "settings.section.custom",
        intro: both(
          "For heroes, scenarios and house rules you install from the [Mod Store](/mods/mod-store/).",
          "Para los héroes, escenarios y reglas de la casa que instalas desde la [Tienda de mods](/es/mods/mod-store/).",
        ),
        rows: [
          {
            id: "custom-placement",
            kind: "choice",
            title: "settings.customPlacement.title",
            detail: "settings.customPlacement.detail",
            field: "customPlacement",
            options: opts(["top", "settings.top"], ["bottom", "settings.bottom"], ["mixed", "settings.customPlacement.mixed"]),
          },
          {
            id: "house-rule-default",
            kind: "switch",
            title: "settings.houseRulesDefault.row",
            vars: { name: both("A house rule", "Una regla de la casa"), description: both("", "") },
            detail: "settings.houseRulesDefault.rowDetail",
            default: "off",
            where: W.houseRules,
          },
          { id: "custom-unlocked", kind: "switch", title: "settings.customUnlocked.title", detail: "settings.customUnlocked.detail", field: "customUnlocked" },
        ],
      },
      {
        id: "cheats",
        title: "settings.section.cheats",
        intro: both(
          "Everything that can stop a game counting toward your stats, achievements and champion points is here, off by default. Each asks before it turns on. See [adjusted games](/play/modes/#adjusted-games).",
          "Aquí está todo lo que puede hacer que una partida deje de contar para tus estadísticas, logros y puntos de campeón, desactivado por defecto. Cada opción pregunta antes de activarse. Consulta [partidas ajustadas](/es/play/modes/#partidas-ajustadas).",
        ),
        rows: [
          {
            id: "undo-past-turn",
            kind: "choice",
            title: "settings.undoPastTurn.title",
            detail: "settings.undoPastTurn.detail",
            field: "undoPastTurn",
            options: opts(["allow", "settings.undoPastTurn.allow"], ["warn", "settings.undoPastTurn.warn"], ["off", OFF]),
            where: W.notGuest,
          },
          { id: "manual-adjust", kind: "switch", title: "settings.manualAdjust.title", detail: "settings.manualAdjust.detail", field: "allowManualAdjust", where: W.notGuest },
        ],
      },
      {
        id: "earned",
        title: "settings.section.earned",
        intro: both(
          "Cosmetic extras you earn by playing. Each is listed before you earn it, dimmed, saying how to earn it; once earned it's a switch. Unlock everything opens them too.",
          "Extras cosméticos que ganas jugando. Cada uno aparece antes de ganarlo, atenuado, diciendo cómo conseguirlo; una vez ganado es un interruptor. Desbloquear todo también los abre.",
        ),
        rows: [
          {
            id: "ultron-drone-art",
            kind: "switch",
            title: "settings.earned.ultron-drone-art.title",
            detail: "settings.earned.ultron-drone-art.detail",
            field: "ultronDroneArt",
            note: "settings.earned.ultron-drone-art.howToEarn",
          },
          {
            id: "promo-art",
            kind: "switch",
            title: "settings.earned.promo-art.title",
            detail: "settings.earned.promo-art.detail",
            field: "promoArtOn",
            note: "settings.earned.promo-art.howToEarn",
          },
        ],
      },
    ],
  },
  {
    id: "controls",
    label: "settings.controls.title",
    intro: both(
      "More ▸ Controls opens its own screen: your controller's buttons, the keyboard shortcuts and these settings. See [Controls](/play/controls/) for the buttons and keys themselves.",
      "Más ▸ Controles abre su propia pantalla: los botones de tu mando, los atajos de teclado y estas opciones. Consulta [Controles](/es/play/controls/) para los botones y las teclas.",
    ),
    sections: [
      {
        id: "controls",
        rows: [
          {
            id: "pad-family",
            kind: "choice",
            title: "controls.labels.title",
            detail: "controls.labels.detail",
            field: "padGlyphFamily",
            options: opts(["auto", "controls.auto"], ["xbox", both("Xbox", "Xbox")], ["playstation", both("PlayStation", "PlayStation")], ["nintendo", both("Switch", "Switch")]),
          },
          { id: "nintendo", kind: "switch", title: "controls.nintendo.title", detail: "controls.nintendo.detail", field: "nintendoLayout", note: "controls.nintendo.steam" },
          { id: "hints", kind: "switch", title: "controls.hints.title", detail: "controls.hints.detail", field: "inputGlyphs" },
          {
            id: "glyph-source",
            kind: "choice",
            title: "controls.source.title",
            detail: "controls.source.detail",
            field: "glyphSource",
            options: opts(["auto", "controls.auto"], ["pad", "controls.source.pad"], ["keyboard", "controls.source.keyboard"]),
          },
          {
            id: "hint-size",
            kind: "choice",
            title: "controls.hintSize.title",
            detail: "controls.hintSize.detail",
            default: both("130%, on a slider in steps of 5.", "130 %, con un control deslizante en pasos de 5."),
          },
          {
            id: "keyboard-hand",
            kind: "choice",
            title: "controls.hand.title",
            detail: "controls.hand.detail",
            field: "keyboardHand",
            options: opts(["left", "controls.hand.left"], ["right", "controls.hand.right"]),
          },
        ],
      },
    ],
  },
];

function volumeOptions(): Option[] {
  return [{ value: "0", label: OFF }, ...["25", "50", "75", "100"].map((v) => ({ value: v, label: both(`${v}%`, `${v} %`) }))];
}

// Rows the Settings screen draws under another id than the catalog's, or that aren't settings of their own.
const SCREEN_ID: Readonly<Record<string, string>> = { "house-rule-default": "house-rule-default:${string}" };

/**
 * The ids the Settings screen can draw (`SettingsItemId` in `view/settings-sections.ts`, with the row, Guide warning and
 * earned item unions it is built from), read from their source.
 */
export function screenItemIds(sectionsSource: string, rowsSource: string, guideSource: string, earnedSource: string): Set<string> {
  const ids = new Set<string>();
  const union = (source: string, name: string) => {
    const match = source.match(new RegExp(`export type ${name} =([\\s\\S]*?);`));
    for (const m of match?.[1].matchAll(/"([^"]+)"|`([^`]+)`/g) ?? []) ids.add(m[1] ?? m[2]);
  };
  union(sectionsSource, "SettingsItemId");
  union(rowsSource, "SettingsRowId");
  union(rowsSource, "GuideSettingsRowId");
  union(guideSource, "SilencedWarningKey");
  union(earnedSource, "EarnedItemId");
  return ids;
}

/** The Settings screen's rows that `CATALOG` doesn't describe. */
export function uncataloged(screenIds: Set<string>): string[] {
  const known = new Set(CATALOG.flatMap((tab) => tab.sections.flatMap((s) => s.rows.map((r) => SCREEN_ID[r.id] ?? r.id))));
  return [...screenIds].filter((id) => !known.has(id)).sort();
}

// ---------- rendering ----------

const T = {
  en: {
    title: "Settings",
    description: "Every setting in the game, what it does, its options and its default, grouped like the in-game Settings screen.",
    intro: [
      "Open **Settings** from the title screen, or from **Pause** during a game. The search box at the top finds any setting, rule or unlock by name or by what it does, in English or Spanish.",
      "Settings are grouped into tabs, and the sections below follow them in the same order. Some rows show only on the devices they apply to; each says where. Your settings are saved on the device, and travel with your [save data and sync](/start/saves-and-sync/).",
    ],
    generated: "This page is generated from the game's own app text and defaults at its latest release, so the names and descriptions match what the game shows. To fix a mistake on it, report it.",
    source: (ref: string, commit: string) =>
      commit ? `Source: the game's [${ref || commit.slice(0, 9)}](https://github.com/quincarter/marvel-champions-digital-game/tree/${commit}) settings.` : "",
    options: "Options",
    default: "Default",
    where: "Shown on",
    more: "More",
    opens: "Opens a screen of its own.",
    action: "A button; it changes nothing until you press it.",
  },
  es: {
    title: "Opciones",
    description: "Todas las opciones del juego, qué hacen, sus valores y su valor por defecto, agrupadas como en la pantalla Opciones del juego.",
    intro: [
      "Abre **Opciones** desde la pantalla de título, o desde **Pausa** durante una partida. El cuadro de búsqueda de arriba encuentra cualquier opción, regla o desbloqueo por su nombre o por lo que hace, en español o en inglés.",
      "Las opciones están agrupadas en pestañas, y las secciones de abajo las siguen en el mismo orden. Algunas filas solo aparecen en los dispositivos a los que se aplican; cada una dice dónde. Tus opciones se guardan en el dispositivo y viajan con tus [datos guardados y la sincronización](/es/start/saves-and-sync/).",
    ],
    generated: "Esta página se genera con los textos y los valores por defecto del propio juego en su última versión, así que los nombres y las descripciones coinciden con lo que muestra el juego. Para corregir un error, infórmalo.",
    source: (ref: string, commit: string) =>
      commit ? `Fuente: las opciones del juego en [${ref || commit.slice(0, 9)}](https://github.com/quincarter/marvel-champions-digital-game/tree/${commit}).` : "",
    options: "Valores",
    default: "Por defecto",
    where: "Aparece en",
    more: "Más",
    opens: "Abre una pantalla propia.",
    action: "Un botón; no cambia nada hasta que lo pulsas.",
  },
} as const;

export interface PageInput {
  readonly messages: Readonly<Record<Lang, Messages>>;
  /** `defaultSettings()` from the game. */
  readonly defaults: Readonly<Record<string, unknown>>;
  readonly source: { readonly ref: string; readonly commit: string };
}

/** The words in one language, or undefined when they are a message key the release doesn't have. */
export function wordsOf(words: Words, lang: Lang, messages: Messages, vars?: Readonly<Record<string, Words>>): string | undefined {
  const text = typeof words === "string" ? messages[words] : words[lang];
  if (text === undefined) return undefined;
  return text
    .replace(/\{(\w+)\}/g, (whole, name: string) => {
    const value = vars?.[name];
    return value === undefined ? whole : (wordsOf(value, lang, messages) ?? whole);
  })
    .trim();
}

/** Whether every message key a row names is in the release's app text. */
export function shipped(row: Row, messages: Messages): boolean {
  const keys: string[] = [];
  const add = (w: Words | undefined) => {
    if (typeof w === "string") keys.push(w);
  };
  add(row.title);
  add(row.detail);
  add(row.note);
  for (const o of row.options ?? []) {
    add(o.label);
    add(o.detail);
  }
  return keys.every((k) => k in messages);
}

function defaultOf(row: Row, lang: Lang, input: PageInput): string | undefined {
  const m = input.messages[lang];
  if (row.default !== undefined && typeof row.default !== "string") return row.default[lang];
  const value = row.default ?? (row.field === undefined ? undefined : input.defaults[row.field]);
  if (value === undefined) return undefined;
  if (typeof value === "boolean" || ((value === "on" || value === "off") && row.kind === "switch")) {
    const on = value === true || value === "on";
    return wordsOf(on ? ON : OFF, lang, m);
  }
  const option = row.options?.find((o) => o.value === String(value));
  if (!option) throw new Error(`The default ${JSON.stringify(value)} of ${row.id} is not one of its options.`);
  return wordsOf(option.label, lang, m);
}

/** Markdown-safe: the game's text has no Markdown, but a stray `*`, `_` or `<` must not turn into markup. */
const md = (s: string) => s.replace(/([\\*_<>[\]`])/g, "\\$1");

function rowBlock(row: Row, lang: Lang, input: PageInput, depth: string): string[] {
  const m = input.messages[lang];
  const t = T[lang];
  const title = wordsOf(row.title, lang, m, row.vars)!;
  const out = [`${depth} ${md(title)}`, ""];
  const detail = row.detail === undefined ? undefined : wordsOf(row.detail, lang, m, row.vars);
  if (detail) out.push(md(detail), "");
  if (row.note !== undefined) {
    const note = wordsOf(row.note, lang, m);
    if (note) out.push(typeof row.note === "string" ? md(note) : note, "");
  }
  const facts: string[] = [];
  if (row.kind === "page") facts.push(t.opens);
  if (row.kind === "action") facts.push(t.action);
  if (row.options && row.kind === "choice" && row.options.length > 1) {
    const list = row.options.map((o) => {
      const label = md(wordsOf(o.label, lang, m)!);
      const d = o.detail === undefined ? "" : wordsOf(o.detail, lang, m);
      return d ? `${label} (${md(d)})` : label;
    });
    facts.push(`**${t.options}:** ${list.join(" · ")}`);
  }
  const def = defaultOf(row, lang, input);
  if (def) facts.push(`**${t.default}:** ${row.default !== undefined && typeof row.default !== "string" ? def : md(def)}`);
  if (row.where) facts.push(`**${t.where}:** ${row.where[lang]}`);
  if (row.link) facts.push(`**${t.more}:** [${lang === "es" ? "más información" : "read more"}](${row.link[lang]})`);
  for (const f of facts) out.push(`- ${f}`);
  if (facts.length) out.push("");
  return out;
}

export interface SettingsPage {
  readonly text: string;
  /** How many rows the page describes. */
  readonly rows: number;
  /** Catalog rows left out because the release doesn't have their words yet. */
  readonly unshipped: readonly string[];
}

export function settingsPage(lang: Lang, input: PageInput): SettingsPage {
  const m = input.messages[lang];
  const t = T[lang];
  const out = [
    "---",
    `title: ${JSON.stringify(t.title)}`,
    `description: ${JSON.stringify(t.description)}`,
    "editUrl: false",
    "tableOfContents:",
    "  maxHeadingLevel: 3",
    "sidebar:",
    "  order: 5",
    "---",
    "",
    ...t.intro.flatMap((p) => [p, ""]),
    ":::note",
    `${t.generated} ${t.source(input.source.ref, input.source.commit)}`.trim(),
    ":::",
    "",
  ];
  let rows = 0;
  const unshipped: string[] = [];
  for (const tab of CATALOG) {
    const sections = tab.sections
      .map((s) => ({ ...s, rows: s.rows.filter((r) => (shipped(r, m) ? true : (unshipped.push(r.id), false))) }))
      .filter((s) => s.rows.length > 0);
    if (!sections.length) continue;
    out.push(`## ${md(wordsOf(tab.label, lang, m)!)}`, "");
    if (tab.intro) out.push(tab.intro[lang], "");
    for (const section of sections) {
      const headed = section.title !== undefined;
      if (headed) out.push(`### ${md(wordsOf(section.title!, lang, m)!)}`, "");
      if (section.intro) out.push(section.intro[lang], "");
      for (const row of section.rows) {
        out.push(...rowBlock(row, lang, input, headed ? "####" : "###"));
        rows++;
      }
    }
  }
  return { text: `${out.join("\n").trimEnd()}\n`, rows, unshipped: [...new Set(unshipped)] };
}
