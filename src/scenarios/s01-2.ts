/* ===========================================================================
   S01-2 — Nike × Formula 1, Las Vegas. The approved content, in one file.

   WHERE THIS COMES FROM

   `owner-decision-delta-v0.4.1.json`, an owner-decision delta drafted
   2026-11-27 and accepted for integration. It is a DELTA: it applies on top
   of a v0.4 one-page handoff whose fields it says are otherwise unchanged.
   That base handoff is not held in this repository, so the only S01-2
   wording on the site is the wording the delta carries. Four journey node
   labels and the first research insight are therefore absent, and the page
   says so where they would have stood rather than filling the space.

   TWO LABELS PER STATEMENT, AND THEY ARE THE DELTA'S OWN

   The delta classifies every item twice — `classification` (research ·
   hypothetical client input · consultant proposal) and `statement_kind`
   (sourced observation · consultant interpretation · consultant proposal ·
   hypothetical input). Both are kept, because they are not the same cut:
   the second says what KIND of sentence this is, the first says whose it
   is. Mapping them onto the Atlas's own provenance vocabulary would have
   lost the distinction the research team drew, so this file keeps theirs.

   THE THREE THAT MUST NOT COLLAPSE

   1. A gap in reviewed sources is not a gap in the world. D-004 is scoped
      to "the public sources reviewed as of November 27, 2026" and is
      printed with that scope attached, every time.
   2. The three HCPB-1 directions are hypothetical design directions for
      conceptual design. They are NOT documented Nike product attributes,
      and the sentence saying so travels with them.
   3. The F1 audience figures are Layer B context only. They are never
      shown as evidence of demand, product understanding or effectiveness,
      and the statement forbidding that use is printed beside them.
   =========================================================================== */

/** The delta's own two axes, kept verbatim. */
export type Classification =
  | "research"
  | "hypothetical client input"
  | "consultant proposal";

export type StatementKind =
  | "sourced observation"
  | "consultant interpretation"
  | "consultant proposal"
  | "hypothetical input";

export const KIND_MEANING: Record<StatementKind, string> = {
  "sourced observation":
    "What a listed source states. The sources are named with it.",
  "consultant interpretation":
    "A reading of the reviewed material by the research team. Not a finding, and not the framework's output.",
  "consultant proposal":
    "A proposal authored by the research team. It was not derived by the decision engine and is never labelled as though it had been.",
  "hypothetical input":
    "Supplied as a scenario input for this demonstration. Invented, and labelled wherever it appears.",
};

export interface Sourced {
  /** The delta's item id, so a line on the page can be traced to the file. */
  id: string;
  classification: Classification;
  kind: StatementKind;
  text: string;
  /** Sources that state it. */
  sources?: string[];
  /** Sources an interpretation was formed from. */
  basis?: string[];
  /** What each cited source does and does not carry. */
  scope?: string;
  /** The qualification that travels with the statement. */
  note?: string;
}

export interface SourceRecord {
  id: string;
  title: string;
  publisher: string;
  url: string;
  pageDate: string;
  fetched: string;
  publicClass: string;
  official: "official" | "secondary";
  note?: string;
}

/* ---- Identification ------------------------------------------------------ */

export const S01_2_META = {
  code: "S01-2",
  model: "Model 01 · One Partnership, Multiple Perspectives",
  /* Approved as the selected creative territory. The unresolved A/B/C
     presentation is out of the primary narrative and kept in Layer B. */
  territory: "Engineered for the Human",
  subtitle: "Nike × Formula 1 — race-week retail, Las Vegas",
  deltaVersion: "Owner-decision delta v0.4.1 · drafted 27 November 2026",
} as const;

export const S01_2_CLIENT = {
  label: "The client",
  lines: [
    "Daniel Okafor — hypothetical",
    "Retail Experience Lead, Nike",
    "Las Vegas",
  ],
};

