import type { VisualReference } from "@/design/references";

/* ===========================================================================
   HOKA — the visual references, in a module of their own.

   WHY THEY ARE NOT IN `cutaway-lab.tsx`

   A cycle. The options import the approved journey from the S02-3 case, and
   the case now carries this reference set so the shared CaseBoard can draw
   it — so if the references lived with the options, the case would import
   the options and the options would import the case. TypeScript tolerates
   that; the module graph does not, and the failure is a top-level
   `S02_3.journey` read on `undefined`.

   This file imports nothing but a type, which is what makes it safe for
   both sides to depend on.
   =========================================================================== */

/* ---------------------------------------------------------------------------
   Visual references.

   Four categories from the approved strategy, each answered by a picture of
   something that exists. Three are from one Atlas record — HOKA's own 2024
   Base Camp — which is the honest place to look: the brand has already
   built a product-explanation space at this event, and what it did there
   bears directly on what it would do again.

   None of them shows a TLR proposal, and the section says so above the
   grid as well as on every card.
   ------------------------------------------------------------------------ */

export const CUTAWAY_LAB_REFERENCES: VisualReference[] = [
  {
    id: "cl-ref-display",
    title: "Layered product display",
    relevance:
      "One shoe per case, opened into its layers, each with the name of the part beneath it — the Exploded Display's argument, already built once by this brand.",
    kind: "documentary",
    atlas: { caseSlug: "hoka-base-camp-utmb-2024", image: 3 },
  },
  {
    id: "cl-ref-interaction",
    title: "Product interaction",
    relevance:
      "Shoes carried on open rails at several heights beside an invitation to try a pair, rather than sealed behind glass: the reach that Option A's trays are built around.",
    kind: "documentary",
    atlas: { caseSlug: "hoka-base-camp-utmb-2024", image: 2 },
  },
  {
    id: "cl-ref-circulation",
    title: "Movement-oriented circulation",
    relevance:
      "A dark room where the only light is in the cases, so the route is made by what is lit — the mechanism Option B uses on a floor it is not allowed to build on.",
    kind: "documentary",
    atlas: { caseSlug: "hoka-base-camp-utmb-2024", image: 12 },
  },
  {
    id: "cl-ref-furniture",
    title: "Modular gathering furniture",
    relevance:
      "Loose, stackable seats filling a room for one session and clearing it afterwards: the behaviour Option C's three heights are meant to support.",
    kind: "documentary",
    atlas: { caseSlug: "lululemon-record-shop-sydney", image: 1 },
  },
];

export const CUTAWAY_LAB_REF_INTRO =
  "Four things the three options have to do, each answered by something that already exists — three of them by HOKA's own Base Camp at this event in 2024.";

/** The approved fields the keyword prototype derives a search from. All of
 *  them are already printed on this page. */
export const CUTAWAY_LAB_KEYWORDS = {
  concept:
    "A display rig of open trays, a route of plinths, and a kit of modules inside an event venue",
  elements: [
    "exhibition display rig",
    "product display plinth",
    "modular seating",
    "exhibition lighting",
  ],
  setting: ["trade show stand", "temporary exhibition"],
};
