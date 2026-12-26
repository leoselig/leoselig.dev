import { MetadataRoute } from "next";

import { siteMetadata } from "../common/siteMetadata";

// Served at /robots.txt: everything may be crawled, and the sitemap is named

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", siteMetadata.metadataBase).href,
  };
}
