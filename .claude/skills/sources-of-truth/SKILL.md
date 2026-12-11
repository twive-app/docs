---
name: sources-of-truth
description: Where the facts of the twive docs come from – the tool repositories, never this repo – with the files each page follows (protocol, close codes, events, scope rules, configuration, webhook, shutdown, Pelican egg, log messages, the example client copy), what must not be read or changed in the tool repos, TODO comments for unknown facts, and pull requests that change a tool together with its docs. Use before writing or checking any fact about a tool, and when a tool changed.
---

# Sources of truth

How a page is written is in `writing-pages`. This skill says where its facts come from – `.github/CODEBASE.md` sums it
up. When a page starts to follow another file, add it to the table below.

## The rule

The **tool repositories** are the source of truth – never this repository, never memory, never a guess. Each page
documents its tool's code, its `docs/` and its examples. Clone the tool next to this repository:

```
../eventsub-gateway     https://github.com/twive-app/eventsub-gateway
```

What the tool's repository doesn't say doesn't go on a page – leave `{/* TODO: … */}` instead, and mention it in the
pull request.

## Never in the tool repositories

- **Don't read** `tests/`, `.env` or `config/config.json` of the gateway – they hold local settings and credentials,
  not documentation.
- **Don't change anything** in the tool repositories or in `twitch-dev-types` while working on the docs. A change there
  is a pull request of its own, in that repository.

## EventSub Gateway

| Page or table                                                         | Follows                                                                                             |
|-----------------------------------------------------------------------|-----------------------------------------------------------------------------------------------------|
| protocol: opcodes, payloads, IDENTIFY, READY, RESUME, events          | `src/gateway/GatewayProtocol.ts`, `docs/GATEWAY.md`                                                 |
| `reference/payloads-and-opcodes.mdx`, `close-codes.mdx`, `events.mdx` | the same – keep their columns; close reasons and INVALID_SESSION messages from `src/gateway/`       |
| `reference/event-types.mdx` (scope tables)                            | `src/twitch/eventsub/EventSubScopeRules.ts` (`EventSubScopeService.ts` for `channel.moderate`)     |
| `configuration/variables.mdx` (defaults, ranges, startup messages)    | `src/core/config/` – `ConfigSchema.ts`, `EnvMapping.ts`, `ConfigManager.ts`; `docs/CONFIGURATION.md` |
| `self-hosting/requirements.mdx` – the webhook table                   | `EventSubWebhookController.ts`                                                                      |
| `self-hosting/requirements.mdx` – *Starting and stopping*             | the `@ShutdownHook`s in `src/`                                                                      |
| `self-hosting/pelican.mdx` – the variable table                       | `pelican/egg-eventsub-gateway.yaml`                                                                 |
| `self-hosting/docker-compose.mdx`, `reverse-proxy.mdx`                | `compose.yml`, `Caddyfile`, `docs/SETUP.md`                                                         |
| log messages (monitoring, troubleshooting, Redis)                     | the `logger.*` calls in `src/` – quoted verbatim                                                    |
| `guides/example-client.mdx`                                           | `examples/eventsub-gateway-client.mjs` – a copy, see below                                          |
| `reference/openapi.yaml` (HTTP API)                                   | the `@Route`s of the `…Controller`s in `src/`                                                       |
| `reference/openapi.yaml` – the error examples                         | the `HttpErrorResponse.format` calls in `EventSubSubscriptionController.ts` – verbatim, both languages |
| image tags, versions                                                  | `.github/RELEASING.md`, `docs/SETUP.md`                                                             |

The cloud (`gateway.twive.app`, `api.twive.app`): limits, pricing and availability aren't documented in any
repository yet – the `TODO` comments in `eventsub-gateway/cloud-or-self-hosted.mdx` stay until they are.

## The example client

`guides/example-client.mdx` shows the whole of `examples/eventsub-gateway-client.mjs` – **without its header comment**,
shown as `eventsub-gateway-client.js` – plus excerpts of it in accordions. When the file changes in the gateway:

1. Copy the file again (everything after the header comment), unchanged – no reformatting, even where a line scrolls –
   into the English **and** the German page (`de/…/example-client.mdx`); `npm run languages` fails if they differ.
2. Check every excerpt in the accordions still matches the file line by line.
3. Check the explanations around them still describe what the code does.

The page must never show code the repository doesn't have.

## When a tool changes

A change to a tool's protocol or configuration belongs to the **tool's** pull request: open the docs pull request
together with it, link both to each other, and merge neither without the other. Publish (`dev` → `main`) once the tool
version with the change is released – see `build-and-release`.

After a tool change, check every page and table that mirrors the changed files (above) – row by row, not only the
ones the pull request mentions – in English and German.
