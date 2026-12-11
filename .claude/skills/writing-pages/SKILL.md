---
name: writing-pages
description: How pages of the twive docs are written – English and German pages kept in step, the German wording and anchors, English style, never inventing facts, guides vs. reference, one topic per page, Markdown tables that fit the content column, app code in JavaScript and Python (a language dropdown), code block options, the One instance / Several instances tabs, Mintlify components, internal links and anchors, example URLs, MDX escaping and frontmatter. Use before writing or reviewing any .mdx page.
---

# Writing pages

Where a page goes is in `project-structure`, where its facts come from in `sources-of-truth`, the look in `design`.
This skill is where the writing rules live – `.github/CONTRIBUTING.md` lists them briefly for contributors.

## Two languages

Every page exists in **English** (at the root) and **German** (under `de/`, the same path). English is written first
and is the reference; the German page says the same – no more, no less – and changes **in the same pull request**.
`npm run languages` (part of `npm run check`) fails when they drift apart.

- **Same structure:** the same headings in the same order, the same tables, components and code blocks. Every German
  heading ends with the anchor of its English heading: `## Inaktive Apps {#inactive-apps}` – links and the language
  switcher keep their `#anchor`. Links on German pages go to `/de/…`.
- **Code stays as it is:** code, payloads, log lines, messages and close reasons are the same as on the English page.
  Translate only comments in examples written for the docs (never in the example client) and placeholder strings like
  `"deine Twitch-Client-ID"`. Code block titles are translated (`json Chat-Bot`), `Output`, `Log` and file names
  are not.
- **German style:** "du", short sentences, no anglicisms where a plain German word exists. Messages in backticks stay
  English, verbatim. A dash (–) with spaces joins a clause, like in English. Numbers use German decimals in prose
  (`41,25 s`) but stay as they are in code.
- **Words** – use these, always the same:

| English                               | German                                   |
|---------------------------------------|------------------------------------------|
| guide / reference                     | Anleitung / Referenz                     |
| the cloud / self-hosted / your own gateway | die Cloud / selbst gehostet / dein eigenes Gateway |
| by default                            | standardmäßig                            |
| user / channel / instance             | Nutzer / Kanal / Instanz                 |
| authorize / revoke                    | autorisieren / widerrufen                |
| subscription, conduit, shard, session, event, payload, heartbeat, scope, condition | unchanged (Subscription, Conduit, …) |
| close code / replay buffer / resume timeout | Close Code / Replay-Buffer / Resume-Timeout |
| client id / client secret / app access token | Client-ID / Client Secret / App Access Token |
| connect / reconnect / disconnect      | verbinden / neu verbinden / Verbindungsabbruch |

- **Tabs:** `Eine Instanz` and `Mehrere Instanzen` on German pages.
- **Diagrams:** German pages show the German version, `/images/diagrams/de/<name>.svg`, with a German `alt` text.
- **The HTTP API** pages come from `de/eventsub-gateway/reference/openapi.yaml`, a translated copy of the English
  document – change both. Their German titles give German URLs; `redirects` in `docs.json` map them to the English
  ones in both directions, so the switcher works (`project-structure`).

## Language and style

- **English**, in the style of the tool repositories' docs: short, direct sentences, the reader as "you", facts before
  advice, no marketing ("powerful", "seamless", "simply").
- Present tense, active voice: "The gateway closes the connection with `4004`", not "The connection will be closed".
- Names of opcodes, events, variables, fields, files and values in backticks; UI labels in *italics*
  (*Admin* → *Eggs* → *Import*).
- A dash (–) with spaces joins a clause, like in the tool repos.

## Facts

- **Never invent facts.** Document only what the tool's repository says – code, `docs/`, examples. A default, a limit,
  a message or a field you haven't found there doesn't go on the page.
- What isn't known yet is a comment in the page: `{/* TODO: limits of the cloud */}`.
- Messages and log lines are quoted **verbatim** from the code – never paraphrased inside backticks.

