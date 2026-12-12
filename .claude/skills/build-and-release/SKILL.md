---
name: build-and-release
description: The tooling behind the twive docs – the Mintlify CLI package mint and how to update it, the Node.js version (.nvmrc, below 25), where the commit rules are configured, the GitHub workflows and their required checks, their permissions and fork guards, Dependabot, the labels, and what is set up outside the repository (Mintlify GitHub App, deployment branch, custom domain, dashboard). Use when touching package.json, .nvmrc, .husky/, .github/ or when a deploy doesn't arrive.
---

# Build and release

The commands are in `CLAUDE.md`; the setup, the commit rules and the publishing steps (`dev` → `main`, hotfix, tool
releases) in `.github/CONTRIBUTING.md`; `.mintignore` in `project-structure`. This skill holds what changing the
tooling needs on top – keep the Contributing Guide in sync with it.

## Mintlify CLI

- The package is **`mint`** (not `mintlify`), a devDependency – run it through the npm scripts or `npx mint`. Current
  Mintlify guidance: `npx mint instructions <topic>` (e.g. `configure`, `write components`, `publish`,
  `troubleshoot`).
- **Updating:** `npm install --save-dev mint@latest`, then `npm run check` and a look at `npm run dev` – `mint update`
  only updates a global install. Dependabot does it weekly otherwise.
- There is no `package-lock.json` in the repository (`.gitignore`) – `npm install` resolves the ranges of
  `package.json`, locally and in CI.
- The search only works on the published site – there is no index in `mint dev`. Never say a change is live before
  the live page shows it.

## Node.js

Node.js ≥ 20.17 and below 25 (`engines` in `package.json`) – the Mintlify CLI doesn't run on Node.js 25. CI uses the
major version in `.nvmrc` (22). Change both together.

## Commits

`.husky/commit-msg` runs commitlint on every commit (`prepare: husky` installs it with `npm install`); the rules are
in `package.json` → `commitlint`. The scopes are listed in `CLAUDE.md` and the Contributing Guide – a new tool adds
its own there; commitlint only warns on a scope that isn't PascalCase. Dependabot's `build(deps)` / `ci(deps)` only
warn.

## Workflows

| Workflow                    | Runs on                                           | Does                                                       |
|-----------------------------|---------------------------------------------------|------------------------------------------------------------|
| `ci.yml`                    | push to `main`/`dev`, pull requests, by hand      | *Validate & links*, *Dependency review*, *Commit messages* |
| `dependabot-auto-merge.yml` | pull requests of Dependabot                       | auto-merge for minor and patch updates                     |
| `labels.yml`                | change of `.github/labels.yml` on `main`, by hand | syncs the labels                                           |

- The **job names are the required checks** of the branch rules of `dev` and `main` – renaming one means changing
  the rules and the Contributing Guide. Dependabot's auto-merge relies on them: without required checks it would
  merge at once.
- *Validate & links* runs `npm run validate`, `npm run broken-links` and `npm run languages` – the same as
  `npm run check`, so a local pass means a CI pass.
- *Dependency review* denies GPL/AGPL licenses and high vulnerabilities (runtime dependencies – this repository only
  has development ones); *Commit messages* skips Dependabot.
- Every job has `timeout-minutes`, workflows default to `permissions: contents: read`, and jobs that write (labels,
  auto-merge) only run in `twive-app` (`github.repository_owner == 'twive-app'`), never in forks.
- There is no release or deploy workflow – Mintlify deploys by itself.

## Dependabot and labels

- `.github/dependabot.yml`: `npm` (development dependencies, minor and patch grouped) and `github-actions` (all
  grouped), every Monday 06:00 Europe/Berlin, against `dev`, prefixes `build` / `ci`.
- `.github/labels.yml`: kind (`bug`, `enhancement`, `breaking`, `dependencies`, `chore`), area (`eventsub-gateway`,
  `welcome`, `navigation`, `design`, `ci`), status and the closing labels. The issue forms use `bug` and `enhancement`,
  Dependabot `dependencies` and `ci` – keep them.

## Outside the repository

Set up once – check these when a deploy doesn't arrive or the domain fails:

- The Mintlify GitHub App on `twive-app` with access to `docs`; deployment branch `main` (dashboard → Git settings).
- `docs.twive.app`: a CNAME to `cname.mintlify.builders`, verified by the TXT records `_acme-challenge` and
  `_cf-custom-hostname`.
- Dashboard: the AI assistant off, no analytics or tracking integrations.
- GitHub: branch rules on `dev` and `main` with the three required checks, *Allow auto-merge*, the dependency graph,
  Dependabot alerts and private vulnerability reporting.
