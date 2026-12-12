---
name: project-structure
description: Folder structure, file names and navigation of the twive docs – the tree with every page, its group and icon, the English and German page trees (de/), the docs.json navigation (languages, Welcome plus one tab per tool, tab → group → page), icons for tabs, groups and pages, the HTTP API group from openapi.yaml, redirects, .mintignore, and where new content goes. Use before creating, renaming, moving or removing a page, changing docs.json navigation or adding a tool.
---

# Project structure

Path and name of a page say where it is on the site. How a page is written is in `writing-pages`, the look in
`design`. This skill is where the structure rules live – `.github/CODEBASE.md` shows the folders and links here; when a
page, group or tab is added, renamed or removed, update the tree below too.

## The path is the URL

- `eventsub-gateway/guides/sharding.mdx` is served at `/eventsub-gateway/guides/sharding`. Links and `docs.json` use
  the path without extension.
- File and folder names are lower case with dashes, in English, named after the topic (`sessions-and-resume`, not
  `resume-guide`).
- One folder per tool (`eventsub-gateway/`), one subfolder per group (`guides/`, `self-hosting/`, `configuration/`,
  `operations/`, `reference/`). The *Get started* pages sit in the tool's folder itself.
- The reference of a tool is always `<tool>/reference/`.
- **German pages** live under `de/` with the same path: `de/eventsub-gateway/guides/sharding.mdx` is served at
  `/de/eventsub-gateway/guides/sharding`. File names stay English in both trees.

## Tree

Every page, with the icon in its frontmatter:

```
index.mdx                                   compass             Welcome – introduction, one card per tool
eventsub-gateway/                                               tab EventSub Gateway (tower-cell)
├── overview.mdx                            circle-info         Get started (rocket)
├── cloud-or-self-hosted.mdx                scale-balanced
├── quickstart.mdx                          bolt
├── getting-help.mdx                        life-ring
├── guides/                                                     Guides (book-open)
│   ├── identify-and-filters.mdx            filter
│   ├── sharding.mdx                        layer-group
│   ├── sessions-and-resume.mdx             rotate
│   ├── subscribing-to-other-channels.mdx   bell
│   └── example-client.mdx                  laptop-code
├── self-hosting/                                               Self-hosting (server)
│   ├── requirements.mdx                    list-check
│   ├── docker-compose.mdx                  docker
│   ├── reverse-proxy.mdx                   shield-halved
│   ├── without-docker.mdx                  linux
│   ├── pelican.mdx                         egg
│   └── several-instances.mdx               clone
├── configuration/                                              Configuration (gear)
│   ├── variables.mdx                       sliders
│   ├── limits.mdx                          gauge-high
│   └── redis.mdx                           database
├── operations/                                                 Operations (chart-line)
│   ├── monitoring.mdx                      heart-pulse
│   ├── updating.mdx                        cloud-arrow-down
│   ├── backups.mdx                         floppy-disk
│   └── troubleshooting.mdx                 screwdriver-wrench
└── reference/                                                  Reference (code)
    ├── payloads-and-opcodes.mdx            brackets-curly
    ├── connection-lifecycle.mdx            timeline
    ├── identify.mdx                        id-card
    ├── ready.mdx                           circle-check
    ├── events.mdx                          satellite-dish
    ├── event-types.mdx                     key
    ├── close-codes.mdx                     door-closed
    └── openapi.yaml                                            HTTP API (plug) – generated pages
snippets/eventsub-gateway/                                      callouts imported by pages – never pages themselves
└── self-hosted-only.mdx
```

The order in the tree is the order in `docs.json`. `de/` mirrors it page for page (`de/index.mdx`,
`de/eventsub-gateway/…`, `de/eventsub-gateway/reference/openapi.yaml`); `snippets/de/eventsub-gateway/` holds the
German callouts. `language-switcher.js` (root) is the language switcher in the navbar (`design`).

## Navigation

`docs.json` → `navigation`:

- `languages`: `en` first (the default), then `de` – each with the same `tabs`, groups and pages, the German ones with
  German names (Willkommen, Erste Schritte, Anleitungen, Selbst hosten, Konfiguration, Betrieb, Referenz, HTTP-API) and
  `de/` paths. A change to the navigation is made in both.
- `tabs`: **Welcome** (icon `house`, one group *Welcome* with `index`; German both *Willkommen*), then **one tab per
  tool** with everything about it.
  The EventSub Gateway tab (`tower-cell`) has the groups Get started, Guides, Self-hosting, Configuration,
  Operations, Reference and HTTP API. Tab → group → page, **never deeper** – no nested groups. No `tag` on groups – the
  self-hosted pages say so in a callout at the top (`writing-pages`).
