import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Nav } from "@/components/Nav";
import { ContactPopover } from "@/components/ContactPopover";
import { Cursor } from "@/components/Cursor";
import { themeColors, themeScript } from "@/lib/theme-script";

// Open Sauce Sans: display type only (headlines). Body uses the system stack.
const display = localFont({
  src: [
    { path: "./fonts/open-sauce-sans-latin-400-normal.woff", weight: "400" /* Fontsource ships a broken 400 .woff2 (it is a Type 1 file); the .woff is valid */ },
    { path: "./fonts/open-sauce-sans-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/open-sauce-sans-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://papiann.github.io"),
  title: { default: "Rafi Favian — Product Designer", template: "%s — Rafi Favian" },
  description: "Rafi Favian is a product designer in Jakarta who turns complex problems into clear, considered interfaces.",
  openGraph: {
    title: "Rafi Favian — Product Designer",
    description: "Selected work: GoWes, Feelo, Bixbox, Alumni UI, GAWE-IN and Wiradha.",
    type: "website",
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: themeColors.light, // the inline theme script swaps it for dark
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // Light by default; themeScript applies a saved choice before first paint, so React must accept the changed attribute.
    <html lang="en" className={display.variable} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Providers>
          <a className="skip" href="#main">Skip to content</a>
          <div className="edge" aria-hidden="true" />
          <Nav />
          {children}
          <ContactPopover />
          <Cursor />
        </Providers>
      </body>
    </html>
  );
}
