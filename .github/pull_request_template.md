<!-- Thanks for contributing! Pull requests go against `dev`. Please fill in what applies and delete the rest. -->

## What does this change?

<!-- A short summary – which pages (tool, group) and why. -->

Closes #

## Source

<!-- Where the facts come from – a file, a line or a pull request in the tool's repository, e.g.
     twive-app/eventsub-gateway#123. A change to a tool's protocol or configuration links the tool's pull request,
     and that one links back here. -->

-

## Moved or removed pages

<!-- Only if a page moves, is renamed or disappears: the old and the new path, and the redirect in docs.json. Delete
     the section otherwise. -->

## Checklist

- [ ] Every fact is from the tool's repository – nothing guessed; what isn't known yet is a `{/* TODO: … */}` comment
- [ ] Every commit is a [conventional commit](https://www.conventionalcommits.org) (`type(Scope): subject`, see the
  [Contributing Guide](https://github.com/twive-app/docs/blob/main/.github/CONTRIBUTING.md))
- [ ] `npm run check` passes, and I opened the changed pages in `npm run dev`
- [ ] The German page under `de/` says the same as the English one – or I wrote below that it still needs a translation
- [ ] The [writing rules](https://github.com/twive-app/docs/blob/main/.github/CONTRIBUTING.md#writing-rules) are
  followed – Markdown tables, app code in JavaScript and Python, `One instance` / `Several instances` tabs, root-relative
  links
- [ ] A new page has `title`, `description` and an `icon`, and is in the navigation in `docs.json`
- [ ] Tables that mirror the code (opcodes, close codes, gateway events, scopes, variables) still match it
- [ ] Diagrams are changed in `scripts/build-diagrams.mjs` and rebuilt, not edited as SVG
- [ ] No secrets – real client secrets, tokens or webhook secrets – in pages, examples or screenshots
- [ ] Made with AI help (e.g. Claude Code)? Then I have reviewed every change myself – leave unchecked if not

<!-- Pull requests are merged into dev with a merge commit; main is published to docs.twive.app (see
     .github/RELEASING.md). -->
