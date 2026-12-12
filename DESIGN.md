---
name: WebHosting.coop
description: Shared design system for webhosting.coop, Townhall, and the blog — legacy brand blues, one amber-to-copper accent ramp, Raleway, and visitor-selectable theme presets.
colors:
  primary: "#0c719e"
  primary-dark: "#083f59"
  primary-deep: "#003c5a"
  primary-light: "#056c92"
  accent: "#efa649"
  accent-light: "#fad35c"
  ink: "#003c5a"
  text: "#333333"
  muted: "#5f737d"
  bg: "#f8f7f4"
  surface: "#f2f7fa"
  border: "#d4e2ea"
  primary-50: "#eef6fa"
  primary-100: "#d9ecf4"
  primary-200: "#b7d6e3"
  primary-300: "#68b2de"
  primary-400: "#3d94ba"
  primary-500: "#0c719e"
  primary-600: "#056c92"
  primary-700: "#004d78"
  primary-800: "#083f59"
  primary-900: "#003c5a"
  accent-50: "#fdf6e9"
  accent-100: "#fceccb"
  accent-200: "#fad35c"
  accent-300: "#f7c65c"
  accent-400: "#efa649"
  accent-500: "#f58220"
  accent-600: "#d95d16"
  accent-700: "#b44a12"
  accent-800: "#8a3a12"
  accent-900: "#5c270d"
typography:
  display:
    fontFamily: "var(--font-raleway, \"Raleway\"), \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "3rem"
    fontWeight: 800
    lineHeight: 1.2
  headline:
    fontFamily: "var(--font-raleway, \"Raleway\"), \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 1.2
  title:
    fontFamily: "var(--font-raleway, \"Raleway\"), \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "var(--font-raleway, \"Raleway\"), \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "var(--font-raleway, \"Raleway\"), \"Helvetica Neue\", Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 700
    lineHeight: 1.4
rounded:
  whc: "0.375rem"
  whc-lg: "0.75rem"
  whc-pill: "60px"
spacing:
  container: "72rem"
  gutter: "1.5rem"
  section: "2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.whc}"
    padding: "0.625rem 1.25rem"
    typography: "{typography.label}"
  button-primary-hover:
    backgroundColor: "{colors.primary-dark}"
    textColor: "#ffffff"
    rounded: "{rounded.whc}"
    padding: "0.625rem 1.25rem"
  button-accent:
    backgroundColor: "{colors.accent}"
    textColor: "#000000"
    rounded: "{rounded.whc}"
    padding: "0.625rem 1.25rem"
    typography: "{typography.label}"
  button-accent-hover:
    backgroundColor: "{colors.accent-light}"
    textColor: "#000000"
    rounded: "{rounded.whc}"
    padding: "0.625rem 1.25rem"
  button-outline:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.primary}"
    rounded: "{rounded.whc}"
    padding: "0.625rem 1.25rem"
    typography: "{typography.label}"
  card:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.whc-lg}"
    padding: "1.25rem"
  card-surface:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.whc-lg}"
    padding: "1.25rem"
  input:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.text}"
    rounded: "{rounded.whc}"
    padding: "0.5rem 0.75rem"
  topbar:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.primary-100}"
    padding: "0.5rem 1.5rem"
    typography: "{typography.label}"
  header:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary}"
    padding: "1rem 1.5rem"
  footer:
    backgroundColor: "{colors.primary-deep}"
    textColor: "{colors.primary-100}"
    padding: "2.5rem 1.5rem"
  theme-chooser-button:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.whc-pill}"
    padding: "0.5rem 0.875rem"
    typography: "{typography.label}"
---

# Design System: WebHosting.coop

This file is the grand source of truth for the shared WebHosting.coop
visual system. It lives in the `@webhostingcoop/whc-theme` package
repo, next to the tokens it describes: the frontmatter values above
are the brand-light preset and match `tokens.css` exactly (the test
suite script-verifies them). Each consuming site (webhosting.coop,
Townhall, the blog) keeps its own `DESIGN.md` for site-specific
surfaces, but anything shared — palette, type, chrome, presets — is
decided here and shipped through the package, never re-decided
per-site.

## Overview

**Creative North Star: "The Cooperative Harbor"**

WebHosting.coop is a member-owned hosting cooperative, and the
design should feel like one: deep harbor blues you can trust with
your site, one warm amber-to-copper signal light for the actions
that matter, generous Raleway type, and plain, honest surfaces.
Nothing glows, nothing gradients for decoration's sake (the one
brand gradient is the legacy header ramp), and every site in the
family wears the same top bar, header, and footer so a member
always knows whose harbor they are in.

