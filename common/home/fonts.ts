import { Fira_Sans, Fira_Sans_Condensed } from "next/font/google";

// The homepage's two fonts, as CSS variables for Home.module.css

export const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-fira-sans",
});

export const firaSansCondensed = Fira_Sans_Condensed({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-fira-sans-condensed",
});
