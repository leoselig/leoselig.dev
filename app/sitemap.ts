import { MetadataRoute } from "next";

import { HOME_LANGUAGES } from "../common/home/languages";
import { siteMetadata } from "../common/siteMetadata";

// Served at /sitemap.xml. Next builds it with the pages, so it's always there

function url(path: string) {
  return new URL(path, siteMetadata.metadataBase).href;
}

// Both homepages name each other, so search engines show the right language
const homeLanguages = Object.fromEntries(
  HOME_LANGUAGES.map((entry) => [entry.language, url(entry.path)]),
);

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...HOME_LANGUAGES.map((entry) => ({
      url: url(entry.path),
      alternates: { languages: homeLanguages },
    })),
    { url: url("/cv") },
    { url: url("/imprint") },
  ];
}