export const S01_2_OBJECTIVE = {
  label: "The objective",
  lines: ["Product Understanding", "Formula 1 race week, 18–20 November 2027"],
};

export const S01_2_QUESTION =
  "Following the launch of the Nike × F1 partnership, how can Nike turn its Las Vegas retail presence into an experience that communicates the relationship between sport, speed and product innovation, rather than simply selling race-weekend merchandise?";

/* ---- D-001 · the decision in front of the client -------------------------- */

export const S01_2_CONTEXT: Sourced = {
  id: "D-001",
  classification: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Nike announced a Formula 1 partnership on November 19, 2026; Formula 1 followed on November 20. Daniel must decide what Nike’s Caesars Palace store offers during race week, November 18–20, 2027, beyond merchandise.",
};

/* The store location, cited to the first-party announcement alone — the
   integration correction to OP-008 is explicit that it is SRC-001 and not
   the wider set. */
export const S01_2_SITE: Sourced = {
  id: "OP-008",
  classification: "research",
  kind: "sourced observation",
  text: "Nike's Caesars Palace store, Las Vegas.",
  sources: ["TLR-SRC-001"],
  scope: "Cited to TLR-SRC-001 alone.",
};

/* ---- The research insights ------------------------------------------------
   Three items, all carried by the delta. The gap it reports is split in two
   on purpose — an interpretation of the examples reviewed (D-003) and a
   scoped observation about the sources reviewed (D-004) — and merging them
   back into one sentence would hand a consultant's reading the standing of
   a sourced finding. */

export const S01_2_INSIGHTS: Sourced[] = [
  {
    id: "D-002",
    classification: "research",
    kind: "sourced observation",
    text:
      "F1 ACADEMY: Nike is F1 ACADEMY’s Official Sporting Apparel Partner; it says the role will help shape future products (stated intent).",
    sources: ["TLR-SRC-001", "TLR-SRC-002"],
    scope: "TLR-SRC-001: role and stated intent; TLR-SRC-002: role name only",
    note:
      "Partnership context only. No athlete participation, endorsement or usage consent is implied.",
  },
  {
    id: "D-003",
    classification: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "Gap (1/2): Reviewed race-week retail examples centre on merchandise and team kits (our interpretation).",
    basis: ["TLR-SRC-004", "TLR-SRC-005"],
    note:
      "Interpretation of the reviewed examples (F1 Hub). It is not a finding about all Las Vegas retail.",
  },
  {
    id: "D-004",
    classification: "research",
    kind: "sourced observation",
    text:
      "Gap (2/2): The public sources reviewed as of November 27, 2026 did not document specific technical attributes of Nike's F1 products.",
    /* The delta lists SRC-010 as well; the integration correction prefers
       the two official sources for this observation, and SRC-010's own
       record says its relationship is unresolved and its weight low. It is
       kept in the appendix rather than cited here. */
    sources: ["TLR-SRC-001", "TLR-SRC-002"],
    scope:
      "The official reviewed sources are preferred for this observation. TLR-SRC-010 was also reviewed and is listed in the appendix with its unresolved relationship stated.",
    note:
      "Owner sentence, used verbatim. It is a statement about the sources reviewed, not a universal absence claim.",
  },
];

export const S01_2_INSIGHT_NOTE: Sourced = {
  id: "D-005",
  classification: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Stated aims are intent, not outcomes. Sources: Nike and F1 releases; Las Vegas Grand Prix; local press.",
};

/* ---- The recommendation ---------------------------------------------------
   Consultant-led. The delta carries the rationale; the territory above is
   the approved selection. Neither was produced by the decision engine, and
   the page never labels them as though they were. */

export const S01_2_WHY: Sourced = {
  id: "D-008",
  classification: "consultant proposal",
  kind: "consultant proposal",
  text:
    "It builds on Nike’s documented partnership roles: race-staff uniforms and F1 ACADEMY apparel. It differs from the merchandise-led examples reviewed. And it makes understanding checkable.",
};

