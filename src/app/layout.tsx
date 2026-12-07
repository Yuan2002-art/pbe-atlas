import type { Metadata } from "next";
import { Geologica, IBM_Plex_Mono, IBM_Plex_Sans, Space_Grotesk } from "next/font/google";

import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";
import "./globals.css";

/* ===========================================================================
   DIRECTION G — TECHNICAL HUMANITY. Four typefaces, each with one job,
   assigned by what a piece of text IS rather than by where it sits.

   Space Grotesk   hero titles, section titles, concept titles — the drawn,
                   technical voice. `--font-display`.
   Geologica       brand narrative, company and experience descriptions,
                   recommendations, navigation, buttons, inputs — everything
                   the practice says in its own voice. `--font-sans`, and
                   therefore the body default.
   IBM Plex Sans   research findings, long-form analysis, evidence and
                   methodology — the analytical register, which is why the
                   Research Atlas reads slightly cooler than the Company
                   pages without being a different design. `--font-reading`.
   IBM Plex Mono   indexes, reference labels, dates, numbering, metadata.
                   `--font-mono`.

   WHAT LEFT, AND WHY

   Inter Tight is gone: Space Grotesk does the display job with more
   character and Geologica does the interface job with more warmth, so
   nothing was left for a neutral grotesque to do. Newsreader is gone from
   the body system by instruction — `--font-serif` is kept as an alias onto
   `--font-reading` so the twenty-odd rules that named it keep working
   rather than falling back to Georgia.

   The mono is unchanged from the Atlas. It is what still says "research
   document" rather than "brand site", and the TLR identity keeps it for
   exactly that reason — but it is no longer allowed to carry important
   text at 9px. See the type scale in `tokens.css`.

   Space Grotesk and Geologica are variable fonts and take no weight list;
   the two Plex families are static and name the weights they need.
   =========================================================================== */

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const geologica = Geologica({
  subsets: ["latin"],
  variable: "--font-geologica",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-plex-sans",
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
      className={`${spaceGrotesk.variable} ${geologica.variable} ${plexSans.variable} ${plexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
