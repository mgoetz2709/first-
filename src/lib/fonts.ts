import localFont from "next/font/local";

/**
 * Typografie gemäß MGIM CI (siehe DESIGN.md):
 * Headlines = Barlow SemiBold/Bold, Fließtext & UI = Inter.
 * Lokal aus dem Repository ausgeliefert (DSGVO: kein Aufruf externer Server,
 * auch nicht beim Build). Quelle: @fontsource 5.3.0, Lizenz OFL 1.1 (src/fonts).
 * Fallback: Arial.
 */
export const headlineFont = localFont({
  src: [
    { path: "../fonts/barlow-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/barlow-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-headline-family",
  display: "swap",
  fallback: ["Arial", "Helvetica Neue", "sans-serif"],
});

export const bodyFont = localFont({
  src: [
    { path: "../fonts/inter-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/inter-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/inter-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-body-family",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const fontVariables = `${headlineFont.variable} ${bodyFont.variable}`;