export const S01_2_CONDITION: Sourced = {
  id: "D-009",
  classification: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Condition: Nike approves HCPB-1, one product with three need-to-design pairs and handling samples. Without it, a reduced Brand Experience version runs, measured by one brand-experience rating, with no Product Understanding result.",
};

/* ---- The three design hypotheses ------------------------------------------
   D-013. The status sentence is not a footnote to these three — it is part
   of them, and it is printed with them in every place they appear. */

export const S01_2_HYPOTHESES = {
  id: "D-013",
  classification: "hypothetical client input" as Classification,
  kind: "hypothetical input" as StatementKind,
  items: [
    { name: "Movement", text: "Freedom of movement" },
    { name: "Comfort", text: "Thermal comfort" },
    { name: "Function", text: "Everyday functional utility" },
  ],
  status:
    "The three HCPB-1 directions (freedom of movement, thermal comfort, everyday functional utility) are approved hypothetical design directions for conceptual design. They are not documented Nike product attributes. Samples stay “[SAMPLE n — CLIENT TO SUPPLY]”.",
};

/* ---- The journey ----------------------------------------------------------
   Six zones. The delta supplies node 02 and the naming decision for node
   03; the other four labels live in the base handoff, which is not held
   here. They are drawn as unsupplied rather than guessed, because a zone
   name invented to complete a diagram is indistinguishable on the page from
   an approved one. */

export interface JourneyNode {
  n: string;
  /** Null where the delta does not carry the label. */
  name: string | null;
  detail?: string;
  /** The name used in the detailed programme, never on the public face. */
  programmeName?: string;
  accent?: boolean;
}

export const S01_2_JOURNEY: JourneyNode[] = [
  { n: "01", name: null },
  {
    n: "02",
    name: "People",
    detail: "Three hypothetical needs of racers and staff.",
  },
  {
    n: "03",
    name: "Discovery",
    programmeName: "Decision Table",
    accent: true,
  },
  { n: "04", name: null },
  { n: "05", name: null },
  { n: "06", name: null },
];

export const S01_2_JOURNEY_NOTE: Sourced = {
  id: "D-012",
  classification: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Conceptual sequence, not a store plan · Session optional · Needs and samples are hypothetical until HCPB-1 approval · Sizes and adjacencies are planning assumptions",
};

export const S01_2_NODE_NAMING: Sourced = {
  id: "D-011",
  classification: "consultant proposal",
  kind: "consultant proposal",
  text:
    'Public journey label: "Discovery". Internal spatial programme name: "Decision Table" (specs and dossier only; never on the public face).',
};

/** What the delta does not carry, stated rather than filled. */
export const S01_2_ABSENT =
  "Labels for zones 01, 04, 05 and 06 are held in the base v0.4 one-page handoff, which is not in this repository. The delta applies on top of it and leaves those fields unchanged, so nothing has been written in their place.";

/* ---- Measurement ---------------------------------------------------------- */

export const S01_2_KPI: Sourced = {
  id: "D-016",
  classification: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Immediate comprehension: the share of visitors who correctly match a design decision to its need, compared with unexposed visitors. Status: planned, not yet measurable.",
};

export const S01_2_SUPPORTING: Sourced = {
  id: "D-017",
  classification: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Supporting: zones open and sessions run as scheduled; share completing all three matches.",
};

export const S01_2_ALTERNATIVE: Sourced[] = [
  {
    id: "D-018",
    classification: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Reduced Brand Experience alternative, one primary planned outcome: the overall brand-experience rating (post-visit short survey), reported as experience-associated brand perception. Planned, not yet measurable; a proposed construct requiring consumer-side validation.",
  },
  {
    id: "D-019",
    classification: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Diagnostics, reported separately: distinctiveness; perceived brand meaning; intent to re-engage (leading indicator); preference or consideration only with an exposed vs non-exposed comparison. No composite score; no causal claim; no Product Understanding result.",
  },
];

