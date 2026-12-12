/**
 * @webhostingcoop/whc-theme — theme presets (framework-agnostic).
 *
 * Adapted from the winnegansFake theme pattern (preset objects with
 * id/name/description/category/isDark/colors, applied by setting CSS
 * variables + a `dark` class + `data-theme`), retuned for WHC: every
 * preset is a FULL --whc-* token set — every token tokens.css
 * defines — so switching presets never leaves stale variables from
 * the previous one. The brand-light preset is exactly tokens.css.
 *
 * Persistence is deliberately simpler than winnegansFake's consent
 * flow: selecting a theme persists immediately, with no consent
 * modal (see README). On *.webhosting.coop hosts the choice is a
 * cookie scoped to Domain=.webhosting.coop so it follows the visitor
 * across the main site, Townhall, and the blog; everywhere else it
 * falls back to localStorage. A first visit (nothing stored) follows
 * prefers-color-scheme: brand light vs WHC dark. The default is not
 * persisted until the visitor actually picks a theme, so an OS
 * light/dark change is still honoured on the next visit.
 */

export const THEME_COOKIE_NAME = "whc-theme";
export const THEME_STORAGE_KEY = "whc-theme";
export const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // one year
export const DEFAULT_LIGHT_THEME_ID = "whc-light";
export const DEFAULT_DARK_THEME_ID = "whc-dark";

const FONT_SANS =
  'var(--font-raleway, "Raleway"), "Helvetica Neue", Arial, sans-serif';
const GRADIENT = "linear-gradient(var(--whc-primary-dark), var(--whc-primary))";
const RADIUS = {
  "--whc-radius": "0.375rem",
  "--whc-radius-lg": "0.75rem",
  "--whc-radius-pill": "60px",
};

/** Every --whc-* token a preset must define (mirrors tokens.css). */
export const THEME_TOKEN_NAMES = Object.freeze([
  "--whc-primary", "--whc-primary-dark", "--whc-primary-deep",
  "--whc-primary-light", "--whc-accent", "--whc-accent-light",
  "--whc-ink", "--whc-text", "--whc-muted", "--whc-bg",
  "--whc-surface", "--whc-border", "--whc-font-sans",
  "--whc-primary-50", "--whc-primary-100", "--whc-primary-200",
  "--whc-primary-300", "--whc-primary-400", "--whc-primary-500",
  "--whc-primary-600", "--whc-primary-700", "--whc-primary-800",
  "--whc-primary-900",
  "--whc-accent-50", "--whc-accent-100", "--whc-accent-200",
  "--whc-accent-300", "--whc-accent-400", "--whc-accent-500",
  "--whc-accent-600", "--whc-accent-700", "--whc-accent-800",
  "--whc-accent-900",
  "--whc-radius", "--whc-radius-lg", "--whc-radius-pill",
  "--whc-shadow", "--whc-gradient",
]);

const SCALE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];

/* The brand scales from tokens.css. Dark presets keep these ramps
 * (50 stays the lightest tint, 900 the deepest) and flip only the
 * named neutrals, so utilities like bg-primary-900 dark sections and
 * text-primary-100 on dark keep their meaning in every preset. */
const BRAND_PRIMARY_SCALE = [
  "#eef6fa", "#d9ecf4", "#b7d6e3", "#68b2de", "#3d94ba",
  "#0c719e", "#056c92", "#004d78", "#083f59", "#003c5a",
];
const BRAND_ACCENT_SCALE = [
  "#fdf6e9", "#fceccb", "#fad35c", "#f7c65c", "#efa649",
  "#f58220", "#d95d16", "#b44a12", "#8a3a12", "#5c270d",
];

function scaleVars(prefix, values) {
  const vars = {};
  SCALE_STEPS.forEach((step, index) => {
    vars[`--whc-${prefix}-${step}`] = values[index];
  });
  return vars;
}

