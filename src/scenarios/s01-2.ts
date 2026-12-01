/* ===========================================================================
   S01-2 — Nike × Formula 1, Las Vegas. The approved content, in one file.

   WHAT THIS IS BUILT FROM, IN ORDER

   1. `onepage-s01-2.json` — the v0.4 one-page handoff, 59 items (OP-001…).
   2. `owner-decision-delta-v0.4.1.json` — 26 owner decisions (D-001…), each
      naming the OP item it replaces.
   3. `case-items.jsonl` — the Layer B case layer, 30 items (S01-2-001…),
      which the base says it does not modify.

   The base is loaded and the delta applied on top. `replaces` on an item is
   the mapping, kept in the data rather than in a comment, so the merge can
   be checked rather than trusted. One replacement is one-to-many: OP-017
   became D-003 (a consultant interpretation of the examples reviewed) and
   D-004 (a scoped observation about the sources reviewed). Those two must
   not be recombined — merging them would hand a consultant's reading the
   standing of a sourced finding.

   TWO AXES, AND THEY ARE THE RESEARCH TEAM'S

   `classification` says whose statement it is; `statement_kind` says what
   kind of statement it is. They are different cuts and both are kept.
   Layer A shows neither as a chip — the client-facing page must not read as
   an evidence register — and Layer B shows both, on every item.

   THE THREE THAT MUST NOT COLLAPSE

   1. A gap in reviewed sources is not a gap in the world. D-004 is scoped
      to "the public sources reviewed as of November 27, 2026" and is
      printed with that scope attached, every time.
   2. The three HCPB-1 directions are hypothetical design directions. They
      are NOT documented Nike product attributes, and the sentence saying so
      travels with them wherever they appear.
   3. The F1 audience figures are Layer B context only, never evidence of
      demand, understanding or effectiveness. D-007 is printed beside them.
   =========================================================================== */

/* The shape is shared with every other developed case — see
   `case-types.ts`. It is re-exported here because this file was the first
   to define it and other modules still import it from here. */
export type {
  AssetKind,
  Classification,
  Item,
  Node,
  Slot,
  SourceRecord,
  StatementKind,
} from "@/scenarios/case-types";
export { ASSET_KIND_LABEL, KIND_MEANING } from "@/scenarios/case-types";

import type { Item, Node, Slot, SourceRecord } from "@/scenarios/case-types";
import type { DevelopedCase } from "@/scenarios/case-types";

const item = (i: Item): Item => i;

/* ===========================================================================
   THE MERGED ITEMS
   ======================================================================== */

/* ---- Identification ------------------------------------------------------ */

export const TITLE = item({
  id: "OP-002",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text: "Engineered for the Human.",
});

export const KICKER = item({
  id: "OP-003",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text: "Nike × Formula 1 — Las Vegas 2027",
});

export const SUBTITLE = item({
  id: "OP-004",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text: "A race-week store experience about the people behind the race.",
});

export const DISCLOSURE = item({
  id: "OP-006",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Hypothetical project. Fictional client, not a Nike commission. Partnership facts are cited to public sources.",
});

export const CLIENT = item({
  id: "OP-005",
  cls: "hypothetical client input",
  kind: "hypothetical input",
  text:
    "Daniel Okafor (fictional persona), Retail Experience Lead, Nike. Hypothetical project; not a Nike commission.",
});

export const OBJECTIVE = item({
  id: "OP-013",
  cls: "hypothetical client input",
  kind: "hypothetical input",
  text: "Product Understanding (the client’s stated objective).",
});

export const OBJECTIVE_CONDITION = item({
  id: "OP-014",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Conditional on Nike approving the hypothetical product brief HCPB-1; otherwise a reduced Brand Experience version runs and no Product Understanding result is reported.",
});

/** The latest approved business question, from Layer A. */
export const QUESTION = item({
  id: "OP-012",
  cls: "hypothetical client input",
  kind: "hypothetical input",
  text:
    "How can Nike’s Las Vegas store help race-week visitors understand how Nike designs for the people behind Formula 1, not just sell merchandise?",
});

/* ---- Market and context -------------------------------------------------- */

export const CONTEXT = item({
  id: "D-001",
  replaces: "OP-011",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Nike announced a Formula 1 partnership on November 19, 2026; Formula 1 followed on November 20. Daniel must decide what Nike’s Caesars Palace store offers during race week, November 18–20, 2027, beyond merchandise.",
});

