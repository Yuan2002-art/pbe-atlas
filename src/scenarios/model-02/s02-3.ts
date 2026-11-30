import type { DevelopedCase, Item } from "@/scenarios/case-types";

import {
  CUTAWAY_LAB_REF_INTRO,
  CUTAWAY_LAB_REFERENCES,
} from "@/design/concepts/cutaway-lab-references";
import { sourcesFor } from "@/scenarios/model-02/sources";
import {
  CONDITIONAL_RECOMMENDATION,
  EDITION,
  EDITION_CHOICE,
  LIMITATION,
  LIMITATION_DETAIL,
  M02,
  OPERATIONAL_CONSTRAINT,
  PORTFOLIO_PRIORITY,
  SHARED_OBJECTIVE,
  SHARED_QUESTION,
} from "@/scenarios/model-02/shared";

/* ===========================================================================
   S02-3 — HOKA, Chamonix race week 2027. "Open the Race Shoe."

   THE PORTFOLIO PRIORITY, AND WHAT THAT DOES NOT CHANGE

   The owner has selected this case for priority spatial design, for
   portfolio diversity across retail, event activation and a brand-hosted
   experience. That is a creative decision and it is recorded as one.

   It changes nothing about the research. HOKA's 2027 footprint allocation
   is unpublished, and the scope of its title rights — category exclusivity,
   perimeter, course, athlete zones — is unpublished too. The research
   team's feasibility preference remains Arc'teryx. Rewriting the research
   so the page agrees with the portfolio choice would be the quickest way to
   make this read smoothly and the surest way to make it worthless.

   THE PARTNER POSITION IS A FACT; ITS SCOPE IS NOT

   HOKA is title partner through 2028, which the organiser publishes. What
   that entitles it to on the ground is not published, and nothing beyond
   the published title naming is assumed anywhere on this page.
   =========================================================================== */

const CLIENT: Item = {
  id: "M02-094",
  cls: "hypothetical client input",
  kind: "hypothetical input",
  text: "Claire Dubois — Brand Experience Director, HOKA (fictional persona)",
};

const CONTEXT_COPY: Item = {
  id: "M02-098",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "HOKA is title partner of HOKA UTMB Mont-Blanc through 2028; the 2027 edition runs 22–28 August. Claire must decide how race week makes HOKA’s trail-shoe design understood, not only seen.",
};

const CONTEXT_ITEMS: Item[] = [
  {
    id: "M02-095",
    cls: "research",
    kind: "sourced observation",
    text:
      "HOKA is title partner of the organiser’s flagship events, including “HOKA UTMB Mont-Blanc”, in a partnership extended through 2028 (announced 23 April 2024).",
    sources: ["TLR-SRC-003"],
  },
  {
    id: "M02-096",
    cls: "research",
    kind: "sourced observation",
    text:
      "2027 edition: 22–28 August, adapted schedule; UTMB and CCC start Wednesday 25 August; full race-week programme due December 2026.",
    sources: ["TLR-SRC-027"],
  },
  {
    id: "M02-097",
    cls: "hypothetical client input",
    kind: "hypothetical input",
    text: "The commission, the persona and the choice of the 2027 edition are hypothetical.",
  },
];

const INSIGHT_1: Item = {
  id: "M02-099",
  cls: "research",
  kind: "sourced observation",
  text:
    "The organiser names HOKA title partner through 2028; its Village, course and category rights are not published.",
  sources: ["TLR-SRC-003", "TLR-SRC-014"],
};

const INSIGHT_2: Item = {
  id: "M02-100",
  cls: "research",
  kind: "sourced observation",
  text:
    "Organiser listings show a HOKA Base Camp and shakeout run in 2026; the Atlas records a free 24-hour shoe loan (partly editorial sources).",
  sources: ["TLR-SRC-017", "Atlas case: UTMB Mont-Blanc Activation Ecosystem"],
};

const INSIGHT_3: Item = {
  id: "M02-101",
  cls: "research",
  kind: "sourced observation",
  text:
    "HOKA describes the Tecton X 4 as dual-layer PEBA foam, parallel carbon plates and 4 mm lugs. Availability in August 2027 is unknown.",
  sources: ["TLR-SRC-028"],
};