- `global.anchors`: links above the sidebar on every page – today only GitHub.
- `navbar`: none – no links and no primary button. The navbar shows only the language switcher (`design`); GitHub is
  in the sidebar anchor and the footer.

```json
{
    "group": "Guides",
    "icon": "book-open",
    "pages": ["eventsub-gateway/guides/identify-and-filters", "eventsub-gateway/guides/foo"]
}
```

**Icons:** every tab, group and page has one, from Mintlify's default library (Font Awesome) – no custom SVGs. A page
icon is not used by any other page; a tab and its card on `index.mdx` share theirs. The generated HTTP API pages show
their method instead.

**HTTP API:** the group carries `"openapi": {"source": "eventsub-gateway/reference/openapi.yaml", "directory":
"eventsub-gateway/reference/http-api"}`; its `pages` are `"METHOD /path"` entries (methods upper case) – the group's `openapi` decides the document, so
the German group takes the German one. Don't put the file into the entries and don't set `x-mint.href`: both make
Mintlify add a second, generated *API Reference* group with the same pages. Mintlify
generates the pages under `eventsub-gateway/reference/http-api/` – there are no MDX files for them. A new endpoint goes
into both `openapi.yaml` files **and** into both lists; an entry that matches no operation is treated as a file path and breaks the
build. The URL of a generated page comes from the operation's `summary`, so the German pages have German
URLs (`…/http-api/subscriptions-auflisten`); `redirects` in `docs.json` lead from the English slug under `/de` to the
German page and back – add the pair for a new endpoint, or the language switcher ends on a 404.

## Adding a page

1. Create `<tool>/<group>/<topic>.mdx` (or `<tool>/<topic>.mdx` for Get started) **and** `de/<same path>.mdx`.
2. Frontmatter: `title`, `description` (one sentence) and an unused `icon`; `sidebarTitle` only when the title is too
   long for the sidebar.
3. Add the path to its group in `docs.json` at the place a reader would look for it – in both languages.
4. Link to it from the pages that lead there; add it to the tree above.
5. `npm run check` (it includes `npm run languages`), then open both in `npm run dev`.

## Moving, renaming or removing a page

Do it in both languages. Update every link to it (`npm run broken-links` finds them) and add a redirect – for `/…`
and `/de/…` –, so published URLs keep working:

```json
"redirects": [
    {"source": "/eventsub-gateway/old-path", "destination": "/eventsub-gateway/new-path"}
]
```

`npm run broken-links` checks redirects too (`--check-redirects`). The pull request gets the label `breaking`.

## Adding a tool

In both languages: a tab in `docs.json` with an icon, a folder `<tool>/` (and `de/<tool>/`) with at least Get started (overview, quickstart, getting-help),
`<tool>/reference/` if the tool has a reference, a card on `index.mdx` (same icon as the tab), the tool in the table of
`README.md`, its sources in `sources-of-truth` and a scope for commits (PascalCase, e.g. `EventSubGateway`).

## Where does new content go?

| Content                                                        | Place                                                  |
|----------------------------------------------------------------|--------------------------------------------------------|
| what a tool is, first steps, where to get help                 | `<tool>/overview`, `quickstart`, `getting-help`        |
| what differs between the hosted tool and your own              | `<tool>/cloud-or-self-hosted`                          |
| how to do something with the tool, with examples               | `<tool>/guides/`                                       |
| installing and running it yourself                             | `<tool>/self-hosting/`                                 |
| environment variables, limits, the datastore                   | `<tool>/configuration/`                                |
| monitoring, updating, backups, problems                        | `<tool>/operations/`                                   |
| fields, payloads, values, codes – complete tables              | `<tool>/reference/`                                    |
| an HTTP endpoint                                               | `<tool>/reference/openapi.yaml`                        |
| something every tool shares                                    | `index.mdx`                                            |

## Files that are no pages

Mintlify publishes every Markdown file it finds (except `README.md` and `CONTRIBUTING.md`) – also outside the
navigation. `.mintignore` (gitignore syntax) keeps the repository's own files off the site: `CLAUDE.md`, `README.md`,
`.github/`, `.claude/`, `.husky/`, `scripts/`. A new folder of Markdown that isn't documentation goes there too. Static
files (`images/`, `logo/`, `fonts/`, `favicon.svg`) are served at their path. Every `.js` file of the repository is
loaded on every page – today only `language-switcher.js`; scripts for the repository are `.mjs` in `scripts/`.