function definePreset({
  id, name, description, category, isDark, named,
  primaryScale = BRAND_PRIMARY_SCALE,
  accentScale = BRAND_ACCENT_SCALE,
  radius = RADIUS,
  shadow,
  gradient = GRADIENT,
}) {
  const colors = {
    "--whc-primary": named.primary,
    "--whc-primary-dark": named.primaryDark,
    "--whc-primary-deep": named.primaryDeep,
    "--whc-primary-light": named.primaryLight,
    "--whc-accent": named.accent,
    "--whc-accent-light": named.accentLight,
    "--whc-ink": named.ink,
    "--whc-text": named.text,
    "--whc-muted": named.muted,
    "--whc-bg": named.bg,
    "--whc-surface": named.surface,
    "--whc-border": named.border,
    "--whc-font-sans": FONT_SANS,
    ...scaleVars("primary", primaryScale),
    ...scaleVars("accent", accentScale),
    ...radius,
    "--whc-shadow": shadow,
    "--whc-gradient": gradient,
  };
  return Object.freeze({
    id, name, description, category, isDark,
    colors: Object.freeze(colors),
  });
}

export const themePresets = Object.freeze([
  definePreset({
    id: "whc-light",
    name: "WHC Light",
    description: "The brand default: legacy blues, amber accent, warm off-white page.",
    category: "brand",
    isDark: false,
    named: {
      primary: "#0c719e", primaryDark: "#083f59", primaryDeep: "#003c5a",
      primaryLight: "#056c92", accent: "#efa649", accentLight: "#fad35c",
      ink: "#003c5a", text: "#333333", muted: "#5f737d",
      bg: "#f8f7f4", surface: "#f2f7fa", border: "#d4e2ea",
    },
    shadow: "0 10px 30px rgb(0 60 90 / 0.18)",
  }),
  definePreset({
    id: "whc-dark",
    name: "WHC Dark",
    description: "Deep brand navy surfaces with the same blue and amber identity.",
    category: "brand",
    isDark: true,
    named: {
      // primary lightened from primary-400 #3d94ba (4.14:1 on surface)
      // so links/checks on surface clear WCAG AA 4.5:1.
      primary: "#4aa3c7", primaryDark: "#0c719e", primaryDeep: "#041824",
      primaryLight: "#68b2de", accent: "#efa649", accentLight: "#fad35c",
      ink: "#eaf4f9", text: "#d7e6ee", muted: "#9db8c6",
      bg: "#06202f", surface: "#0a2e42", border: "#16455e",
    },
    shadow: "0 10px 30px rgb(0 0 0 / 0.45)",
  }),
  definePreset({
    id: "parchment",
    name: "Parchment",
    description: "Warm paper neutrals and copper accent; brand blues stay for links and headings.",
    category: "light",
    isDark: false,
    named: {
      primary: "#0c719e", primaryDark: "#083f59", primaryDeep: "#003c5a",
      primaryLight: "#056c92", accent: "#d95d16", accentLight: "#efa649",
      ink: "#16425c", text: "#3d3830", muted: "#6e6350",
      bg: "#f6efe3", surface: "#f3ead8", border: "#ddcdb0",
    },
    radius: {
      "--whc-radius": "0.5rem",
      "--whc-radius-lg": "1rem",
      "--whc-radius-pill": "60px",
    },
    shadow: "0 10px 30px rgb(92 64 28 / 0.18)",
  }),
  definePreset({
    id: "solarized",
    name: "Solarized",
    description: "Solarized light: base3 paper, base03 ink, solarized blue and orange.",
    category: "light",
    isDark: false,
    named: {
      // Named tokens darkened from canonical Solarized (#268bd2 /
      // #586e75 / #839496 are 3.41 / 4.39-on-surface / 2.93:1) so
      // link, body, and muted text clear WCAG AA 4.5:1 on bg+surface;
      // the scales below keep the canonical ramp. accentLight is
      // lightened so hover links on primary-deep clear 4.5:1.
      primary: "#1a6ca8", primaryDark: "#1a6ca8", primaryDeep: "#073642",
      primaryLight: "#3aa0dc", accent: "#cb4b16", accentLight: "#e8934f",
      ink: "#073642", text: "#4e626a", muted: "#55686f",
      bg: "#fdf6e3", surface: "#eee8d5", border: "#d8cfb4",
    },
    primaryScale: [
      "#e8f4fa", "#cde7f5", "#a3d2ec", "#6fb6de", "#3d9bd6",
      "#268bd2", "#1a6ca8", "#15567f", "#0f405e", "#073642",
    ],
    accentScale: [
      "#fdf0e6", "#fae0cc", "#f5c39a", "#eda26b", "#e07b39",
      "#cb4b16", "#b03e10", "#8f320d", "#6e270b", "#4a1a07",
    ],
    shadow: "0 10px 30px rgb(7 54 66 / 0.18)",
  }),
  definePreset({
    id: "oled",
    name: "OLED",
    description: "True-black page for OLED screens, brand blue and amber kept legible on black.",
    category: "dark",
    isDark: true,
    named: {
      primary: "#3d94ba", primaryDark: "#0c719e", primaryDeep: "#02090d",
      primaryLight: "#68b2de", accent: "#efa649", accentLight: "#fad35c",
      ink: "#f2f7fa", text: "#dbe7ed", muted: "#93a8b3",
      bg: "#000000", surface: "#0b1114", border: "#1d2b33",
    },
    shadow: "0 10px 30px rgb(0 0 0 / 0.6)",
  }),
  definePreset({
    id: "copper-ember",
    name: "Copper Ember",
    description: "Warm charcoal dark theme led by the blog copper, amber as the accent.",
    category: "dark",
    isDark: true,
    named: {
      primary: "#d95d16", primaryDark: "#b44a12", primaryDeep: "#241207",
      primaryLight: "#f58220", accent: "#efa649", accentLight: "#fad35c",
      ink: "#f7ead9", text: "#e8dccb", muted: "#b8a48e",
      bg: "#171210", surface: "#221a16", border: "#3d2f27",
    },
    primaryScale: BRAND_ACCENT_SCALE,
    accentScale: [
      "#fff8e6", "#fdefc2", "#fad35c", "#f7c65c", "#efa649",
      "#e08e2b", "#c2741d", "#9c5a16", "#75420f", "#4d2c0a",
    ],
    radius: {
      "--whc-radius": "0.5rem",
      "--whc-radius-lg": "1rem",
      "--whc-radius-pill": "60px",
    },
    shadow: "0 10px 30px rgb(0 0 0 / 0.5)",
  }),
]);

