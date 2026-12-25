import { ReactNode } from "react";

import {
  HomeDocument,
  homeDocumentMetadata,
  homeDocumentViewport,
} from "../../common/home/HomeDocument";

// German: the homepage at /de and the imprint, which only exists in German

export default function GermanRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <HomeDocument language="de">{children}</HomeDocument>;
}

export const metadata = homeDocumentMetadata;

export const viewport = homeDocumentViewport;
