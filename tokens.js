/**
 * @webhostingcoop/whc-theme — design tokens as JS values.
 *
 * Mirrors tokens.css exactly (the test suite cross-checks every
 * value against the CSS). Use for canvas/SVG/meta theme-color and
 * anywhere CSS variables cannot reach. In CSS, prefer the --whc-*
 * custom properties from tokens.css / tailwind-v4.css.
 */

export const primary = {
  50: "#eef6fa",
  100: "#d9ecf4",
  200: "#b7d6e3",
  300: "#68b2de",
  400: "#3d94ba",
  500: "#0c719e",
  600: "#056c92",
  700: "#004d78",
  800: "#083f59",
  900: "#003c5a",
};

export const accent = {
  50: "#fdf6e9",
  100: "#fceccb",
  200: "#fad35c",
  300: "#f7c65c",
  400: "#efa649",
  500: "#f58220",
  600: "#d95d16",
  700: "#b44a12",
  800: "#8a3a12",
  900: "#5c270d",
};

export const colors = {
  primary: "#0c719e",
  primaryDark: "#083f59",
  primaryDeep: "#003c5a",
  primaryLight: "#056c92",
  accent: "#efa649",
  accentLight: "#fad35c",
  ink: "#003c5a",
  text: "#333333",
  muted: "#5f737d",
  bg: "#f8f7f4",
  surface: "#f2f7fa",
  border: "#d4e2ea",
};

export const fontSans =
  'var(--font-raleway, "Raleway"), "Helvetica Neue", Arial, sans-serif';

export const radius = {
  whc: "0.375rem",
  whcLg: "0.75rem",
  pill: "60px",
};

export const shadow = "0 10px 30px rgb(0 60 90 / 0.18)";

export const gradient =
  "linear-gradient(var(--whc-primary-dark), var(--whc-primary))";

/** Legacy breakpoints (px) from the original styles.css. */
export const breakpoints = {
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
};

export const tokens = {
  colors,
  primary,
  accent,
  fontSans,
  radius,
  shadow,
  gradient,
  breakpoints,
};

export default tokens;