/** Alias matching the winnegansFake naming. */
export const presets = themePresets;

/** Look a preset up by id; undefined for unknown ids. */
export function getThemeById(id) {
  return themePresets.find((preset) => preset.id === id);
}

/**
 * Apply a preset (object or id) to a root element: set every --whc-*
 * variable, toggle the `dark` class (Tailwind v4 dark: variant is
 * keyed to it in tailwind-v4.css), set data-theme and color-scheme.
 * Defaults to document.documentElement in the browser. Returns the
 * applied preset, or undefined for an unknown id (nothing applied).
 */
export function applyThemeVariables(presetOrId, root) {
  const preset =
    typeof presetOrId === "string" ? getThemeById(presetOrId) : presetOrId;
  if (!preset || typeof preset.colors !== "object" || preset.colors === null) {
    return undefined;
  }
  const element =
    root ??
    (typeof document !== "undefined" ? document.documentElement : undefined);
  if (!element) return preset;
  for (const [name, value] of Object.entries(preset.colors)) {
    // Skip non-string values: setProperty would coerce them to the
    // literal "undefined"/"null" token and poison the variable.
    if (typeof value === "string" && element.style?.setProperty) {
      element.style.setProperty(name, value);
    }
  }
  if (element.classList) {
    if (typeof element.classList.toggle === "function") {
      element.classList.toggle("dark", preset.isDark);
    } else if (preset.isDark) {
      element.classList.add("dark");
    } else {
      element.classList.remove("dark");
    }
  }
  if (typeof element.setAttribute === "function") {
    element.setAttribute("data-theme", preset.id);
  } else if (element.dataset) {
    element.dataset.theme = preset.id;
  }
  if (element.style) {
    element.style.colorScheme = preset.isDark ? "dark" : "light";
  }
  return preset;
}