## Guides and reference

- **Guides** (`<tool>/guides/`, self-hosting, configuration, operations) explain how to do something, with examples, and
  link to the reference for the details.
- **Reference** (`<tool>/reference/`) lists fields, values and tables – complete, without long explanations – and links
  back to the guide that explains them.
- A fact lives in one place: the guide links to the reference field instead of repeating its table.
- **One page per topic.** A page that grows several unrelated topics is split; a topic is not spread over pages.

## Frontmatter

```mdx
---
title: "Sessions and resume"
description: "Keep a session across reconnects and get every missed event."
icon: "rotate"
---
```

`title` and `description` (one sentence, ends with a period) on every page, `icon` unused by other pages
(`project-structure`). The page starts with text, not a heading – the title is the H1.

## Tables

- **Markdown tables only** – no components for tabular data. Put a blank line before and after every table; text glued
  to a table breaks it.
- **They must fit the content column** (about 628 px). Mintlify gives every cell at least 150 px; `style.css` lowers that
  for tables with four or more columns. Prefer two or three columns; put versions or notes inside a cell instead of an
  extra column, and order columns so the long text is last.
- A `|` inside a cell – even inside backticks – ends the cell. Rephrase, or write it in the text above the table.
- Code in a cell doesn't break in the middle of a name (`style.css`), so the column is as wide as its longest name –
  keep names in the first column.
- Tables that mirror the code keep their columns and rows in the same shape: opcodes
  (`eventsub-gateway/reference/payloads-and-opcodes.mdx`), close codes (`close-codes.mdx`), gateway events
  (`events.mdx`), scopes (`event-types.mdx`), variables (`configuration/variables.mdx`) – see `sources-of-truth`.

## Code examples