export const CONTEXT_ITEMS: Item[] = [
  item({
    id: "OP-007",
    cls: "research",
    kind: "sourced observation",
    text:
      "Nike announced a long-term Formula 1 partnership in a release dated November 19, 2026; Formula 1’s release is dated November 20, 2026.",
    sources: ["TLR-SRC-001", "TLR-SRC-002"],
  }),
  item({
    id: "OP-008",
    cls: "research",
    kind: "sourced observation",
    text:
      "Nike Las Vegas store at Caesars Palace (named by Nike as a venue for the November 20, 2026 capsule).",
    /* v0.4.1a · S-001. The base listed two sources; only the first
       carries the location. TLR-SRC-002 is capsule context and does not
       support the specific Caesars Palace store, so it is named as context
       rather than cited. */
    sources: ["TLR-SRC-001"],
    context: ["TLR-SRC-002"],
    scope:
      "TLR-SRC-001: the Caesars Palace store location (sole source). TLR-SRC-002: capsule context only; it does not support the specific location.",
  }),
  item({
    id: "OP-009",
    cls: "research",
    kind: "sourced observation",
    text: "Las Vegas race week: November 18–20, 2027.",
    sources: ["TLR-SRC-008"],
  }),
  item({
    id: "OP-010",
    cls: "hypothetical client input",
    kind: "hypothetical input",
    text:
      "The client must decide what the Caesars Palace store offers during race week 2027, beyond merchandise. The commission and host choice are hypothetical.",
  }),
];

/* ---- The three research insights -----------------------------------------
   The headline pair on each is the compression the approved board uses; the
   sentence under it is the approved item, unchanged. */

export interface Insight {
  /** The short label the board leads with. */
  head: string;
  sub: string;
  item: Item;
  /** A second item where one insight carries two statements of different
   *  kinds. OP-017 became exactly that. */
  also?: Item;
}

export const INSIGHTS: Insight[] = [
  {
    head: "2027",
    sub: "Staff apparel",
    item: item({
      id: "OP-015",
      cls: "research",
      kind: "sourced observation",
      text:
        "From 2027, Nike becomes the official apparel and uniform provider for Formula 1 staff at events worldwide.",
      sources: ["TLR-SRC-001", "TLR-SRC-002"],
    }),
  },
  {
    head: "F1 ACADEMY",
    sub: "Future product intent",
    item: item({
      id: "D-002",
      replaces: "OP-016",
      cls: "research",
      kind: "sourced observation",
      text:
        "Nike is F1 ACADEMY’s Official Sporting Apparel Partner; it says the role will help shape future products (stated intent).",
      sources: ["TLR-SRC-001", "TLR-SRC-002"],
      scope: "TLR-SRC-001: role and stated intent; TLR-SRC-002: role name only",
      note:
        "Partnership context only. No athlete participation, endorsement or usage consent is implied.",
    }),
  },
  {
    head: "Retail",
    sub: "Product education opportunity",
    /* OP-017 replaced one-to-many. The interpretation and the scoped
       observation are two statements of different kinds and stay apart. */
    item: item({
      id: "D-003",
      replaces: "OP-017",
      cls: "consultant proposal",
      kind: "consultant interpretation",
      text:
        "Reviewed race-week retail examples centre on merchandise and team kits (our interpretation).",
      basis: ["TLR-SRC-004", "TLR-SRC-005"],
      note:
        "Interpretation of the reviewed examples (F1 Hub). It is not a finding about all Las Vegas retail.",
    }),
    also: item({
      id: "D-004",
      replaces: "OP-017",
      cls: "research",
      kind: "sourced observation",
      text:
        "The public sources reviewed as of November 27, 2026 did not document specific technical attributes of Nike's F1 products.",
      /* v0.4.1a · S-002. The text is the owner's and is unchanged; only
         the source list changes. TLR-SRC-010 does not directly establish
         the absence of technical product attributes, so it is removed from
         this claim. It was reviewed and stays in the appendix. */
      sources: ["TLR-SRC-001", "TLR-SRC-002"],
      scope:
        "TLR-SRC-010 was reviewed and is not cited here: it does not directly establish the absence of technical product attributes. It is listed in the appendix with its unresolved relationship stated.",
      note:
        "Owner sentence, used verbatim. It is a statement about the sources reviewed, not a universal absence claim.",
    }),
  },
];

export const INSIGHT_NOTE = item({
  id: "D-005",
  replaces: "OP-018",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Stated aims are intent, not outcomes. Sources: Nike and F1 releases; Las Vegas Grand Prix; local press.",
});

/* ---- The recommendation ---------------------------------------------------
   Consultant-led. The engine did not produce it and the page never implies
   that it did. The headline is the first clause of OP-019; the rest of the
   same sentence is the body, so nothing is dropped to make a title. */

