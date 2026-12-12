"use client";

/**
 * @webhostingcoop/whc-theme — cross-site chrome (TopBar / Header /
 * Footer) shared by webhosting.coop, Townhall, the blog, and the dev
 * documentation site so every site presents one navigation, one phone number, one login
 * link, and the same theme chooser.
 *
 * Shipped as compiled JS (React.createElement, no JSX/TS syntax) with
 * types in chrome.d.ts — no transpilePackages needed. Styling is
 * components.css on the --whc-* tokens (already imported by
 * tailwind-v4.css; non-Tailwind consumers import components.css), so
 * the chrome repaints with whichever preset is active. Icons are
 * inline SVG; there are no icon-library dependencies.
 *
 * The logo is passed in, because asset URL handling belongs to the
 * consumer's bundler:
 *   import logo from "@webhostingcoop/whc-theme/assets/new-logo.svg";
 *   import footerLogo from "@webhostingcoop/whc-theme/assets/new-footer-logo.svg";
 *   <Header site="blog" logoSrc={logo.src} />
 *   <Footer site="blog" logoSrc={footerLogo.src} />
 * Without logoSrc a text wordmark is rendered instead.
 *
 * Local navigation stays local: pass site-specific items as
 * `localNav` (or children) and they render alongside the unified nav.
 */

import { createElement as h, useEffect, useId, useRef, useState } from "react";

import { ThemeChooser } from "./react.js";

export const WHC_PHONE_DISPLAY = "855.512.2667";
export const WHC_PHONE_HREF = "tel:+18555122667";
export const WHC_LOGIN_HREF = "https://dashboard.webhosting.coop/index.php/login";
export const WHC_MAIN_ORIGIN = "https://webhosting.coop";
export const WHC_TOWNHALL_HREF = "https://townhall.webhosting.coop";
export const WHC_BLOG_HREF = "https://blog.webhosting.coop";
export const WHC_DEV_HREF = "https://dev.webhosting.coop";

/** Unified main-site navigation (paths on webhosting.coop). */
export const WHC_MAIN_NAV = Object.freeze([
  Object.freeze({ label: "Hosting", path: "/hosting" }),
  Object.freeze({ label: "Membership", path: "/membership" }),
  Object.freeze({ label: "About", path: "/about" }),
  Object.freeze({ label: "Contact", path: "/contact" }),
]);

export const WHC_SITES = Object.freeze(["main", "townhall", "blog", "dev", "example"]);

function mainHref(site, path) {
  // On the main site keep links relative; everywhere else they cross
  // to webhosting.coop.
  return site === "main" ? path : `${WHC_MAIN_ORIGIN}${path}`;
}

function PhoneIcon() {
  return h(
    "svg",
    {
      className: "whc-chrome-icon",
      viewBox: "0 0 24 24",
      width: 14,
      height: 14,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
    },
    h("path", {
      d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z",
    }),
  );
}

function MenuIcon() {
  return h(
    "svg",
    {
      className: "whc-chrome-icon",
      viewBox: "0 0 24 24",
      width: 20,
      height: 20,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      "aria-hidden": true,
    },
    h("path", { d: "M4 6h16M4 12h16M4 18h16" }),
  );
}

function Wordmark({ site }) {
  return h(
    "span",
    { className: "whc-wordmark" },
    "WebHosting",
    h("span", { className: "whc-wordmark-accent" }, ".coop"),
    site && site !== "main"
      ? h(
          "span",
          { className: "whc-wordmark-site" },
          { townhall: "Townhall", blog: "Blog", dev: "Dev", example: "Example" }[site] ?? site,
        )
      : null,
  );
}

function Logo({ site, logoSrc, footer = false }) {
  const href = site === "main" ? "/" : WHC_MAIN_ORIGIN;
  return h(
    "a",
    {
      className: "whc-logo",
      href,
      "aria-label": "WebHosting.coop home",
    },
    logoSrc
      ? h("img", {
          className: footer ? "whc-logo-img whc-logo-img-footer" : "whc-logo-img",
          src: logoSrc,
          alt: "WebHosting.coop",
          // Intrinsic ratio of the shipped logos (235x59 viewBox):
          // reserves the box before load so the header/footer do
          // not shift (CSS height + width:auto scale from it).
          width: 235,
          height: 59,
        })
      : h(Wordmark, { site }),
  );
}

