import { ReactNode } from "react";

import {
  HomeDocument,
  homeDocumentMetadata,
  homeDocumentViewport,
} from "../../common/home/HomeDocument";

export default function EnglishRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <HomeDocument language="en">{children}</HomeDocument>;
}

export const metadata = homeDocumentMetadata;

export const viewport = homeDocumentViewport;
