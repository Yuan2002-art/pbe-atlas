import { getCase, getEvent } from "@/lib/queries";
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

/* ---- The model entries ----------------------------------------------------
   One plate per application model, chosen to match its subject.

   THE THREE MODELS ARE NOT EVIDENCED ALIKE, SO THE PLATES ARE NOT EITHER.

   Model 03 is an Arc'teryx question and the Atlas holds Arc'teryx cases, so
   its plate is a researched case photograph, as everything else on these
   pages is. The other two could not be, and pretending otherwise is what
   went wrong:

   - Model 01 is Nike x Formula 1, and `models.ts` says in its own words that
     "the Research Core holds no Formula 1 records". The plate showed a PUMA
     storefront in Boston, because that was the nearest researched retail
     photograph — a competitor's shop standing beside Nike's name, at the
     entrance to the model. There is no Atlas record that can serve this one.
   - Model 02 is a Chamonix race week, and the Atlas does hold the Village,
     but its images are the organiser's site plans and rulebook pages. Those
     are the right evidence for the case and the wrong picture for a model
     entry: a reader meets a diagram where the subject is a race.

   So a model plate may now be drawn from four places, and the kind is
   named rather than inferred. What does not change is where the words come
   from: a case or an event plate still reads its caption, credit and source
   from the record at render time. The `licensed` kind writes them here, and
   it is the same exception the masthead already makes — a Wikimedia Commons
   photograph under a Creative Commons licence, which is the one class of
   image this site can publish without a rights conversation. Its label says
   on the page that it is context rather than an Atlas record, because the
   thing a photograph does best is look like evidence.

   AND THE FOURTH KIND IS NOT A PHOTOGRAPH AT ALL.

   Model 01 had no honest photograph available and it has now had two wrong
   ones: a PUMA storefront, and then a Las Vegas Grand Prix night shot that
   showed a race week Nike has no activation at. A third search would have
   found a third photograph of something else. The owner's instruction ends
   the search — use the selected asset where publication is permitted,
   otherwise develop an original conceptual visual — and publication is not
   permitted for the supplied asset: it depicts a Nike-liveried Formula 1
   car, which does not exist (Nike replaces PUMA as the sport's uniform
   supplier from 2027 and is aligned with no team), it is uncredited, and
   the article it was taken from does not contain it.

   So `drawn` serves TLR's own conceptual drawing of the commission the
   model names, generated from the case's own approved scene by the same
   renderer the case page uses. It cannot show an arrangement the proposal
   does not, it needs no rights conversation because the practice drew it,
   and nobody can mistake a line drawing with a conceptual stamp inside its
   own viewBox for documentary evidence. That last property is the one the
   other two kinds had to be labelled into. */
export type PlateRef =
  | { kind: "case"; case: string; image: number }
  | { kind: "event"; event: string }
  | {
      /** TLR's own conceptual drawing, generated from a case's approved
       *  scene. No src, because there is no file: the page renders the
       *  scene with the same component the case page renders it with. */
      kind: "drawn";
      /** The case id the scene is registered under in `design/scenes`. */
      scene: string;
      caption: string;
      credit: string;
      href: string;
      label: string;
    }
  | {
      kind: "licensed";
      src: string;
      caption: string;
      credit: string;
      sourceUrl: string;
      /** What the credit line reads. It has to say, in the open, that this
       *  is not a researched record. */
      label: string;
    };

/** A model entry's picture, resolved. */
export interface ModelPlate {
  /** A photograph. Null on a drawn plate, which has no file. */
  src: string | null;
  /** A scene id, where the plate is drawn rather than photographed. The
   *  render sites branch on this and nothing else. */
  scene?: string;
  caption: string;
  credit: string;
  /** Where the credit links: a case page, an event page, or the licence
   *  page of a photograph the Atlas does not hold. */
  href: string;
  /** What that link reads. */
  label: string;
}

export const MODEL_PLATES: Record<string, PlateRef> = {
  /* Nike x Formula 1 — drawn, not photographed.

     There is no publishable photograph of this partnership, because as of
     this writing there is no built Nike x Formula 1 experience to
     photograph. Every candidate was a photograph of something adjacent,
     and each one made a different false claim by sitting under the model's
     name. This is the commission itself — S01-2, race-week retail in the
     existing Nike store in Las Vegas — drawn from its own approved scene
     by the renderer the case page uses, with the venue ghost and the
     figures measured. It states what TLR would put on that floor, which is
     the only thing about this model that is TLR's to state. */
  "model-01": {
    kind: "drawn",
    scene: "s01-2",
    caption:
      "S01-2, race-week retail inside the existing Nike store in Las Vegas: the introduction panel, the discovery table and the material samples, with the store drawn ghost because it is not ours. A conceptual drawing by TLR — not a photograph, not a built space, and not a Nike activation.",
    credit: "TLR conceptual drawing · generated from the approved scene",
    href: "/scenarios/s01-2",
    label: "S01-2 Race-Week Retail — TLR's own drawing, not a photograph",
  },
  /* The Chamonix race week, from the edition's own record: the finish arch,
     a finisher with both arms up, the crowd and the photographers around
     him. It is the event the three brands in this model are deciding about,
     and it reads as that in one glance. The record's caption already says
     which edition it shows and that it is not the one the record is about. */
  "model-02": { kind: "event", event: "utmb-mont-blanc-2026" },
  "model-03": { kind: "case", case: "arcteryx-echoes", image: 0 },
};

/** The plate for one model, or null where the record behind it has gone. */
export function modelPlate(id: string): ModelPlate | null {
  const ref = MODEL_PLATES[id];
  if (!ref) return null;

  if (ref.kind === "drawn") {
    return {
      src: null,
      scene: ref.scene,
      caption: ref.caption,
      credit: ref.credit,
      href: ref.href,
      label: ref.label,
    };
  }

  if (ref.kind === "licensed") {
    return {
      src: ref.src,
      caption: ref.caption,
      credit: ref.credit,
      href: ref.sourceUrl,
      label: ref.label,
    };
  }

  if (ref.kind === "event") {
    const event = getEvent(ref.event);
    if (!event?.hero) return null;
    return {
      src: event.hero.src,
      caption: event.hero.caption,
      credit: event.hero.credit,
      href: `/events/${ref.event}`,
      label: event.name,
    };
  }

  const plate = pick(ref.case, ref.image);
  if (!plate) return null;
  return {
    src: plate.src,
    caption: plate.caption,
    credit: plate.credit,
    href: `/cases/${plate.caseSlug}`,
    label: plate.caseTitle,
  };
}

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
