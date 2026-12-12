import { Raleway } from "next/font/google";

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
    <html lang="en" className={raleway.variable}>
      <body className="bg-bg font-sans text-body antialiased">{children}</body>
    </html>
  );
}
