/**
 * @webhostingcoop/whc-theme — cross-site chrome (TopBar / Header /
 * Footer). Compiled JS + these types ship in the package; consumers
 * need no transpilePackages. Styles come from components.css (already
 * imported by tailwind-v4.css). Pass the logo from the package assets
 * through your bundler, e.g.
 *   import logo from "@webhostingcoop/whc-theme/assets/new-logo.svg";
 *   <Header site="blog" logoSrc={logo.src} />
 */
import type { ReactElement, ReactNode } from "react";

export type WhcSite = "main" | "townhall" | "blog" | "dev" | "example";

export declare const WHC_PHONE_DISPLAY: string;
export declare const WHC_PHONE_HREF: string;
export declare const WHC_LOGIN_HREF: string;
export declare const WHC_MAIN_ORIGIN: string;
export declare const WHC_TOWNHALL_HREF: string;
export declare const WHC_BLOG_HREF: string;
export declare const WHC_DEV_HREF: string;
export declare const WHC_MAIN_NAV: readonly { label: string; path: string }[];
export declare const WHC_SITES: readonly WhcSite[];

export interface TopBarProps {
  site?: WhcSite;
  className?: string;
  showThemeChooser?: boolean;
}

/** Slim utility bar: phone, Townhall/Blog/Dev links, dashboard login. */
export declare function TopBar(props: TopBarProps): ReactElement;

export interface HeaderProps {
  site?: WhcSite;
  /** Logo image URL (from assets/new-logo.svg via your bundler); text wordmark when omitted. */
  logoSrc?: string;
  /** Site-specific nav items rendered alongside the unified nav. */
  localNav?: ReactNode;
  /**
   * Extra items for the COMPANY dropdown. When provided, the unified
   * About/Contact items move into that dropdown (legacy grouping)
   * instead of crowding the top level.
   */
  companyNav?: ReactNode;
  /** Alias for localNav. */
  children?: ReactNode;
  showThemeChooser?: boolean;
  className?: string;
}

/** Logo, unified nav + cross-site links, local nav slot, ThemeChooser. */
export declare function Header(props: HeaderProps): ReactElement;

export interface FooterProps {
  site?: WhcSite;
  /** Footer logo image URL (from assets/new-footer-logo.svg); text wordmark when omitted. */
  logoSrc?: string;
  /** Site-specific footer links rendered in the community column. */
  localNav?: ReactNode;
  /** Alias for localNav. */
  children?: ReactNode;
  copyright?: ReactNode;
  className?: string;
}

/** Deep-surface footer with unified nav, phone, and dashboard login. */
export declare function Footer(props: FooterProps): ReactElement;