const RECOMMENDATION: Item = {
  id: "M02-102",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Turn HOKA’s race-week site into a cutaway lab: visitors take one race shoe apart, layer by layer, and match each part to what HOKA says it does.",
};

const WHY: Item = {
  id: "M02-104",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "HOKA already holds the partner position, so the opportunity is depth, not visibility. Handling a sectioned shoe makes the design checkable without performance claims.",
};

const CONDITION: Item = {
  id: "M02-118",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Conditions: HOKA confirms the 2027 shoe, supplies sectioned samples and approves function wording. Footprint and event-mark use follow the unpublished partner agreement.",
};

const PRODUCT_INPUT: Item = {
  id: "M02-119",
  cls: "hypothetical client input",
  kind: "hypothetical input",
  text:
    "The client confirms which shoe is on sale in August 2027 and supplies samples and approved function wording.",
};

const CONCEPT: Item = {
  id: "M02-105",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Cutaway Lab: a workbench of sectioned race shoes under task lights, each layer laid out like parts on an engineer’s tray.",
};

const JOURNEY_NOTE: Item = {
  id: "M02-113",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Conceptual sequence, not a site plan · Footprint and adjacencies are planning assumptions pending the 2027 partner allocation",
};

const KPI: Item = {
  id: "M02-114",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Immediate comprehension: share of visitors who correctly match a shoe part to its brand-stated function, versus unexposed visitors at the same location. Status: planned, not yet measurable.",
};

const SUPPORTING: Item = {
  id: "M02-115",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text: "Supporting: sessions run as scheduled; share completing all matches.",
};

const RECALL: Item = {
  id: "M02-116",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text: "Optional: 7–14-day opt-in recall question.",
};

const NOT_SUCCESS: Item = {
  id: "M02-117",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Footfall, dwell time, number of displays, staff hours, satisfaction, social reach and sales are not success measures.",
};

const INTERPRETATION: Item[] = [
  {
    id: "S02-3 · B4",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "HOKA’s problem is not access but focus. The partner position already gives visibility, so a comprehension-led layer adds something that branding alone does not.",
  },
  {
    id: "S02-3 · B4",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "The product story suits sectioning: HOKA names distinct components (dual-layer PEBA, parallel plates, MetaRocker, lugs, collar) and states a function for several of them.",
    basis: ["TLR-SRC-028"],
  },
  {
    id: "S02-3 · B4",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "The 2026 loan programme (Atlas only) suggests HOKA already runs trial at this event. Under F2 that is parity, so the cutaway adds explanation rather than more trial.",
  },
];

const RIGHTS: Item[] = [
  {
    id: "M02-120",
    cls: "research",
    kind: "sourced observation",
    text:
      "Partnership status: Premier Partner since 26 October 2021; title partner of the flagship events through 2028; listed on the partners page.",
    sources: ["TLR-SRC-013", "TLR-SRC-003", "TLR-SRC-014"],
  },
  {
    id: "M02-121",
    cls: "research",
    kind: "sourced observation",
    text:
      "Previous access: in 2026, a HOKA Base Camp at La Folie Douce named in the organiser’s animation programme (Shakeout Run, Tuesday 25 August, 08:30–10:00); exhibitor plan position 1, Zone Mont-Blanc.",
    sources: ["TLR-SRC-017", "TLR-SRC-016"],
  },
  {
    id: "M02-122",
    cls: "research",
    kind: "sourced observation",
    text:
      "Future permissions: the 2027 footprint, Village dates and programme are not published (programme due December 2026).",
    sources: ["TLR-SRC-027"],
  },
  {
    id: "M02-123",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "Unknown rights: the scope of title rights (category exclusivity, perimeter, course, athlete zones) is not published; nothing beyond the published title naming is assumed.",
  },
  {
    id: "M02-124",
    cls: "hypothetical client input",
    kind: "hypothetical input",
    text:
      "Fictional client assumptions: the client holds a partner footprint in 2027 comparable in kind (not size) to 2026 and may use event naming within its agreement.",
  },
  {
    id: "M02-125",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Activation branding: event names or marks only within the partner agreement, whose scope is not published.",
  },
];

