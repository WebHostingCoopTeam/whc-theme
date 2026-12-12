# whc-example

Barebones example site for theming `@webhostingcoop/whc-theme`
locally. Private workspace app — never published, never in the
theme tarball.

From the repo root:

```sh
pnpm install
pnpm dev        # this app, http://localhost:3000
```

Edit `tokens.css` / `tailwind-v4.css` at the repo root and the page
hot-reloads (the theme is consumed from source via the workspace).
If you change a token value, update `tokens.js` to match —
`pnpm test` at the root cross-checks CSS against JS.

One page of specimens: palette swatches (named tokens + primary /
accent scales, with `--whc-*` names and hex values), typography,
buttons / links / form controls, cards / gradient / radii / shadow,
logo assets, a dark-surface preview, and header / topbar / footer
mocks. Labels only — no product content.

Dark mode: the theme has no dark-mode tokens or variant in v0.1.0,
so there is no toggle; dark sections compose the primary scale.
See the "Dark surface preview" section on the page.
