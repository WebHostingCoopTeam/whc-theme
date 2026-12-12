import Image from "next/image";

import tokens, { accent, colors, primary } from "@webhostingcoop/whc-theme/tokens";
import footerLogo from "@webhostingcoop/whc-theme/assets/new-footer-logo.svg";
import logo from "@webhostingcoop/whc-theme/assets/new-logo.svg";
import oldFooterLogo from "@webhostingcoop/whc-theme/assets/footer-logo.svg";
import oldLogo from "@webhostingcoop/whc-theme/assets/webhosting-coop-logo.svg";
import whcMark from "@webhostingcoop/whc-theme/assets/whc.svg";

/*
 * Barebones theme test page: labels and specimens only, no product
 * content. Swatches use the literal utility classes (so Tailwind
 * generates them and CSS token edits repaint live); the hex labels
 * come from the JS tokens, which the root test suite cross-checks
 * against tokens.css — edit both, `pnpm test` catches drift.
 */

const NAMED = [
  ["primary", "--whc-primary", colors.primary, "bg-primary"],
  ["primary-dark", "--whc-primary-dark", colors.primaryDark, "bg-primary-dark"],
  ["primary-deep", "--whc-primary-deep", colors.primaryDeep, "bg-primary-deep"],
  ["primary-light", "--whc-primary-light", colors.primaryLight, "bg-primary-light"],
  ["accent", "--whc-accent", colors.accent, "bg-accent"],
  ["accent-light", "--whc-accent-light", colors.accentLight, "bg-accent-light"],
  ["ink", "--whc-ink", colors.ink, "bg-ink"],
  ["text / body", "--whc-text", colors.text, "bg-text"],
  ["muted", "--whc-muted", colors.muted, "bg-muted"],
  ["bg", "--whc-bg", colors.bg, "bg-bg"],
  ["surface", "--whc-surface", colors.surface, "bg-surface"],
  ["border / line", "--whc-border", colors.border, "bg-border"],
];

const PRIMARY_SCALE = [
  [50, "bg-primary-50"], [100, "bg-primary-100"], [200, "bg-primary-200"],
  [300, "bg-primary-300"], [400, "bg-primary-400"], [500, "bg-primary-500"],
  [600, "bg-primary-600"], [700, "bg-primary-700"], [800, "bg-primary-800"],
  [900, "bg-primary-900"],
];

const ACCENT_SCALE = [
  [50, "bg-accent-50"], [100, "bg-accent-100"], [200, "bg-accent-200"],
  [300, "bg-accent-300"], [400, "bg-accent-400"], [500, "bg-accent-500"],
  [600, "bg-accent-600"], [700, "bg-accent-700"], [800, "bg-accent-800"],
  [900, "bg-accent-900"],
];

const LOGOS = [
  ["assets/new-logo.svg", logo, false],
  ["assets/new-footer-logo.svg", footerLogo, true],
  ["assets/webhosting-coop-logo.svg", oldLogo, false],
  ["assets/footer-logo.svg", oldFooterLogo, true],
  ["assets/whc.svg", whcMark, false],
];

const NAV = [
  ["Palette", "#palette"],
  ["Typography", "#typography"],
  ["Controls", "#controls"],
  ["Cards", "#cards"],
  ["Logos", "#logos"],
  ["Dark surface", "#dark-surface"],
];

function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl px-6 py-10">
      <h2 className="mb-1 text-2xl font-bold text-ink">{title}</h2>
      <div className="mb-6 h-1 w-16 rounded-whc-pill bg-accent" />
      {children}
    </section>
  );
}

function Swatch({ label, token, value, className }) {
  return (
    <div className="overflow-hidden rounded-whc-lg border border-line bg-white">
      <div className={`h-16 ${className}`} />
      <div className="px-3 py-2 text-xs leading-5">
        <div className="font-bold text-ink">{label}</div>
        <div className="text-muted">{token}</div>
        <div className="text-muted">
          {value} · <span className="font-mono">{className}</span>
        </div>
      </div>
    </div>
  );
}

const inputClass =
  "w-full rounded-whc border border-line bg-white px-3 py-2 text-body " +
  "placeholder:text-muted focus:border-primary focus:outline-2 focus:outline-primary";

