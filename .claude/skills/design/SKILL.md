---
name: design
description: The look of the twive docs – theme palm, dark only, the language switcher (language-switcher.js), the twive colors, Neulis Neue as site font (fonts/, docs.json, style.css), the code block colors, every rule in style.css and why, the logo and favicon, the diagrams built by scripts/build-diagrams.mjs, the hidden AI assistant, no analytics, and what may and may not be taken from Discord's docs. Use before changing docs.json appearance settings, style.css, language-switcher.js, fonts/, logo/, images/ or scripts/build-diagrams.mjs.
---

# Design

The navigation is in `project-structure`, how pages are written in `writing-pages`. This skill is where the design
rules live – `.github/CODEBASE.md` sums them up.

## Theme and colors

- Theme `palm`. **Dark only:** `appearance: {default: "dark", strict: true}` – no light mode, no switch. Don't add light
  colors, a light logo or light variants of anything.
- Colors from the twive icon: `colors.primary` and `colors.dark` `#3B28CC`, `colors.light` `#A49CFF` (the accent on
  dark backgrounds). Background `#111114` (`background.color.dark`) with the `gradient` decoration.
- `styling.eyebrows: "breadcrumbs"`, `interaction.drilldown: false`, `contextual.options: ["copy", "view"]` – no
  ChatGPT/Claude/Perplexity entries. `api.examples.languages: ["curl", "javascript", "python"]` – the
  generated request examples of the HTTP API pages offer these three.
- No "Powered by Mintlify" in the footer (`style.css`); the footer has the GitHub link only.

## Fonts

- Site font **Neulis Neue**, licensed for use as a web font on this site. `fonts/` holds the woff2 files – Regular,
  Medium, Bold, nothing else. `fonts` in `docs.json` loads Regular (body) and Bold (headings); `style.css` adds the
  three to the same family with `@font-face`, so medium and bold text use the real cuts.
