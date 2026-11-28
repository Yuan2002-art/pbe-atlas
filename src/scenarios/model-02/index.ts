import type { DevelopedCase, Slot } from "@/scenarios/case-types";

import { S02_1 } from "@/scenarios/model-02/s02-1";
import { S02_2 } from "@/scenarios/model-02/s02-2";
import { S02_3 } from "@/scenarios/model-02/s02-3";

export { M02 } from "@/scenarios/model-02/shared";
export { ALL_SOURCES } from "@/scenarios/model-02/sources";

export const MODEL_02_CASES: DevelopedCase[] = [S02_1, S02_2, S02_3];

/* ===========================================================================
   The comparison.

   Eight dimensions, three brands, one screen. The owner's instruction is
   explicit that a dense spreadsheet must not be the primary presentation,
   so the columns below are an editorial reading — a product, an access
   position, a venue, a recommendation — and the full side-by-side register
   sits underneath as a secondary disclosure for a reader who wants it.

   THE INTERACTION LINE IS THE DIVERGENCE, IN ONE PHRASE

   Water and terrain, stability and construction, component and function.
   That is the real difference between the three, and it follows from what
   each brand publishes about its own shoe rather than from a wish to make
   three cases look different.
   ======================================================================== */

export interface ComparisonColumn {
  id: string;
  href: string;
  code: string;
  brand: string;
  /** The access position, as the one-line label on the card. */
  access: string;
  title: string;
  concept: string;
  /** The interaction, in two or three words. */
  interaction: string;
  /** The owner's priority for spatial design. */
  priority?: boolean;
  product: Slot;
}

export const COMPARISON: ComparisonColumn[] = [
  {
    id: "s02-1",
    href: "/scenarios/s02-1",
    code: "01",
    brand: "Nike ACG",
    access: "Private venue",
    title: "Built to Drain.",
    concept: "Drainage Workshop",
    interaction: "Water & terrain",
    product: { src: null },
  },
  {
    id: "s02-2",
    href: "/scenarios/s02-2",
    code: "02",
    brand: "Arc'teryx",
    access: "Own store",
    title: "Three Layers, One Descent.",
    concept: "Build-Up Table",
    interaction: "Stability & construction",
    product: { src: null },
  },
  {
    id: "s02-3",
    href: "/scenarios/s02-3",
    code: "03",
    brand: "HOKA",
    access: "Partner site",
    title: "Open the Race Shoe.",
    concept: "Cutaway Lab",
    interaction: "Component & function",
    priority: true,
    product: { src: null },
  },
];

/** The eight dimensions the owner asked the comparison to communicate,
 *  as the secondary register. Rows are in the order the brief lists them. */
export const COMPARISON_TABLE = {
  head: ["", "S02-1 Nike ACG", "S02-2 Arc'teryx", "S02-3 HOKA"],
  rows: [
    [
      "Reference product",
      "ACG Ultrafly Trail (on sale 27 Nov 2026; Aug 2027 unknown). Picklejus not available for the edition (late 2027)",
      "Sylan 2 (on sale 27 Nov 2026; Aug 2027 unknown)",
      "Tecton X 4 (on sale 27 Nov 2026; Aug 2027 unknown)",
    ],
    [
      "Design story used",
      "drainage upper; terrain flex (plate architecture unresolved)",
      "three-layer midsole; plate for stability; spaced lugs shed mud",
      "dual-layer PEBA, parallel plates, MetaRocker, lugs, collar",
    ],
    [
      "Partnership and access",
      "no official partner relationship found; agreement status unknown",
      "no official partner relationship found; agreement status unknown",
      "title partner through 2028; rights scope unpublished",
    ],
    [
      "Proposed venue",
      "private town venue (hypothetical)",
      "own store, 265 Rue du Docteur Paccard (permanent)",
      "partner site (2027 allocation unknown)",
    ],
    [
      "Strategic recommendation",
      "Run a temporary drainage workshop in a private town venue",
      "Make the store a build-up table",
      "Turn the race-week site into a cutaway lab",
    ],
    ["Experience concept", "Drainage Workshop", "Build-Up Table", "Cutaway Lab"],
    [
      "Primary measurement",
      "Immediate comprehension — planned, not yet measurable",
      "Immediate comprehension — planned, not yet measurable",
      "Immediate comprehension — planned, not yet measurable",
    ],
    [
      "Key approval conditions",
      "product naming (or a hypothetical brief); venue; no event marks",
      "samples; no event marks; store layout is a planning assumption",
      "samples and wording; partner-agreement scope; 2027 footprint",
    ],
  ],
};

/** What stays the same, stated once, because the model's whole claim rests
 *  on it being the same. */
export const HELD_CONSTANT = [
  {
    label: "Event and edition",
    value:
      "HOKA UTMB Mont-Blanc 2027, 22–28 August (UTMB and CCC start Wednesday 25 August; OCC Saturday 28 August). Village dates and programme are not yet published — the organiser gives December 2026.",
  },
  { label: "Client role", value: "A fictional Brand Experience Director, in each case" },
  {
    label: "Question",
    value:
      "How can our brand use the race-week opportunity in Chamonix to help visitors better understand the design and function of our trail-running products?",
  },
  { label: "Objective", value: "Product Understanding → Understood" },
  {
    label: "Primary KPI",
    value:
      "The share of visitors who correctly match a shoe part to its brand-stated function, versus unexposed visitors (planned)",
  },
];

/** Open items, carried from the research rather than resolved for tidiness. */
export const OPEN_ITEMS = [
  "2027 Village dates, footprint allocations and the full programme (organiser: December 2026).",
  "Availability of Tecton X 4, Sylan 2 and ACG Ultrafly Trail in August 2027; Picklejus is announced for late 2027 only.",
  "HOKA title-rights scope: category, perimeter, course, athlete zones.",
  "Arc'teryx and Nike ACG agreement status with the organiser: unknown, which is not “none”. The NIKE VISION exhibitor relationship, and whether the organiser consented to the event name in the 2026 co-host store programme.",
  "The Arc'teryx store plan; the Nike private venue; the ACG plate description (split versus full-length) for the current model.",
  "All product and activity sources are first-party or industry-affiliated. No independent sources.",
  "Local effects of the UCI Cycling World Championships overlap from 24 August.",
];