- **App code in JavaScript and Python.** Every example of what an app does – connecting, heartbeats, RESUME, sharding,
  the HTTP API – exists in both, as a dropdown:

  ````mdx
  <CodeGroup dropdown>
  ```js Heartbeats
  …
  ```

  ```python Heartbeats
  …
  ```
  </CodeGroup>
  ````

  Both blocks get the **same title** naming the example (it stands on the left, the dropdown shows the language);
  Mintlify syncs the dropdowns of a page by language and remembers the choice. Python uses
  [`websockets`](https://websockets.readthedocs.io) (asyncio) and [`requests`](https://requests.readthedocs.io),
  Python ≥ 3.9 – say so where a page first needs them. Both versions do the same; test the Python one before it
  goes on a page. No other languages. The example client is the exception: it is the repository's JavaScript file
  and stays JavaScript only.
- **Not app code:** shell commands for running and operating (Docker,
  systemd, `curl` against `/health`) are `bash`; configuration and logs in their own language (`caddyfile`, `nginx`,
  `dotenv`, `ini`, `yaml`, `json`, `log`).
- **Generated examples:** the request examples Mintlify generates on the HTTP API pages come in cURL, JavaScript
  and Python (`api.examples.languages` in `docs.json`, see `design`).
- Shell commands are no language choice – no dropdown: run commands of both languages go side by side as tabs
  (`Bun`, `Node.js`, `Python`) or in the text ("With Python, start `python bot.py`").
- Examples use top-level `await` and `fetch`/`WebSocket` as in Bun and Node.js; say once on the page that Node.js needs
  `"type": "module"`.
- **Lines short enough not to scroll** at 13 px – break long calls over several lines, put long strings in a constant.
  What must stay long (a certificate path, the verbatim example client) may scroll.
- Code block options after the language: a title (`js client.js`), `lines`, `expandable` for long files, `wrap` **only
  for logs and messages** (`style.css` gives wrapped lines a hanging indent). There is no option for a start line.
- Output of an example goes into its own block with the title `Output` (e.g. `text Output`).
- JSON payloads are formatted with two spaces, one property per line, `…` for left-out values.
- Never real credentials – `process.env.TWITCH_CLIENT_ID`, `<client secret>`, `111` / `999` as user ids.

## One instance or several

Where the setup differs between one instance and several, use `<Tabs>` with exactly these two tabs (on German pages
`Eine Instanz` and `Mehrere Instanzen`):

```mdx
<Tabs>
  <Tab title="One instance">
    …
  </Tab>
  <Tab title="Several instances">
    …
  </Tab>
</Tabs>
```

## Cloud or self-hosted

A reader must always see whether something applies to the cloud (`gateway.twive.app`), to a self-hosted gateway or
to both. `eventsub-gateway/cloud-or-self-hosted.mdx` is the one page that compares them – the differences, what each one
gives and costs you, and who it fits. Nothing on it about the cloud that the sources don't say.

- **Words:** *the cloud* and *self-hosted* / *your own gateway* – not "hosted gateway" or "managed".
- **Self-hosted pages** (Self-hosting, Configuration, Operations) start with
  `<SelfHostedOnly />` from `/snippets/eventsub-gateway/self-hosted-only.mdx` (German pages: `/snippets/de/…`), right
  after the frontmatter.
- **Values that are settings** (a variable in `configuration/variables.mdx`) are written *by default* in guides and
  reference: "2 minutes by default". A fixed value never gets *by default*. German pages write *standardmäßig*. What
  *by default* means is explained once – in the overview and on `cloud-or-self-hosted.mdx` (*What stays the same*) –
  not in a callout on every page.
- **Where cloud and self-hosted differ in a guide** (URLs, a step only you can do), say both: a table with the rows
  `Cloud` and `Self-hosted`, or a bullet starting with **Self-hosted:**. Not as `<Tabs>` – tabs are only One instance /
  Several instances.
- What the cloud uses isn't in any repository yet – never state a cloud value; leave the `TODO` comments.

## Components

- Instructions as `<Steps>` / `<Step title="…">`.
- Warnings and hints as callouts: `<Note>`, `<Warning>`, `<Info>`, `<Check>`, `<Danger>` – one point each, short.
- Variants (Bun / Node.js, Caddy / Nginx, two layouts) as `<CodeGroup>` with a title on every block.
- Entry pages with `<Card>`s in `<Columns>` (Mintlify's replacement for `<CardGroup>`).
- Long optional details (excerpts of the example client) in `<Accordion>`s.
- Diagrams as `<img src="/images/diagrams/name.svg" alt="What the diagram shows" />` – never ASCII art, Mermaid or
  inline `<svg>` (`design`).

## Links

- Internal links are **root-relative without extension**: `[IDENTIFY](/eventsub-gateway/reference/identify)`, with an
  anchor where you mean a section (`/eventsub-gateway/configuration/limits#inactive-apps`). A link without the leading
  `/` resolves from the page's folder and breaks.
- Anchors are the heading in lower case with dashes. A heading with an apostrophe or other special characters gets an
  explicit anchor: `## Twitch's rate limit {#twitchs-rate-limit}`.
- Links to a tool's files go to its GitHub repository (`https://github.com/twive-app/eventsub-gateway/blob/main/…`).
- No link may point nowhere – `npm run broken-links` checks links and anchors.

## Example URLs

| Pages                                 | WebSocket                     | HTTP                                    |
|---------------------------------------|-------------------------------|-----------------------------------------|
| guides, reference, Get started        | `wss://gateway.twive.app/?v=1` | `https://api.twive.app`                |
| self-hosting, configuration, operations | `wss://gateway.example.com/?v=1` | `https://api.example.com`            |

## MDX

- Escape `<`, `{` and `}` in prose, or put them in backticks: `` `<client id>` ``.
- Comments are `{/* … */}`, never `<!-- … -->`.
- Indent the content of components by two spaces; a code block inside a `<Step>` is indented with it.