The system is token-first. Every color, radius, and shadow is a
`--whc-*` CSS custom property; Tailwind utilities, the prebuilt
chrome, and hand-written CSS all resolve through those variables.
That is what makes the theme presets possible: six complete token
sets (brand light, brand dark, parchment, solarized, OLED, copper
ember) that repaint every WHC site at once, chosen by the visitor
in the header theme chooser and carried across sites by a
`.webhosting.coop` cookie. Brand light is the default identity;
the other presets are the same harbor at different hours, never a
different brand.

**Key Characteristics:**

- Deep legacy blues carry structure; amber/copper is the single warm signal.
- Raleway everywhere — display, body, and labels share one voice.
- Flat, bordered surfaces; one soft shadow token, used sparingly.
- Identical cross-site chrome (top bar, header, footer, theme chooser) on every WHC site.
- Visitor-selectable presets rewrite tokens, never component structure.
- Modest radii (6px controls, 12px cards, 60px pills) from the legacy site.

## Colors

The palette reconciles two histories: the legacy main site's blues
and amber, and the blog's derived copper and warm page background.
Legacy blues win the primary scale; the accent scale is one warm
ramp running amber at the light end to copper at the saturated end.

### Primary

- **Harbor Blue** (`primary`, #0c719e): links, primary buttons, active nav. The legacy main blue.
- **Deep Harbor** (`primary-dark`, #083f59): hover state for primary actions; gradient start.
- **Abyss** (`primary-deep`, #003c5a): top bar and footer ground, headings via `ink`.
- **Channel Blue** (`primary-light`, #056c92): mid blue for secondary emphasis.
- **Primary scale** (`primary-50`…`primary-900`): tints for surfaces and text-on-dark (`primary-100`/`primary-200`), shades for dark sections (`primary-900`). Anchors: 200 is the legacy light blue #b7d6e3, 300 the legacy footer border #68b2de, 500/600/700/800/900 are the legacy blues themselves.

### Secondary

- **Signal Amber** (`accent`, #efa649): the call-to-action accent. Always black or deep-ink text on it, never white.
- **Lantern** (`accent-light`, #fad35c): amber hover, and links on deep-blue grounds (top bar, footer).
- **Accent scale** (`accent-50`…`accent-900`): one ramp, hue-shifting amber → copper on purpose. 500 is the blog copper #f58220, 600 its dark copper #d95d16; tints (`accent-50`) back callouts, deep steps serve text on light grounds.

### Neutral

- **Ink** (`ink`, #003c5a): headings. The same abyss blue, named for its job.
- **Body Text** (`text`, #333333): legacy body copy color.
- **Muted** (`muted`, #5f737d): captions, meta, placeholders — blue-tinted, never pure gray.
- **Warm Paper** (`bg`, #f8f7f4): page background, adopted from the blog over plain white.
- **Harbor Mist** (`surface`, #f2f7fa): header ground, cards, panels — a blue tint one step from the page.
- **Foam Line** (`border`, #d4e2ea): hairlines and control borders.

### Theme presets

Every preset is a complete `--whc-*` token set — all 38 tokens —
so switching never leaves stale variables. The frontmatter above
is `whc-light`. The others keep the brand recognizable: dark
presets keep the primary/accent ramps (50 stays lightest, 900
deepest) and flip the named neutrals, so `bg-primary-900` sections
and `text-primary-100` on dark keep their meaning everywhere.

| Preset | Category | Dark | `--whc-bg` | `--whc-primary` | `--whc-accent` |
| --- | --- | --- | --- | --- | --- |
| `whc-light` — WHC Light | brand | no | #f8f7f4 | #0c719e | #efa649 |
| `whc-dark` — WHC Dark | brand | yes | #06202f | #4aa3c7 | #efa649 |
| `parchment` — Parchment | light | no | #f6efe3 | #0c719e | #d95d16 |
| `solarized` — Solarized | light | no | #fdf6e3 | #1a6ca8 | #cb4b16 |
| `oled` — OLED | dark | yes | #000000 | #3d94ba | #efa649 |
| `copper-ember` — Copper Ember | dark | yes | #171210 | #d95d16 | #efa649 |

Dark behavior: applying a dark preset adds the `dark` class to
`<html>`, sets `data-theme="<preset-id>"` and `color-scheme: dark`.
Tailwind's `dark:` variant is keyed to that class
(`@custom-variant dark` in `tailwind-v4.css`), so `dark:` follows
the visitor's chosen preset, not the OS. First visits follow
`prefers-color-scheme` (WHC Light vs WHC Dark); the choice is
persisted only when the visitor actually picks a theme in the
chooser — cookie `Domain=.webhosting.coop` on WHC hosts so it
follows them across the main site, Townhall, and the blog,
localStorage elsewhere. No consent modal: picking a theme is the
consent, and the cookie carries nothing but the preset id.

### Named Rules

**The One Signal Rule.** Amber/copper marks the single most
important action or state on a screen — the CTA, the active nav
underline, focus rings, the chooser's selected check. If everything
is amber, nothing is.

**The Token Rule.** No raw hex in consumer code. If a color is not
a `--whc-*` token (or a Tailwind utility resolving to one), it does
not ship — that is what keeps presets and cross-site chrome
coherent.

## Typography

**Display Font:** Raleway (with "Helvetica Neue", Arial, sans-serif)
**Body Font:** Raleway (same stack)
**Label/Mono Font:** none — labels are bold Raleway; mono appears only for code/token names via the platform stack.

**Character:** One geometric-humanist sans doing every job, weight
carrying the hierarchy. Raleway's open apertures keep dense
hosting copy (plans, specs, support text) friendly at small sizes,
and its extra-bold weights give headings cooperative-poster
confidence without a second display face. Consumers load Raleway
(e.g. `next/font` with `variable: "--font-raleway"`);
`--whc-font-sans` prefers that variable and falls back to a local
"Raleway".

### Hierarchy

- **Display** (800, 3rem, 1.2): page heroes, `text-ink`.
- **Headline** (700, 2.25rem, 1.2): section headings.
- **Title** (700, 1.5rem, 1.2): card and panel headings, chooser title.
- **Body** (400, 1rem, 1.6): copy, `text-body`; keep measure near 65–75ch.
- **Label** (700, 0.875rem, 1.4): buttons, nav, top bar, form labels, table heads.

### Named Rules

**The One Voice Rule.** Raleway at different weights is the whole
type system. Do not introduce a serif display face or a second sans
per site; if a surface needs more presence, go heavier or larger.

## Layout

Content sits in a centered container (72rem max, 1.5rem gutters —
the chrome's `.whc-chrome-inner`), with sections breathing at
2.5rem vertical padding. The chrome is fixed in structure on every
site: top bar (phone, Townhall/Blog, dashboard login), header
(logo, unified nav, local-nav slot, theme chooser), footer (brand,
nav columns, legal line). Local navigation joins through the slot;
it never replaces the unified nav.

Responsive behavior is wrap-first: header and top-bar rows wrap,
the footer grid stacks below 640px, and below 768px the header nav
collapses behind a menu button. Legacy breakpoints (576 / 768 /
992 / 1200) are exported for reference and the Tailwind v3 preset;
Tailwind v4 consumers keep v4's default screens. Density is
comfortable, not compact — this is a co-op's front door, not a
control panel (the dashboard keeps its own density).

## Elevation & Depth

Flat by default, tonal first: page `bg`, raised `surface`, deep
`primary-deep` grounds. Borders (`border`, 1px) do most of the
separation work. There is exactly one shadow token, reserved for
genuinely floating things — the theme chooser panel, menus, and
the occasional lifted card.

### Shadow Vocabulary

- **Harbor Lift** (`--whc-shadow`: `0 10px 30px rgb(0 60 90 / 0.18)` in brand light): soft, blue-tinted, downward. Each preset retunes it (darker and neutral on dark presets) so floating surfaces read correctly on every ground.

### Named Rules

**The Flat-By-Default Rule.** Surfaces are flat at rest. Shadow
appears only for elements that float above the page or respond to
state — never as decoration on static cards, which get a border
instead.

## Shapes

Gently curved, legacy-derived: controls at 6px (`rounded-whc`),
cards and panels at 12px (`rounded-whc-lg`), and true pills at
60px (`rounded-whc-pill`) for the theme chooser button, category
tabs, and pill CTAs. Borders are 1px foam lines; the one thick
stroke in the system is the 3px amber underline under the active
nav item (and 2px amber focus outlines). No sharp-cornered
brutalism, no oversized blob radii — the shape language is the
legacy site's, tidied. Parchment and copper-ember presets soften
radii slightly (8px / 16px) as part of their character; structure
never changes with preset.

## Components

### Buttons

- **Shape:** gently curved (6px radius), bold label type, 0.625rem × 1.25rem padding.
- **Primary:** harbor blue ground, white text; hover deepens to `primary-dark`.
- **Accent:** signal amber ground, black text (never white on amber); hover lightens to `accent-light`.
- **Outline:** transparent/page ground, 2px harbor-blue border and text; hover fills `primary-50`.
- **Pill:** deep-blue ground, 60px radius, for hero CTAs.
- **Disabled:** primary at 50% opacity. **Focus:** 2px outline, 2px offset — harbor blue on light grounds, lantern amber on deep grounds (amber alone is under 3:1 on the page ground).

### Cards / Containers

- **Corner Style:** 12px radius.
- **Background:** page `bg` on `surface` sections, `surface` on the page, `accent-50` for warm callouts.
- **Shadow Strategy:** border only at rest; Harbor Lift only when floating (see Elevation).
- **Border:** 1px `border` (`accent-300` on accent-tint cards).
- **Internal Padding:** 1.25rem.

### Inputs / Fields

- **Style:** page-`bg` ground, 1px `border`, 6px radius, body text, muted placeholder.
- **Focus:** border shifts to `primary` with a 2px primary outline.
- **Labels:** bold ink above the field; checkbox/radio use `accent-primary` so native controls wear the brand.

### Navigation (cross-site chrome)

- **TopBar:** abyss ground, `primary-100` text, amber-light phone/login emphasis; phone 855.512.2667 left, Townhall / Blog / Dashboard login right.
- **Header:** `surface` ground, foam hairline below; logo left, unified nav (Hosting, Membership, About, Contact, then Townhall/Blog across a divider), local-nav slot, theme chooser right. Links are harbor blue, hover deepens with an amber underline; the current site wears the 3px amber underline. Below 768px the nav collapses behind a menu button.
- **Footer:** abyss ground, footer logo, cooperative blurb, phone, nav columns, legal line above a `primary-800` hairline. Links `primary-100`, hover lantern amber.
- The chrome is the package's `TopBar` / `Header` / `Footer` with a `site` prop (`main` | `townhall` | `blog` | `dev` | `example`); sites pass their logo from the package assets and their local items through the slot. Restyling the chrome per-site is out of bounds — change it here, ship it to everyone.

### Theme Chooser (signature component)

- **Button:** pill, page ground, foam border, palette icon + active preset name; hover border/text harbor blue.
- **Panel:** floating `surface` card (12px radius, Harbor Lift), category tabs (All / Brand / Light / Dark as pills, active tab harbor-blue filled), and a two-column swatch grid. Each option shows bg / surface / primary / accent swatches, name, Light/Dark · category meta, and an amber-checked selected state with a harbor-blue inset ring.
- **Behavior:** selecting applies and persists immediately (cookie on `*.webhosting.coop`, localStorage elsewhere) and leaves the panel open for previewing; Escape, close button, or outside click dismisses. The no-FOUC init script stamps the resolved preset on `<html>` before paint, so there is no flash of the wrong harbor.

## Do's and Don'ts

### Do:

- **Do** style through `--whc-*` tokens or the Tailwind utilities that resolve to them, so presets repaint your surface for free.
- **Do** use the package chrome (`TopBar` / `Header` / `Footer`, correct `site` prop) and put site-specific items in the local-nav slot.
- **Do** put black text on amber (`accent`) — deep ink fails AA on the parchment/solarized accents — and white text only on harbor blues deep enough to carry it.
- **Do** load Raleway as `--font-raleway` and let `--whc-font-sans` do the rest.
- **Do** include the no-FOUC `themeInitScript` in `<head>` and wrap the app in `ThemeProvider`, so the visitor's preset is right before first paint on every site.
- **Do** keep this file and `tokens.css` in sync: change a token, change the frontmatter (tests enforce it), and note preset changes in the preset table.

### Don't:

- **Don't** hard-code hex values, radii, or shadows in consumer code — raw values break presets and drift sites apart.
- **Don't** fork the header/footer/top bar per site, or drop the theme chooser from the header; cross-site sameness is the point.
- **Don't** add a consent modal or delay persistence: theme choice persists on select, in a cookie that carries only the preset id.
- **Don't** key dark styling off `prefers-color-scheme` directly; use the `dark:` variant / `.dark` class so it follows the chosen preset.
- **Don't** introduce a second accent hue or a second typeface per site; amber-to-copper and Raleway are the whole signal system.
- **Don't** use white text on amber, or muted text for anything a member must read to act.
