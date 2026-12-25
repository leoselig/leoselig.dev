export type THomeLanguage = "en" | "de";

// English at /, German at /de
export const HOME_LANGUAGES: {
  language: THomeLanguage;
  path: string;
  short: string;
  name: string;
}[] = [
  { language: "en", path: "/", short: "EN", name: "English" },
  { language: "de", path: "/de", short: "DE", name: "Deutsch" },
];
