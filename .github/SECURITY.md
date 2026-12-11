# Security Policy

## Reporting a vulnerability

**Please do not report security vulnerabilities through public GitHub issues, discussions or pull requests.**

This repository is the documentation site. A vulnerability in a **tool** goes to that tool's repository – for the
EventSub Gateway: [**Report a vulnerability**](https://github.com/twive-app/eventsub-gateway/security/advisories/new)
(see its [Security Policy](https://github.com/twive-app/eventsub-gateway/blob/main/.github/SECURITY.md)).

For the documentation site itself, use GitHub's private vulnerability reporting:
[**Report a vulnerability**](https://github.com/twive-app/docs/security/advisories/new) (Security tab → Advisories →
Report a vulnerability). Only the maintainers can see your report.

Please include as much of the following as you can:

- the page (URL) and the file in this repository
- a description of the issue and its impact
- steps to reproduce or a proof of concept

## Supported versions

| Version                              | Supported |
|--------------------------------------|-----------|
| the live site (`main`)               | ✅        |
| `dev` and other branches             | ❌        |

## Scope

Examples of what we consider a vulnerability:

- real client secrets, access tokens, webhook secrets or other credentials in a page, an example or the history of
  this repository
- an example or instruction that makes readers deploy something insecure – e.g. code that exposes a client secret to
  browsers, or a proxy setup that lets clients spoof their address
- script or markup in a page, `style.css` or a diagram that runs on readers' browsers or sends their data anywhere
- a link to a download or an image that was replaced with something malicious

Not in scope:

- vulnerabilities in the tools – report them in the tool's repository (above)
- issues in Mintlify, which builds and hosts the site – report them to [Mintlify](https://mintlify.com)
- issues in Twitch itself – report them to [Twitch](https://www.twitch.tv/p/legal/security/)

## What happens next

This is a small project maintained in our spare time, so we can't promise fixed response times. On a best-effort basis
we will:

1. confirm that we received your report,
2. investigate it and fix the site (we may ask you for more details),
3. publish a [security advisory](https://github.com/twive-app/docs/security/advisories) where readers have to act,
4. credit you in the advisory – unless you prefer to stay anonymous.

Please give us a reasonable amount of time to fix it before you disclose the issue publicly.
