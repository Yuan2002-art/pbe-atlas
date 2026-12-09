import { supplied } from "@/scenarios/supplied";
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
      /** TLR's own conceptual drawing, generated from the model's own
       *  approved scenes. No src, because there is no file: the page
       *  renders the scenes with the same components the case pages
       *  render them with. */
      kind: "drawn";
      /** THE WHOLE MODEL, NOT ONE OF ITS CASES. A model is a claim about
       *  difference — one partnership read from five desks returns five
       *  briefs — so the picture at its head has to be the five. Showing
       *  one case's drawing made the model look like that case, which is
       *  the same mistake as a photograph of the wrong race week, in a
       *  different direction. The scenes are laid on a grid and drawn as
       *  one picture; see `design/compose.ts`. */
      scenes: string[];
      caption: string;
      credit: string;
      href: string;
      label: string;
    }
  | {
      /* A named piece of TLR's own artwork, drawn for one model rather
         than generated from its scenes. The five-scene composite is a
         comparison — it answers "how do the five differ" — and a model's
         overview image has to answer "what is this about" first. So the
         composite moved inside Model 01, where the comparison belongs,
         and the overview is a drawing of the partnership itself. */
      kind: "art";
      art: "partnership";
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
  /** Scene ids, where the plate is drawn rather than photographed. The
   *  render sites branch on this and nothing else. */
  scenes?: string[];
  /** A named artwork, where the plate is neither a photograph nor a
   *  generated composite. */
  art?: "partnership";
  caption: string;
  credit: string;
  /** Where the credit links: a case page, an event page, or the licence
   *  page of a photograph the Atlas does not hold. */
  href: string;
  /** What that link reads. */
  label: string;
}

/* ---------------------------------------------------------------------------
   ONE OWNER SLOT PER MODEL, AND IT WINS.

   Each model now has a picture slot of its own — `model-01-hero`,
   `model-02-hero`, `model-03-hero` — filled from `scenarios/supplied.ts`
   like every other slot on the site. `modelPlate` reads it before it reads
   anything below, so one line in one file changes the picture in all four
   places a model appears: the Strategy & Design register, the model's own
   page, the Decision Tool's sample card, and anything added later that
   asks `modelPlate` rather than reaching for a file of its own.

   THE ENTRIES BELOW DID NOT BECOME DEAD WHEN THE SLOTS WERE FILLED. They
   are the fallback, and keeping them is the point: pull a file and the
   model goes back to the Atlas record or to TLR's own drawing rather than
   to a hole in the page.

   The label lives here rather than in `supplied.ts` because it is the link
   text under the picture — editorial, not provenance. The caption, the
   credit and the source all come off the slot, so this file cannot
   recredit an owner's photograph by accident. */
const MODEL_HERO_LABEL: Record<string, string> = {
  "model-01": "Nike × Formula 1 — the partnership, announced",
  "model-02": "UTMB Mont-Blanc — the Chamonix finish",
  "model-03": "Arc'teryx — climbing",
};

/** The slot id for a model's own hero. Named once, so the page, the
 *  inventory script and the check cannot spell it three ways. */
export function modelHeroSlot(id: string): string {
  return `${id}-hero`;
}

export const MODEL_PLATES: Record<string, PlateRef> = {
  /* Nike x Formula 1 — drawn, because there is nothing to photograph.

     As of this writing no Nike x Formula 1 experience has been built, so
     every candidate photograph was a picture of something adjacent and
     each made a different false claim by sitting under this heading. The
     art direction the owner selected is a white race car on black; the
     image supplied for it shows a Nike-liveried car that does not exist
     and cannot be published. So the direction is kept and the picture is
     drawn: a generic open-wheel car and a person beside it at true
     relative scale, carrying no team livery and no marks of either
     party. See `company/PartnershipPlate.tsx`.

     The five-scene composite that used to be here has moved into Model
     01's own page, where it answers the question it actually answers:
     how the five commissions differ from each other. */
  "model-01": {
    kind: "art",
    art: "partnership",
    caption:
      "A conceptual drawing by TLR: a generic open-wheel racing car in profile, with a person standing beside it at true relative scale. Not a photograph, not any team's car, and carrying no Nike or Formula 1 marks.",
    credit: "TLR conceptual drawing \u00b7 the partnership, not a product",
    href: "/scenarios/model-01",
    label: "One partnership, five commissions \u2014 TLR's own drawing",
  },
  "model-02": { kind: "event", event: "utmb-mont-blanc-2026" },
  "model-03": { kind: "case", case: "arcteryx-echoes", image: 0 },
};

/** The plate for one model, or null where the record behind it has gone. */
export function modelPlate(id: string): ModelPlate | null {
  /* The owner's own picture first. It carries its own caption, credit and
     source, and `npm run validate` refuses it without them. */
  const own = supplied(modelHeroSlot(id), { src: null });
  if (own.src) {
    return {
      src: own.src,
      caption: own.alt ?? "",
      credit: own.credit ?? "",
      href: own.sourceUrl ?? `/scenarios/${id}`,
      label: MODEL_HERO_LABEL[id] ?? id,
    };
  }

  const ref = MODEL_PLATES[id];
  if (!ref) return null;

  if (ref.kind === "art") {
    return {
      src: null,
      art: ref.art,
      caption: ref.caption,
      credit: ref.credit,
      href: ref.href,
      label: ref.label,
    };
  }

  if (ref.kind === "drawn") {
    return {
      src: null,
      scenes: ref.scenes,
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
  /* THE WELCOME FRAME, chosen by the owner on 10 December 2026: a still
     from "What the F happened at the Satisfy X Adidas Circle Pit
     weekend?!". It replaces a Wikimedia photograph of the New York
     Marathon, which was correctly licensed but was a road race rather
     than the kind of event this practice studies.

     RIGHTS ARE NOT ESTABLISHED. The video page states no licence, which
     means the Standard YouTube Licence and no reuse grant. The channel
     bug is left in the frame rather than painted out, the credit below
     names the channel and links to the source, and the owner is to
     settle permission before this goes to production. */
  src: "/images/company/welcome-circle-pit.jpg",
  alt:
    "Two runners sprinting up a dark pump track at dusk between a live band on a stage and a crowd of spectators filming them, desert hills behind.",
  credit: "SATISFY × adidas — The Circle Pit",
  licence: "Video still · Believe in the Run via YouTube",
  sourceUrl: "https://www.youtube.com/watch?v=T27YlyMjkpw",
};

export const STUDIO_SHOT = {
  src: "/images/product/studio-describe.jpg",
  caption: "The Decision Studio, first stage: one business question, in the consultant's words.",
};

/** Retained for any page still composing with an Atlas plate here. */
export const STUDIO_PLATE: [string, number] = ["enduraw-performance-center", 0];
