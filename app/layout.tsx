import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Nav } from "@/components/Nav";
import { ContactPopover } from "@/components/ContactPopover";

// Open Sauce Sans: display type only (headlines). Body uses the system stack.
const display = localFont({
  src: [
    { path: "./fonts/open-sauce-sans-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/open-sauce-sans-latin-600-normal.woff2", weight: "600" },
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f5f7" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={display.variable}>
      <body>
        <Providers>
          <a className="skip" href="#main">Skip to content</a>
          <div className="edge" aria-hidden="true" />
          <Nav />
          {children}
          <ContactPopover />
        </Providers>
      </body>
    </html>
  );
}