export default function Page() {
  return (
    <>
      {/* Topbar mock */}
      <div className="bg-primary-deep px-6 py-2 text-sm text-white">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap gap-x-6 gap-y-1">
          <span>topbar · bg-primary-deep</span>
          <a className="text-accent-light hover:text-accent" href="#palette">
            topbar link · text-accent-light
          </a>
          <span className="text-primary-200">muted on dark · text-primary-200</span>
        </div>
      </div>

      {/* Header mock */}
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center gap-x-8 gap-y-3 px-6 py-4">
          <Image src={logo} alt="WebHosting.coop logo (assets/new-logo.svg)" className="h-10 w-auto" priority />
          <nav className="flex flex-wrap gap-x-5 gap-y-1 font-semibold">
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="text-primary hover:text-primary-dark">
                {label}
              </a>
            ))}
          </nav>
          <span className="ml-auto text-sm text-muted">
            header · bg-surface / border-line
          </span>
        </div>
      </header>

      <main>
        <div className="mx-auto w-full max-w-5xl px-6 pt-10">
          <h1 className="text-4xl font-extrabold text-ink">
            @webhostingcoop/whc-theme — example
          </h1>
          <p className="mt-3 max-w-3xl text-body">
            Barebones specimens for theming locally. Edit{" "}
            <code className="rounded-whc bg-surface px-1">tokens.css</code> or{" "}
            <code className="rounded-whc bg-surface px-1">tailwind-v4.css</code>{" "}
            at the repo root and this page hot-reloads. Page:{" "}
            <span className="font-mono">bg-bg</span> /{" "}
            <span className="font-mono">text-body</span> /{" "}
            <span className="font-mono">font-sans</span> (Raleway).
          </p>
        </div>

        <Section id="palette" title="Palette — named tokens">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {NAMED.map(([label, token, value, className]) => (
              <Swatch key={token} label={label} token={token} value={value} className={className} />
            ))}
          </div>

          <h3 className="mt-8 mb-3 text-lg font-bold text-ink">
            Primary scale · --whc-primary-50…900
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {PRIMARY_SCALE.map(([step, className]) => (
              <Swatch
                key={step}
                label={`primary-${step}`}
                token={`--whc-primary-${step}`}
                value={primary[step]}
                className={className}
              />
            ))}
          </div>

          <h3 className="mt-8 mb-3 text-lg font-bold text-ink">
            Accent scale · --whc-accent-50…900
          </h3>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {ACCENT_SCALE.map(([step, className]) => (
              <Swatch
                key={step}
                label={`accent-${step}`}
                token={`--whc-accent-${step}`}
                value={accent[step]}
                className={className}
              />
            ))}
          </div>
          <p className="mt-4 text-sm text-muted">
            Hex labels come from the JS tokens; swatch fills are the CSS
            utilities. If they disagree after an edit, update tokens.js
            too — <span className="font-mono">pnpm test</span> cross-checks them.
          </p>
        </Section>

        <Section id="typography" title="Typography — font-sans (Raleway)">
          <div className="space-y-2">
            <p className="text-5xl font-extrabold text-ink">Heading 5xl extrabold · text-ink</p>
            <p className="text-4xl font-bold text-ink">Heading 4xl bold · text-ink</p>
            <p className="text-3xl font-bold text-ink">Heading 3xl bold · text-ink</p>
            <p className="text-2xl font-semibold text-ink">Heading 2xl semibold · text-ink</p>
            <p className="text-xl font-semibold text-ink">Heading xl semibold · text-ink</p>
            <p className="text-lg text-body">
              Body lg · text-body — the quick brown fox jumps over the lazy dog 0123456789.
            </p>
            <p className="text-base text-body">
              Body base · text-body — the quick brown fox jumps over the lazy dog 0123456789.
            </p>
            <p className="text-sm text-muted">Small / muted · text-sm text-muted</p>
            <p className="text-base">
              Inline <a href="#controls" className="font-semibold text-primary underline hover:text-primary-dark">
                link · text-primary, hover text-primary-dark
              </a>{" "}
              in body text.
            </p>
          </div>
        </Section>

        <Section id="controls" title="Buttons, links & form controls">
          <div className="flex flex-wrap items-center gap-3">
            <button className="rounded-whc bg-primary px-5 py-2.5 font-bold text-white hover:bg-primary-dark">
              Primary button
            </button>
            <button className="rounded-whc bg-accent px-5 py-2.5 font-bold text-black hover:bg-accent-light">
              Accent button
            </button>
            <button className="rounded-whc border-2 border-primary bg-transparent px-5 py-2.5 font-bold text-primary hover:bg-primary-50">
              Outline button
            </button>
            <button className="rounded-whc-pill bg-primary-deep px-6 py-2.5 font-bold text-white hover:bg-primary">
              Pill button · rounded-whc-pill
            </button>
            <button disabled className="rounded-whc bg-primary px-5 py-2.5 font-bold text-white opacity-50">
              Disabled
            </button>
            <a href="#cards" className="font-semibold text-primary underline hover:text-primary-dark">
              Text link
            </a>
          </div>

          <form className="mt-8 grid max-w-2xl gap-4">
            <div>
              <label htmlFor="ex-text" className="mb-1 block font-semibold text-ink">
                Text input
              </label>
              <input id="ex-text" className={inputClass} placeholder="placeholder · text-muted" />
            </div>
            <div>
              <label htmlFor="ex-select" className="mb-1 block font-semibold text-ink">
                Select
              </label>
              <select id="ex-select" className={inputClass} defaultValue="one">
                <option value="one">Option one</option>
                <option value="two">Option two</option>
              </select>
            </div>
            <div>
              <label htmlFor="ex-textarea" className="mb-1 block font-semibold text-ink">
                Textarea
              </label>
              <textarea id="ex-textarea" rows={3} className={inputClass} placeholder="Textarea" />
            </div>
            <div className="flex flex-wrap gap-x-8 gap-y-2">
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-primary" />
                Checkbox · accent-primary
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="ex-radio" defaultChecked className="h-4 w-4 accent-primary" />
                Radio one
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" name="ex-radio" className="h-4 w-4 accent-primary" />
                Radio two
              </label>
            </div>
            <p className="text-sm text-muted">
              Controls: rounded-whc ({tokens.radius.whc}) · border-line ·
              focus border-primary. Tab through to check focus rings.
            </p>
          </form>
        </Section>

        <Section id="cards" title="Cards, sections, radii & shadow">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-whc-lg border border-line bg-white p-5 shadow-whc">
              <h3 className="font-bold text-ink">Card</h3>
              <p className="mt-1 text-sm text-muted">
                bg-white · border-line · rounded-whc-lg ({tokens.radius.whcLg}) · shadow-whc
              </p>
            </div>
            <div className="rounded-whc-lg border border-line bg-surface p-5">
              <h3 className="font-bold text-ink">Surface card</h3>
              <p className="mt-1 text-sm text-muted">bg-surface · no shadow</p>
            </div>
            <div className="rounded-whc-lg border border-accent-300 bg-accent-50 p-5">
              <h3 className="font-bold text-ink">Accent tint</h3>
              <p className="mt-1 text-sm text-muted">bg-accent-50 · border-accent-300</p>
            </div>
          </div>

          <div
            className="mt-4 rounded-whc-lg p-6 text-white"
            style={{ background: "var(--whc-gradient)" }}
          >
            <h3 className="font-bold">Gradient banner · var(--whc-gradient)</h3>
            <p className="mt-1 text-sm text-primary-100">
              --whc-primary-dark → --whc-primary
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-end gap-4">
            <div className="rounded-whc bg-primary-100 px-4 py-3 text-sm text-ink">
              rounded-whc · {tokens.radius.whc}
            </div>
            <div className="rounded-whc-lg bg-primary-100 px-4 py-3 text-sm text-ink">
              rounded-whc-lg · {tokens.radius.whcLg}
            </div>
            <div className="rounded-whc-pill bg-primary-100 px-4 py-3 text-sm text-ink">
              rounded-whc-pill · {tokens.radius.pill}
            </div>
            <div className="rounded-whc-lg bg-white px-4 py-3 text-sm text-ink shadow-whc">
              shadow-whc · {tokens.shadow}
            </div>
          </div>
        </Section>

        <Section id="logos" title="Logo assets">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LOGOS.map(([label, src, onDark]) => (
              <figure
                key={label}
                className={`rounded-whc-lg border border-line p-5 ${onDark ? "bg-primary-deep" : "bg-white"}`}
              >
                <Image src={src} alt={label} className="h-12 w-auto" />
                <figcaption className={`mt-3 font-mono text-xs ${onDark ? "text-primary-200" : "text-muted"}`}>
                  {label}
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>

        <Section id="dark-surface" title="Dark surface preview">
          <div className="rounded-whc-lg bg-primary-900 p-6 text-white">
            <h3 className="font-bold">Dark section · bg-primary-900</h3>
            <p className="mt-1 text-primary-100">
              Body on dark · text-primary-100.{" "}
              <a href="#palette" className="font-semibold text-accent-light underline hover:text-accent">
                Link on dark · text-accent-light
              </a>
            </p>
            <button className="mt-4 rounded-whc bg-accent px-5 py-2.5 font-bold text-black hover:bg-accent-light">
              Accent button on dark
            </button>
          </div>
          <p className="mt-4 text-sm text-muted">
            The theme has <strong>no dark-mode tokens or variant in
            v0.1.0</strong> — there is no toggle here because there is
            nothing to toggle. Dark sections compose the existing
            primary scale, as above. Adding a real dark mode means new{" "}
            <span className="font-mono">--whc-*</span> values under a
            selector in tokens.css; that is a deliberate future change,
            not an example-app hack.
          </p>
        </Section>
      </main>

      {/* Footer mock */}
      <footer className="bg-primary-deep px-6 py-10 text-white">
        <div className="mx-auto grid w-full max-w-5xl gap-8 sm:grid-cols-3">
          <div>
            <Image src={footerLogo} alt="WebHosting.coop footer logo (assets/new-footer-logo.svg)" className="h-10 w-auto" />
            <p className="mt-3 text-sm text-primary-200">
              footer · bg-primary-deep · text-primary-200
            </p>
          </div>
          <nav className="grid content-start gap-1">
            <span className="font-bold">Footer nav</span>
            {NAV.map(([label, href]) => (
              <a key={href} href={href} className="text-primary-100 hover:text-accent-light">
                {label}
              </a>
            ))}
          </nav>
          <div className="grid content-start gap-1 text-sm">
            <span className="font-bold">Footer column</span>
            <span className="text-primary-200">muted on dark</span>
            <a href="#palette" className="text-accent-light hover:text-accent">
              accent link
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
