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
  Geologica,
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

/* Body — E, and both roles in F.

   NOT A GUESS. The reference site the owner pointed at, whatsub.equal2.app,
   was opened and its loaded font list read: Space Grotesk, Geologica and
   IBM Plex Mono. Geologica is the body face in the personality she liked, so
   it is here as itself rather than as the nearest free relative. */
export const geologica = Geologica({
  subsets: ["latin"],
  variable: "--tdx-geologica",
  display: "swap",
});

/* Metadata — all six. Kept in every direction on purpose: the monospaced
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
  geologica.variable,
  jost.variable,
  sora.variable,
  plexSans.variable,
  manrope.variable,
  plexMono.variable,
].join(" ");
