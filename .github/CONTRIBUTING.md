# Contributing Guide

Welcome to the **twive docs**, the documentation of *[twive.app](https://twive.app)* at
[docs.twive.app](https://docs.twive.app)! Thanks for wanting to help.

The site documents every open-source twive tool. It is built with [Mintlify](https://mintlify.com):
the pages are MDX files, `docs.json` holds the configuration and the navigation, and Mintlify publishes the `main`
branch. To run it locally you need Node.js and nothing else.

Every contribution is welcome – a fixed typo, a wrong fact, a missing explanation, a new page or a review. You may work
with AI tools like Claude Code, too.

- [Ways to contribute](#ways-to-contribute)
- [Set up the project](#set-up-the-project)
- [Make a change, step by step](#make-a-change-step-by-step)
- [Writing rules](#writing-rules)
- [Commit messages](#commit-messages)
- [Typical changes](#typical-changes)
- [What happens after you open a pull request](#what-happens-after-you-open-a-pull-request)
- [Publishing (maintainers)](#publishing-maintainers)
- [Working with Claude and other AI tools](#working-with-claude-and-other-ai-tools)
- [Getting help](#getting-help)
- [Further reading](#further-reading)

Please follow our [Code of Conduct](https://github.com/twive-app/docs/blob/main/.github/CODE_OF_CONDUCT.md).

## Ways to contribute

| You want to …                          | Do this                                                                                                                                                                                |
|----------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| report something wrong on a page       | open a [content issue](https://github.com/twive-app/docs/issues/new?template=content_issue.yml) – the page, what it says and what is right                                             |
| suggest a page or a better explanation | open a [page request](https://github.com/twive-app/docs/issues/new?template=page_request.yml) – what you were looking for first, then your idea                                        |
| report a bug in a tool                 | open an issue in the tool's repository, e.g. the [EventSub Gateway](https://github.com/twive-app/eventsub-gateway/issues/new/choose)                                                   |
| fix or write something yourself        | [make a change](#make-a-change-step-by-step) and open a pull request                                                                                                                   |
| find something to work on              | look for issues labeled [`good first issue`](https://github.com/twive-app/docs/labels/good%20first%20issue) or [`help wanted`](https://github.com/twive-app/docs/labels/help%20wanted) |
| help without writing                   | review open pull requests, or follow a guide step by step and tell us where you got stuck                                                                                              |
| report a security issue                | **don't open an issue** – follow the [Security Policy](https://github.com/twive-app/docs/blob/main/.github/SECURITY.md)                                                                |

For larger changes (a new group, a restructured tab, a new tool) please open a page request first, so we can agree on
the approach before you spend time on it.

## Set up the project

You need [Node.js](https://nodejs.org) ≥ 20.17 and below 25 – the Mintlify CLI doesn't run on Node.js 25; CI uses the
version in [`.nvmrc`](https://github.com/twive-app/docs/blob/main/.nvmrc) – and [Git](https://git-scm.com). New to
forks and pull requests? GitHub explains them in
[Contributing to a project](https://docs.github.com/en/get-started/exploring-projects-on-github/contributing-to-a-project).

1. [Fork](https://github.com/twive-app/docs/fork) the repository and clone your fork:
   ```bash
   git clone https://github.com/<your-name>/docs.git
   cd docs
   ```
2. Install the dependencies – the Mintlify CLI (`mint`) and the commit tools:
   ```bash
   npm install
   ```
   This also sets up a git hook that checks every commit message with commitlint.
3. Start the preview – it reloads on every change:
   ```bash
   npm run dev
   ```
   The site runs at `http://localhost:3000`. The search only works on the published site.

To check facts, clone the tool's repository next to this one – the pages document it, and its code is the source:

```bash
git clone https://github.com/twive-app/eventsub-gateway.git ../eventsub-gateway
```

**Commands:**

| Command                                        | What it does                                                                                          |
|------------------------------------------------|-------------------------------------------------------------------------------------------------------|
| `npm run dev`                                  | starts the preview (`mint dev`) at `http://localhost:3000`                                            |
| `npm run validate`                             | strict build: every page, `docs.json` and the OpenAPI document (`mint validate`)                      |
| `npm run broken-links`                         | internal links, their anchors and the redirects (`mint broken-links`)                                 |
| `npm run languages`                            | English and German pages match: pages, anchors, code blocks                                           |
| `npm run check`                                | all three – must pass before every pull request                                                       |
| `npm run diagrams -- <Bold.otf> <Regular.otf>` | rebuilds the diagrams in `images/diagrams/` and `de/` (see [diagrams](#adding-or-changing-a-diagram)) |
| `npm run lint:commits`                         | checks your commit messages since `origin/dev`                                                        |

## Make a change, step by step

1. **Create a branch** from `dev` – `main` is what the site shows –, e.g. `git switch -c describe-shard-field`. One
   topic per branch and pull request.
2. **Find the source.** Every fact comes from the tool's repository – its code, its `docs/` and its examples. The
   [Codebase Structure](https://github.com/twive-app/docs/blob/main/.github/CODEBASE.md#sources-of-truth) lists which
   page follows which file.
3. **Find the place** for your change: explanations with examples go into the tool's guides, fields and tables into its
   reference – see [the folders](https://github.com/twive-app/docs/blob/main/.github/CODEBASE.md#directory-and-files).
   For a new page, a new tool or a change in a tool, see [typical changes](#typical-changes).
4. **Write it** following the [writing rules](#writing-rules).
5. **Check your work** – it must pass without errors, and look right in the preview:
   ```bash
   npm run check
   npm run dev
   ```
   Open every page you changed: tables must fit the content column, code blocks shouldn't scroll where a shorter line
   would do, and diagrams must be readable.
6. **Commit** with a conventional commit message – see [commit messages](#commit-messages).
7. **Push** your branch to your fork and **open a pull request** against `dev` of `twive-app/docs`. Fill in the
   template – what changes, the source of the facts and, if a page moves, the redirect. Open it as a *Draft* while
   you're still working on it.

## Writing rules

- **English and German.** Every page exists in English and, under `de/`, in German – a change goes into both, in the
  same pull request. The German page says the same, keeps the code as it is and gives every heading the anchor of the
  English one (`## Inaktive Apps {#inactive-apps}`); the words to use are in
  [`writing-pages`](https://github.com/twive-app/docs/blob/main/.claude/skills/writing-pages/SKILL.md#two-languages).
  Not comfortable writing German? Open the pull request with the English change and say so – a maintainer adds it.
- **English**, in the style of the tool repositories' docs: short, direct sentences, the reader as "you", facts before
  advice, no marketing. German: "du", the same style.
- **Never invent facts.** Document only what the tool's repository says. If something is missing, ask in the tool's
  repository or leave a `{/* TODO: … */}` comment.
- **Guides to explain, the reference lists.** Guides to show how to do something, with examples, and link to the reference;
  the reference holds fields, values and tables – complete, without long explanations – and links back. A fact lives in
  one place.
- **One page per topic.** A page that grows several unrelated topics is split; a topic is not spread over pages.
- **Tables stay Markdown tables** – no components for tabular data – and must fit the content column (about 628 px).
  Tables that mirror the code keep their columns: opcodes, close codes, gateway events, scopes, variables.
- **App code in JavaScript and Python** – both in a `<CodeGroup dropdown>`, the same title on both blocks, no other
  languages; how exactly is in
  [`writing-pages`](https://github.com/twive-app/docs/blob/main/.claude/skills/writing-pages/SKILL.md#code-examples).
  Can't write the Python version? Say so in the pull request. Shell commands for running and operating (Docker,
  systemd, `curl` against `/health`) stay `bash`. Keep lines short enough not to scroll; `wrap` only for logs.
- **One instance or several:** where the setup differs, use `<Tabs>` with exactly two tabs, `One instance` and
  `Several instances` (German: `Eine Instanz` and `Mehrere Instanzen`).
- **Components:** instructions as `<Steps>`, warnings and hints as callouts (`<Note>`, `<Warning>`, `<Info>`,
  `<Check>`, `<Danger>`), variants as `<CodeGroup>` with a title on every block, entry pages with `<Card>`s in
  `<Columns>`. Icons only from Mintlify's default library (Font Awesome).
- **Diagrams** are SVG files built by a script – never ASCII art, Mermaid or inline `<svg>`.
- **Internal links** are root-relative without extension – `[IDENTIFY](/eventsub-gateway/reference/identify)` – with an
  anchor where you mean a section. A heading with an apostrophe gets an explicit anchor
  (`## Twitch's rate limit {#twitchs-rate-limit}`). Links to a tool's files go to its GitHub repository.
- **Example URLs:** WebSocket `wss://gateway.example.com/?v=1`, HTTP API `https://api.example.com` – the gateway is
  self-hosted only, there is no twive URL to connect to. The quickstart uses `ws://localhost:3001/?v=1`.
- **MDX:** escape `<`, `{` and `}` in prose (or put them in backticks), use `{/* … */}` for comments.

Every rule with its reasons and examples: the
[Codebase Structure](https://github.com/twive-app/docs/blob/main/.github/CODEBASE.md) and the skills it links.

## Commit messages

Every commit follows the [conventional commits](https://www.conventionalcommits.org) format with the
[Angular types](https://github.com/conventional-changelog/commitlint/tree/master/%40commitlint/config-angular):

```
<type>(<Scope>): <what you did>
```

| Type                             | Use it when …                                                       |
|----------------------------------|---------------------------------------------------------------------|
| `docs`                           | you write or change pages – the most common type here               |
| `feat`                           | you add something to the site: a tab, a component, a setting        |
| `fix`                            | you fix something broken: a link, a layout, a rendering problem     |
| `style`                          | you change the look: `style.css`, colors, fonts, the logo, diagrams |
| `refactor`                       | you move or restructure pages without changing what they say        |
| `build`, `ci`, `chore`, `revert` | dependencies and scripts, workflows, maintenance, a reverted commit |

- The **scope** is optional and in PascalCase – the area you changed, e.g. `EventSubGateway`, `Welcome`, `Navigation`,
  `Design`, `Diagrams`: `docs(EventSubGateway): describe the shard field`, `fix(Navigation): …`, `style(Design): …`.
- The header has at most 120 characters, in English, lower case after the colon.
- A page that moves or disappears goes into the *Moved or removed pages* section of your pull request, with its
  redirect.

Pull requests are merged with a merge commit, so every commit lands on `dev` as it is – the git hook checks each
message when you commit, and the CI checks every commit of your pull request again. To fix a message:
`git commit --amend` for the last commit, `git rebase -i` for older ones, then `git push --force` to your branch.

## Typical changes

### Adding a page

1. Create the `.mdx` file in the folder of its tool and group – the path is the URL:
   `eventsub-gateway/guides/foo.mdx` is served at `/eventsub-gateway/guides/foo`.
2. Give it frontmatter with `title`, `description` and an `icon` that no other page uses yet:
   ```mdx
   ---
   title: "Foo"
   description: "One sentence about the page."
   icon: "puzzle-piece"
   ---
   ```
3. Create the German page at the same path under `de/`.
4. Add both to their group in `docs.json` (`navigation.languages` – `en` and `de`) and run `npm run check`.

### Moving or removing a page

Old links keep working only with a redirect: add `{"source": "/old/path", "destination": "/new/path"}` to `redirects`
in `docs.json` – and the same for `/de/…` –, update every link to the page, and label the pull request `breaking`.

### The tool changed

A change to a tool's protocol or configuration belongs to the pull request in the tool's repository: open the docs pull
request together with it, and link both to each other – neither is merged without the other. Tables that mirror the
code change with it; the example client page is copied again when the example changes – see
[sources of truth](https://github.com/twive-app/docs/blob/main/.github/CODEBASE.md#sources-of-truth).

### Adding an HTTP API endpoint

The HTTP API pages are generated from `eventsub-gateway/reference/openapi.yaml`. Add the endpoint there **and** its
`"METHOD /path"` entry to the *HTTP API* group in `docs.json`.

### Adding or changing a diagram

Diagrams are built by `scripts/build-diagrams.mjs` into `images/diagrams/` – with the text converted to outlines in
Neulis Neue, so they look the same everywhere. Change the script, never the SVG files, and rebuild with the two font
files (OpenType, not part of this repository):

```bash
npm run diagrams -- <Neulis_Neue_Bold.otf> <Neulis_Neue_Regular.otf>
```

A page shows a diagram with `<img src="/images/diagrams/name.svg" alt="What it shows" />`, a German page with
`/images/diagrams/de/name.svg`. Every text of a diagram needs its German version in the `german` table of the script.

### Adding a tool

A new tool gets a tab of its own in `docs.json` with an icon, a folder of its own (with `<tool>/reference/` if it has a
reference) and a card on the Welcome page (`index.mdx`). Please open a page request first.

## What happens after you open a pull request

1. **Checks** run automatically – *Validate & links* (a strict build, every internal link, anchor and redirect, and
   whether the English and German pages match),
   *Commit messages* and the *Dependency review* (no new dependency with a known vulnerability or a copyleft license).
   Red checks show what to fix.
2. **Review:** a maintainer compares the change with the tool's repository and may ask for changes.
3. **Merge:** into `dev` with a merge commit.
4. **Publish:** the maintainers merge `dev` into `main` from time to time – Mintlify publishes `main` to
   [docs.twive.app](https://docs.twive.app) a few minutes later.

## Publishing (maintainers)

Mintlify publishes every push to `main` – there is no publish command, no version and no tag.

1. Open a pull request `dev` → `main`, wait for the checks and merge it with a merge commit.
2. Watch the build on the Mintlify dashboard under *Publishes* – it takes from 30 seconds to a few minutes. A failed
   build doesn't replace the site: the live site keeps the last good build, and the error is on that page.
3. Open the changed pages on [docs.twive.app](https://docs.twive.app) in English and German, and try the search – it
   only works on the published site. A change isn't published until the live page shows it.

- **Tool changes:** a docs pull request that belongs to a tool's pull request goes to `main` once that tool version is
  released – the site must not describe behavior nobody can run yet.
- **Hotfix:** a pull request straight into `main` (or `dev` → `main` if `dev` holds nothing that shouldn't be
  published yet), then a pull request `main` → `dev` so the fix isn't lost.
- **Nothing deployed at all:** check that the Mintlify GitHub App can reach this repository and that `main` is the
  deployment branch in the dashboard's Git settings, then start a deployment by hand from the dashboard.
- **Dependabot:** minor and patch updates merge into `dev` on their own once the required checks are green – that
  relies on the branch rules of `dev` requiring *Validate & links*, *Dependency review* and *Commit messages*.

## Working with Claude and other AI tools

**Yes, you may use AI** – [Claude Code](https://code.claude.com/docs) or any other assistant.

**Claude Code knows the project:** [`CLAUDE.md`](https://github.com/twive-app/docs/blob/main/CLAUDE.md) is loaded in
every session – what the site is, the commands and the hard rules. For the details, Claude reads the skill of the area
it works in:

| Skill               | Covers                                                                                |
|---------------------|---------------------------------------------------------------------------------------|
| `project-structure` | folders, file names, `docs.json` navigation, icons, adding a page or a tool           |
| `writing-pages`     | language, guides vs. reference, tables, code examples, components, links, MDX         |
| `sources-of-truth`  | which page follows which file of a tool, the example client, tool pull requests       |
| `design`            | theme, colors, `style.css`, fonts, logo, diagrams, no assistant, nothing from Discord |
| `build-and-release` | commands, Node.js, the Mintlify CLI, workflows, Dependabot, publishing                |

They live in [`.claude/skills/`](https://github.com/twive-app/docs/tree/main/.claude/skills) and hold the detailed rules
that the [Codebase Structure](https://github.com/twive-app/docs/blob/main/.github/CODEBASE.md) summarizes – with another
assistant, point it to the skills and this guide. When your change alters a rule or the structure, update the skill
(and the Codebase Structure or `CLAUDE.md` where they mention it). Your personal `.claude/settings.local.json` is
ignored by git.

**You stay responsible:**

- You are the author of the pull request. Read every change and check every fact against the tool's repository – AI
  tools invent plausible details, and the docs must never say something the tool doesn't do.
- Keep it small: one topic, nothing the task doesn't need. `docs.json`, `style.css`, `package.json` and workflows only
  when that is the topic.
- Never paste client secrets, tokens or other credentials into a prompt.
- Tick the AI checkbox in the pull request template. It isn't held against you – it helps the review.
  `Co-Authored-By` lines of your tool are fine.

## Getting help

Stuck or unsure? Ask in your issue or pull request – there are no wrong questions. Questions about how a tool works
belong in the tool's repository; for Twitch EventSub itself, the [Twitch Developer Forums](https://discuss.dev.twitch.com)
and the [Twitch Dev Docs](https://dev.twitch.tv/docs/eventsub/) are the better place.

## Further reading

- [Codebase Structure](https://github.com/twive-app/docs/blob/main/.github/CODEBASE.md) – folders, navigation, writing
  rules, design, sources of truth
- [Mintlify documentation](https://mintlify.com/docs) – components and `docs.json` settings
- [Security Policy](https://github.com/twive-app/docs/blob/main/.github/SECURITY.md)
- [Code of Conduct](https://github.com/twive-app/docs/blob/main/.github/CODE_OF_CONDUCT.md)
