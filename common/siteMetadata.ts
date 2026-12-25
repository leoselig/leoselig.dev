import { Metadata } from "next";
import { IconDescriptor } from "next/dist/lib/metadata/types/metadata-types";

import { faviconsHeadData } from "./favicons-html-head-data";

// What every page shares, whichever root layout it has

const icons: IconDescriptor[] = [];

for (const link of faviconsHeadData.links) {
  if (link.rel === "icon") {
    icons.push({
      url: link.href,
      sizes: "sizes" in link ? link.sizes : undefined,
      type: link.type,
    });
  }
}

export const siteMetadata = {
  metadataBase: new URL("https://leoselig.dev"),
  icons,
  applicationName: faviconsHeadData.meta["application-name"],
} satisfies Metadata;
