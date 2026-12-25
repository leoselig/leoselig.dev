import { ReactNode } from "react";
import { Work_Sans } from "next/font/google";
import { Metadata, Viewport } from "next";
import "./global.css";

import { faviconsHeadData } from "../../common/favicons-html-head-data";
import { siteMetadata } from "../../common/siteMetadata";

// The CV keeps the old look: its own root layout, so none of it reaches the homepage

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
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
