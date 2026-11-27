import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter_Tight, Newsreader } from "next/font/google";

import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";
import "./globals.css";

/* ===========================================================================
   Three typefaces, each with one job. Loaded through next/font so there is no
   layout shift and no external stylesheet request.

   Inter Tight   headings and interface — tight, neutral, Swiss
   Newsreader    editorial passages — the voice, not the furniture
   IBM Plex Mono every label, coordinate, date and research annotation

   The mono is unchanged from the Atlas. It is what still says "research
   document" rather than "brand site", and the TLR identity keeps it for
   exactly that reason.
   =========================================================================== */

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "TLR — Technical Luxury Research",
    template: "%s — TLR",
  },
  description:
    "An independent research and strategy consultancy for performance brands and physical experiences. Curated industry intelligence, structured decision-making and creative interpretation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${newsreader.variable} ${plexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
