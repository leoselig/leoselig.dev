import { ReactNode } from "react";
import localFont from "next/font/local";
import { Metadata, Viewport } from "next";
import "./global.css";

import { faviconsHeadData } from "../../common/favicons-html-head-data";
import { siteMetadata } from "../../common/siteMetadata";

// The CV keeps the old look: its own root layout, so none of it reaches the homepage

// From the Fontsource package, not from Google at build time: see common/home/fonts.ts
const workSans = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/work-sans/files/work-sans-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/work-sans/files/work-sans-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-family-default",
});

export default function CVRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={workSans.className}>
      <body>{children}</body>
    </html>
  );
}

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  themeColor: faviconsHeadData.meta["theme-color"],
};
