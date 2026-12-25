import { ReactNode } from "react";
import classNames from "classnames";
import { Metadata, Viewport } from "next";

import { siteMetadata } from "../siteMetadata";

import { firaSans, firaSansCondensed } from "./fonts";
import { THomeLanguage } from "./languages";
import "./home.css";

// The root layout of the homepage and the imprint. Each language has its own, so <html lang> is right

export function HomeDocument({
  language,
  children,
}: {
  language: THomeLanguage;
  children: ReactNode;
}) {
  return (
    <html
      lang={language}
      className={classNames(firaSans.variable, firaSansCondensed.variable)}
    >
      <body>{children}</body>
    </html>
  );
}

export const homeDocumentMetadata: Metadata = siteMetadata;

// The ink of the bar, so the browser's own bar on a phone continues it
export const homeDocumentViewport: Viewport = { themeColor: "#072725" };
