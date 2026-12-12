# @webhostingcoop/whc-theme

The shared WebHosting.coop theme: one set of design tokens, theme
presets with a React chooser, and cross-site header/footer chrome
for every WHC site, so the main site, Townhall, and the blog stop
drifting apart. [DESIGN.md](DESIGN.md) is the grand source of truth
for the visual system; each consuming site keeps its own
`DESIGN.md` for site-specific surfaces and inherits everything
shared from here.

## Monorepo layout & theming locally

This repo is a pnpm-workspace monorepo. The theme package stays at
the **repo root** — that is deliberate: consumers install it as a
plain git dependency (`github:WebHostingCoopTeam/whc-theme#<sha>`)
with no path fragment, and `npm publish` runs from the root. The
only workspace app is the example site:

```
.                    @webhostingcoop/whc-theme (the package, published from here)
  tokens.css         --whc-* contract (brand-light values)
  tailwind-v4.css    Tailwind v4 entry (tokens + components + dark: variant)
  presets.js         six theme presets, apply/persist helpers, no-FOUC script
  react.js           ThemeProvider / ThemeChooser / useTheme (compiled JS)
  chrome.js          TopBar / Header / Footer cross-site chrome (compiled JS)
  components.css     chooser + chrome styles, driven by --whc-* tokens
  base.css, tokens.js, tailwind-preset.js, assets/
  DESIGN.md          grand design source of truth (+ .impeccable/design.json)
  apps/example/      @webhostingcoop/whc-example (private, never published)
  pnpm-workspace.yaml
```

The React components ship as **compiled JS with hand-written
`.d.ts` types**, committed to the repo — there is no build step and
consumers need **no `transpilePackages`**. React (`^18 || ^19`) is
an optional peer dependency: token/CSS-only consumers install
nothing extra. That also keeps git-dependency installs clean — no
`prepare` hook dragging the example app into consumer installs.

Themer workflow:

```sh
pnpm install     # workspace install (theme + example)
pnpm dev         # example site at http://localhost:3000
pnpm test        # token contract tests (CSS <-> JS cross-checks)
pnpm build       # tests + example production build
```

Edit `tokens.css`, `tailwind-v4.css`, `components.css`, or a preset
in `presets.js` at the root and the example hot-reloads — it
consumes the theme from source via `workspace:*`. If you change a
brand token value, update `tokens.js`, the `whc-light` preset, and
the DESIGN.md frontmatter to match; `pnpm test` fails until CSS,
JS, presets, and DESIGN.md agree. The example page is specimens
only, under the real chrome (`site="example"`, specimen anchors as
the local-nav slot): preset cards, palette swatches with token
names/values, typography, buttons/links/form controls,
cards/gradient/radii/shadow, logo assets, a `dark:` variant
specimen, and a dark-surface preview. Use the header theme chooser
to preview every preset live.

Notes:

- The root `tailwindcss` devDependency exists so
  `tailwind-v4.css`'s `@import "tailwindcss"` resolves from the
  repo root during local theming. It is a devDependency only —
  consumers bring their own Tailwind, and it is not installed for
  them.