export const S02_3: DevelopedCase = {
  id: "s02-3",
  code: "S02-3",
  series: M02.series,
  model: `${M02.code} · ${M02.pattern}`,
  modelHref: M02.href,
  demoId: "s02-3",

  /* ---- Phase 2 -----------------------------------------------------------
     The commission, quoted from the statements Layer B already carries. The
     question and the objective are the shared ones: that is the model's
     control, and a per-case copy of either would be a place for them to
     drift apart. */
  frame: { client: CLIENT, question: SHARED_QUESTION, objective: SHARED_OBJECTIVE },

  situation: CONTEXT_COPY,

  exploration: {
    href: "/scenarios/exploration/cutaway-lab",
    label: "Three spatial proposals for the Cutaway Lab",
  },

  references: {
    intro: CUTAWAY_LAB_REF_INTRO,
    items: CUTAWAY_LAB_REFERENCES,
  },

  brandIdentity: {
    status: "awaiting",
    needs:
      "The approved brand-identity handoff for HOKA. The case carries the partner position and the published product story; how HOKA's identity should be expressed at a partner site is a separate judgement, and no approved content supplies it.",
  },

  translation: {
    status: "awaiting",
    ids: [],
    note:
      "The Experience Translation vocabulary arrived with the Phase 2 brief, after this case's handoff was loaded. Assigning methods now would be a reading of the proposal rather than a decision recorded in it.",
  },

  spatialPrinciples: null,

  adjacency: {
    relations: [],
    basis:
      "Sequence adjacency is derived from the approved journey. No further relation is stated: the 2027 partner footprint allocation is unpublished, so adjacency beyond the sequence would be invented rather than read.",
  },

  hero: {
    slot: { src: null },
    waiting: "Cinematic hero image to come",
    note: "conceptual (labelled) · event marks only within the partner agreement",
  },
  kicker: {
    id: "M02-091",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text: "HOKA — Chamonix race week 2027",
  },
  title: {
    id: "M02-090",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text: "Open the Race Shoe.",
  },
  subtitle: {
    id: "M02-092",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text: "A partner-site experience that shows how one race shoe is built.",
  },
  disclosure: {
    id: "M02-093",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Hypothetical project. Fictional client, not a HOKA commission. Facts are cited to public sources.",
  },

  opportunity: {
    label: "The opportunity",
    lead: "The position is already held. The depth is not.",
    insights: [
      { head: "Partner", sub: "Title through 2028, scope unpublished", item: INSIGHT_1 },
      { head: "2026", sub: "Base Camp, shakeout, loans", item: INSIGHT_2 },
      { head: "Tecton X 4", sub: "Named components", item: INSIGHT_3 },
    ],
  },

  recommendation: {
    item: RECOMMENDATION,
    head: "Turn HOKA’s race-week site into a cutaway lab.",
    rest:
      "Visitors take one race shoe apart, layer by layer, and match each part to what HOKA says it does.",
    tag: "Consultant-led proposal · selected over two alternatives by consultant judgement",
  },
  why: WHY,
  condition: CONDITION,

  concept: {
    label: "The experience concept",
    item: CONCEPT,
    caption:
      "Conceptual only. The footprint, its adjacencies and its size are planning assumptions pending the 2027 partner allocation, and no event dimensions are used.",
    slots: [
      {
        id: "s02-3-sectioned",
        name: "Sectioned race-shoe illustration",
        note: "One shoe, cut to show its layers.",
        slot: { src: null },
      },
      {
        id: "s02-3-exploded",
        name: "Exploded component diagram",
        note: "Components named as HOKA names them.",
        slot: { src: null },
      },
      {
        id: "s02-3-match",
        name: "Component-to-function interaction",
        note: "Wording drawn only from HOKA’s own product copy.",
        slot: { src: null },
      },
    ],
  },

  journey: {
    label: "The experience",
    nodes: [
      {
        n: "01",
        name: "Arrival",
        detail: "One question: what is inside a race shoe?",
        id: "M02-107",
      },
      {
        n: "02",
        name: "Cutaway bench",
        detail: "Lift out foam, plates and outsole.",
        id: "M02-108",
        accent: true,
      },
      {
        n: "03",
        name: "Match wall",
        detail: "Match each part to its stated function.",
        id: "M02-109",
      },
      {
        n: "04",
        name: "Try-on",
        detail: "Optional on-foot trial, if HOKA offers loans.",
        id: "M02-110",
        optional: true,
        rejoinsAt: "05",
      },
      { n: "05", name: "Exit check", detail: "One opt-in question.", id: "M02-111" },
      { n: "06", name: "Onward", detail: "Where to find the shoe.", id: "M02-112" },
    ],
    note: JOURNEY_NOTE,
    slots: [
      {
        id: "s02-3-journey",
        name: "Experience journey",
        note: "Conceptual sequence, not a site plan.",
        slot: { src: null },
      },
      {
        id: "s02-3-adjacency",
        name: "Spatial adjacency",
        note: "Adjacency only. No plan geometry and no event dimensions.",
        slot: { src: null },
      },
      {
        id: "s02-3-pavilion",
        name: "Temporary event pavilion concept",
        note: "Conceptual. The 2027 footprint allocation is unpublished.",
        slot: { src: null },
      },
      {
        id: "s02-3-views",
        name: "Key experience perspectives",
        note: "Conceptual views, not renderings of an existing build.",
        slot: { src: null },
      },
    ],
  },

  outcome: {
    label: "Primary outcome",
    name: "Immediate comprehension",
    status: "Planned — not yet measurable.",
    side: { value: "7–14", unit: "days · optional recall" },
    supporting: SUPPORTING,
  },

  layerB: {
    title: "Explore research, programme & methodology",
    intro:
      "Everything behind the proposal above, in full: every statement with its classification, its statement kind and its sources; the framework assessment; the alternatives; the programme; the rights position; the measurement design; and the source appendix.",
    blocks: [
      {
        title: "The brief, the client and the objective",
        items: [CLIENT, SHARED_QUESTION, SHARED_OBJECTIVE, EDITION, EDITION_CHOICE],
        note:
          "The question, the objective and the edition are held constant across all three Model 02 cases. What varies is access, venue and each brand’s published design story.",
      },
      { title: "Market and context", items: [CONTEXT_COPY, ...CONTEXT_ITEMS] },
      {
        title: "Research insights, with provenance",
        items: [INSIGHT_1, INSIGHT_2, INSIGHT_3],
      },
      {
        title: "Framework assessment — and where it stops",
        items: [LIMITATION, LIMITATION_DETAIL, CONDITIONAL_RECOMMENDATION],
        table: {
          head: ["Framework input", "Reading for this case", "Rule"],
          rows: [
            [
              "Strategic objective",
              "Product Understanding → Understood (Proof chain); the KPI card makes the Proof layer primary",
              "KPI Architecture",
            ],
            [
              "Brand proof capability (Alpine trail event)",
              "Core documents trial in session for road/city stores; the UTMB 24-hour loan is in the Atlas only (partly editorial sources). Unknown for an Alpine event → Proof not primary",
              "BRAND row: undocumented → record unknown, do not select as primary",
            ],
            ["Activity profile (trail)", "unknown; no profile imported", "ACTIVITY row, FM-4"],
            ["Market (France)", "unknown outside the U.S.", "MARKET row, FM-5"],
            [
              "Source class",
              "product and activity sources are first-party or industry-affiliated",
              "FM-2",
            ],
            [
              "Event access / rights",
              "not a Framework input → coverage gap; handled under Rights below",
              "—",
            ],
            [
              "Location and permanence (N8)",
              "temporary partner site (2026 precedent); 2027 location unknown",
              "N8",
            ],
          ],
        },
      },
      {
        title: "Consultant interpretation, and the portfolio decision",
        items: [...INTERPRETATION, PORTFOLIO_PRIORITY],
      },
      {
        title: "Alternatives considered",
        table: {
          head: ["Option", "What it is", "Fit with Understood", "Main constraint", "Decision"],
          rows: [
            [
              "A. Cutaway Lab",
              "Sectioned shoe, match each part to its stated function",
              "direct; checkable at exit",
              "sectioned samples and wording from HOKA",
              "recommended",
            ],
            [
              "B. Loan-led trial",
              "Repeat a 24-hour loan with a short brief",
              "indirect; trial is parity (F2)",
              "Atlas-only precedent; feel is not comprehension",
              "optional add-on (node 04)",
            ],
            [
              "C. Course-side demo",
              "Terrain demonstration on or near the course",
              "possible",
              "operable proof undocumented; course rights unpublished",
              "not selected",
            ],
          ],
        },
        note: "Selected by consultant judgement; no scores.",
      },
      {
        title: "Programme and spatial requirements",
        table: {
          head: ["Zone", "Purpose", "Requirement", "Status"],
          rows: [
            [
              "Arrival",
              "Pose one question",
              "Clear sightline from the main footprint entrance",
              "planning assumption",
            ],
            [
              "Cutaway bench",
              "Handle sectioned layers",
              "Tethered samples, task lighting, 2 hosts at peak",
              "planning assumption",
            ],
            [
              "Match wall",
              "Match part → function",
              "Wording drawn only from HOKA’s product copy",
              "consultant proposal",
            ],
            [
              "Try-on (optional)",
              "On-foot trial",
              "Only if HOKA runs loans in 2027",
              "conditional",
            ],
            [
              "Exit check",
              "One opt-in question",
              "Tablet or QR at exit; no personal data needed",
              "consultant proposal",
            ],
          ],
        },
        note:
          "Footprint, adjacencies and size are unknown until the 2027 partner allocation. Peak days are likely around the Wednesday 25 August starts (consultant interpretation of TLR-SRC-027); the UCI Worlds from 24 August are an operational constraint to check.",
      },
      {
        title: "Measurement design",
        items: [KPI, SUPPORTING, RECALL, NOT_SUCCESS],
        note:
          "Comparison group: visitors at the same location who did not enter the experience, asked the same question. The question wording must use only brand-approved function statements. An exposed-versus-unexposed comparison is not causal evidence, and product comprehension is not demonstrated athletic performance. If the client does not confirm a product and samples, a reduced version runs and no Product Understanding result is reported.",
      },
      {
        title: "Approval conditions, rights and access",
        items: [CONDITION, PRODUCT_INPUT, ...RIGHTS, OPERATIONAL_CONSTRAINT],
        note:
          "Academic reference versus public branding: this page names the event as a factual reference. Public use of event names or marks by HOKA would depend on the partner agreement, whose scope is not published; nothing is assumed beyond the published title naming.",
      },
      {
        title: "Visual and diagram specifications (4)",
        intro:
          "The slots on this page stay reserved until the owner supplies the files. The owner's spatial design brief for this case is supplied separately, and no final spatial design, product specification or event dimension is invented here.",
        list: [
          {
            label: "V1 · illustrative",
            value:
              "Sectioned trail shoe on a workbench; no event marks unless the partner agreement allows them [M02-126]",
          },
          {
            label: "V2 · documentary if licensed; otherwise illustrative",
            value: "HOKA race-week site in Chamonix [M02-127]",
          },
          { label: "D1 · proposed", value: "Journey diagram [M02-128]" },
          {
            label: "D2 · proposed",
            value: "Component-to-function match diagram [M02-129]",
          },
        ],
      },
    ],
    sourcesTitle: "Source appendix",
    sourcesIntro:
      "The S02-3 register only. Records shared with the UTMB research pass are referenced here, not copied, and no snippet-only, paid or restricted source is used.",
    sources: sourcesFor([
      "TLR-SRC-003",
      "TLR-SRC-013",
      "TLR-SRC-014",
      "TLR-SRC-016",
      "TLR-SRC-017",
      "TLR-SRC-027",
      "TLR-SRC-028",
      "Atlas case: UTMB Mont-Blanc Activation Ecosystem",
    ]),
    provenance: [
      {
        label: "Handoff",
        value: "Model 02 one-page handoff, 27 November 2026 — 132 items, 21 source records",
      },
      { label: "Case record", value: "S02-3 HOKA, Layer A and Layer B, 27 November 2026" },
      {
        label: "Owner decision",
        value:
          "Portfolio and creative-design priority, 28 November 2026 — recorded, and kept separate from the research team's feasibility preference",
      },
    ],
    provenanceNote:
      "A minor owner-decision delta is expected from the research team. This page is the base package; the delta will be applied on top of it and every item carries the id it will be matched against.",
    closing: [
      "Claire Dubois is a hypothetical client and the commission is invented to demonstrate the method. The brand, the partnership, the event and the 2027 dates are real and documented outside this system.",
      "This case is the owner’s priority for spatial design. The research team’s feasibility preference is Arc'teryx, and the two are different judgements about different questions. HOKA’s operational uncertainties — the unpublished 2027 footprint allocation and the unpublished scope of its title rights — are stated here exactly as the research states them.",
    ],
  },
};
