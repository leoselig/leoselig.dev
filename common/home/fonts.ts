import localFont from "next/font/local";

// The homepage's two fonts, as CSS variables for Home.module.css. They come from the Fontsource
// packages, not from Google at build time: next/font/google fails the build whenever Google hands out
// a font address without a file extension, which it sometimes does. next/font needs the paths written out

export const firaSans = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/fira-sans/files/fira-sans-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/fira-sans/files/fira-sans-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-fira-sans",
});

export const firaSansCondensed = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/fira-sans-condensed/files/fira-sans-condensed-latin-400-normal.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/fira-sans-condensed/files/fira-sans-condensed-latin-500-normal.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/fira-sans-condensed/files/fira-sans-condensed-latin-600-normal.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource/fira-sans-condensed/files/fira-sans-condensed-latin-700-normal.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-fira-sans-condensed",
});
