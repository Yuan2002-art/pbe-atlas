import type { DevelopedCase, Slot } from "@/scenarios/case-types";
import { entryFor, plain, type PortfolioEntry } from "@/scenarios/portfolio";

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
    concept: "Conditions Room",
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
    concept: "Decision Room",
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

/* ===========================================================================
   The expression comparison.

   PHASE 2 ASKS THE DIAGRAM TO GROW

   The first version branched one objective into three access positions and
   three interactions. True, and too thin: it showed where each brand could
   build and what each visitor would do, and nothing about why the three
   experiences look different from one another.

   So the comparison runs six rows — access, brand identity, experience
   narrative, the Experience Translation methods, the spatial principle and
   the design scale. Three of them used to be reserved; the Phase 2 v2
   handoff supplies all three, and they are read from the export rather
   than retyped here, so this table cannot drift from the case pages.

   AND THE CAVEAT THE ROWS CANNOT CARRY ON THEIR OWN

   Reading down a column invites "the brand explains the difference". It
   does not. Access position, venue and each brand's published product story
   vary too, and the convergence — all three arriving at a handling-based
   explanation — is as much a finding as the divergence. The page says so
   next to the diagram, not in a footnote under it.
   ======================================================================== */

export interface ExpressionRow {
  key: string;
  label: string;
  meaning: string;
  /** One per comparison column, in the same order. Null is reserved. */
  values: (string | null)[];
  /** What would fill the reserved cells. */
  needs?: string;
}

const STEMS = ["M02-ACG", "M02-ARCTERYX", "M02-HOKA"] as const;

function across(read: (e: PortfolioEntry) => string): (string | null)[] {
  return STEMS.map((stem) => {
    const e = entryFor(stem);
    return e ? read(e) || null : null;
  });
}

function section(e: PortfolioEntry, n: number): string {
  return plain(e.sections.find((s) => s.n === n)?.body ?? "");
}

export const EXPRESSION_ROWS: ExpressionRow[] = [
  {
    key: "access",
    label: "Access position",
    meaning: "What each brand is entitled to do at the event",
    values: [
      "No official partner relationship found; agreement status unknown. A private venue, taken for the week.",
      "No official partner relationship found; agreement status unknown. A permanent store the brand already controls.",
      "Title partner through 2028. A partner site, with the 2027 footprint allocation unpublished.",
    ],
  },
  {
    key: "identity",
    label: "Brand identity",
    meaning: "How each brand's own character should read in a space",
    values: across((e) => section(e, 3)),
  },
  {
    key: "narrative",
    label: "Experience narrative",
    meaning: "What the visitor is taken through",
    values: [
      "A shoe that has to shed water and hold terrain, shown doing both.",
      "Three midsole layers and a plate, built up by hand until the descent makes sense.",
      "One race shoe taken apart, layer by layer, and each part matched to what HOKA says it does.",
    ],
  },
  {
    key: "methods",
    label: "Experience Translation",
    meaning: "Which of the five design methods each case uses",
    values: across((e) =>
      e.spatial.methods
        .filter((m) => m.role && !/not selected|not needed|not the focus/i.test(m.role))
        .map((m) => `${m.key}: ${m.role}`)
        .join(" · "),
    ),
  },
  {
    key: "principle",
    label: "Spatial principle",
    meaning: "The rule the space itself has to obey",
    values: across((e) => e.spatial.principleText || e.spatial.principleName),
  },
  {
    key: "scale",
    label: "Design scale",
    meaning: "What is actually built, and inside what",
    values: across((e) => e.spatial.scale),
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
      "Built to Drain: a Conditions Room inside a private Chamonix town venue, crossed from street to Wet to Rough to a dry Base Camp",
      "Three Layers, One Descent: a corner of the existing store becomes a Decision Room, read down a wall-mounted reading wall and ending in conversation",
      "Open the Race Shoe: the Cutaway Lab as a modular installation — Exploded Displays on a curved Motion Loop, closing on low Terrain Modules",
    ],
    ["Experience concept", "Conditions Room", "Decision Room", "Cutaway Lab"],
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
  {
    label: "Objective",
    value:
      "Product Understanding — help visitors understand the design and function of one trail-running shoe",
  },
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
