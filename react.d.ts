/**
 * @webhostingcoop/whc-theme — prebuilt React theme components.
 * Compiled JS + these types ship in the package; consumers need no
 * transpilePackages. React ^18 || ^19 is a peer dependency. Styles
 * come from components.css (already imported by tailwind-v4.css).
 */
import type { Context, ReactElement, ReactNode } from "react";
import type { ThemePreset } from "./presets.js";

export type { ThemeCategory, ThemePreset } from "./presets.js";

export interface ThemeContextValue {
  theme: ThemePreset;
  themeId: string;
  isDark: boolean;
  presets: readonly ThemePreset[];
  /** Apply + persist a preset by id (cookie on *.webhosting.coop, else localStorage). */
  setTheme: (themeId: string) => void;
}

export declare const ThemeContext: Context<ThemeContextValue | null>;

/** Access the active theme; must be called under <ThemeProvider>. */
export declare function useTheme(): ThemeContextValue;

export interface ThemeProviderProps {
  children?: ReactNode;
  onThemeChange?: (preset: ThemePreset) => void;
}

/**
 * Holds the active preset. Pair with the no-FOUC themeInitScript from
 * "@webhostingcoop/whc-theme/presets" in the document <head>.
 */
export declare function ThemeProvider(props: ThemeProviderProps): ReactElement;

export interface ThemeChooserProps {
  className?: string;
  /** Button/panel label; defaults to "Theme". */
  label?: string;
}

/**
 * Category-tabbed swatch picker. Syncs via ThemeProvider when present;
 * manages its own state standalone.
 */
export declare function ThemeChooser(props: ThemeChooserProps): ReactElement;

export declare const themePresets: readonly ThemePreset[];
