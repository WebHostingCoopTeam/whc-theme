# whc-example

Barebones example site for theming `@webhostingcoop/whc-theme`
locally. Private workspace app — never published, never in the
theme tarball.

From the repo root:

```sh
pnpm install
pnpm dev        # this app, http://localhost:3000
```

Edit `tokens.css`, `tailwind-v4.css`, `components.css`, or a preset
in `presets.js` at the root and the page hot-reloads (the theme is
consumed from source via the workspace). If you change a brand
token value, update `tokens.js`, the `whc-light` preset, and
DESIGN.md too — `pnpm test` at the root cross-checks them all.

The page renders under the real cross-site chrome
(`TopBar`/`Header`/`Footer` with `site="example"`, specimen anchors
as the local-nav slot), wrapped in `ThemeProvider` with the
no-FOUC `themeInitScript` in the head. Use the header theme
chooser to preview all six presets (WHC Light/Dark, Parchment,
Solarized, OLED, Copper Ember); the choice persists in
localStorage here (on `*.webhosting.coop` it would be the shared
`.webhosting.coop` cookie).

One page of specimens: preset cards, palette swatches (named
tokens + primary / accent scales, with `--whc-*` names and hex
values), typography, buttons / links / form controls, cards /
gradient / radii / shadow, logo assets, a `dark:` variant
specimen, and a dark-surface preview. Labels only — no product
content.