export const RECOMMENDATION = item({
  id: "OP-019",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Shift the focus from the machine to the human: let visitors discover what racers and race staff need from what they wear, and how one Nike product is designed to answer it.",
});

export const RECOMMENDATION_HEAD = "Shift the focus from the machine to the human.";
export const RECOMMENDATION_REST =
  "Let visitors discover what racers and race staff need from what they wear, and how one Nike product is designed to answer it.";

export const PROPOSAL_TAG = item({
  id: "OP-020",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Consultant-led proposal · selected over two alternatives by consultant judgement",
});

export const WHY = item({
  id: "D-008",
  replaces: "OP-021",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "It builds on Nike’s documented partnership roles: race-staff uniforms and F1 ACADEMY apparel. It differs from the merchandise-led examples reviewed. And it makes understanding checkable.",
});

export const CONDITION = item({
  id: "D-009",
  replaces: "OP-039",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Condition: Nike approves HCPB-1, one product with three need-to-design pairs and handling samples. Without it, a reduced Brand Experience version runs, measured by one brand-experience rating, with no Product Understanding result.",
});

/** The one-line form, for the recommendation panel. */
export const CONDITION_TAG =
  "Consultant-led direction · Subject to approved product information";

/* ---- The experience concept ---------------------------------------------- */

export const CONCEPT = item({
  id: "OP-022",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "A race-week experience inside the Nike Las Vegas store at Caesars Palace in which visitors discover three needs of racers and race staff and match handling samples to the design decisions that answer them.",
});

export const HYPOTHESES = {
  item: item({
    id: "D-013",
    replaces: "OP-023",
    cls: "hypothetical client input",
    kind: "hypothetical input",
    text:
      "The three directions in the hypothetical product brief — freedom of movement, thermal comfort, everyday functional utility — are approved hypothetical design directions for conceptual design. They are not documented Nike product attributes, and the samples stay placeholders for the client to supply.",
  }),
  /** The short note that travels with the three on the board. */
  caption: "Illustrative design hypotheses, not documented Nike products.",
  items: [
    {
      n: "01",
      name: "Movement",
      text: "Freedom of movement",
      slot: { src: null } as Slot,
    },
    {
      n: "02",
      name: "Comfort",
      text: "Thermal comfort",
      slot: { src: null } as Slot,
    },
    {
      n: "03",
      name: "Function",
      text: "Everyday functional utility",
      slot: { src: null } as Slot,
    },
  ],
};

/** The spatial illustrations that sit with the journey.
 *
 *  BOTH ARE NOW DRAWN. The journey is illustrated step by step from the
 *  case's own conceptual scene and the adjacency is stated as a matrix in
 *  Layer B and as an arrangement in the Spatial Layout, so the two
 *  reserved frames that stood here have been removed rather than left to
 *  report a gap that has closed. The asset register in Layer B still
 *  records OP-048 and OP-049 as the slots they were. */
export const SPATIAL: { id: string; name: string; note: string; slot: Slot }[] = [];

export const ASSUMPTIONS: Item[] = [
  item({
    id: "D-014",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Dimensions, positions, adjacencies, dwell times and staffing are planning assumptions, not confirmed site conditions.",
  }),
  item({
    id: "D-015",
    replaces: "OP-024",
    cls: "hypothetical client input",
    kind: "hypothetical input",
    text: "The actual Caesars Palace store plan is not used and is unknown.",
  }),
];

/* ---- The journey ----------------------------------------------------------
   Six nodes, all six from the base. Node 02 is the delta's; node 03's
   public label is the delta's decision and its programme name never appears
   on the public face. The sequence is 1 → 2 → 3 → (4) → 5 → 6: node 04 is
   optional and branches off the main path. */

export const JOURNEY: Node[] = [
  {
    n: "01",
    name: "Question",
    detail: "“What does a racer need from what they wear?”",
    id: "OP-025",
  },
  {
    n: "02",
    name: "People",
    detail: "Three hypothetical needs of racers and staff.",
    id: "D-010",
  },
  {
    n: "03",
    name: "Discovery",
    detail: "Match each sample to its need; read the design decision.",
    id: "OP-027",
    accent: true,
    programmeName: "Decision Table",
  },
  {
    n: "04",
    name: "Session",
    detail: "Optional 10-minute guided fitting brief.",
    id: "OP-028",
    optional: true,
  },
  {
    n: "05",
    name: "Exit check",
    detail: "One opt-in question.",
    id: "OP-029",
  },
  {
    n: "06",
    name: "Retail",
    detail: "Partnership range on sale as normal.",
    id: "OP-030",
  },
];

