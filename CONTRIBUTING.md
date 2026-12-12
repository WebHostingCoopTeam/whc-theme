# Contributing to @webhostingcoop/whc-theme

Thanks for helping improve WebHosting.coop. This repo is part of the
[WebHostingCoopTeam](https://github.com/WebHostingCoopTeam) properties;
developer documentation for all of them lives at
[dev.webhosting.coop](https://dev.webhosting.coop).

## Setup

- Node.js (see `engines` in `package.json`; CI uses Node 24).
- pnpm **12.29.0**, pinned via the `packageManager` field in
  `package.json` — `corepack enable` will pick it up automatically.

```sh
pnpm install --frozen-lockfile
```

## Before opening a pull request

```sh
pnpm test
pnpm build
```

- Brand-token changes must keep `tokens.css`, `tokens.js`, the `whc-light` preset, and `DESIGN.md` in agreement; `pnpm test` enforces this.
- Releases are published to npm from version tags by the publish workflow; do not bump the version in a feature PR unless asked.

- Keep pull requests focused; describe what changed and why.
- Never commit secrets, tokens, or `.env` files (`.env.example` is the
  template to copy from).
- By contributing you agree your contributions are licensed under
  GPL-3.0-only, the license of this repository (see `LICENSE`).
- Please follow the [Code of Conduct](CODE_OF_CONDUCT.md); report
  security issues per [SECURITY.md](SECURITY.md), not as public issues.
