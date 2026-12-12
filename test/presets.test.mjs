import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import {
  THEME_TOKEN_NAMES,
  applyThemeVariables,
  cookieDomainForHost,
  getThemeById,
  isWebHostingCoopHost,
  parseThemeCookie,
  persistThemeId,
  readStoredThemeId,
  resolveInitialThemeId,
  serializeThemeCookie,
  themeInitScript,
  themePresets,
} from "../presets.js";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (name) => readFileSync(join(root, name), "utf8");
const pkg = JSON.parse(read("package.json"));

function tokensCssVars() {
  const vars = {};
  for (const match of read("tokens.css").matchAll(/(--whc-[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
    vars[match[1]] = match[2].trim();
  }
  return vars;
}

test("presets: the six WHC presets with categories and dark flags", () => {
  assert.deepEqual(
    themePresets.map((p) => [p.id, p.category, p.isDark]),
    [
      ["whc-light", "brand", false],
      ["whc-dark", "brand", true],
      ["parchment", "light", false],
      ["solarized", "light", false],
      ["oled", "dark", true],
      ["copper-ember", "dark", true],
    ],
  );
  for (const preset of themePresets) {
    assert.ok(preset.name && preset.description, `${preset.id} needs name/description`);
  }
  assert.equal(getThemeById("oled").name, "OLED");
  assert.equal(getThemeById("nope"), undefined);
});

test("presets: every preset is a full --whc-* token set, no stale vars", () => {
  const cssVars = tokensCssVars();
  assert.deepEqual(
    [...THEME_TOKEN_NAMES].sort(),
    Object.keys(cssVars).sort(),
    "THEME_TOKEN_NAMES must mirror tokens.css exactly",
  );
  for (const preset of themePresets) {
    assert.deepEqual(
      Object.keys(preset.colors).sort(),
      [...THEME_TOKEN_NAMES].sort(),
      `${preset.id} must define every token and nothing else`,
    );
    for (const [name, value] of Object.entries(preset.colors)) {
      assert.ok(value && value.length > 0, `${preset.id} ${name} is empty`);
    }
  }
  // Brand light is exactly tokens.css.
  assert.deepEqual({ ...getThemeById("whc-light").colors }, cssVars);
  // OLED is actually black; copper-ember is led by the blog copper.
  assert.equal(getThemeById("oled").colors["--whc-bg"], "#000000");
  assert.equal(getThemeById("copper-ember").colors["--whc-primary-light"], "#f58220");
});

function fakeRoot() {
  const vars = {};
  const classes = new Set();
  const attrs = {};
  return {
    vars,
    classes,
    attrs,
    style: {
      setProperty: (name, value) => {
        vars[name] = value;
      },
      colorScheme: "",
    },
    classList: {
      toggle: (name, force) => {
        if (force) classes.add(name);
        else classes.delete(name);
      },
      add: (name) => classes.add(name),
      remove: (name) => classes.delete(name),
    },
    setAttribute: (name, value) => {
      attrs[name] = value;
    },
  };
}

test("applyThemeVariables sets vars, dark class, data-theme, color-scheme", () => {
  const element = fakeRoot();
  const applied = applyThemeVariables("whc-dark", element);
  assert.equal(applied.id, "whc-dark");
  assert.equal(element.vars["--whc-bg"], "#06202f");
  assert.equal(Object.keys(element.vars).length, THEME_TOKEN_NAMES.length);
  assert.ok(element.classes.has("dark"));
  assert.equal(element.attrs["data-theme"], "whc-dark");
  assert.equal(element.style.colorScheme, "dark");

  applyThemeVariables(getThemeById("parchment"), element);
  assert.equal(element.vars["--whc-bg"], "#f6efe3");
  assert.ok(!element.classes.has("dark"), "switching to light removes .dark");
  assert.equal(element.attrs["data-theme"], "parchment");
  assert.equal(element.style.colorScheme, "light");

  assert.equal(applyThemeVariables("nope", element), undefined);
  assert.equal(element.attrs["data-theme"], "parchment", "unknown id applies nothing");
});

test("persistence: cookie domain only for webhosting.coop hosts", () => {
  assert.ok(isWebHostingCoopHost("webhosting.coop"));
  assert.ok(isWebHostingCoopHost("townhall.webhosting.coop"));
  assert.ok(isWebHostingCoopHost("blog.webhosting.coop"));
  assert.ok(!isWebHostingCoopHost("example.com"));
  assert.ok(!isWebHostingCoopHost("notwebhosting.coop"));
  assert.ok(!isWebHostingCoopHost("webhosting.coop.evil.com"));
  assert.equal(cookieDomainForHost("blog.webhosting.coop"), ".webhosting.coop");
  assert.equal(cookieDomainForHost("localhost"), null);

  const cookie = serializeThemeCookie("oled", "townhall.webhosting.coop", { secure: true });
  assert.match(cookie, /^whc-theme=oled;/);
  assert.match(cookie, /Domain=\.webhosting\.coop/);
  assert.match(cookie, /Path=\//);
  assert.match(cookie, /SameSite=Lax/);
  assert.match(cookie, /Secure/);
  assert.equal(parseThemeCookie("other=1; whc-theme=copper-ember; x=y"), "copper-ember");
  assert.equal(parseThemeCookie(""), undefined);
});

test("persistence: persist-on-select, cookie on WHC hosts, localStorage elsewhere", () => {
  let cookieWritten;
  const whcEnv = {
    hostname: "blog.webhosting.coop",
    protocol: "https:",
    cookie: "",
    setCookie: (value) => {
      cookieWritten = value;
    },
    storage: {
      getItem: () => null,
      setItem: () => assert.fail("WHC hosts must use the cookie, not localStorage"),
    },
  };
  assert.equal(persistThemeId("solarized", whcEnv), "cookie");
  assert.match(cookieWritten, /whc-theme=solarized/);
  assert.match(cookieWritten, /Domain=\.webhosting\.coop/);

  const store = new Map();
  const otherEnv = {
    hostname: "localhost",
    protocol: "http:",
    cookie: "",
    setCookie: () => assert.fail("non-WHC hosts must not set the shared cookie"),
    storage: {
      getItem: (key) => store.get(key) ?? null,
      setItem: (key, value) => store.set(key, value),
    },
  };
  assert.equal(persistThemeId("parchment", otherEnv), "localStorage");
  assert.equal(readStoredThemeId(otherEnv), "parchment");
  assert.equal(persistThemeId("nope", otherEnv), undefined);

  // On WHC hosts the cookie wins over localStorage; invalid values
  // are ignored. On other hosts localStorage is the store: a stale
  // whc-theme cookie must not shadow it, or selections (which
  // persist to localStorage there) would not stick.
  assert.equal(
    readStoredThemeId({ ...whcEnv, cookie: "whc-theme=oled" }),
    "oled",
  );
  assert.equal(
    readStoredThemeId({ ...otherEnv, cookie: "whc-theme=oled" }),
    "parchment",
  );
  // No hostname (SSR reading a Cookie header): cookie is read.
  assert.equal(readStoredThemeId({ cookie: "whc-theme=oled" }), "oled");
  assert.equal(
    readStoredThemeId({ ...otherEnv, cookie: "whc-theme=bogus" }),
    "parchment",
  );
});

test("first visit: stored choice wins, else prefers-color-scheme", () => {
  assert.equal(resolveInitialThemeId({ storedId: "oled", prefersDark: false }), "oled");
  assert.equal(resolveInitialThemeId({ storedId: "bogus", prefersDark: true }), "whc-dark");
  assert.equal(resolveInitialThemeId({ prefersDark: true }), "whc-dark");
  assert.equal(resolveInitialThemeId({ prefersDark: false }), "whc-light");
  assert.equal(resolveInitialThemeId(), "whc-light");
});

test("no-FOUC init script applies the stored preset before paint", () => {
  assert.match(themeInitScript, /prefers-color-scheme: dark/);
  assert.match(themeInitScript, /localStorage/);
  assert.match(themeInitScript, /data-theme/);
  for (const preset of themePresets) {
    assert.ok(themeInitScript.includes(`"${preset.id}"`), `script missing ${preset.id}`);
  }
  assert.ok(!themeInitScript.includes("</script"), "script must be inline-safe");

  const run = ({
    cookie = "",
    stored = null,
    prefersDark = false,
    hostname = "blog.webhosting.coop",
  }) => {
    const element = fakeRoot();
    const fakeDocument = { cookie, documentElement: element };
    const fakeWindow = {
      location: { hostname },
      localStorage: { getItem: () => stored },
      matchMedia: () => ({ matches: prefersDark }),
    };
    new Function("document", "window", themeInitScript)(fakeDocument, fakeWindow);
    return element;
  };

  const fromCookie = run({ cookie: "whc-theme=oled" });
  assert.equal(fromCookie.vars["--whc-bg"], "#000000");
  assert.ok(fromCookie.classes.has("dark"));
  assert.equal(fromCookie.attrs["data-theme"], "oled");

  const fromOs = run({ prefersDark: true });
  assert.equal(fromOs.attrs["data-theme"], "whc-dark");

  const fallback = run({ stored: "bogus" });
  assert.equal(fallback.attrs["data-theme"], "whc-light");
  assert.ok(!fallback.classes.has("dark"));

  // Off WHC hosts a stale cookie must not shadow localStorage.
  const shadowed = run({
    cookie: "whc-theme=oled",
    stored: "parchment",
    hostname: "example.com",
  });
  assert.equal(shadowed.attrs["data-theme"], "parchment");
});

test("react/chrome entries are compiled JS with types and a React peer", () => {
  for (const entry of ["./presets", "./react", "./chrome", "./components.css"]) {
    assert.ok(entry in pkg.exports, `exports missing ${entry}`);
  }
  assert.equal(pkg.peerDependencies.react, "^18.0.0 || ^19.0.0");
  for (const file of ["react.js", "chrome.js"]) {
    const source = read(file);
    assert.ok(source.startsWith('"use client";'), `${file} must open with "use client"`);
    assert.ok(!/from\s+"react";[\s\S]*</.test(source.split("createElement")[0]), file);
  }
  // No JSX in the shipped components: consumers need no transpilePackages.
  for (const file of ["react.js", "chrome.js"]) {
    assert.ok(!/return\s*\(\s*</.test(read(file)), `${file} contains JSX`);
  }
  assert.match(read("react.d.ts"), /ThemeProvider/);
  assert.match(read("react.d.ts"), /ThemeChooser/);
  assert.match(read("chrome.d.ts"), /WhcSite/);
  assert.match(read("presets.d.ts"), /ThemePreset/);
});

test("tailwind v4 dark variant is keyed to the .dark class; components.css rides along", () => {
  const css = read("tailwind-v4.css");
  assert.match(css, /@custom-variant dark \(&:where\(\.dark, \.dark \*\)\);/);
  assert.match(css, /@import "\.\/components\.css";/);
  assert.match(read("base.css"), /@import "\.\/components\.css";/);
  const components = read("components.css");
  for (const selector of [".whc-topbar", ".whc-header", ".whc-footer", ".whc-chooser-panel"]) {
    assert.ok(components.includes(selector), `components.css missing ${selector}`);
  }
  assert.match(components, /var\(--whc-primary\)/);
});

test("chrome carries the unified cross-site links and no stale subdomains", () => {
  const chrome = read("chrome.js");
  for (const expected of [
    "https://townhall.webhosting.coop",
    "https://blog.webhosting.coop",
    "https://dev.webhosting.coop",
    "https://dashboard.webhosting.coop/index.php/login",
    "855.512.2667",
    "tel:+18555122667",
    '"/hosting"',
    '"/membership"',
    '"/about"',
    '"/contact"',
    "ThemeChooser",
  ]) {
    assert.ok(chrome.includes(expected), `chrome.js missing ${expected}`);
  }
  for (const file of ["chrome.js", "react.js", "presets.js", "README.md", "DESIGN.md"]) {
    assert.ok(!read(file).includes("tech." + "webhosting.coop"), `${file} references a stale subdomain`);
  }
});

test("DESIGN.md frontmatter tokens match tokens.css and sections are canonical", () => {
  const design = read("DESIGN.md");
  const frontmatter = design.split("---")[1];
  const cssVars = tokensCssVars();
  const colorLines = [...frontmatter.matchAll(/^  ([a-z0-9-]+): "(#[0-9a-f]{6})"$/gm)];
  assert.ok(colorLines.length >= 32, `expected 32+ frontmatter colors, got ${colorLines.length}`);
  for (const [, name, value] of colorLines) {
    assert.equal(cssVars[`--whc-${name}`], value, `DESIGN.md colors.${name} != tokens.css`);
  }
  const sections = [
    "## Overview", "## Colors", "## Typography", "## Layout",
    "## Elevation & Depth", "## Shapes", "## Components", "## Do's and Don'ts",
  ];
  let last = -1;
  for (const section of sections) {
    const index = design.indexOf(`\n${section}\n`);
    assert.ok(index > last, `DESIGN.md section ${section} missing or out of order`);
    last = index;
  }
  for (const preset of themePresets) {
    assert.ok(design.includes(preset.id), `DESIGN.md must document preset ${preset.id}`);
    assert.ok(
      design.includes(preset.colors["--whc-bg"]),
      `DESIGN.md must carry ${preset.id} bg value`,
    );
  }
  const sidecar = JSON.parse(read(".impeccable/design.json"));
  assert.equal(sidecar.schemaVersion, 2);
  assert.ok(sidecar.components.length >= 5);
  assert.ok(sidecar.narrative.northStar);
});

test("npm publishing is OIDC trusted publishing, no token secret", () => {
  const workflow = read(".github/workflows/publish.yml");
  assert.match(workflow, /tags:\s*\n\s*- "v\*"/);
  assert.match(workflow, /id-token: write/);
  assert.match(workflow, /contents: read/);
  assert.match(workflow, /node-version: 24/);
  assert.match(workflow, /registry-url: https:\/\/registry\.npmjs\.org/);
  assert.match(workflow, /package-manager-cache: false/);
  assert.match(workflow, /npm publish --access public/);
  assert.ok(!workflow.includes("NPM" + "_TOKEN"), "no npm token secret");
  assert.ok(!workflow.includes("NODE_AUTH" + "_TOKEN"), "no auth token secret");
  assert.equal(
    pkg.repository.url,
    "https://github.com/WebHostingCoopTeam/whc-theme",
    "trusted publishing matches on the exact repository URL",
  );
  assert.equal(pkg.publishConfig.access, "public");
});


test("persistence: host normalization, empty-cookie shadowing, fallbacks", () => {
  assert.ok(isWebHostingCoopHost("Blog.WebHosting.Coop"));
  assert.ok(isWebHostingCoopHost("webhosting.coop."));
  assert.ok(isWebHostingCoopHost("townhall.webhosting.coop."));
  assert.ok(!isWebHostingCoopHost(undefined));
  assert.ok(!isWebHostingCoopHost("webhosting.coop.evil.com."));
  assert.equal(parseThemeCookie("whc-theme=; whc-theme=oled"), "oled");
  assert.ok(Object.isFrozen(THEME_TOKEN_NAMES));

  // WHC persist clears a stale localStorage choice.
  const removed = [];
  const store = new Map([["whc-theme", "oled"]]);
  const whcEnv = {
    hostname: "blog.webhosting.coop",
    protocol: "https:",
    cookie: "",
    setCookie: () => {},
    storage: {
      getItem: (k) => store.get(k) ?? null,
      setItem: (k, v) => store.set(k, v),
      removeItem: (k) => removed.push(k),
    },
  };
  assert.equal(persistThemeId("parchment", whcEnv), "cookie");
  assert.deepEqual(removed, ["whc-theme"]);

  // Cookie write unavailable on a WHC host: localStorage fallback,
  // no throw (previously TypeError: setCookie is not a function).
  assert.equal(
    persistThemeId("oled", { ...whcEnv, setCookie: undefined }),
    "localStorage",
  );
  assert.equal(store.get("whc-theme"), "oled");
  assert.equal(
    persistThemeId("oled", {
      hostname: "blog.webhosting.coop",
      protocol: "https:",
      setCookie: () => { throw new Error("blocked"); },
      storage: null,
    }),
    undefined,
  );
});

test("applyThemeVariables rejects malformed presets without poisoning vars", () => {
  const element = fakeRoot();
  assert.equal(applyThemeVariables({ id: "x" }, element), undefined);
  assert.equal(applyThemeVariables(null, element), undefined);
  const applied = applyThemeVariables(
    { id: "custom", isDark: false, colors: { "--whc-bg": undefined, "--whc-text": "red" } },
    element,
  );
  assert.equal(applied.id, "custom");
  assert.deepEqual(element.vars, { "--whc-text": "red" });
});

function contrastRatio(fg, bg) {
  const lum = (hex) => {
    const c = hex.replace("#", "");
    const rgb = [0, 2, 4]
      .map((i) => parseInt(c.substr(i, 2), 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  };
  const [hi, lo] = [lum(fg), lum(bg)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}

test("presets: text/link/chrome pairs clear WCAG AA in every preset", () => {
  // [foreground, background, minimum] — token names or literal hex
  // for the fixed chrome grounds (login pill black text, wordmark).
  const pairs = [
    ["--whc-text", "--whc-bg", 4.5],
    ["--whc-text", "--whc-surface", 4.5],
    ["--whc-ink", "--whc-bg", 4.5],
    ["--whc-ink", "--whc-surface", 4.5],
    ["--whc-muted", "--whc-bg", 4.5],
    ["--whc-muted", "--whc-surface", 4.5],
    ["--whc-primary", "--whc-bg", 4.5],
    ["--whc-primary", "--whc-surface", 4.5],
    // Chrome on the solid primary-deep topbar/footer ground.
    ["--whc-primary-100", "--whc-primary-deep", 4.5],
    ["--whc-primary-200", "--whc-primary-deep", 4.5],
    ["--whc-accent-light", "--whc-primary-deep", 4.5],
    // Login pill: black text on accent. Chooser active tab: bg on
    // primary. Wordmark ".coop": accent-600, large text (3:1).
    ["#000000", "--whc-accent", 4.5],
    ["--whc-bg", "--whc-primary", 4.5],
    ["--whc-accent-600", "--whc-bg", 3],
    // Focus outlines (non-text, 3:1): primary on page grounds,
    // accent-light on the deep grounds (pair above at 4.5).
    ["--whc-primary", "--whc-surface", 3],
  ];
  for (const preset of themePresets) {
    for (const [fg, bg, min] of pairs) {
      const f = fg.startsWith("#") ? fg : preset.colors[fg];
      const b = bg.startsWith("#") ? bg : preset.colors[bg];
      const ratio = contrastRatio(f, b);
      assert.ok(
        ratio >= min,
        `${preset.id} ${fg} (${f}) on ${bg} (${b}) = ${ratio.toFixed(2)} < ${min}`,
      );
    }
  }
});