- Code keeps the theme's monospace font.
- The font files stay in the repository – Mintlify serves the site from it. Never add other formats or the OpenType
  files (those are only for building diagrams and the logo, from the maintainer's licensed copies).

## Code blocks

`styling.codeblocks.theme: "css-variables"`. Mintlify colors the tokens with its own variables, not Shiki's
`--shiki-*` – `style.css` sets them once for `:root` and `.dark`:

| Variable                                              | Color     |
|-------------------------------------------------------|-----------|
| `--mint-foreground`                                   | `#F4F3FA` |
| `--mint-token-keyword`, `--mint-token-link`           | `#A49CFF` |
| `--mint-token-function`                               | `#D2B8FF` |
| `--mint-token-constant`, `--mint-token-parameter`     | `#E4E2F0` |
| `--mint-token-string`, `--mint-token-string-expression` | `#86E0BE` |
| `--mint-token-punctuation`                            | `#A9A6BD` |
| `--mint-token-comment`                                | `#6E6B82` |

The frame is `.code-block` (`#18171E`, border `#28263A`), its inner pane `#111114`.

## style.css

Every rule has a comment why – keep it that way, and keep the file small: a rule only for something Mintlify can't be
told in `docs.json`.

| Rule                                                    | Why                                                                                 |
|---------------------------------------------------------|-------------------------------------------------------------------------------------|
| `@font-face` Regular, Medium, Bold                      | the real cuts for medium and bold text                                              |
| `#content table code { word-break: normal; }`           | Mintlify breaks code in tables anywhere – names like `GATEWAY_HEARTBEAT_INTERVAL` split |
| `--mint-token-*`, `.code-block`                         | the code colors above                                                               |
| assistant selectors `display: none`                     | no AI assistant (below)                                                             |
| `table:has(th:nth-child(4)) td { min-width: 4.5rem; }`  | Mintlify's 150 px per cell overflows the column with four or more columns           |
| copy button `opacity: 0` until hover or focus           | it covered the end of the first line of headerless blocks                           |
| code font 13px                                          | about 7 % more characters per line before a block scrolls                           |
| hanging indent for `.whitespace-pre-wrap .line`         | a wrapped log line doesn't look like a new line                                     |
| `#footer` margin and border, *Powered by* hidden        | a line under the footer buttons, nothing else                                       |
| `.language-switcher` and its menu                       | the switcher of `language-switcher.js` looks like a navbar link, menu in code colors |

Check every change in `npm run dev` on all pages with tables and code – a rule that fixes one table can break another.

## Language switcher

The site is English (root) and German (`/de`). The palm theme only has a language switcher in a hidden sidebar
footer, so `language-switcher.js` – Mintlify loads every `.js` file on every page – puts one into the navbar:

- **Desktop:** the only item of the navbar links (`navbar` in `docs.json` has none – no GitHub button) – a globe and
  the current language (*English* or *Deutsch*); the menu lists both, the current one in the accent color.
- **Mobile:** next to the search button, with `EN` or `DE`.
- **Target:** the same page in the other language – `/de` added or removed, the `#anchor` kept. German pages use the
  English anchors for that reason (`writing-pages`); the HTTP API pages have different slugs and are mapped by
  `redirects` (`project-structure`).
- It re-renders on client navigation (`mintlify:navigate`, a `MutationObserver` on the navbar) and only touches the page
  when the language or path changed – no loop.
- Mintlify translates its own interface (search, *Copy page*, *On this page*) for the `de` language itself.

Check a change on desktop and mobile width, and on a page with an `#anchor`.

## Logo and favicon

- `logo/icon.svg` – the twive icon as vectors: the outline (`ring`, light gradient from top to bottom), the fill
  (`fill`, gradient from `#3B26CC` to the light top right) and the two white bars. It was traced from the former
  512 px PNG – there is no other vector original; change this file, not a PNG.
- `favicon.svg` – a copy of `logo/icon.svg` (`"favicon": "/favicon.svg"`). Change both together.
- `logo/dark.svg` – the only logo (`"logo": "/logo/dark.svg"`, a single path): the icon from `logo/icon.svg` scaled to
  40 px (gradient ids prefixed `logo-`) and the wordmark "twive.app Documentation" entirely in Neulis Neue Bold,
  white (`#FFFFFF`), converted to paths – no font file and no embedded image needed.
- No PNG versions – every logo file is SVG.

## Diagrams

- SVG files in `images/diagrams/` (English) and `images/diagrams/de/` (German), built by `scripts/build-diagrams.mjs`
  – change the script, **never** the SVG files:
  `npm run diagrams -- <Neulis_Neue_Bold.otf> <Neulis_Neue_Regular.otf>`.
- Text is converted to outlines with opentype.js: Mintlify strips `<text>`, `<line>`, `<path>` and `<marker>` from
  **inline** SVG, and an `<img>` can't load the site font – outlines look the same everywhere.
- **Two languages:** every string a diagram shows goes through `L(…)`; the table `german` in the script holds its
  German text, and a missing entry stops the build. Code, names and values (`HELLO`, `SERVER_PORT 3000`,
  `api.example.com`) stay as they are. German is longer – check after a change that no text runs out of its box
  (open the SVG files in a browser).
- One dark palette (`themes.dark` in the script): background `#18171E`, border `#28263A`, text `#F4F3FA`, muted
  `#A9A6BD`, accent `#A49CFF`, the main box `#241F45`.
- Each diagram has a `<title>` and `aria-label`; the page adds an `alt` that says what it shows.
- No ASCII art in code blocks, no Mermaid, no inline `<svg>`.

## No assistant, no tracking

- The AI assistant is switched on by the Mintlify account, not `docs.json`. Keep it off in the dashboard; `style.css`
  hides every entry point meanwhile (`#assistant-entry`, `#assistant-entry-mobile`, `#ask-assistant-code-block-button`,
  `#text-selection-tooltip-button`, the search's *Ask AI* button, `[data-assistant-bar]`,
  `[data-assistant-sheet-container]`).
- No analytics or tracking integrations – not in `docs.json`, not as scripts.

## Discord

The layout is modeled on Discord's developer docs – Welcome, one tab per tool. Only **settings** are modeled (its
`docs.json`, read as a template). Never copy anything from Discord's repository – files, CSS, snippets, texts – nor its
logos, icons, colors or the gg sans font: it is licensed CC BY-SA 4.0, and twive has its own brand.