/* ---- Layer B · context that may not be used as evidence ------------------- */

export const S01_2_AUDIENCE: Sourced = {
  id: "D-006",
  classification: "research",
  kind: "sourced observation",
  text:
    "Formula 1 reports a U.S. fanbase of 52 million and a sold-out 2025 Las Vegas race weekend with attendance of over 300,000 (rights-holder self-reports; method not stated).",
  sources: ["TLR-SRC-007"],
  scope: "Layer B only (context only)",
};

export const S01_2_AUDIENCE_USE: Sourced = {
  id: "D-007",
  classification: "consultant proposal",
  kind: "consultant proposal",
  text:
    "The audience figures are not shown on Layer A and are not used as evidence of demand, product understanding or effectiveness.",
};

export const S01_2_ASSUMPTIONS: Sourced[] = [
  {
    id: "D-014",
    classification: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Dimensions, positions, adjacencies, dwell times and staffing are planning assumptions, not confirmed site conditions.",
  },
  {
    id: "D-015",
    classification: "hypothetical client input",
    kind: "hypothetical input",
    text: "The actual Caesars Palace store plan is not used and is unknown.",
  },
];

/* ---- The hero slot --------------------------------------------------------
   Not a grey rectangle standing in for a photograph: the specification is
   the content of the slot until an asset is supplied. */

export const S01_2_HERO = {
  spec: {
    id: "D-020",
    classification: "consultant proposal" as Classification,
    kind: "consultant proposal" as StatementKind,
    text:
      "Hero: appropriately licensed documentary photography (photographer, agency, licence and model releases recorded) or clearly labelled conceptual imagery. No misleading Nike, F1 team or sponsor associations: no team kit, team or sponsor logos, or captions implying Nike-dressed F1 staff. Final assets are supplied by the owner.",
  },
  placeholder:
    "[HERO IMAGE — supplied by the owner: appropriately licensed documentary photograph or clearly labelled conceptual image; no misleading Nike, F1 team or sponsor association]",
  label: "documentary (licensed) or conceptual (labelled)",
};

/* ---- The alternatives, kept in Layer B ------------------------------------
   The unresolved A/B/C presentation is out of the primary narrative. The
   comparison itself is retained here, with the selection marked. */

export const S01_2_TERRITORIES = [
  { code: "A", name: "The Speed Lab", selected: false },
  { code: "B", name: "Engineered for the Human", selected: true },
  { code: "C", name: "From Track to Street", selected: false },
];

/* ---- The source appendix --------------------------------------------------
   S01-2's own appendix and nothing else. The UTMB appendix is a separate
   register and is deliberately not linked from this page (D-022). */

export const S01_2_SOURCES_SCOPE: Sourced = {
  id: "D-022",
  classification: "consultant proposal",
  kind: "consultant proposal",
  text:
    "The S01-2 source appendix only. The UTMB source appendix is separate and not linked from the S01-2 page.",
};

export const S01_2_SOURCES: SourceRecord[] = [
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
    note: "Relationship unresolved; low weight; reviewed, and not cited for the scoped observation.",
  },
];

/* ---- The framework walkthrough --------------------------------------------
   A documented assessment, read through by the research team. No software
   run has been executed for this scenario, and representing a read-through
   as an engine invocation would claim a provenance it does not have.

   The three areas below are recorded rather than worked around. Each is a
   candidate for a future Framework decision rule. */

export const S01_2_WALKTHROUGH =
  "A documented Framework assessment, read through by the research team. No software run has been executed for this scenario.";

export const S01_2_COVERAGE = [
  "Product-specific technical proof capability",
  "Motorsport spectator activity profiles",
  "Partnership and commercial rights",
];

/* The Studio inputs this case was framed with live in `studio/demos.ts`,
   with the brief the Studio's own example card loads. One definition: the
   engine must see exactly the context this case was framed with, or the
   comparison between the authored answer and the derived one is a
   comparison of two different questions. */
