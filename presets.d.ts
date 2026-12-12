/**
 * @webhostingcoop/whc-theme — theme presets (framework-agnostic).
 * Every preset carries the full --whc-* token set, so switching
 * presets never leaves stale variables behind.
 */

export type ThemeCategory = "brand" | "light" | "dark";

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  category: ThemeCategory;
  isDark: boolean;
  /** Full --whc-* custom-property map (every token tokens.css defines). */
  colors: Readonly<Record<string, string>>;
}

export declare const THEME_COOKIE_NAME: string;
export declare const THEME_STORAGE_KEY: string;
export declare const THEME_COOKIE_MAX_AGE: number;
export declare const DEFAULT_LIGHT_THEME_ID: string;
export declare const DEFAULT_DARK_THEME_ID: string;
export declare const THEME_TOKEN_NAMES: readonly string[];

export declare const themePresets: readonly ThemePreset[];
export declare const presets: readonly ThemePreset[];
export default themePresets;

export declare function getThemeById(id: string): ThemePreset | undefined;

/**
 * Set every --whc-* variable on the root element, toggle the `dark`
 * class, and set data-theme + color-scheme. Returns the applied
 * preset, or undefined for an unknown id.
 */
export declare function applyThemeVariables(
  presetOrId: string | ThemePreset,
  root?: HTMLElement,
): ThemePreset | undefined;

export declare function isWebHostingCoopHost(hostname: string): boolean;
export declare function cookieDomainForHost(hostname: string): string | null;
export declare function serializeThemeCookie(
  themeId: string,
  hostname: string,
  options?: { secure?: boolean },
): string;
export declare function parseThemeCookie(
  cookieString: string,
): string | undefined;
export declare function resolveInitialThemeId(options?: {
  storedId?: string;
  prefersDark?: boolean;
}): string;

/** Injectable environment for readStoredThemeId / persistThemeId (tests, SSR). */
export interface ThemePersistenceEnv {
  hostname?: string;
  protocol?: string;
  cookie?: string;
  setCookie?: (value: string) => void;
  storage?: {
    getItem: (key: string) => string | null;
    setItem: (key: string, value: string) => void;
    removeItem?: (key: string) => void;
  } | null;
}

export declare function readStoredThemeId(
  env?: ThemePersistenceEnv,
): string | undefined;
/** Persist on select: Domain=.webhosting.coop cookie on WHC hosts, else localStorage. */
export declare function persistThemeId(
  themeId: string,
  env?: ThemePersistenceEnv,
): "cookie" | "localStorage" | undefined;

/** No-FOUC inline script for the document <head>; see README. */
export declare const themeInitScript: string;
export declare function getThemeInitScript(): string;
