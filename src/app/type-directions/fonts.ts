/* ===========================================================================
   The six typefaces the four directions are drawn from.

   REAL WEBFONTS, NOT NAMED FONT STACKS. The whole point of this page is that
   the owner is looking at the actual letterforms at the actual sizes, so
   every family here is loaded through `next/font/google` exactly the way the
   site loads its own three. A specimen that fell back to Arial would be
   worse than no specimen at all.

   This file exists only for `/type-directions`. Nothing else imports it, and
   when a direction is chosen the winning families move into `layout.tsx` and
   this file and its route are deleted.
   =========================================================================== */

import {
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Jost,
  Manrope,
  Sora,
  Space_Grotesk,
} from "next/font/google";

/* Headings — A and B */
export const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--tdx-space-grotesk",
  display: "swap",
});

/* Headings — C. The geometric, Futura-adjacent one. Futura itself is not
   free to serve, so this is the licensed stand-in the brief names. */
export const jost = Jost({
  subsets: ["latin"],
  variable: "--tdx-jost",
  display: "swap",
});

/* Headings — D */
export const sora = Sora({
  subsets: ["latin"],
  variable: "--tdx-sora",
  display: "swap",
});

/* Body — A and D */
export const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--tdx-plex-sans",
  display: "swap",
});

/* Body — B and C */
export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--tdx-manrope",
  display: "swap",
});

/* Metadata — all four. Kept in every direction on purpose: the monospaced
   label is what says "research document", and it predates the identity
   rather than being applied over it. */
export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--tdx-plex-mono",
  display: "swap",
});

/** Every font variable, for the wrapper that holds all four specimens. */
export const ALL_FONT_VARS = [
  spaceGrotesk.variable,
  jost.variable,
  sora.variable,
  plexSans.variable,
  manrope.variable,
  plexMono.variable,
].join(" ");