export const JOURNEY_NOTE = item({
  id: "D-012",
  replaces: "OP-031",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Conceptual sequence, not a store plan · Session optional · Needs and samples are hypothetical until HCPB-1 approval · Sizes and adjacencies are planning assumptions",
});

export const NODE_NAMING = item({
  id: "D-011",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    'Public journey label: "Discovery". Internal spatial programme name: "Decision Table" (specs and dossier only; never on the public face).',
});

/* ---- The programme, from the case layer ----------------------------------
   Sizes, dwell times and staffing. Layer B only: on the board they would
   read as site conditions, and D-014 is explicit that they are planning
   assumptions. */

export const PROGRAMME: { id: string; zone: string; text: string }[] = [
  {
    id: "S01-2-020",
    zone: "Zone 1 — The Question",
    text:
      "Store entrance; ~3–4 m wall or window. “What does a racer need from what they wear?” plus the partnership line with both announcement dates. Dwell 10–20 s.",
  },
  {
    id: "S01-2-021",
    zone: "Zone 2 — The People Behind the Race",
    text:
      "Wall facing the entrance; ~6–8 m. Three numbered needs from athletes and race staff (from the client brief); F1 ACADEMY context with a hypothetical-project label. Dwell 45–90 s.",
  },
  {
    id: "S01-2-022",
    zone: "Zone 3 — The Decision Table",
    text:
      "Centre; table ~3 × 1.2 m, 6–8 people. The product and three numbered handling samples; visitors match each sample to its need and flip a card to read the design decision. Dwell 2–4 min.",
  },
  {
    id: "S01-2-023",
    zone: "Zone 4 — Session Bay (optional)",
    text:
      "~12–15 m² corner beside zone 3, away from checkout. Ten-minute guided “fitting brief” for 6–8 people, every 30 minutes. Dwell 10 min.",
  },
  {
    id: "S01-2-024",
    zone: "Zone 5 — Exit Check",
    text:
      "On the path to the sales floor; never blocking exit. One opt-in question; optional QR sign-up for follow-up. Dwell ~20 s.",
  },
  {
    id: "S01-2-025",
    zone: "Zone 6 — Store floor",
    text: "Partnership range on sale as normal; merchandise kept out of zones 2–3.",
  },
  {
    id: "S01-2-026",
    zone: "Sequence and staffing",
    text:
      "1 → 2 → 3 → (4) → 5 → 6; walk-in visit about 3–6 minutes, guided session adds 10. Staffing 2–3 hosts per shift.",
  },
];

/* ---- Measurement ---------------------------------------------------------- */

export const KPI = item({
  id: "D-016",
  replaces: "OP-032",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Immediate comprehension: the share of visitors who correctly match a design decision to its need, compared with unexposed visitors. Status: planned, not yet measurable.",
});

export const KPI_NAME = "Immediate comprehension";
export const KPI_STATUS = "Planned — not yet measurable.";

export const SUPPORTING = item({
  id: "D-017",
  replaces: "OP-033",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Supporting: zones open and sessions run as scheduled; share completing all three matches.",
});

export const RECALL = item({
  id: "OP-034",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Optional: 7–14-day opt-in recall question. (scenario-specific measurement design assumption)",
});

export const NOT_SUCCESS = item({
  id: "OP-035",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Footfall, dwell time, sell-through, social reach and audience size are not success measures.",
});

export const MEASUREMENT_DETAIL: Item[] = [
  item({
    id: "S01-2-027",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Primary outcome: immediate comprehension — share of exposed visitors who correctly identify which need a design decision answers, compared with a same-day sample of non-exposed store visitors. Planned, not yet measurable (consumer-side validation required).",
  }),
  item({
    id: "S01-2-028",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Process measures: zones open and sessions run as scheduled (Presented); share of visitors completing all three matches (Used).",
  }),
  item({
    id: "S01-2-030",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Not used as success: footfall, dwell time, satisfaction, sell-through, social reach, fanbase figures. No commercial causality is claimed. Understood is not the same as believed.",
  }),
];

export const ALTERNATIVE: Item[] = [
  item({
    id: "D-018",
    replaces: "OP-036",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Reduced Brand Experience alternative, one primary planned outcome: the overall brand-experience rating (post-visit short survey), reported as experience-associated brand perception. Planned, not yet measurable; a proposed construct requiring consumer-side validation.",
  }),
  item({
    id: "D-019",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Diagnostics, reported separately: distinctiveness; perceived brand meaning; intent to re-engage (leading indicator); preference or consideration only with an exposed vs non-exposed comparison. No composite score; no causal claim; no Product Understanding result.",
  }),
];

