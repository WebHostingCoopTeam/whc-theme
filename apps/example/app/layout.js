import { Raleway } from "next/font/google";

import { themeInitScript } from "@webhostingcoop/whc-theme/presets";
import { ThemeProvider } from "@webhostingcoop/whc-theme/react";

import "./globals.css";

// The theme's --whc-font-sans prefers --font-raleway, so expose
// Raleway under that variable name (same as the real consumers).
const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  display: "swap",
});

export const metadata = {
  title: "whc-theme example",
  description:
    "Barebones example site for theming @webhostingcoop/whc-theme locally.",
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: themeInitScript stamps data-theme,
    // the dark class, and --whc-* variables on <html> before paint.
    <html lang="en" className={raleway.variable} suppressHydrationWarning>
      <head>
        {/* No-FOUC: resolve stored/OS theme before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-bg font-sans text-body antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
