"use client";

/**
 * @webhostingcoop/whc-theme — prebuilt React theme components.
 *
 * Shipped as compiled JS (React.createElement, no JSX/TS syntax) with
 * hand-written types in react.d.ts, so consumers import it directly —
 * no transpilePackages, no build step on either side. React is a peer
 * dependency (^18 || ^19); nothing else is required. Styling lives in
 * components.css, which tailwind-v4.css already imports (non-Tailwind
 * consumers import "@webhostingcoop/whc-theme/components.css").
 *
 * Usage:
 *   import { ThemeProvider, ThemeChooser } from "@webhostingcoop/whc-theme/react";
 *   import { themeInitScript } from "@webhostingcoop/whc-theme/presets";
 *   // <head>: <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
 *   // body:   <ThemeProvider>{children}</ThemeProvider>
 */

import {
  createContext,
  createElement as h,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  applyThemeVariables,
  getThemeById,
  persistThemeId,
  readStoredThemeId,
  resolveInitialThemeId,
  themePresets,
} from "./presets.js";

export const ThemeContext = createContext(null);

/** Access the active theme; must be called under <ThemeProvider>. */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within <ThemeProvider>");
  }
  return context;
}

function initialThemeId() {
  // The no-FOUC script (or a previous mount) already stamped the
  // resolved preset on <html data-theme>; trust it so provider state
  // matches what is painted, with no re-apply flicker.
  if (typeof document !== "undefined") {
    const stamped = document.documentElement.getAttribute("data-theme");
    if (stamped && getThemeById(stamped)) return stamped;
  }
  const prefersDark =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  return resolveInitialThemeId({
    storedId: readStoredThemeId(),
    prefersDark,
  });
}

/**
 * Holds the active preset for the tree. On mount it resolves the
 * initial theme (data-theme stamp from themeInitScript, else stored
 * choice, else prefers-color-scheme) and applies it. Selecting a
 * theme applies + persists immediately (cookie on *.webhosting.coop,
 * localStorage elsewhere); the OS-derived default is not persisted
 * until the visitor picks something.
 */