/* ---- Approval conditions -------------------------------------------------- */

export const CONDITIONS: Item[] = [
  CONDITION,
  item({
    id: "OP-037",
    cls: "hypothetical client input",
    kind: "hypothetical input",
    text:
      "Nike supplies and approves HCPB-1 (product, three need-to-design pairs, handling samples, wording).",
  }),
  item({
    id: "OP-038",
    cls: "hypothetical client input",
    kind: "hypothetical input",
    text:
      "Nike may use partnership marks and products inside its own store; no team marks, driver names or likenesses, trackside or F1 Hub space are assumed. Actual rights are unknown.",
  }),
  item({
    id: "OP-040",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Consent for any athlete or staff image or reference; credits and licences for every documentary image; F1 ACADEMY appears only with sourced context and a hypothetical-project label.",
  }),
];

/* ---- Layer B · context that may not be used as evidence ------------------- */

export const AUDIENCE = item({
  id: "D-006",
  cls: "research",
  kind: "sourced observation",
  text:
    "Formula 1 reports a U.S. fanbase of 52 million and a sold-out 2025 Las Vegas race weekend with attendance of over 300,000 (rights-holder self-reports; method not stated).",
  sources: ["TLR-SRC-007"],
  scope: "Layer B only (context only)",
});

export const AUDIENCE_USE = item({
  id: "D-007",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "The audience figures are not shown on Layer A and are not used as evidence of demand, product understanding or effectiveness.",
});

/* ---- The framework walkthrough -------------------------------------------
   A documented assessment, read through by the research team. No software
   run has been executed for this scenario, and representing a read-through
   as an engine invocation would claim a provenance it does not have. */

export const WALKTHROUGH = item({
  id: "S01-2-013",
  cls: "research",
  kind: "sourced observation",
  text:
    "Documented framework walkthrough (not an executed software result): the framework cannot select proof as the lead element because Nike’s product substance for this range is not documented; motorsport spectating has no participant profile in the research base; the framework has no input for partnership or commercial rights. With one hypothetical product input, the walkthrough points to a temporary, proof-led product explanation inside an existing store, judged on understanding.",
  note:
    "Documented walkthrough of the frozen decision framework; the limitation statement is kept separate from consultant interpretation.",
});

export const COVERAGE = [
  "Product-specific technical proof capability",
  "Motorsport spectator activity profiles",
  "Partnership and commercial rights",
];

/* ---- Alternatives, kept in Layer B ---------------------------------------
   The unresolved A/B/C presentation is out of the primary narrative. The
   comparison itself is retained, with the selection marked. */

export const ALTERNATIVES_NOTE = item({
  id: "S01-2-016",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Alternatives compared: The Speed Lab (more spectacular, but risks implying an undocumented performance claim) and From Track to Street (easy to build, but repeats what race-week retail already sells).",
});

export const TERRITORIES = [
  { code: "A", name: "The Speed Lab", selected: false },
  { code: "B", name: "Engineered for the Human", selected: true },
  { code: "C", name: "From Track to Street", selected: false },
];

/* ---- The visual and diagram specifications --------------------------------
   The hero specification is the delta's; the rest of the asset list is the
   base's, unchanged. The slots stay reserved until assets are supplied, and
   the specification lives here rather than inside the empty frame. */

/* ---- Asset slots ----------------------------------------------------------
   THE SLOTS ARE BUILT; ONLY THE FILES ARE MISSING.

   Each slot below has its final box — the aspect ratio is on the frame, not
   on the image — so dropping a file in changes what is inside the frame and
   nothing about the layout around it. Set `src` and the picture renders;
   leave it null and the reserved frame renders at exactly the same size.

   `kind` is not decoration. A conceptual image must be labelled conceptual
   wherever it appears, and the caption is assembled from this field rather
   than written per slot, so an unlabelled conceptual image is not something
   a later edit can produce by forgetting.
   ------------------------------------------------------------------------ */

export const HERO = {
  /** Drop the file at this path and set `src`; the frame is already sized. */
  slot: { src: null } as Slot,
  spec: item({
    id: "D-020",
    replaces: "OP-041",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Hero: appropriately licensed documentary photography (photographer, agency, licence and model releases recorded) or clearly labelled conceptual imagery. No misleading Nike, F1 team or sponsor associations: no team kit, team or sponsor logos, or captions implying Nike-dressed F1 staff. Final assets are supplied by the owner.",
  }),
  placeholder: item({
    id: "D-021",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "[HERO IMAGE — supplied by the owner: appropriately licensed documentary photograph or clearly labelled conceptual image; no misleading Nike, F1 team or sponsor association]",
  }),
  label: "documentary (licensed) or conceptual (labelled)",
};

