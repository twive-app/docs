# Codebase Structure

This document gives an overview of the repository: the folders, the most important rules and where to find the
details. The detailed rules live in the **skills** in [`.claude/skills/`](../.claude/skills) – Claude Code reads them
while it works, and they are plain Markdown you can read here on GitHub as well. Each section below sums up the
essentials and links to its skill. `npm run check` enforces part of it (build, links, anchors); the workflow is
described in the [Contributing Guide](https://github.com/twive-app/docs/blob/main/.github/CONTRIBUTING.md).

| Skill                                                               | Details on                                                                      |
|---------------------------------------------------------------------|---------------------------------------------------------------------------------|
| [`project-structure`](../.claude/skills/project-structure/SKILL.md) | folders, file names, `docs.json` navigation, icons, adding a page or a tool     |
| [`writing-pages`](../.claude/skills/writing-pages/SKILL.md)         | language, guides vs. reference, tables, code examples, components, links, MDX   |
| [`sources-of-truth`](../.claude/skills/sources-of-truth/SKILL.md)   | which page follows which file of a tool, the example client, tool pull requests |
| [`design`](../.claude/skills/design/SKILL.md)                       | theme, colors, `style.css`, language switcher, fonts, logo, diagrams, Discord   |
| [`build-and-release`](../.claude/skills/build-and-release/SKILL.md) | the Mintlify CLI, Node.js, workflows, Dependabot, labels, setup outside the repo |

**NOTE**: When you change the structure or one of the rules, update its skill in the same pull request – and this
overview when a section or a skill is added, renamed or removed.

## Directory and Files

```
docs.json                    site configuration and navigation – tabs, groups, pages, settings
index.mdx                    Welcome tab: an introduction and one card per tool
de/                          the German pages – the same tree and paths as the English ones
eventsub-gateway/            EventSub Gateway tab
├── overview.mdx             Get started – what it is
├── cloud-or-self-hosted.mdx what differs between the cloud and your own gateway
├── quickstart.mdx
├── getting-help.mdx
├── guides/                  explanations with examples – link to the reference
├── self-hosting/            running your own gateway
├── configuration/           variables, Redis, limits
├── operations/              monitoring, troubleshooting, updating, backups
└── reference/               Reference group – fields and tables, link back to the guides
    └── openapi.yaml         OpenAPI 3.1 document – Mintlify generates the HTTP API group from it
style.css                    the site font's other weights, code colors, table and code block fixes, no assistant
fonts/                       Neulis Neue as woff2 (Regular, Medium, Bold) – the site font
logo/                        icon.svg (the icon as vectors) and dark.svg (icon + wordmark, the only logo)
favicon.svg                  the icon
snippets/                    the "self-hosted only" callout pages import, de/ for German – no pages
language-switcher.js         the language switcher in the navbar – Mintlify loads it on every page
images/diagrams/             diagrams as SVG, de/ in German – built, never edited by hand
scripts/build-diagrams.mjs   builds images/diagrams/ in both languages (npm run diagrams)
scripts/check-languages.mjs  checks that the English and German pages match (npm run languages)
.mintignore                  repository files that are no pages (CLAUDE.md, .github/, .claude/, scripts/)
.github/                     community files, issue forms, labels, Dependabot, workflows
.claude/skills/              the detailed rules – for Claude Code and for you
```

Every page with its group and icon:
[`project-structure` → Tree](../.claude/skills/project-structure/SKILL.md#tree).

## Naming and Navigation

**The path is the URL**: `eventsub-gateway/guides/sharding.mdx` is served at `/eventsub-gateway/guides/sharding`. File
and folder names are lower case with dashes; one folder per tool, one subfolder per group, `reference/` for the
reference.

`docs.json` → `navigation.languages`: `en` and `de`, each with **Welcome**, then **one tab per tool** with everything about it – guides, self-hosting,
operations, reference and HTTP API. Tab → group → page, never deeper. Every tab, group and page has its own icon. Details
and the icon list: [`project-structure` → Navigation](../.claude/skills/project-structure/SKILL.md#navigation).

### Where does new content go?

How to do something → the tool's guides; running it → self-hosting, configuration or operations; fields, values and
tables → the tool's `reference/`; an HTTP endpoint → `openapi.yaml`; something every tool shares → `index.mdx`.
Everything else:
[`project-structure` → Where does new content go?](../.claude/skills/project-structure/SKILL.md#where-does-new-content-go)

## Writing

Every page in **English and German** (`de/`), changed together – same headings with the English anchors, same code.
Short and direct, facts before advice. **Never invent facts** – what the tool's repository doesn't say is a
`{/* TODO: … */}` comment. Guides explain and link to the reference; the reference lists and links back. Markdown
tables that fit the content column, app code in JavaScript and Python (a language dropdown; the generated HTTP API
examples also cURL), `<Tabs>` with exactly `One instance` and
`Several instances`. Every page shows whether it applies to the cloud, to a self-hosted gateway or both – settings are
written *by default*. Every rule with examples: [`writing-pages`](../.claude/skills/writing-pages/SKILL.md).

## Design

Theme `palm`, **dark only**, the twive colors (primary `#3B28CC`, accent `#A49CFF`, background `#111114`) and Neulis
Neue as the site font. `style.css` holds the few fixes Mintlify needs – every rule with a comment why. Diagrams are SVG
files with outlined text, built by `scripts/build-diagrams.mjs`. The layout is modeled on Discord's developer docs –
**settings only**: no files, styles, texts, logos, icons, colors or fonts from Discord. No AI assistant, no analytics. The
language switcher in the navbar is `language-switcher.js`. Details: [`design`](../.claude/skills/design/SKILL.md).

## Sources of Truth

The tool repositories – never this one. Each page documents its tool's code, its `docs/` and its examples; tables that
mirror the code (opcodes, close codes, gateway events, scopes, variables, the Pelican egg, log messages) change with it,
and the example client page is a copy of the tool's example. A change to a tool's protocol or configuration belongs to
the tool's pull request, with a docs pull request linked both ways. Which page follows which file:
[`sources-of-truth`](../.claude/skills/sources-of-truth/SKILL.md).

## Checks

`npm run check` – `mint validate` (strict build, `docs.json`, the OpenAPI documents), `mint broken-links` (links,
anchors, redirects) and `npm run languages` (English and German match) – runs before every pull request and in CI.
What it can't see – a table that overflows, a code block that scrolls, a wrong fact – needs the preview
(`npm run dev`) and the review. Workflows: [`build-and-release`](../.claude/skills/build-and-release/SKILL.md);
publishing: the [Contributing Guide](https://github.com/twive-app/docs/blob/main/.github/CONTRIBUTING.md#publishing-maintainers).
