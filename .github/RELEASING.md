# Releasing

For maintainers: how a change gets from `dev` to [docs.twive.app](https://docs.twive.app). There are no versions or
tags – the site always shows `main`, and [Mintlify](https://mintlify.com) publishes every push to it. The workflows in
[`workflows/`](workflows) only check; [section 3](#3-workflows) lists them.

- [1. Branches](#1-branches)
- [2. Publishing](#2-publishing)
- [3. Workflows](#3-workflows)
- [4. When something goes wrong](#4-when-something-goes-wrong)
- [5. Hotfix](#5-hotfix)
- [6. Once, before the site goes live](#6-once-before-the-site-goes-live)
- [7. Open items](#7-open-items)
- [8. Checklist](#8-checklist)

## 1. Branches

Pull requests go against `dev` and are merged with a merge commit. `main` is what the site shows:

1. Open a pull request `dev` → `main`.
2. Wait for the [checks](#checks) of *Continuous Integration* (`ci.yml`): *Validate & links*, *Dependency review* and
   *Commit messages*.
3. Merge with a normal merge commit.

Publish when a tool's release needs it: a docs pull request that belongs to a tool's pull request goes to `main` once
that tool version is released – the site must not describe behavior nobody can run yet.

## 2. Publishing

1. **Merge into `main`** (section 1). Mintlify's GitHub App sees the push and builds the site – there is no publish
   command.
2. **Watch the build** on the Mintlify dashboard under *Publishes*. It takes from 30 seconds to a few minutes. A failed
   build doesn't replace the site: the live site keeps the last good build.
3. **Verify** on [docs.twive.app](https://docs.twive.app): open the changed pages, and try the search – it only works
   on the published site, not in `npm run dev`. A change isn't published until the live page shows it.

## 3. Workflows

| Workflow                    | Runs on                                           | Does                                                                                             |
|-----------------------------|---------------------------------------------------|--------------------------------------------------------------------------------------------------|
| `ci.yml`                    | push to `main`/`dev`, pull requests, by hand      | the checks below                                                                                 |
| `dependabot-auto-merge.yml` | pull requests of Dependabot                       | turns on auto-merge for minor and patch updates ([section 6](#6-once-before-the-site-goes-live)) |
| `labels.yml`                | change of `.github/labels.yml` on `main`, by hand | creates and updates the repository labels                                                        |

### Checks

`ci.yml` (*Continuous Integration*) runs these jobs – their names are the required checks of the branch rules:

- **Validate & links:** `npm install`, `mint validate` (every page, `docs.json` and the OpenAPI document in a strict build)
  and `mint broken-links --check-anchors --check-redirects` – the same as `npm run check`.
- **Dependency review** and **Commit messages** (commitlint) – pull requests only.

[Dependabot](dependabot.yml) opens pull requests against `dev` every Monday for the npm packages (grouped minor and
patch updates of the Mintlify CLI and the commit tools) and the GitHub Actions. A Mintlify CLI update can change what
`mint validate` accepts – a red check on such a pull request shows a page to fix, not a broken update.

## 4. When something goes wrong

**The Mintlify build failed:** the error is on the *Publishes* page. Fix it with a pull request (`npm run check` should
have caught it – if it didn't, the cause is often a Mintlify setting outside the repository), merge it through `dev` →
`main` or as a [hotfix](#5-hotfix). Nothing deployed at all: check that the GitHub App can reach this repository and
that `main` is the deployment branch, then start a deploy by hand from the dashboard.

**A published page is wrong:** fix it like any change. If it is urgent, use a [hotfix](#5-hotfix).

**A page moved and old links break:** add a redirect to `redirects` in `docs.json` – never leave an old URL pointing
nowhere.

## 5. Hotfix

1. Fix via a pull request into `main` – directly, or through `dev` → `main` if `dev` has nothing that shouldn't be
   published yet.
2. Merge `main` back into `dev` (pull request `main` → `dev`) so the fix isn't lost.

## 6. Once, before the site goes live

- **Mintlify:** install the Mintlify GitHub App on the `twive-app` organization with *Only select repositories* →
  `docs` (it works with a private repository), and set `main` as the deployment branch in the dashboard's Git settings.
- **Custom domain:** add `docs.twive.app` in the dashboard, create the two TXT records it shows (`_acme-challenge` and
  `_cf-custom-hostname`) first, then the CNAME to `cname.mintlify.builders`.
- **Dashboard settings:** keep the AI assistant switched off – `style.css` only hides its buttons. No analytics or
  tracking integrations.
- **Branch rules:** require the checks *Validate & links*, *Commit messages* and *Dependency review* (all from
  `ci.yml`) for `dev` and `main`.
- **Auto-merge:** *Settings → General → Pull Requests → Allow auto-merge*. `dependabot-auto-merge.yml` turns it on for
  minor and patch updates of Dependabot, which then merge into `dev` once the required checks are green – so the
  branch rules of `dev` above must be in place first, or they would merge at once.
- **Labels:** run *Labels* (`labels.yml`) once by hand – it creates the labels of `.github/labels.yml` that
  `dependabot.yml` and the issue forms use. Afterwards it runs on every change of that file on `main`.
- **Security:** *Settings → Security* (Advanced Security / Code security): enable the dependency graph (the dependency
  review needs it), Dependabot alerts and private vulnerability reporting (`SECURITY.md` links to it).

## 7. Open items

- **Cloud (gateway.twive.app):** limits, pricing and availability of the cloud aren't documented yet – see the
  `TODO` comments in `eventsub-gateway/cloud-or-self-hosted.mdx`.
- **More anchors:** a community channel and a status page (`navigation.global.anchors` in `docs.json` and
  `eventsub-gateway/getting-help.mdx`) once they exist.

## 8. Checklist

- [ ] Pull request `dev` → `main` merged, all checks green
- [ ] Tool pull requests the change belongs to are released
- [ ] Mintlify build on *Publishes* succeeded
- [ ] The changed pages show the change on docs.twive.app – in English and German –, the search finds them
- [ ] Moved pages: the old URLs redirect
- [ ] Hotfix only: `main` merged back into `dev`