export const ASSETS: { id: string; slot: string; text: string; label: string }[] = [
  { id: "D-020", slot: "V1 Hero", text: HERO.spec.text, label: HERO.label },
  {
    id: "OP-042",
    slot: "V2",
    text: "Nike Las Vegas store at Caesars Palace",
    label: "documentary if licensed; otherwise illustrative",
  },
  { id: "OP-043", slot: "V3", text: "Hands handling a sample", label: "illustrative" },
  {
    id: "OP-044",
    slot: "V4",
    text: "Race-week Las Vegas atmosphere without sponsor marks (optional)",
    label: "documentary (licensed) or illustrative",
  },
  {
    id: "OP-045",
    slot: "G1",
    text: "Partnership roles strip",
    label: "documentary facts in a proposed layout",
  },
  {
    id: "OP-046",
    slot: "G2",
    text: "Race-week retail landscape",
    label: "documentary facts in a proposed layout",
  },
  { id: "OP-047", slot: "G3", text: "Race-week timing", label: "documentary date" },
  { id: "OP-048", slot: "D1", text: "Journey diagram", label: "proposed" },
  { id: "OP-049", slot: "D2", text: "Spatial adjacency diagram", label: "proposed" },
  {
    id: "OP-050",
    slot: "D3",
    text: "Primary interaction diagram (match-the-need)",
    label: "proposed",
  },
  { id: "OP-051", slot: "D4", text: "Measurement graphic", label: "proposed" },
];

/* ---- The source appendix --------------------------------------------------
   S01-2's own appendix and nothing else. The UTMB appendix is a separate
   register and is deliberately not linked from this page. */

export const SOURCES_SCOPE = item({
  id: "D-022",
  replaces: "OP-052",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "The S01-2 source appendix only. The UTMB source appendix is separate and not linked from the S01-2 page.",
});

export const SOURCES: SourceRecord[] = [
  {
    id: "TLR-SRC-001",
    title: "Nike and Formula 1 Join Forces in Long-Term Global Partnership",
    publisher: "NIKE, Inc. (newsroom)",
    url: "https://about.nike.com/en/newsroom/releases/nike-and-formula-1-join-forces-in-long-term-global-partnership",
    pageDate: "2026-11-19",
    fetched: "2026-11-27",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-002",
    title: "Formula 1 and Nike join forces to shape the future of sport and culture",
    publisher: "Formula One World Championship Limited (corp.formula1.com)",
    url: "https://corp.formula1.com/formula-1-and-nike-join-forces-to-shape-the-future-of-sport-and-culture/",
    pageDate: "2026-11-20",
    fetched: "2026-11-27",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-004",
    title:
      "F1 HUB presented by American Express to feature new merchandise collaborations and returning fan favorites, November 7",
    publisher: "Las Vegas Grand Prix, Inc. (LVGP Press Room)",
    url: "https://www.f1lasvegasgp.com/2026/10/f1-las-vegas-hub-returning-november-7/",
    pageDate: "2026-10-20",
    fetched: "2026-11-27",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-005",
    title:
      "Expanded Las Vegas Grand Prix F1 Hub opens at The Venetian with Hello Kitty, Lego and Disney gear",
    publisher: "Vegas Inc (Las Vegas Sun / Greenspun Media Group)",
    url: "https://vegasinc.lasvegassun.com/business/2026/nov/14/expanded-las-vegas-grand-prix-f1-hub-opens-at-the/",
    pageDate: "2026-11-14",
    fetched: "2026-11-27",
    publicClass: "Independent / Third-party",
    official: "secondary",
  },
  {
    id: "TLR-SRC-007",
    title: "Formula 1 2025 Season Review",
    publisher: "Formula One World Championship Limited (corp.formula1.com)",
    url: "https://corp.formula1.com/formula-1-2025-season-review/",
    pageDate: "2025-12-19",
    fetched: "2026-11-27",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-008",
    title:
      "FORMULA 1 HEINEKEN LAS VEGAS GRAND PRIX is now accepting deposits for 2027 race",
    publisher: "Las Vegas Grand Prix, Inc. (LVGP Press Room)",
    url: "https://www.f1lasvegasgp.com/2026/11/formula-1-heineken-las-vegas-grand-prix-is-now-accepting-deposits-for-2027-race/",
    pageDate: "2026-11-21",
    fetched: "2026-11-27",
    publicClass: "First-party / Interested",
    official: "official",
  },
  {
    id: "TLR-SRC-010",
    title: "Nike Joins Formula 1 From 2027, and a Las Vegas Capsule Is Already Out",
    publisher: "Black Sheep (style publication)",
    url: "https://blacksheepmen.com/style/nike-formula-1-partnership-las-vegas-capsule/",
    pageDate: "2026-11-21 (updated)",
    fetched: "2026-11-27",
    publicClass: "unknown (relationship unresolved)",
    official: "secondary",
    note:
      "Relationship unresolved; low weight; reviewed, and not cited for the scoped observation.",
  },
];

