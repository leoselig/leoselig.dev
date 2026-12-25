import { Metadata } from "next";

import { homeData } from "../pageData";

import { HOME_LANGUAGES, THomeLanguage } from "./languages";

export function getHomeMetadata(language: THomeLanguage): Metadata {
  const { meta } = homeData[language];
  const path = HOME_LANGUAGES.find(
    (entry) => entry.language === language,
  )?.path;
  return {
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: path,
      languages: Object.fromEntries(
        HOME_LANGUAGES.map((entry) => [entry.language, entry.path]),
      ),
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: path,
      locale: language === "de" ? "de_DE" : "en_US",
      type: "website",
    },
  };
}
