export type ColorScale = Record<
  50 | 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900,
  string
>;

export declare const primary: ColorScale;
export declare const accent: ColorScale;

export declare const colors: {
  primary: string;
  primaryDark: string;
  primaryDeep: string;
  primaryLight: string;
  accent: string;
  accentLight: string;
  ink: string;
  text: string;
  muted: string;
  bg: string;
  surface: string;
  border: string;
};

export declare const fontSans: string;

export declare const radius: {
  whc: string;
  whcLg: string;
  pill: string;
};

export declare const shadow: string;
export declare const gradient: string;

export declare const breakpoints: {
  sm: number;
  md: number;
  lg: number;
  xl: number;
};

export declare const tokens: {
  colors: typeof colors;
  primary: ColorScale;
  accent: ColorScale;
  fontSans: string;
  radius: typeof radius;
  shadow: string;
  gradient: string;
  breakpoints: typeof breakpoints;
};

export default tokens;
