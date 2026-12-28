# twive docs (docs.twive.app)

The documentation site of twive.app (MIT, GitHub org `twive-app`): English and German pages for every open-source twive tool –
today the EventSub Gateway. Built with **Mintlify** (`docs.json`, MDX pages, the `mint` CLI on Node.js), published
from `main` by the Mintlify GitHub App. Layout modeled on Discord's developer docs – Welcome, then one tab per tool with
everything about it; the brand is twive's own.

Answer in the language the user writes in. Pages exist in **English** (root) and **German** (`de/`); comments, commit
messages and repository docs are always **English**. This file and `.claude/skills/` are committed: the maintainer and contributors working with Claude Code
use them.

## Where things are described

| Topic                                          | Document                                                               |
|------------------------------------------------|------------------------------------------------------------------------|
| What the repository is, running it locally     | `README.md`                                                            |
| Setup for contributors, writing rules, commits | `.github/CONTRIBUTING.md`                                              |
| Structure and conventions                      | `.github/CODEBASE.md` – an overview; the rules are in the skills below |
| Publishing                                     | `.github/CONTRIBUTING.md` (*Publishing (maintainers)*)                 |
| What the tools do                              | the tool repositories – never this one (`sources-of-truth`)            |

A change that readers, contributors or maintainers notice updates the matching document **in the same change**.

## Skills – read the matching one before you start

| Skill               | Read it before …                                                                                       |
|---------------------|--------------------------------------------------------------------------------------------------------|
| `project-structure` | creating, renaming, moving or removing a page, changing the navigation in `docs.json`, adding a tool   |
| `writing-pages`     | writing or reviewing any `.mdx` page – style, tables, code examples, components, links                 |
| `sources-of-truth`  | writing or checking any fact about a tool, or when a tool changed                                      |
| `design`            | touching appearance settings in `docs.json`, `style.css`, `fonts/`, `logo/`, `images/`, the diagrams   |
| `build-and-release` | touching `package.json`, `.nvmrc`, `.husky/` or `.github/`, or when a deploy doesn't arrive            |

## Commands

```bash
npm install            # Mintlify CLI (mint), opentype.js, commitlint + husky (commit-msg hook)
npm run dev            # mint dev – preview at http://localhost:3000
npm run validate       # mint validate – strict build, docs.json, openapi.yaml
npm run broken-links   # mint broken-links --check-anchors --check-redirects
npm run languages      # English and German pages match (de/)
npm run check          # all three – must pass after every change
npm run diagrams -- <Neulis_Neue_Bold.otf> <Neulis_Neue_Regular.otf>   # rebuild images/diagrams/ (en + de)
npm run lint:commits   # commitlint for origin/dev..HEAD
```

After every change: `npm run check`, and open the changed pages in `npm run dev` – tables, code blocks and diagrams
need a look in the browser. The CLI package is `mint` (not `mintlify`); current Mintlify guidance:
`npx mint instructions <topic>`. Node.js ≥ 20.17 and below 25.

## Hard rules

- **Facts:** never invent them. Document only what the tool repositories say (`../eventsub-gateway`: code, `docs/`,
  `examples/`); otherwise a `{/* TODO: … */}` comment.
- **Tool repositories:** never read `tests/`, `.env` or `config/config.json` of the gateway. Never change anything in
  the gateway repository or in `twitch-dev-types` – that is a step of its own.
- **Structure:** Welcome plus one tab per tool; tab → group → page, never deeper. Every tab, group and page has an icon
  from Mintlify's default library. A moved page gets a redirect.
- **Languages:** every page in English and German (`de/`, same path), changed together. The German page keeps the
  structure and code and gives each heading the English anchor (`{#inactive-apps}`); words and style in
  `writing-pages`. The language switcher is `language-switcher.js`.
- **Pages:** Markdown tables that fit the content column; app code in JavaScript **and** Python as `<CodeGroup dropdown>` with the same title on both blocks (the example
  client stays JavaScript; shell commands `bash`; the generated HTTP API examples also cURL); `<Tabs>` with exactly `One instance` and `Several instances` (German: `Eine Instanz`, `Mehrere Instanzen`); root-relative links without extension.
  Example URLs are `wss://gateway.example.com` and `https://api.example.com` – the gateway is self-hosted only, no page mentions a cloud.
- **Design:** dark only, the twive colors, Neulis Neue. Diagrams only as SVG built by `scripts/build-diagrams.mjs` – no
  ASCII art, Mermaid or inline `<svg>`. No AI assistant, no analytics or tracking integrations.
- **Discord:** only settings are modeled (its `docs.json`, read as a template). Never copy its files, CSS, snippets or
  texts, nor its logos, icons, colors or the gg sans font (CC BY-SA 4.0).
- **Example client:** `eventsub-gateway/guides/example-client.mdx` is a copy of `examples/eventsub-gateway-client.mjs`
  without its header comment – copy it again, into both languages, whenever the file changes.
- **Secrets:** never real client secrets, tokens or webhook secrets in pages or examples.

## Git workflow

- **The user commits and pushes.** Never run `git commit`, `git push` or anything that stages files unless the user
  explicitly asks for it.
- Before giving commit commands, check `git status` and `git log` – list only what isn't committed yet.
- End every answer that changed files with the matching commands, one commit per logical change:
  ```bash
  git add eventsub-gateway/guides/sharding.mdx eventsub-gateway/reference/identify.mdx
  git commit -m "docs(EventSubGateway): describe the shard field"
  ```
- Commit messages: conventional commits with the Angular types (`feat`, `fix`, `perf`, `refactor`, `style`, `test`,
  `docs`, `build`, `ci`, `chore`, `revert`), scope in PascalCase (`EventSubGateway`, `Welcome`, `Navigation`, `Design`,
  `Diagrams`, …), lower case after the colon, header ≤ 120 characters, no `!` and no `BREAKING CHANGE:` footer.
  Husky runs commitlint on every commit.
- Branches start from `dev`; pull requests go against `dev` and are merged with a merge commit. `main` is published.
- macOS is case-insensitive: when a path only changes case, run `git rm -r --cached <old path>` before
  `git add <new path>`, otherwise git keeps the old casing.
- `CLAUDE.md` and `.claude/skills/` are committed – a rule is written once, in its skill; `.github/CODEBASE.md` gives
  an overview and links to the skills. When a rule changes, change the skill; when a skill or one of its sections is
  added, renamed or removed, update `CODEBASE.md` too. `.claude/settings.local.json` stays local.
