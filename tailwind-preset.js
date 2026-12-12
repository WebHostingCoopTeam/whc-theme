/**
 * @webhostingcoop/whc-theme — Tailwind CSS v3 preset.
 *
 * All current WHC consumers are on Tailwind v4 (use
 * tailwind-v4.css). This preset exists only so an external or
 * not-yet-migrated Tailwind v3 consumer gets the same tokens:
 *
 *   // tailwind.config.js
 *   import whcPreset from "@webhostingcoop/whc-theme/tailwind-preset";
 *   export default { presets: [whcPreset], content: [...] };
 *
 * Note: screens are overridden to the legacy WHC breakpoints
 * (576/768/992/1200) — sm/md/lg/xl will NOT match Tailwind v3
 * defaults. 2xl keeps the v3 default (1536px).
 */
import { accent, breakpoints, colors, primary, radius, shadow } from "./tokens.js";

const preset = {
  theme: {
    extend: {
      colors: {
        primary: {
          ...primary,
          DEFAULT: colors.primary,
          dark: colors.primaryDark,
          deep: colors.primaryDeep,
          light: colors.primaryLight,
        },
        accent: {
          ...accent,
          DEFAULT: colors.accent,
          light: colors.accentLight,
        },
        ink: colors.ink,
        text: colors.text,
        body: colors.text,
        muted: colors.muted,
        bg: colors.bg,
        surface: colors.surface,
        border: colors.border,
        line: colors.border,
      },
      fontFamily: {
        sans: ['var(--font-raleway, "Raleway")', '"Helvetica Neue"', "Arial", "sans-serif"],
      },
      borderRadius: {
        whc: radius.whc,
        "whc-lg": radius.whcLg,
        "whc-pill": radius.pill,
      },
      boxShadow: {
        whc: shadow,
      },
      screens: {
        sm: `${breakpoints.sm}px`,
        md: `${breakpoints.md}px`,
        lg: `${breakpoints.lg}px`,
        xl: `${breakpoints.xl}px`,
      },
    },
  },
};

export default preset;
