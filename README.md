<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/twive-app/docs/main/.assets/docs-readme-banner.svg">
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/twive-app/docs/main/.assets/docs-readme-banner-dark.svg">
    <img src="https://raw.githubusercontent.com/twive-app/docs/main/.assets/docs-readme-banner-dark.svg" alt="docs" width="600"/>
  </picture>
</p>

<h1 align="center">twive.app Documentation</h1>

<p align="center">
  <strong>
    The documentation of the open-source twive tools for developers building on Twitch – served at
    <a href="https://docs.twive.app">docs.twive.app</a>.
  </strong>
</p>

<p align="center">
  <a href="https://docs.twive.app"><img src="https://img.shields.io/badge/docs-docs.twive.app-3B28CC" alt="docs.twive.app" /></a>
  <a href="https://github.com/twive-app/docs/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/twive-app/docs/ci.yml?branch=main&label=ci" alt="ci" /></a>
  <a href="https://github.com/twive-app/docs/blob/main/LICENSE"><img src="https://img.shields.io/github/license/twive-app/docs" alt="license" /></a>
  <a href="https://github.com/twive-app/docs/commits/main"><img src="https://img.shields.io/github/last-commit/twive-app/docs.svg?logo=github&logoColor=ffffff" alt="last commit" /></a>
</p>

## What's in here

The site is built with [Mintlify](https://mintlify.com): the pages are MDX files, `docs.json` holds the configuration
and the navigation, and Mintlify publishes the `main` branch. Its layout follows Discord's developer documentation –
Welcome, then one tab per tool with everything about it: guides, self-hosting, operations, reference and HTTP API. The
brand is twive's own. Every page is in English and, under `de/`, in German – the switcher in the navbar changes
the language.

| Tool                                                              | Tab              | Pages               |
|-------------------------------------------------------------------|------------------|---------------------|
| [EventSub Gateway](https://github.com/twive-app/eventsub-gateway) | EventSub Gateway | `eventsub-gateway/` |

The tool repositories are the source of truth – these pages document them. Something wrong on a page? Open a
[content issue](https://github.com/twive-app/docs/issues/new?template=content_issue.yml). A bug in a tool goes to the
tool's repository.

## Run it locally

You need Node.js ≥ 20.17 and below 25 (the Mintlify CLI doesn't run on Node.js 25).

```bash
npm install          # the Mintlify CLI (mint) and the commit tools
npm run dev          # preview at http://localhost:3000
npm run check        # mint validate, mint broken-links and the language check – before every pull request
```

Every command and how to make a change: the [Contributing Guide](.github/CONTRIBUTING.md).

## Documentation

| Document                                      | Content                                                                           |
|-----------------------------------------------|-----------------------------------------------------------------------------------|
| [Contributing](.github/CONTRIBUTING.md)       | Setup, writing rules, commit rules, typical changes, pull requests, publishing    |
| [Codebase](.github/CODEBASE.md)               | Folders, navigation, design and where each page's facts come from                 |
| [Security](.github/SECURITY.md)               | Report vulnerabilities privately, not as an issue                                 |
| [Code of Conduct](.github/CODE_OF_CONDUCT.md) | How we treat each other                                                           |

## Contributing

Contributions are welcome! Branch from `dev`, follow the writing and commit rules and open a pull request against
`dev` – the [Contributing Guide](.github/CONTRIBUTING.md) has the details.

## License

[MIT](LICENSE) – the twive docs are a part of [twive.app](https://twive.app) and not affiliated with Twitch. The font
files in `fonts/` are not covered: Neulis Neue keeps its own license, which covers its use as a web font on this site.