/** True for webhosting.coop and any subdomain of it. */
export function isWebHostingCoopHost(hostname) {
  if (typeof hostname !== "string") return false;
  // Hostnames are case-insensitive and may carry a trailing root dot;
  // window.location.hostname normalizes case but not the dot, and
  // injected envs (SSR, tests) may carry either.
  const host = hostname.toLowerCase().replace(/\.$/, "");
  return host === "webhosting.coop" || host.endsWith(".webhosting.coop");
}

/** Cookie Domain for a host, or null when the cookie must not be shared. */
export function cookieDomainForHost(hostname) {
  return isWebHostingCoopHost(hostname) ? ".webhosting.coop" : null;
}

/**
 * Serialize the theme cookie. On WHC hosts it is scoped to
 * Domain=.webhosting.coop so one choice covers every WHC site.
 */
export function serializeThemeCookie(themeId, hostname, { secure = false } = {}) {
  const parts = [
    `${THEME_COOKIE_NAME}=${encodeURIComponent(themeId)}`,
    "Path=/",
    `Max-Age=${THEME_COOKIE_MAX_AGE}`,
    "SameSite=Lax",
  ];
  const domain = cookieDomainForHost(hostname);
  if (domain) parts.push(`Domain=${domain}`);
  if (secure) parts.push("Secure");
  return parts.join("; ");
}

/** Read the theme id out of a Cookie header / document.cookie string. */
export function parseThemeCookie(cookieString) {
  if (!cookieString) return undefined;
  for (const part of String(cookieString).split(";")) {
    const [rawName, ...rest] = part.split("=");
    if (rawName.trim() === THEME_COOKIE_NAME) {
      const value = rest.join("=").trim();
      // An empty first occurrence (expired/host-only shadow) must not
      // mask a later Domain cookie with the real value.
      if (!value) continue;
      try {
        return decodeURIComponent(value);
      } catch {
        return value;
      }
    }
  }
  return undefined;
}

/**
 * First-visit resolution: a stored, still-valid choice wins;
 * otherwise prefers-color-scheme picks WHC Dark vs brand WHC Light.
 */
export function resolveInitialThemeId({ storedId, prefersDark } = {}) {
  if (storedId && getThemeById(storedId)) return storedId;
  return prefersDark ? DEFAULT_DARK_THEME_ID : DEFAULT_LIGHT_THEME_ID;
}

function browserEnv(env) {
  if (env) return env;
  if (typeof window === "undefined") return undefined;
  // Accessing window.localStorage itself throws in sandboxed iframes
  // and some blocked-storage contexts; resolve it defensively so
  // read/persist degrade to "unavailable" instead of throwing.
  let storage;
  try {
    storage = window.localStorage;
  } catch {
    storage = undefined;
  }
  let cookieValue = "";
  try {
    cookieValue = typeof document !== "undefined" ? document.cookie : "";
  } catch {
    cookieValue = "";
  }
  return {
    hostname: window.location.hostname,
    protocol: window.location.protocol,
    cookie: cookieValue,
    setCookie: (value) => {
      document.cookie = value;
    },
    storage,
  };
}

/**
 * Read the persisted theme id, if any: on WHC hosts the cookie is
 * the cross-site source of truth (localStorage is the fallback); on
 * other hosts localStorage is the store and a foreign/stale
 * whc-theme cookie must not shadow it (persist writes localStorage
 * there, so a cookie-first read would make selections not stick).
 * With no hostname (SSR reading a Cookie header) the cookie is read.
 * Invalid or unavailable storage yields undefined rather than throwing.
 */
export function readStoredThemeId(env) {
  const resolved = browserEnv(env);
  if (!resolved) return undefined;
  if (!resolved.hostname || isWebHostingCoopHost(resolved.hostname)) {
    const fromCookie = parseThemeCookie(resolved.cookie);
    if (fromCookie && getThemeById(fromCookie)) return fromCookie;
  }
  try {
    const fromStorage = resolved.storage?.getItem(THEME_STORAGE_KEY);
    if (fromStorage && getThemeById(fromStorage)) return fromStorage;
  } catch {
    /* storage unavailable (private mode, blocked) — treat as unset */
  }
  return undefined;
}

