import { Mulish, PT_Serif } from "next/font/google";

export const displayFont = PT_Serif({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-pt-serif",
  display: "swap",
});

export const bodyFont = Mulish({
  subsets: ["latin"],
  variable: "--font-mulish",
  display: "swap",
});
