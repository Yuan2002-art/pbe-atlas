import { getCase } from "@/lib/queries";
import type { CaseImage } from "@/lib/schema";

/* ===========================================================================
   Editorial imagery for the company-facing pages.

   WHERE THE PICTURES COME FROM, AND WHY NOT FROM A STOCK LIBRARY

   Every image on the TLR pages is one the Atlas already holds: a researched
   case photograph with a caption, a named rights holder and the url it came
   from. Nothing here is decorative filler, and nothing is introduced that has
   not already been through the picture rule — first-party or named source,
   provenance recorded, stored locally.

   THE CREDIT IS NEVER WRITTEN HERE

   This file names a case and an index. The caption, the credit and the source
   url are read from the record at render time, so a picture cannot drift away
   from its attribution and an uncredited photograph cannot appear by
   accident. If a case is renamed or an image removed, `pick()` returns null
   and the composition renders without it rather than with a broken frame.

   USED AS DOCUMENTARY VISUALS, NOT AS EVIDENCE FOR A CLAIM

   A photograph on the company profile is showing what this field looks like.
   It is not being offered as proof of anything the surrounding copy says, and
   the credit line is what keeps that distinction visible.
   =========================================================================== */

export interface Plate {
  src: string;
  caption: string;
  credit: string;
  sourceUrl: string;
  /** The case it belongs to, so a reader can go and read the research. */
  caseSlug: string;
  caseTitle: string;
}

/** One image from a case, by position. Null where the case or the image is
 *  gone — the page then composes without it. */
export function pick(caseSlug: string, index = 0): Plate | null {
  const record = getCase(caseSlug);
  if (!record) return null;
  const images = (record.images ?? []) as CaseImage[];
  const image = images[index];
  if (!image) return null;
  return {
    src: image.src,
    caption: image.caption,
    credit: image.credit,
    sourceUrl: image.sourceUrl,
    caseSlug,
    caseTitle: record.title,
  };
}

/** Several plates, skipping any that have gone missing. */
export function plates(refs: [string, number][]): Plate[] {
  return refs.map(([slug, i]) => pick(slug, i)).filter((p): p is Plate => p !== null);
}

/* ---- The chosen plates ---------------------------------------------------
   Named rather than selected at random, so the page is the same every time
   it is screenshotted into a thesis or a presentation. */

/** The masthead image.
 *
 *  It was an aerial of a chalet, which read as architecture rather than as
 *  performance — the first thing a visitor saw said "buildings", not
 *  "performance brands". This one carries all four of the things TLR's
 *  first impression has to communicate in a single frame: runners on
 *  treadmills (human performance) on a raised stage under LED panels
 *  showing their own figures (technology), inside a brand's own built
 *  experience (culture). */
export const HERO_PLATE: [string, number] = ["puma-nitro-lab-london", 0];

/** The Atlas preview strip — six real cases, six different spatial forms. */
export const ATLAS_STRIP: [string, number][] = [
  ["hoka-base-camp-utmb-2024", 0],
  ["satisfy-chamonix-off-road-supply", 0],
  ["new-balance-london-run-house", 0],
  ["arcteryx-distance-aid-station", 0],
  ["tracksmith-tokyo-2025", 0],
  ["brooks-outernet-london", 0],
];

/** One plate per application model, chosen to match its subject. */
export const MODEL_PLATES: Record<string, [string, number]> = {
  "model-01": ["puma-the-high-point-boston-2025", 0],
  "model-02": ["ultra-trail-village-chamonix", 0],
  "model-03": ["arcteryx-echoes", 0],
};

/** The studio section's plate: a space built to demonstrate a product. */
/* THE STUDIO SHOWS THE STUDIO.

   It used to show a researched case photograph — a built space standing in
   for a piece of software. That is the same substitution the Atlas forbids
   everywhere else: a picture that is not of the thing it illustrates. This
   is a screenshot of the Studio's own first screen, taken from the running
   application, so the preview is the product.

   It carries no external credit because there is no external rights holder.
   It is TLR's own interface, and the caption says so. */
/* ---- The masthead -----------------------------------------------------
   THE OWNER'S OWN IMAGE GOES HERE WHEN IT ARRIVES.

   Until then the masthead borrows a researched Atlas plate, which carries
   its credit and its source. That is honest but it is somebody else's
   brand in TLR's largest frame. Set `src` here and the plate is replaced;
   the frame, the asymmetric grid and the crop are unchanged, so nothing
   else on the page moves. */
/* ---- The welcome hero ------------------------------------------------------
   A full-bleed photograph behind the company introduction.

   WHY THIS PICTURE AND NOT A BRAND'S OWN

   The masthead used to carry an Atlas plate of one brand's store, which
   made that brand the first thing a visitor met on TLR's own front page.
   The owner's instruction is that no external brand should dominate TLR's
   identity, so the hero is now a mass-participation race photograph:
   human movement, several brands, none of them the subject, desaturated
   in CSS so the picture sets atmosphere and the type stays readable.

   AND WHY THIS LICENCE

   CC BY-SA 4.0 from Wikimedia Commons, which is the only class of image on
   this site that can be published without a rights conversation. The
   credit is printed on the hero itself, not tucked into a colophon,
   because BY-SA requires attribution and because an uncredited photograph
   is the same problem as an unsourced claim. If the owner supplies her own
   photograph, replacing this constant is the whole change. */
export const MASTHEAD: {
  src: string;
  alt: string;
  credit: string;
  licence: string;
  sourceUrl: string;
} | null = {
  src: "/images/events/new-york-city-marathon-2026/hero.jpg",
  alt:
    "A lead pack of six marathon runners on a New York street, photographers and spectators behind them.",
  credit: "Nrbelex",
  licence: "CC BY-SA 4.0 · Wikimedia Commons",
  sourceUrl:
    "https://commons.wikimedia.org/wiki/File:2024_New_York_City_Marathon_Elite_Men_Leaders.jpg",
};

export const STUDIO_SHOT = {
  src: "/images/product/studio-describe.jpg",
  caption: "The Decision Studio, first stage: one business question, in the consultant's words.",
};

/** Retained for any page still composing with an Atlas plate here. */
export const STUDIO_PLATE: [string, number] = ["enduraw-performance-center", 0];
