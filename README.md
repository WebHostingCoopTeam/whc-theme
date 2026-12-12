# @webhostingcoop/whc-theme

The shared WebHosting.coop theme: one set of design tokens for every
WHC site, so the main site, Townhall, and the blog stop drifting
apart. Tokens only — no React components (see
[Why no components](#why-no-components)).

## Monorepo layout & theming locally

This repo is a pnpm-workspace monorepo. The theme package stays at
the **repo root** — that is deliberate: consumers install it as a
plain git dependency (`github:WebHostingCoopTeam/whc-theme#<sha>`)
with no path fragment, and `npm publish` runs from the root. The
only workspace app is the example site:

```
.                    @webhostingcoop/whc-theme (the package, published from here)
  tokens.css         --whc-* contract
  tailwind-v4.css    Tailwind v4 entry
  base.css, tokens.js, tailwind-preset.js, assets/
  apps/example/      @webhostingcoop/whc-example (private, never published)
  pnpm-workspace.yaml
```

Themer workflow:

```sh
pnpm install     # workspace install (theme + example)
pnpm dev         # example site at http://localhost:3000
pnpm test        # token contract tests (CSS <-> JS cross-checks)
pnpm build       # tests + example production build
```

Edit `tokens.css` or `tailwind-v4.css` at the root and the example
hot-reloads — it consumes the theme from source via
`workspace:*`. If you change a token value, update `tokens.js` to
match; `pnpm test` fails until CSS and JS agree. The example page
is specimens only: palette swatches with token names/values,
typography, buttons/links/form controls, cards/gradient/radii/
shadow, logo assets, a dark-surface preview, and header/topbar/
footer mocks.

Notes:

- The root `tailwindcss` devDependency exists so
  `tailwind-v4.css`'s `@import "tailwindcss"` resolves from the
  repo root during local theming. It is a devDependency only —
  consumers bring their own Tailwind, and it is not installed for
  them.
- **No dark mode in v0.1.0**: there are no dark `--whc-*` values
  or a dark variant, so the example has no toggle. Dark sections
  compose the primary scale (see the example's dark-surface
  preview). A real dark mode is a future, deliberate token change.
- The example is excluded from the published tarball by the
  `files` allowlist; verify with `npm pack --dry-run` at the root.

## Entries

| Import | What it is |
| --- | --- |
| `@webhostingcoop/whc-theme/tailwind-v4.css` | **Primary entry.** Tailwind CSS v4 theme (`@theme`) + tokens. Imports `tailwindcss` itself. |
| `@webhostingcoop/whc-theme/tokens.css` | Framework-agnostic `--whc-*` CSS custom properties on `:root`. |
| `@webhostingcoop/whc-theme/base.css` | Minimal element defaults (body/headings/links/focus) built on the tokens. Imports `tokens.css`. |
| `@webhostingcoop/whc-theme/tokens` | The same tokens as JS values (ESM + types), for canvas/SVG/meta `theme-color`. |
| `@webhostingcoop/whc-theme/tailwind-preset` | Tailwind CSS v3 preset, for external / not-yet-migrated v3 consumers only. |
| `@webhostingcoop/whc-theme/assets/*` | Logo SVGs: `new-logo.svg`, `new-footer-logo.svg`, `webhosting-coop-logo.svg`, `footer-logo.svg`, `whc.svg`. |

## Usage

### Tailwind v4 (all current consumers: Next 15.5 / React 19 / Tailwind 4.1)

One import in your global stylesheet — it pulls in `tailwindcss`
and the tokens, so do **not** also `@import "tailwindcss"` (that
would emit preflight and utilities twice):

```css
@import "@webhostingcoop/whc-theme/tailwind-v4.css";
```

Utilities: `bg-primary-500`, `text-accent-400`, `text-ink`,
`text-body` / `text-text`, `bg-bg`, `bg-surface`, `border-line` /
`border-border`, `font-sans` (Raleway), `rounded-whc`,
`rounded-whc-lg`, `rounded-whc-pill`, `shadow-whc`, and the named
brand colours (`bg-primary`, `bg-primary-dark`, `bg-primary-deep`,
`bg-primary-light`, `bg-accent`, `bg-accent-light`). The raw
`--whc-*` variables are also available for hand-written CSS.

Load Raleway however your app already does (e.g. `next/font` with
`variable: "--font-raleway"`); `--whc-font-sans` prefers
`--font-raleway` and falls back to a locally available `"Raleway"`.

### No Tailwind

```css
@import "@webhostingcoop/whc-theme/base.css";   /* tokens + element defaults */
/* or tokens alone: */
@import "@webhostingcoop/whc-theme/tokens.css";
```

Then use the variables directly: `color: var(--whc-ink)`,
`background: var(--whc-gradient)`, etc.

### Tailwind v3 (legacy / external)

```js
// tailwind.config.js
import whcPreset from "@webhostingcoop/whc-theme/tailwind-preset";

export default {
  presets: [whcPreset],
  content: ["./src/**/*.{ts,tsx}"],
};
```

Note: the preset overrides `sm/md/lg/xl` screens to the legacy WHC
breakpoints (576/768/992/1200px); they will not match Tailwind v3
defaults. `2xl` keeps the v3 default.

### JS tokens

```js
import tokens, { colors, primary, accent } from "@webhostingcoop/whc-theme/tokens";

colors.primary; // "#0c719e"
primary[800];   // "#083f59"
```

### Logos

```js
import logoUrl from "@webhostingcoop/whc-theme/assets/new-logo.svg";
```

(Or copy/reference the files from `node_modules` in your build, per
your bundler's asset handling.)

## Palette reconciliation

Two palettes had grown up independently: the legacy main site
(`css/styles.css`) and the blog's derived cobalt/copper. The legacy
blues win for the primary scale; the accent scale is one warm ramp
running from the legacy amber to the blog copper; the blog's warm
page background is adopted.

| Token | Value | Source / decision |
| --- | --- | --- |
| `--whc-primary` / `primary-500` | `#0c719e` | Legacy main blue (42 uses in `styles.css`). Blog cobalt `#005a9c` sits between steps 500–600 and is superseded. |
| `--whc-primary-dark` / `primary-800` | `#083f59` | Legacy darkest blue (44 uses); gradient start. |
| `--whc-primary-deep` / `primary-900`, `--whc-ink` | `#003c5a` | Legacy deep blue; heading/ink colour. |
| `--whc-primary-light` / `primary-600` | `#056c92` | Legacy mid blue. |
| `primary-700` | `#004d78` | Legacy blue. Other legacy variants (`#284e67`, `#1c4965`, `#02425e`) are folded into the scale, not kept as separate tokens. |
| `primary-200` | `#b7d6e3` | Legacy light blue. |
| `primary-300` | `#68b2de` | Legacy footer border blue. |
| `--whc-accent` / `accent-400` | `#efa649` | Legacy amber. Use black/dark text on it. |
| `--whc-accent-light` / `accent-200` | `#fad35c` | Legacy amber hover. |
| `accent-500` / `accent-600` | `#f58220` / `#d95d16` | Blog copper / dark copper. The scale hue-shifts amber→copper downward on purpose: one warm ramp, not two accents. Legacy rare orange `#ff8000` is folded into `accent-500`. |
| `--whc-text` | `#333333` | Legacy body text. |
| `--whc-bg` | `#f8f7f4` | Blog warm off-white page background (adopted over plain white). |
| `--whc-surface` / `--whc-border` / `--whc-muted` | `#f2f7fa` / `#d4e2ea` / `#5f737d` | Blue-tinted neutrals derived from the primary scale. |
| `--whc-radius` / `--whc-radius-lg` / `--whc-radius-pill` | `0.375rem` / `0.75rem` / `60px` | Legacy radii were 3–4px / 6px / 60px pill; `radius` keeps the 6px step, `radius-lg` is the card step, pill preserves 60px. |
| `--whc-gradient` | `#083f59 → #0c719e` | Legacy brand gradient. |
| Breakpoints (JS/preset) | 576 / 768 / 992 / 1200 | Legacy `styles.css`. Tailwind v4 consumers keep v4's default screens; these are exported for reference and the v3 preset. |
| `--whc-font-sans` | Raleway stack | Legacy + current consumers. |

The `--whc-*` names are the stable contract. Values may be tuned
in minor releases; names will not change without a major bump.

## Version matrix

| Consumer | Stack | Entry |
| --- | --- | --- |
| webhosting.coop (NextJS branch) | Next 15.5.12 / React 19 / Tailwind 4.1.18 | `tailwind-v4.css` |
| Townhall | Next 15.5.12 / React 19 / Tailwind 4.1.18 (upgrading from Next 14 / Tailwind 3) | `tailwind-v4.css` after upgrade; `tailwind-preset` until then |
| Blog | Next 15.5.12 / React 19 / Tailwind 4.1.18 | `tailwind-v4.css` |
| Anything without Tailwind | — | `base.css` / `tokens.css` |

## Installing (until published)

This package is publish-ready but **not yet on npm**. Until it is
published, consumers pin the git commit:

```json
{
  "dependencies": {
    "@webhostingcoop/whc-theme": "github:WebHostingCoopTeam/whc-theme#<full-commit-sha>"
  }
}
```

The theme package is the repo root, so the git pin needs no path
fragment even though the repo is a monorepo; the example app is
not part of the installed package. Re-pin to the newest commit
whenever the theme changes. Once published, switch the dependency
to `"^0.1.0"` and drop the git pin.

## Publishing (maintainer step)

From the **repo root** (the theme package; `apps/example` is
private and excluded by the `files` allowlist):

```sh
pnpm build           # tests + example build
npm pack --dry-run   # sanity-check the file list: theme only, no apps/
npm publish --access public
```

`publishConfig.access` is already `public`, so plain `npm publish`
also works. Publishing requires npm auth with rights to the
`@webhostingcoop` scope.

## Why no components

v0.1.0 ships tokens, CSS, and assets only. Prebuilt React
components would need a build step (JSX/TS compilation, `"use
client"` boundaries, React peer-dependency management) and would
couple every consumer to this package's React version — a bad
trade while consumers are mid-migration. Each app keeps its own
components and styles them from the shared tokens, which is where
the visual drift actually was. Components can be revisited once
all consumers are on the same Next/React/Tailwind versions.

## License

GPL-3.0-only. See [LICENSE](LICENSE).