- **Presets are the dark mode**: WHC Dark, OLED, and Copper Ember
  rewrite every `--whc-*` token and add the `dark` class the
  Tailwind `dark:` variant keys off (see
  [Presets, chooser & chrome](#presets-chooser--chrome)).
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
| `@webhostingcoop/whc-theme/presets` | Theme presets + `getThemeById`, `applyThemeVariables`, persistence helpers, `themeInitScript` (framework-agnostic, typed). |
| `@webhostingcoop/whc-theme/react` | `ThemeProvider`, `ThemeChooser`, `useTheme` (compiled JS + types, React peer). |
| `@webhostingcoop/whc-theme/chrome` | `TopBar`, `Header`, `Footer` cross-site chrome (compiled JS + types, React peer). |
| `@webhostingcoop/whc-theme/components.css` | Chooser + chrome styles. Already imported by `tailwind-v4.css` and `base.css`; import directly only with bare `tokens.css`. |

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

## Presets, chooser & chrome

Six presets, each a **full `--whc-*` token set** (every token
`tokens.css` defines), so switching never leaves stale variables:

| Preset | Category | Dark |
| --- | --- | --- |
| `whc-light` — WHC Light (brand default, exactly `tokens.css`) | brand | no |
| `whc-dark` — WHC Dark | brand | yes |
| `parchment` — Parchment | light | no |
| `solarized` — Solarized | light | no |
| `oled` — OLED | dark | yes |
| `copper-ember` — Copper Ember | dark | yes |

Wire-up for a Next/Tailwind v4 consumer (the CSS import above is
the only stylesheet import needed — it already carries
`components.css` and the class-keyed `dark:` variant):

```jsx
// app/layout.jsx
import { themeInitScript } from "@webhostingcoop/whc-theme/presets";
import { ThemeProvider } from "@webhostingcoop/whc-theme/react";
import { Footer, Header, TopBar } from "@webhostingcoop/whc-theme/chrome";
import logo from "@webhostingcoop/whc-theme/assets/new-logo.svg";
import footerLogo from "@webhostingcoop/whc-theme/assets/new-footer-logo.svg";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* No-FOUC: stamp the resolved preset before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <TopBar site="blog" />
          <Header site="blog" logoSrc={logo.src} localNav={/* site links */} />
          {children}
          <Footer site="blog" logoSrc={footerLogo.src} />
        </ThemeProvider>
      </body>
    </html>
  );
}
```

- `site` is `main` | `townhall` | `blog` | `example`. The chrome
  carries the unified nav (Hosting / Membership / About / Contact
  on webhosting.coop — relative on `main`, absolute elsewhere),
  Townhall and Blog links, the dashboard login
  (`https://dashboard.webhosting.coop/index.php/login`), phone
  855.512.2667, and the `ThemeChooser` in the header. Site-specific
  items go in the `localNav` prop (or children) slot; the logo is
  passed as `logoSrc` from the package assets through your bundler
  (a text wordmark renders when omitted).
- **Persistence:** selecting a theme persists immediately — cookie
  `whc-theme` with `Domain=.webhosting.coop` on `*.webhosting.coop`
  hosts (so the choice follows the visitor across the main site,
  Townhall, and the blog), `localStorage` everywhere else. First
  visits follow `prefers-color-scheme` (WHC Light vs WHC Dark) and
  nothing is stored until the visitor picks a theme. This is a
  deliberate deviation from the winnegansFake pattern this was
  adapted from: **no consent modal** — picking a theme is the
  consent, and the cookie carries only the preset id.
- **Dark behavior:** dark presets add the `dark` class and
  `data-theme` to `<html>` and set `color-scheme: dark`. The
  Tailwind `dark:` variant is keyed to that class, so it follows
  the chosen preset, not the OS.
- Framework-agnostic use: `applyThemeVariables(presetOrId)` from
  the `presets` entry sets the variables/class/`data-theme` on
  `<html>` (or a root you pass); `getThemeById`, `themePresets`,
  and the persistence helpers (`readStoredThemeId`,
  `persistThemeId`, `resolveInitialThemeId`) are exported too.
  Non-Tailwind consumers import `base.css` (tokens + defaults +
  component styles) or `tokens.css` + `components.css`.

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
[DESIGN.md](DESIGN.md) carries the same values as normative
frontmatter plus the preset table and component rules; the test
suite script-verifies DESIGN.md against `tokens.css` and the
presets, so the three cannot drift silently.

## Version matrix

| Consumer | Stack | Entry |
| --- | --- | --- |
| webhosting.coop (NextJS branch) | Next 15.5.12 / React 19 / Tailwind 4.1.18 | `tailwind-v4.css` |
| Townhall | Next 15.5.12 / React 19 / Tailwind 4.1.18 (upgrading from Next 14 / Tailwind 3) | `tailwind-v4.css` after upgrade; `tailwind-preset` until then |
| Blog | Next 15.5.12 / React 19 / Tailwind 4.1.18 | `tailwind-v4.css` |
| Anything without Tailwind | — | `base.css` / `tokens.css` (+ `components.css` for chrome) |
| React 18 or 19 apps | peer `react: ^18 \|\| ^19` | `react` + `chrome` entries (compiled JS, no `transpilePackages`) |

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

Publishing is automated via **npm trusted publishing (OIDC)** —
`.github/workflows/publish.yml`, no npm token secret anywhere.
The package already exists on npm, so no manual bootstrap publish
is needed.

One-time setup (Josh, on npmjs.com): package
`@webhostingcoop/whc-theme` → Settings → Trusted publishing →
GitHub Actions → organization `WebHostingCoopTeam`, repository
`whc-theme`, workflow filename `publish.yml`, and explicitly
**allow `npm publish`** (new trusted-publisher configurations may
default to staged publishing; direct publish must be allowed).
Until that is configured the workflow is inert — it only runs on
`v*` tags (or manual dispatch) and cannot publish without the
trusted-publisher grant.

Then every release is:

```sh
# bump "version" in package.json, commit, then:
git tag vX.Y.Z
git push origin vX.Y.Z
```

The workflow verifies the tag matches `package.json`, asserts
npm >= 11.5.1 (Node 24), runs `pnpm install --frozen-lockfile`
and `pnpm build` (tests + example build), and publishes from the
repo root with `npm publish --access public`; provenance is
automatic under trusted publishing (`publishConfig` also sets it
explicitly). `apps/example` is private and excluded by the
`files` allowlist — sanity-check any time with
`npm pack --dry-run` at the root.

Current version is `0.1.0`, so the first automated release is tag
`v0.1.0`, pushed once the trusted publisher is configured. After
that first publish, consumers switch their dependency from the
git-SHA pin to `"^0.1.0"`.

## Why components ship as compiled JS

The chooser and chrome are hand-authored in `React.createElement`
form (no JSX/TS syntax) with hand-written `.d.ts` types, committed
to the repo. That keeps the original v0.1.0 constraints intact —
no build step, no `prepare` hook, no `transpilePackages`, React as
an optional peer (`^18 || ^19`) so token-only consumers are
unaffected — while ending the per-site header/footer drift.
Styling is plain CSS on the `--whc-*` tokens (`components.css`),
so the chrome repaints with the active preset and needs no icon
library (inline SVG only).

## License

GPL-3.0-only. See [LICENSE](LICENSE).
