import { pick, type Plate } from "@/company/imagery";

/* ===========================================================================
   ASSET MANIFEST for the v0.4 prototypes.

   Two kinds of image appear in these screens.

   1. HELD — a researched Atlas photograph. It carries a real caption and a
      real credit, read from the record, and it can ship as-is.

   2. RESERVED — a slot the Atlas cannot fill. The approved reference for
      Stage 03 shows a Formula 1 pit stop; the frozen Research Core holds no
      Formula 1 records and no such photograph exists in this project. The
      slot is therefore drawn as a labelled reservation with its
      specification printed inside it.

   WHY NOT JUST USE A SIMILAR PHOTOGRAPH

   Because a photograph is the most convincing thing on a page, and the
   reference screenshot's own image carries a stock-library watermark. Using
   an unrelated Atlas picture under an F1 headline would attach a real
   credit to the wrong subject; using an uncredited one would fabricate
   provenance. Both are worse than an honest empty frame, and the owner's
   instruction provides for exactly this case.
   =========================================================================== */

export interface Reserved {
  kind: "reserved";
  id: string;
  /** What the slot is for, printed in it. */
  purpose: string;
  /** Aspect and minimum size, so the owner can commission or licence it. */
  spec: string;
  /** What must arrive with the file. */
  needs: string;
}

export type Slot = ({ kind: "held" } & Plate) | Reserved;

function held(caseSlug: string, index = 0): Slot | null {
  const plate = pick(caseSlug, index);
  return plate ? { kind: "held", ...plate } : null;
}

/* ---- Stage 01 example cards --------------------------------------------- */

export const EXAMPLE_NIKE: Reserved = {
  kind: "reserved",
  id: "s01-nike-f1",
  purpose: "Nike × Formula 1 — race-week retail, Las Vegas",
  spec: "4:3, min 1200px wide, black and white",
  needs: "Licence, photographer credit and source url before publication",
};

export const EXAMPLE_UTMB = held("ultra-trail-village-chamonix", 0);
export const EXAMPLE_ARCTERYX = held("arcteryx-echoes", 0);

/* ---- Stage 03 hero ------------------------------------------------------- */

export const DISCOVER_HERO: Reserved = {
  kind: "reserved",
  id: "s03-f1-pit",
  purpose: "Formula 1 pit lane or race-week retail — the S01-2 case hero",
  spec: "16:9, min 1600px wide, black and white",
  needs: "Licence, photographer credit and source url before publication",
};

/* ---- Company first viewport ---------------------------------------------- */

export const COMPANY_HERO = held("the-north-face-basecamp-chamonix", 0);

/* ---- Scenario portfolio chapters ------------------------------------------ */

export const PORTFOLIO = [
  {
    code: "01",
    pattern: "One Partnership, Multiple Perspectives",
    subject: "Nike × Formula 1",
    line: "Same partnership, different client roles, business questions, strategic objectives and market contexts.",
    href: "/scenarios#model-01",
    slot: EXAMPLE_NIKE as Slot,
    developed: "1 developed case — S01-2",
  },
  {
    code: "02",
    pattern: "One Event, Multiple Brands",
    subject: "UTMB",
    line: "Same event and comparable client roles, different brand contexts.",
    href: "/scenarios#model-02",
    slot: EXAMPLE_UTMB,
    developed: "Briefs in development",
  },
  {
    code: "03",
    pattern: "One Client, Multiple Opportunities",
    subject: "Arc'teryx",
    line: "Same brand and client role, different climbing-related event opportunities.",
    href: "/scenarios#model-03",
    slot: EXAMPLE_ARCTERYX,
    developed: "Briefs in development",
  },
];

/** Everything still to be supplied, for the owner's asset list. */
export const OUTSTANDING: Reserved[] = [EXAMPLE_NIKE, DISCOVER_HERO];
