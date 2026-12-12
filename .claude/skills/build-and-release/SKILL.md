---
name: build-and-release
description: How the twive docs are checked and published – the npm scripts, Node.js version (.nvmrc, below 25), the Mintlify CLI package mint and how to update it, husky and commitlint, the GitHub workflows and their required checks, Dependabot, labels, the branches dev and main, publishing through the Mintlify GitHub App, custom domain and dashboard settings. Use when touching package.json, .nvmrc, .husky/, .mintignore, .github/ or when publishing.
---

# Build and release

The contributor setup and the publishing steps are in `.github/CONTRIBUTING.md` (*Set up the project*,
*Publishing (maintainers)*). This skill is the summary for changing those parts – keep the guide in sync with it.

## Commands

```bash
npm install            # the Mintlify CLI, opentype.js, commitlint, husky – and the commit-msg hook
                       # (no package-lock.json in the repository – it is in .gitignore)
npm run dev            # mint dev – preview at http://localhost:3000 (--port <n> for another one)
npm run validate       # mint validate – strict build, docs.json, openapi.yaml
npm run broken-links   # mint broken-links --check-anchors --check-redirects
npm run languages      # English and German pages match (scripts/check-languages.mjs)
npm run check          # all three – before finishing any change
npm run diagrams -- <Neulis_Neue_Bold.otf> <Neulis_Neue_Regular.otf>
npm run lint:commits   # commitlint for origin/dev..HEAD
```

- The CLI package is **`mint`** (not `mintlify`), a devDependency – run it through the scripts or `npx mint`. Current
  Mintlify guidance: `npx mint instructions <topic>` (e.g. `configure`, `write components`, `publish`,
  `troubleshoot`).
- **Updating the CLI:** `npm install --save-dev mint@latest`, then `npm run check` and a look at `npm run dev` –
  `mint update` only updates a global install. Dependabot does it weekly otherwise.
- The search only works on the published site – there is no index in `mint dev`.

## Node.js

Node.js ≥ 20.17 and below 25 (`engines` in `package.json`) – the Mintlify CLI doesn't run on Node.js 25. CI uses the
major version in `.nvmrc` (22). Change both together.

## Commits

`.husky/commit-msg` runs commitlint on every commit (`prepare: husky` installs it with `npm install`). The rules are in
`package.json` → `commitlint`: the Angular types, header ≤ 120 characters, scope in PascalCase (a warning). The scopes:
`EventSubGateway`, `Welcome`, `Navigation`, `Design`, `Diagrams` – a new tool adds its own. Dependabot's `build(deps)` /
`ci(deps)` only warn.

## Workflows

| Workflow                    | Runs on                                           | Does                                                     |
|-----------------------------|---------------------------------------------------|----------------------------------------------------------|
| `ci.yml`                    | push to `main`/`dev`, pull requests, by hand      | *Validate & links*, *Dependency review*, *Commit messages* |
| `dependabot-auto-merge.yml` | pull requests of Dependabot                       | auto-merge for minor and patch updates                   |
| `labels.yml`                | change of `.github/labels.yml` on `main`, by hand | syncs the labels                                         |

- The **job names are the required checks** of the branch rules – renaming one means changing the rules and the
  Contributing Guide.
- *Validate & links* runs `npm run validate`, `npm run broken-links` and `npm run languages` – the same as
  `npm run check`, so a local pass means a CI pass.
- *Dependency review* denies GPL/AGPL licenses and high vulnerabilities; *Commit messages* skips Dependabot.
- Every job has `timeout-minutes`, workflows default to `permissions: contents: read`, and jobs that write (labels,
  auto-merge) only run in `twive-app` (`github.repository_owner == 'twive-app'`), never in forks.
- There is no release or deploy workflow – Mintlify deploys by itself.

## Dependabot and labels

- `.github/dependabot.yml`: `npm` (development dependencies, minor and patch grouped) and `github-actions` (all
  grouped), every Monday 06:00 Europe/Berlin, against `dev`, prefixes `build` / `ci`.
- `.github/labels.yml`: kind (`bug`, `enhancement`, `breaking`, `dependencies`, `chore`), area (`eventsub-gateway`,
  `welcome`, `navigation`, `design`, `ci`), status and the closing labels. The issue forms use `bug` and `enhancement`,
  Dependabot `dependencies` and `ci` – keep them.

## Branches and publishing

- Pull requests go against **`dev`**, merged with a merge commit. **`main`** is what the site shows.
- Publishing is a pull request `dev` → `main`: the Mintlify GitHub App builds every push to `main`; the build shows on
  the dashboard's *Publishes* page, a failed build keeps the last good one live. Never say a change is live before the
  live page shows it.
- Hotfix: a pull request into `main`, then `main` back into `dev`.
- A docs change that belongs to a tool change is published once that tool version is released.

## Outside the repository

- Mintlify GitHub App on `twive-app` with *Only select repositories* → `docs` (works with a private repository);
  deployment branch `main`.
- Custom domain `docs.twive.app`: the TXT records `_acme-challenge` and `_cf-custom-hostname` first, then the CNAME to
  `cname.mintlify.builders`.
- Dashboard: the AI assistant off, no analytics or tracking integrations.

## Files that are no pages

`.mintignore` keeps `CLAUDE.md`, `README.md`, `.github/`, `.claude/`, `.husky/` and `scripts/` off the site –
Mintlify would otherwise publish their Markdown as hidden pages. Add any new non-documentation Markdown there.