function CrossSiteLinks({ site, className }) {
  return h(
    "span",
    { className },
    h(
      "a",
      {
        href: WHC_TOWNHALL_HREF,
        "aria-current": site === "townhall" ? "true" : undefined,
      },
      "Townhall",
    ),
    h(
      "a",
      {
        href: WHC_BLOG_HREF,
        "aria-current": site === "blog" ? "true" : undefined,
      },
      "Blog",
    ),
    h(
      "a",
      {
        href: WHC_DEV_HREF,
        "aria-current": site === "dev" ? "true" : undefined,
      },
      "Dev",
    ),
  );
}

/**
 * Slim utility bar above the header: phone, cross-site links, and the
 * dashboard login. Same on every WHC site.
 */
export function TopBar({ site = "main", className, showThemeChooser = false }) {
  return h(
    "div",
    { className: className ? `whc-topbar ${className}` : "whc-topbar" },
    h(
      "div",
      { className: "whc-chrome-inner whc-topbar-inner" },
      h(
        "a",
        { className: "whc-topbar-coop", href: mainHref(site, "/about-coop") },
        "What is a Cooperative",
      ),
      h(
        "nav",
        { className: "whc-topbar-nav", "aria-label": "WebHosting.coop sites" },
        h(CrossSiteLinks, { site, className: "whc-topbar-links" }),
        h(
          "a",
          { className: "whc-topbar-phone", href: WHC_PHONE_HREF },
          h(PhoneIcon),
          WHC_PHONE_DISPLAY,
        ),
        h("a", { className: "whc-topbar-login", href: WHC_LOGIN_HREF }, "Login"),
        showThemeChooser ? h(ThemeChooser, { className: "whc-topbar-chooser" }) : null,
      ),
    ),
  );
}

/**
 * Site header: logo, unified main nav, the consumer's local nav
 * slot, and the ThemeChooser (cross-site Townhall/Blog links live
 * in the TopBar and Footer). On narrow screens the nav collapses
 * behind a menu button.
 */