/**
 * Persist a theme choice immediately on select (no consent modal).
 * WHC hosts get the Domain=.webhosting.coop cookie; other hosts get
 * localStorage. Returns "cookie", "localStorage", or undefined when
 * neither is available (e.g. server-side).
 */
export function persistThemeId(themeId, env) {
  const resolved = browserEnv(env);
  if (!resolved || !getThemeById(themeId)) return undefined;
  if (isWebHostingCoopHost(resolved.hostname)) {
    try {
      if (typeof resolved.setCookie !== "function") {
        throw new Error("setCookie unavailable");
      }
      resolved.setCookie(
        serializeThemeCookie(themeId, resolved.hostname, {
          secure: resolved.protocol === "https:",
        }),
      );
      // Drop any stale localStorage choice so it cannot resurrect
      // an old theme if the cookie later expires or is cleared.
      try {
        resolved.storage?.removeItem?.(THEME_STORAGE_KEY);
      } catch {
        /* best effort */
      }
      return "cookie";
    } catch {
      // Cookie write unavailable/blocked: fall through to
      // localStorage so the choice still sticks on this origin
      // (readStoredThemeId checks it after the cookie).
    }
  }
  try {
    resolved.storage?.setItem(THEME_STORAGE_KEY, themeId);
    return resolved.storage ? "localStorage" : undefined;
  } catch {
    return undefined;
  }
}

/**
 * No-FOUC inline script: consumers put this in the document <head>
 * (before paint) so the persisted / OS-preferred preset's variables,
 * `dark` class, and data-theme are set before first render.
 * ThemeProvider then syncs its state from data-theme on mount.
 *
 *   <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
 *
 * Preset values are embedded as arrays aligned to THEME_TOKEN_NAMES
 * to keep the inline payload small.
 */
function buildThemeInitScript() {
  const data = {};
  for (const preset of themePresets) {
    data[preset.id] = [
      preset.isDark ? 1 : 0,
      THEME_TOKEN_NAMES.map((name) => preset.colors[name]),
    ];
  }
  return (
    "(function(){try{" +
    `var names=${JSON.stringify(THEME_TOKEN_NAMES)};` +
    `var themes=${JSON.stringify(data)};` +
    "var id=null;" +
    // The cookie is authoritative only on WHC hosts; elsewhere a
    // stale whc-theme cookie must not shadow localStorage (mirrors
    // readStoredThemeId). Hostname is case-insensitive, root dot ok.
    "var host=((window.location&&window.location.hostname)||'').toLowerCase().replace(/\\.$/,'');" +
    "var whc=host==='webhosting.coop'||host.slice(-16)==='.webhosting.coop';" +
    `var m=whc?document.cookie.match(/(?:^|;\\s*)${THEME_COOKIE_NAME}=([^;]*)/):null;` +
    "if(m){try{id=decodeURIComponent(m[1])}catch(e){id=m[1]}}" +
    "if(!id||!themes[id]){try{id=window.localStorage.getItem(" +
    JSON.stringify(THEME_STORAGE_KEY) +
    ")}catch(e){}}" +
    "if(!id||!themes[id]){id=window.matchMedia&&" +
    "window.matchMedia('(prefers-color-scheme: dark)').matches?" +
    JSON.stringify(DEFAULT_DARK_THEME_ID) +
    ":" +
    JSON.stringify(DEFAULT_LIGHT_THEME_ID) +
    "}" +
    "var t=themes[id];var root=document.documentElement;" +
    "for(var i=0;i<names.length;i++){root.style.setProperty(names[i],t[1][i])}" +
    "root.classList.toggle('dark',!!t[0]);" +
    "root.setAttribute('data-theme',id);" +
    "root.style.colorScheme=t[0]?'dark':'light';" +
    "}catch(e){}})();"
  );
}

export const themeInitScript = buildThemeInitScript();

/** Same script, as a function for consumers that prefer a call. */
export function getThemeInitScript() {
  return themeInitScript;
}

export default themePresets;