/* ---- Provenance of the page itself ---------------------------------------- */

export const PROVENANCE_NOTE = {
  base: "One-page handoff v0.4 — 59 items (OP-001 … OP-059), 27 November 2026",
  delta: "Owner-decision delta v0.4.1 — 26 items (D-001 … D-026), 27 November 2026",
  caseLayer: "Case layer v0.3 — 30 items (S01-2-001 … S01-2-030), unchanged by the above",
  note:
    "The base was loaded and the delta applied on top. Every statement on this page carries its handoff id, and a replacement carries the id it replaced. One replacement is one-to-many: OP-017 became a consultant interpretation and a separately scoped observation, and the two are shown apart rather than recombined.",
};

export const META = {
  code: "S01-2",
  series: "Selected Applications",
  model: "Model 01 · One Partnership, Multiple Perspectives",
};

/* ===========================================================================
   The case, in the shape the Strategy Board takes.

   Everything above is the merged handoff; this is the arrangement of it.
   The board is a component shared with Model 02, so a change to the layout
   happens in one place and a change to the wording happens here.
   ======================================================================== */

export const S01_2_CASE: DevelopedCase = {
  id: "s01-2",
  code: META.code,
  series: META.series,
  model: META.model,
  modelHref: "/scenarios#model-01",
  demoId: "s01-2",

  /* ---- Phase 2 -----------------------------------------------------------
     The three statements below are the same ones Layer B carries. They are
     referenced, not retyped: a second copy of the client's question is a
     second thing to keep in step with the handoff. */
  frame: { client: CLIENT, question: QUESTION, objective: OBJECTIVE },

  brandIdentity: {
    status: "awaiting",
    needs:
      "The approved brand-identity handoff for Nike in this partnership. The case carries what the partnership announcement states and what the store is; how Nike's own identity should be expressed in the space is a separate judgement and no approved content supplies it.",
  },

  translation: {
    status: "awaiting",
    ids: [],
    note:
      "The Experience Translation vocabulary arrived with the Phase 2 brief, after this case's handoff was closed. Assigning methods now would be a reading of the proposal rather than a decision recorded in it.",
  },

  spatialPrinciples: null,

  /* The approved concept statement, OP-022. S01-2 has no concept section on
     the board — it has three design hypotheses instead — so the ladder
     quotes the statement directly rather than repeating the strategy. */
  offered: CONCEPT,

  adjacency: {
    relations: [
      {
        a: "01",
        b: "02",
        kind: "direct",
        why: "Zone 2 is the wall facing the entrance (S01-2-021).",
      },
      {
        a: "03",
        b: "04",
        kind: "direct",
        why: "The session bay is the corner beside zone 3 (S01-2-023).",
      },
      {
        a: "04",
        b: "06",
        kind: "apart",
        why: "The session bay sits away from checkout (S01-2-023).",
      },
      {
        a: "02",
        b: "06",
        kind: "apart",
        why: "Merchandise is kept out of zones 2 and 3 (S01-2-025).",
      },
      {
        a: "03",
        b: "06",
        kind: "apart",
        why: "Merchandise is kept out of zones 2 and 3 (S01-2-025).",
      },
      {
        a: "05",
        b: "06",
        kind: "direct",
        why: "The exit check is on the path to the sales floor, never blocking the exit (S01-2-024).",
      },
    ],
    basis:
      "Sequence adjacency is derived from the approved journey (OP-025 … OP-030). The rest is read from the approved programme (S01-2-020 … S01-2-026), which states each relation in words. Sizes and adjacencies are planning assumptions, not a store plan — D-012.",
  },

  hero: {
    slot: HERO.slot,
    waiting: "Hero image to come",
    note: HERO.label,
  },
  kicker: KICKER,
  title: TITLE,
  subtitle: SUBTITLE,
  disclosure: DISCLOSURE,

  opportunity: {
    label: "The opportunity",
    lead: "Beyond race-week merchandise.",
    insights: INSIGHTS,
    note: INSIGHT_NOTE,
  },

  recommendation: {
    item: RECOMMENDATION,
    head: RECOMMENDATION_HEAD,
    rest: RECOMMENDATION_REST,
    tag: CONDITION_TAG,
  },
  why: WHY,
  condition: CONDITION,

  hypotheses: {
    label: "Three design hypotheses",
    item: HYPOTHESES.item,
    caption: HYPOTHESES.caption,
    items: HYPOTHESES.items,
  },

  journey: {
    label: "The experience",
    nodes: JOURNEY.map((n) => (n.optional ? { ...n, rejoinsAt: "05" } : n)),
    note: JOURNEY_NOTE,
    slots: SPATIAL,
  },

  outcome: {
    label: "Primary outcome",
    name: KPI_NAME,
    status: KPI_STATUS,
    side: { value: "7\u201314", unit: "days · optional recall" },
    supporting: SUPPORTING,
  },

  layerB: {
    title: "Explore research, programme & methodology",
    intro:
      "Everything behind the proposal above, in full: every statement with its classification, its statement kind and its sources; the framework walkthrough; the programme; the alternatives; the measurement design; and the source appendix.",
    blocks: [
      {
        title: "The brief, the client and the objective",
        items: [CLIENT, QUESTION, OBJECTIVE, OBJECTIVE_CONDITION, DISCLOSURE],
      },
      { title: "Market and context", items: [CONTEXT, ...CONTEXT_ITEMS] },
      {
        title: "Research insights, with provenance",
        items: [
          ...INSIGHTS.flatMap((i) => (i.also ? [i.item, i.also] : [i.item])),
          INSIGHT_NOTE,
        ],
      },
      {
        title: "Audience context — not used as evidence",
        /* The restriction is printed with the figures, not filed somewhere
           else on the page. */
        items: [AUDIENCE, AUDIENCE_USE],
      },
      {
        title: "Framework walkthrough — where the framework does not reach",
        items: [WALKTHROUGH],
        list: COVERAGE.map((c) => ({ label: "Coverage gap", value: c })),
        note:
          "Recorded rather than worked around. Each is a candidate for a future Framework decision rule.",
      },
      {
        title: "Consultant interpretation and the alternatives",
        items: [PROPOSAL_TAG, WHY, ALTERNATIVES_NOTE],
        list: TERRITORIES.map((t) => ({
          label: t.code,
          value: `${t.name}${t.selected ? " — selected" : ""}`,
        })),
        note:
          "The comparison is kept here rather than in the proposal: an unresolved set of three reads as a choice not yet made, and the choice has been made.",
      },
      {
        title: "Experience concept and programme",
        items: [CONCEPT, HYPOTHESES.item, NODE_NAMING, ...ASSUMPTIONS],
        list: PROGRAMME.map((z) => ({ label: z.zone, value: `${z.text} [${z.id}]` })),
      },
      {
        title: "Measurement design",
        items: [KPI, SUPPORTING, RECALL, NOT_SUCCESS, ...MEASUREMENT_DETAIL],
      },
      {
        title: "Approval conditions and the reduced alternative",
        items: [...CONDITIONS, ...ALTERNATIVE],
      },
      {
        title: `Visual and diagram specifications (${ASSETS.length})`,
        intro:
          "The slots on this page stay reserved until the owner supplies the files. Each specification says what the asset must be and what it must not imply.",
        list: ASSETS.map((a) => ({
          label: `${a.slot} · ${a.label}`,
          value: `${a.text} [${a.id}]`,
        })),
        items: [HERO.placeholder],
      },
    ],
    sourcesTitle: "Source appendix",
    sourcesIntro: SOURCES_SCOPE.text,
    sources: SOURCES,
    provenance: [
      { label: "Base", value: PROVENANCE_NOTE.base },
      { label: "Delta", value: PROVENANCE_NOTE.delta },
      { label: "Case layer", value: PROVENANCE_NOTE.caseLayer },
    ],
    provenanceNote: PROVENANCE_NOTE.note,
    closing: [
      "Daniel Okafor is a hypothetical client and the commission is invented to demonstrate the method. The Nike \u00d7 Formula 1 partnership, the race week and the store are real and documented outside this system.",
      "The frozen Research Core holds no Formula 1 records. That describes the Core\u2019s scope and says nothing about whether the partnership exists \u2014 every research statement above is client-specific intelligence, sourced separately and never merged into the Core.",
    ],
  },
};
