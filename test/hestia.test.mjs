import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => readFileSync(join(root, name), "utf8");
const pkg = JSON.parse(read("package.json"));
const hestiaCss = read("hestia.css");
const tokensCss = read("tokens.css");

/** Parse `--name: value;` declarations (comments stripped first, so
 *  the header's prose can't satisfy a missing declaration). */
function cssVars(css) {
  const vars = {};
  const bare = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const match of bare.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    vars[match[1]] = match[2].trim();
  }
  return vars;
}

/* Every custom property HestiaCP's default theme defines
 * (web/css/src/themes/default.css in hestiacp/hestiacp), minus the
 * animation/monospace knobs this mapping deliberately leaves to
 * Hestia. If upstream adds a themed variable, add it here and to
 * hestia.css together. */
const HESTIA_VARS = [
  "--font-family", "--border-radius-base",
  "--color-text", "--color-text-link", "--color-text-link-hover",
  "--color-text-heading", "--color-background",
  "--alert-border-color", "--alert-box-shadow", "--alert-text-shadow",
  "--alert-info-color", "--alert-danger-color", "--alert-success-color",
  "--icon-color-teal", "--icon-color-purple", "--icon-color-maroon",
  "--icon-color-red", "--icon-color-green", "--icon-color-orange",
  "--icon-color-blue", "--icon-color-lightblue",
  "--top-bar-background", "--top-bar-box-shadow", "--top-bar-border-bottom",
  "--chart-label-color", "--chart-grid-color",
  "--chart-line-1-color", "--chart-line-2-color", "--chart-line-3-color",
];

test("hestia.css defines every Hestia theme variable", () => {
  const vars = cssVars(hestiaCss);
  for (const name of HESTIA_VARS) {
    assert.ok(name in vars, `hestia.css missing ${name}`);
  }
  assert.match(hestiaCss, /@import "\.\/tokens\.css";/);
});

test("hestia.css is exported and shipped", () => {
  assert.equal(pkg.exports["./hestia.css"], "./hestia.css");
  assert.ok(existsSync(join(root, pkg.exports["./hestia.css"])));
  assert.ok(pkg.files.includes("hestia.css"), "files must include hestia.css");
});

test("hestia mapping rides --whc-* tokens with brand fallbacks", () => {
  const vars = cssVars(hestiaCss);
  const tokens = cssVars(tokensCss);
  // Each token-backed mapping is var(--whc-*, <tokens.css value>):
  // presets recolour it live, and a standalone copy (PHP panel
  // custom theme, no tokens import) still gets the brand value.
  const backed = {
    "--color-text": "--whc-text",
    "--color-text-link": "--whc-primary",
    "--color-text-link-hover": "--whc-primary-dark",
    "--color-text-heading": "--whc-ink",
    "--color-background": "--whc-bg",
    "--alert-info-color": "--whc-primary-dark",
    "--icon-color-blue": "--whc-primary",
    "--chart-label-color": "--whc-muted",
    "--border-radius-base": "--whc-radius",
  };
  for (const [hestia, whc] of Object.entries(backed)) {
    assert.ok(
      vars[hestia].startsWith(`var(${whc},`),
      `${hestia} should be var(${whc}, …), got ${vars[hestia]}`,
    );
    assert.ok(
      vars[hestia].includes(tokens[whc]),
      `${hestia} fallback should be the tokens.css value ${tokens[whc]}`,
    );
  }
  // The gradient token's own value nests var()s, so its fallback
  // spells the same ramp out in hex: #083f59 → #0c719e.
  assert.match(
    vars["--top-bar-background"],
    /^var\(--whc-gradient, linear-gradient\(#083f59, #0c719e\)\)$/,
  );
  assert.match(vars["--font-family"], /--whc-font-sans/);
  assert.match(vars["--font-family"], /Raleway/);
});

/** WCAG 2.x relative-luminance contrast ratio between two #rrggbb. */
function contrast(a, b) {
  const luminance = (hex) => {
    const [r, g, blue] = [0, 2, 4].map((i) => {
      const channel = parseInt(hex.slice(1 + i, 3 + i), 16) / 255;
      return channel <= 0.03928
        ? channel / 12.92
        : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * blue;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** The hex a Hestia variable resolves to with no preset applied:
 *  its var() fallback, or the literal itself. */
function resolvedHex(vars, name) {
  const match = vars[name].match(/#[0-9a-f]{6}/i);
  assert.ok(match, `${name} has no hex fallback: ${vars[name]}`);
  return match[0];
}

test("hestia text colours meet WCAG AA on the WHC background", () => {
  const vars = cssVars(hestiaCss);
  const bg = resolvedHex(vars, "--color-background");
  for (const name of [
    "--color-text", "--color-text-link",
    "--color-text-link-hover", "--color-text-heading",
  ]) {
    const ratio = contrast(resolvedHex(vars, name), bg);
    assert.ok(ratio >= 4.5, `${name} on ${bg} is ${ratio.toFixed(2)}:1, want ≥4.5:1`);
  }
  // Alert banners carry white text on these colours.
  for (const name of ["--alert-info-color", "--alert-danger-color", "--alert-success-color"]) {
    const ratio = contrast("#ffffff", resolvedHex(vars, name));
    assert.ok(ratio >= 4.5, `white on ${name} is ${ratio.toFixed(2)}:1, want ≥4.5:1`);
  }
});

test("hestia alert-info carries white text in every preset", async () => {
  // Presets recolour the panel live; dark presets lighten
  // --whc-primary for text on dark grounds, so a mapping that
  // puts white text on primary fails AA there (2.9:1 whc-dark).
  const { themePresets } = await import("../presets.js");
  const vars = cssVars(hestiaCss);
  const token = vars["--alert-info-color"].match(/var\((--whc-[a-z-]+),/)[1];
  for (const preset of themePresets) {
    const ratio = contrast("#ffffff", preset.colors[token]);
    assert.ok(
      ratio >= 4.5,
      `white on ${token} (${preset.id}) is ${ratio.toFixed(2)}:1, want ≥4.5:1`,
    );
  }
});