export function Header({
  site = "main",
  logoSrc,
  localNav,
  companyNav,
  children,
  showThemeChooser = true,
  className,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const navId = useId();
  const companyPanelId = useId();
  const companyRef = useRef(null);
  const companyButtonRef = useRef(null);
  const menuButtonRef = useRef(null);

  // The COMPANY panel is a disclosure driven by this state alone
  // (hover opens via mouseenter below), so aria-expanded always
  // matches what is visible — the old CSS :hover/:focus-within
  // display rules showed the panel while aria-expanded was false,
  // and on mobile the panel was always visible. Escape closes and
  // refocuses the button; an outside pointer press closes.
  useEffect(() => {
    if (!companyOpen && !menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      if (companyOpen) {
        setCompanyOpen(false);
        if (companyButtonRef.current) companyButtonRef.current.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        if (menuButtonRef.current) menuButtonRef.current.focus();
      }
    };
    const onPointer = (event) => {
      if (
        companyOpen &&
        companyRef.current &&
        !companyRef.current.contains(event.target)
      ) {
        setCompanyOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [companyOpen, menuOpen]);
  const local = localNav ?? children;
  // With a companyNav slot, the unified About/Contact items move into
  // the COMPANY dropdown (the legacy grouping) instead of crowding the
  // top level; without it every unified item stays top-level.
  const topNav = companyNav
    ? WHC_MAIN_NAV.filter((item) => item.path !== "/about" && item.path !== "/contact")
    : WHC_MAIN_NAV;
  const companyItems = companyNav
    ? WHC_MAIN_NAV.filter((item) => item.path === "/about" || item.path === "/contact")
    : [];
  return h(
    "header",
    { className: className ? `whc-header ${className}` : "whc-header" },
    h(
      "div",
      { className: "whc-chrome-inner whc-header-inner" },
      h(Logo, { site, logoSrc }),
      h(
        "button",
        {
          type: "button",
          ref: menuButtonRef,
          className: "whc-header-menu-button",
          "aria-expanded": menuOpen,
          "aria-controls": navId,
          "aria-label": menuOpen ? "Close navigation" : "Open navigation",
          onClick: () => setMenuOpen((value) => !value),
        },
        h(MenuIcon),
      ),
      h(
        "nav",
        {
          id: navId,
          className: menuOpen ? "whc-header-nav whc-header-nav-open" : "whc-header-nav",
          "aria-label": "Primary",
        },
        topNav.map((item) =>
          h(
            "a",
            { key: item.path, href: mainHref(site, item.path) },
            item.label,
          ),
        ),
        local ? h("span", { className: "whc-header-local" }, local) : null,
        companyNav
          ? h(
              "span",
              {
                ref: companyRef,
                className: companyOpen
                  ? "whc-header-company whc-header-company-open"
                  : "whc-header-company",
                onMouseEnter: () => setCompanyOpen(true),
                onMouseLeave: (event) => {
                  // Keep it open while keyboard focus is inside.
                  if (!event.currentTarget.contains(document.activeElement)) {
                    setCompanyOpen(false);
                  }
                },
              },
              h(
                "button",
                {
                  type: "button",
                  ref: companyButtonRef,
                  className: "whc-header-company-button",
                  "aria-expanded": companyOpen,
                  "aria-controls": companyPanelId,
                  onClick: () => setCompanyOpen((value) => !value),
                },
                "Company",
                h(
                  "svg",
                  {
                    className: "whc-chrome-icon whc-header-company-chevron",
                    viewBox: "0 0 24 24",
                    width: 12,
                    height: 12,
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: 2.5,
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    "aria-hidden": true,
                  },
                  h("path", { d: "m6 9 6 6 6-6" }),
                ),
              ),
              h(
                "span",
                { id: companyPanelId, className: "whc-header-company-panel" },
                companyItems.map((item) =>
                  h(
                    "a",
                    { key: item.path, href: mainHref(site, item.path) },
                    item.label,
                  ),
                ),
                companyNav,
              ),
            )
          : null,
      ),
      showThemeChooser ? h(ThemeChooser, { className: "whc-header-chooser" }) : null,
    ),
  );
}

/**
 * Site footer: logo + cooperative blurb, unified nav, cross-site
 * links, phone, and dashboard login, on the deep brand surface.
 */
export function Footer({
  site = "main",
  logoSrc,
  localNav,
  children,
  copyright,
  className,
}) {
  const local = localNav ?? children;
  const year = new Date().getFullYear();
  return h(
    "footer",
    { className: className ? `whc-footer ${className}` : "whc-footer" },
    h(
      "div",
      { className: "whc-chrome-inner whc-footer-grid" },
      h(
        "div",
        { className: "whc-footer-brand" },
        h(Logo, { site, logoSrc, footer: true }),
        h(
          "p",
          { className: "whc-footer-blurb" },
          "Member-owned web hosting, run cooperatively.",
        ),
        h(
          "span",
          { className: "whc-footer-social" },
          [
            ["Facebook", "https://www.facebook.com/Webhostingcoop/", "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z"],
            ["Twitter", "https://twitter.com/webhostingcoop", "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2Z"],
            ["LinkedIn", "https://www.linkedin.com/company/webhostingcoop", "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v2a6 6 0 0 1 2-2ZM2 9h4v12H2zM4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z"],
          ].map(([label, href, d]) =>
            h(
              "a",
              { key: label, href, "aria-label": label, target: "_blank", rel: "noreferrer" },
              h(
                "svg",
                { viewBox: "0 0 24 24", width: 16, height: 16, fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true },
                h("path", { d }),
              ),
            ),
          ),
        ),
        h(
          "a",
          { className: "whc-footer-phone", href: WHC_PHONE_HREF },
          h(PhoneIcon),
          WHC_PHONE_DISPLAY,
        ),
      ),
      h(
        "nav",
        { className: "whc-footer-nav", "aria-label": "Footer" },
        h("span", { className: "whc-footer-heading" }, "WebHosting.coop"),
        WHC_MAIN_NAV.map((item) =>
          h("a", { key: item.path, href: mainHref(site, item.path) }, item.label),
        ),
      ),
      h(
        "nav",
        {
          className: "whc-footer-nav whc-footer-nav-community",
          "aria-label": "More from the co-op",
        },
        h("span", { className: "whc-footer-heading" }, "Community"),
        h(
          "a",
          {
            href: WHC_TOWNHALL_HREF,
            "aria-current": site === "townhall" ? "true" : undefined,
          },
          "Townhall",
        ),
        h(
          "a",
          {
            href: WHC_BLOG_HREF,
            "aria-current": site === "blog" ? "true" : undefined,
          },
          "Blog",
        ),
        h(
          "a",
          {
            href: WHC_DEV_HREF,
            "aria-current": site === "dev" ? "true" : undefined,
          },
          "Dev docs",
        ),
        h("a", { href: WHC_LOGIN_HREF }, "Dashboard login"),
        // Local links flow in the same two-column grid as the unified
        // ones, so the columns stay balanced instead of leaving an
        // empty block beside the first rows.
        local,
      ),
    ),
    h(
      "div",
      { className: "whc-footer-legal-bar" },
      h(
        "div",
        {
          className: "whc-chrome-inner whc-footer-legal",
          // The default copyright carries the current year, which
          // can differ between server render and hydration at the
          // year boundary / across timezones.
          suppressHydrationWarning: true,
        },
        copyright ?? `© ${year} WebHosting.coop — a member-owned cooperative.`,
      ),
    ),
  );
}
