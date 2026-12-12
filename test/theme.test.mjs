import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import tokens, { accent, colors, primary } from "../tokens.js";
import preset from "../tailwind-preset.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => readFileSync(join(root, name), "utf8");
const pkg = JSON.parse(read("package.json"));
const tokensCss = read("tokens.css");

/** Parse `--whc-name: value;` declarations out of tokens.css. */
function cssVars() {
  const vars = {};
  for (const match of tokensCss.matchAll(/(--whc-[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    vars[match[1]] = match[2].trim();
  }
  return vars;
}

const CONTRACT_VARS = [
  "--whc-primary", "--whc-primary-dark", "--whc-primary-deep",
  "--whc-primary-light", "--whc-accent", "--whc-accent-light",
  "--whc-ink", "--whc-text", "--whc-muted", "--whc-bg",
  "--whc-surface", "--whc-border", "--whc-font-sans",
  "--whc-radius", "--whc-radius-lg", "--whc-shadow",
  ...[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].flatMap((step) => [
    `--whc-primary-${step}`,
    `--whc-accent-${step}`,
  ]),
];

test("package.json scaffold defects are fixed", () => {
  assert.equal(pkg.version, "0.1.6");
  assert.equal(pkg.license, "GPL-3.0-only");
  assert.equal(pkg.publishConfig.access, "public");
  assert.ok(!pkg.scripts.test.includes("pnpm test"), "test script must not recurse");
  assert.equal(pkg.type, "module");
});

test("every exports target exists on disk", () => {
  const targets = [];
  const walk = (value) => {
    if (typeof value === "string") targets.push(value);
    else if (value && typeof value === "object") Object.values(value).forEach(walk);
  };
  walk(pkg.exports);
  assert.ok(targets.length >= 8);
  for (const target of targets) {
    if (target.includes("*")) continue;
    assert.ok(existsSync(join(root, target)), `missing exports target ${target}`);
  }
  for (const entry of ["./tokens.css", "./base.css", "./tailwind-v4.css", "./components.css", "./hestia.css", "./tokens", "./presets", "./react", "./chrome", "./tailwind-preset", "./assets/*"]) {
    assert.ok(entry in pkg.exports, `exports missing ${entry}`);
  }
});

test("tokens.css defines the full --whc-* contract", () => {
  const vars = cssVars();
  for (const name of CONTRACT_VARS) {
    assert.ok(name in vars, `tokens.css missing ${name}`);
  }
  assert.match(vars["--whc-font-sans"], /Raleway/);
});

test("tokens.js values match tokens.css", () => {
  const vars = cssVars();
  const named = {
    "--whc-primary": colors.primary,
    "--whc-primary-dark": colors.primaryDark,
    "--whc-primary-deep": colors.primaryDeep,
    "--whc-primary-light": colors.primaryLight,
    "--whc-accent": colors.accent,
    "--whc-accent-light": colors.accentLight,
    "--whc-ink": colors.ink,
    "--whc-text": colors.text,
    "--whc-muted": colors.muted,
    "--whc-bg": colors.bg,
    "--whc-surface": colors.surface,
    "--whc-border": colors.border,
    "--whc-radius": tokens.radius.whc,
    "--whc-radius-lg": tokens.radius.whcLg,
    "--whc-shadow": tokens.shadow,
  };
  for (const [name, value] of Object.entries(named)) {
    assert.equal(vars[name], value, `${name}: css=${vars[name]} js=${value}`);
  }
  for (const [step, value] of Object.entries(primary)) {
    assert.equal(vars[`--whc-primary-${step}`], value, `--whc-primary-${step}`);
  }
  for (const [step, value] of Object.entries(accent)) {
    assert.equal(vars[`--whc-accent-${step}`], value, `--whc-accent-${step}`);
  }
  // Anchors: named brand colours are steps of their scales.
  assert.equal(colors.primary, primary[500]);
  assert.equal(colors.accent, accent[400]);
  assert.equal(colors.accentLight, accent[200]);
});

test("tailwind-v4.css imports tailwind + tokens and exposes @theme utilities", () => {
  const css = read("tailwind-v4.css");
  assert.match(css, /@import "tailwindcss";/);
  assert.match(css, /@import "\.\/tokens\.css";/);
  assert.match(css, /@theme inline \{/);
  for (const name of [
    "--color-primary-500", "--color-accent-400", "--color-ink",
    "--color-text", "--color-muted", "--color-bg", "--color-surface",
    "--color-border", "--font-sans", "--radius-whc", "--shadow-whc",
  ]) {
    assert.ok(css.includes(`${name}:`), `tailwind-v4.css missing ${name}`);
  }
});

test("base.css imports tokens and styles body from them", () => {
  const css = read("base.css");
  assert.match(css, /@import "\.\/tokens\.css";/);
  assert.match(css, /font-family: var\(--whc-font-sans\)/);
  assert.match(css, /background: var\(--whc-bg\)/);
});

test("tailwind v3 preset carries the same tokens", () => {
  const extend = preset.theme.extend;
  assert.equal(extend.colors.primary.DEFAULT, colors.primary);
  assert.equal(extend.colors.primary[500], primary[500]);
  assert.equal(extend.colors.accent[500], accent[500]);
  assert.equal(extend.colors.ink, colors.ink);
  assert.equal(extend.screens.md, "768px");
  assert.match(extend.fontFamily.sans.join(" "), /Raleway/);
});

test("logo assets are present and are SVG", () => {
  for (const name of [
    "new-logo.svg", "new-footer-logo.svg", "webhosting-coop-logo.svg",
    "footer-logo.svg", "whc.svg",
  ]) {
    const path = join(root, "assets", name);
    assert.ok(existsSync(path), `missing assets/${name}`);
    assert.match(readFileSync(path, "utf8").slice(0, 512), /<svg[\s>]/, `${name} is not SVG`);
  }
});

test("monorepo: theme stays at root, example is the only workspace app", () => {
  const workspace = read("pnpm-workspace.yaml");
  assert.match(workspace, /apps\/\*/);
  assert.equal(pkg.name, "@webhostingcoop/whc-theme");
  assert.ok(!pkg.private, "root package must stay publishable");
  assert.match(pkg.packageManager, /^pnpm@/);
  assert.match(pkg.scripts.dev, /whc-example/);
  assert.match(pkg.scripts.build, /whc-example/);
  // Git-dependency installs run `prepare`; the components ship as
  // compiled JS committed to the repo, so the theme needs no build
  // step, and a prepare hook would drag the example app (which is
  // not in the tarball) into every consumer install.
  assert.ok(!pkg.scripts.prepare, "root must not define prepare");

  const example = JSON.parse(read("apps/example/package.json"));
  assert.equal(example.private, true, "example must never publish");
  assert.match(
    example.dependencies["@webhostingcoop/whc-theme"],
    /^(workspace:|file:\.\.\/\.\.)/,
    "example must consume the theme from the workspace/source",
  );
});

test("files allowlist keeps the example and workspace files out of the tarball", () => {
  for (const entry of pkg.files) {
    assert.ok(!entry.startsWith("apps"), `files must not include ${entry}`);
    assert.ok(entry !== "pnpm-workspace.yaml" && entry !== "pnpm-lock.yaml");
    assert.ok(existsSync(join(root, entry)), `files entry ${entry} missing`);
  }
});


test("components/base styles are layered so utilities can override chrome", () => {
  const components = read("components.css");
  assert.match(components, /@layer components \{/);
  // Solid deep grounds, not gradients that fail AA at the light end.
  assert.ok(!components.includes("linear-gradient(90deg, var(--whc-primary-deep), var(--whc-primary))"));
  assert.ok(!components.includes("var(--whc-primary-dark), var(--whc-primary-deep)"));
  const base = read("base.css");
  const order = base.indexOf("@layer base, components;");
  assert.ok(order !== -1 && order < base.indexOf('@import "./components.css"'),
    "base.css must declare layer order before importing components");
  assert.match(base, /@layer base \{/);
});

test("README install pin matches package version", () => {
  const readme = read("README.md");
  assert.ok(readme.includes(`"^${pkg.version}"`), "README pin must match package.json version");
  assert.ok(readme.includes(`Current version is \`${pkg.version}\``));
});