export function ThemeProvider({ children, onThemeChange }) {
  const [themeId, setThemeId] = useState(() =>
    resolveInitialThemeId({ prefersDark: false }),
  );

  useEffect(() => {
    const id = initialThemeId();
    applyThemeVariables(id);
    setThemeId(id);
  }, []);

  useEffect(() => {
    // Keep tabs in sync where localStorage is the persistence layer.
    if (typeof window === "undefined") return undefined;
    const onStorage = () => {
      const id = readStoredThemeId();
      if (id) {
        applyThemeVariables(id);
        setThemeId(id);
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const setTheme = useCallback(
    (id) => {
      const preset = getThemeById(id);
      if (!preset) return;
      applyThemeVariables(preset);
      persistThemeId(preset.id);
      setThemeId(preset.id);
      if (onThemeChange) onThemeChange(preset);
    },
    [onThemeChange],
  );

  const theme = getThemeById(themeId) ?? themePresets[0];
  return h(
    ThemeContext.Provider,
    {
      value: {
        theme,
        themeId: theme.id,
        isDark: theme.isDark,
        presets: themePresets,
        setTheme,
      },
    },
    children,
  );
}

const CHOOSER_TABS = [
  ["all", "All"],
  ["brand", "Brand"],
  ["light", "Light"],
  ["dark", "Dark"],
];

function PaletteIcon() {
  return h(
    "svg",
    {
      className: "whc-chooser-icon",
      viewBox: "0 0 24 24",
      width: 18,
      height: 18,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 2,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
    },
    h("circle", { cx: 12, cy: 12, r: 10 }),
    h("circle", { cx: 8.5, cy: 10, r: 0.5, fill: "currentColor" }),
    h("circle", { cx: 12, cy: 7.5, r: 0.5, fill: "currentColor" }),
    h("circle", { cx: 15.5, cy: 10, r: 0.5, fill: "currentColor" }),
    h("path", {
      d: "M12 22a2.5 2.5 0 0 1 0-5c1.4 0 2-1 2-2h2.5A4.5 4.5 0 0 0 12 2",
    }),
  );
}

function CheckIcon() {
  return h(
    "svg",
    {
      className: "whc-chooser-check",
      viewBox: "0 0 24 24",
      width: 16,
      height: 16,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 3,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
    },
    h("path", { d: "M20 6 9 17l-5-5" }),
  );
}

function Swatches({ preset }) {
  const swatch = (token) =>
    h("span", {
      key: token,
      className: "whc-chooser-swatch",
      style: { background: preset.colors[token] },
    });
  return h(
    "span",
    { className: "whc-chooser-swatches", "aria-hidden": true },
    ["--whc-bg", "--whc-surface", "--whc-primary", "--whc-accent"].map(swatch),
  );
}

/**
 * Theme picker: a button opening a panel with category tabs
 * (All / Brand / Light / Dark) and a swatch grid of presets.
 * Selecting applies + persists immediately and leaves the panel open
 * for previewing; Escape, the close button, or an outside click
 * dismisses it. Works standalone (manages its own state) but syncs
 * across the page when placed under <ThemeProvider>.
 */
export function ThemeChooser({ className, label = "Theme" }) {
  const context = useContext(ThemeContext);
  const [standaloneId, setStandaloneId] = useState(() =>
    resolveInitialThemeId({ prefersDark: false }),
  );
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("all");
  const rootRef = useRef(null);

  useEffect(() => {
    if (!context) setStandaloneId(initialThemeId());
    // Only on mount: afterwards the provider (or this component's own
    // select handler) owns the state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  const activeId = context ? context.themeId : standaloneId;
  const active = getThemeById(activeId) ?? themePresets[0];
  const select = (id) => {
    if (context) {
      context.setTheme(id);
    } else {
      const preset = getThemeById(id);
      if (!preset) return;
      applyThemeVariables(preset);
      persistThemeId(preset.id);
      setStandaloneId(preset.id);
    }
  };
  const visible =
    tab === "all"
      ? themePresets
      : themePresets.filter((preset) => preset.category === tab);

  return h(
    "div",
    {
      ref: rootRef,
      className: className ? `whc-chooser ${className}` : "whc-chooser",
    },
    h(
      "button",
      {
        type: "button",
        className: "whc-chooser-button",
        "aria-haspopup": "dialog",
        "aria-expanded": open,
        "aria-label": `${label}: ${active.name}. Change theme`,
        onClick: () => setOpen((value) => !value),
      },
      h(PaletteIcon),
      h("span", { className: "whc-chooser-button-label" }, active.name),
    ),
    open
      ? h(
          "div",
          {
            className: "whc-chooser-panel",
            role: "dialog",
            "aria-label": "Choose a theme",
          },
          h(
            "div",
            { className: "whc-chooser-panel-head" },
            h("span", { className: "whc-chooser-panel-title" }, label),
            h(
              "button",
              {
                type: "button",
                className: "whc-chooser-close",
                "aria-label": "Close theme chooser",
                onClick: () => setOpen(false),
              },
              "×",
            ),
          ),
          h(
            "div",
            { className: "whc-chooser-tabs", role: "group", "aria-label": "Theme categories" },
            CHOOSER_TABS.map(([value, text]) =>
              h(
                "button",
                {
                  key: value,
                  type: "button",
                  className:
                    tab === value
                      ? "whc-chooser-tab whc-chooser-tab-active"
                      : "whc-chooser-tab",
                  "aria-pressed": tab === value,
                  onClick: () => setTab(value),
                },
                text,
              ),
            ),
          ),
          h(
            "div",
            { className: "whc-chooser-grid" },
            visible.map((preset) =>
              h(
                "button",
                {
                  key: preset.id,
                  type: "button",
                  className:
                    preset.id === activeId
                      ? "whc-chooser-option whc-chooser-option-active"
                      : "whc-chooser-option",
                  "aria-pressed": preset.id === activeId,
                  title: preset.description,
                  onClick: () => select(preset.id),
                },
                h(Swatches, { preset }),
                h(
                  "span",
                  { className: "whc-chooser-option-name" },
                  preset.name,
                  preset.id === activeId ? h(CheckIcon) : null,
                ),
                h(
                  "span",
                  { className: "whc-chooser-option-meta" },
                  preset.isDark ? "Dark" : "Light",
                  " · ",
                  preset.category,
                ),
              ),
            ),
          ),
        )
      : null,
  );
}

export { themePresets };
