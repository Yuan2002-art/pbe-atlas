import type { DevelopedCase, Item } from "@/scenarios/case-types";

import { sourcesFor } from "@/scenarios/model-02/sources";
import {
  CONDITIONAL_RECOMMENDATION,
  EDITION,
  EDITION_CHOICE,
  LIMITATION,
  LIMITATION_DETAIL,
  M02,
  OPERATIONAL_CONSTRAINT,
  SHARED_OBJECTIVE,
  SHARED_QUESTION,
} from "@/scenarios/model-02/shared";

/* ===========================================================================
   S02-1 — Nike ACG, Chamonix race week 2027. "Built to Drain."

   THE CASE WITH THE MOST CONDITIONS, AND THE PAGE SAYS SO

   No partner relationship was found, the venue has to be secured, the
   product for August 2027 is unnamed, and the brand's own two pages
   disagree about the plate. None of that is softened here: the proposal is
   conditional on all of it, and the conditions are on Layer A rather than
   filed where a reader would have to go looking.

   AN ABSENCE IN THE SOURCES IS NOT AN ABSENCE IN THE WORLD

   "No official partner relationship was found" is a statement about the
   organiser pages reviewed. The handoff is explicit that it is not evidence
   that no agreement exists, and that sentence travels with the claim.

   NO EVENT NAMES IN THE ACTIVATION

   The event is named on this page as a factual research reference. A
   non-partner activation would carry no event names, logos, hashtags or
   sponsor marks, and the branding rule is recorded rather than assumed.
   =========================================================================== */

const CLIENT: Item = {
  id: "M02-010",
  cls: "hypothetical client input",
  kind: "hypothetical input",
  text: "Lena Hart — Brand Experience Director, Nike ACG (fictional persona)",
};

const CONTEXT_COPY: Item = {
  id: "M02-015",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Nike reports an ACG vertical kilometre above Chamonix in August 2026. The 2027 race week runs 22–28 August. No official partner relationship was found. Lena needs a plan without event permissions.",
};

const CONTEXT_ITEMS: Item[] = [
  {
    id: "M02-011",
    cls: "research",
    kind: "sourced observation",
    text:
      "Nike reports “eighty runners took on the first ever ACG G.O.A.T. 1000 above Chamonix” (race report, 27 August 2026).",
    sources: ["TLR-SRC-026"],
  },
  {
    id: "M02-012",
    cls: "research",
    kind: "sourced observation",
    text: "2027 edition: 22–28 August, adapted schedule (factual reference only).",
    sources: ["TLR-SRC-027"],
  },
  {
    id: "M02-013",
    cls: "research",
    kind: "sourced observation",
    text:
      "Nike and ACG do not appear on the organiser’s partners page, Village page or 2026 animation programme. A “NIKE VISION” exhibitor entry has an unknown relationship. This is not evidence that no agreement exists.",
    sources: ["TLR-SRC-014", "TLR-SRC-015", "TLR-SRC-017", "TLR-SRC-016"],
  },
  {
    id: "M02-014",
    cls: "hypothetical client input",
    kind: "hypothetical input",
    text: "The commission, the persona and the choice of the 2027 edition are hypothetical.",
  },
];

const INSIGHT_1: Item = {
  id: "M02-016",
  cls: "research",
  kind: "sourced observation",
  text: "Nike reports eighty runners in the first ACG G.O.A.T. 1000 above Chamonix.",
  sources: ["TLR-SRC-026"],
};

const INSIGHT_2: Item = {
  id: "M02-017",
  cls: "research",
  kind: "sourced observation",
  text:
    "Nike says the ACG Ultrafly Trail upper is made for water drainage. August 2027 availability is unknown; Picklejus is announced for late 2027.",
  sources: ["TLR-SRC-031", "TLR-SRC-032", "TLR-SRC-023"],
};

const INSIGHT_3: Item = {
  id: "M02-018",
  cls: "research",
  kind: "sourced observation",
  text:
    "ACG Bukchon Maru, a Nike Korea pop-up with no race link, includes a Gear Up Table.",
  sources: ["Atlas case: ACG Bukchon Maru"],
  note:
    "Non-event context only. It is not evidence of Chamonix capability, and the Nike Korea pop-up is not merged with NIKE, Inc.’s own records.",
};

const RECOMMENDATION: Item = {
  id: "M02-019",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Run a small, temporary drainage workshop in a private town venue: visitors pour water through the upper, flex the sole over a root, and see why each part exists.",
};

const WHY: Item = {
  id: "M02-021",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Nike’s design story centres on drainage and terrain, which visitors can test by hand. A private venue avoids relying on undocumented event access.",
};

const CONDITION: Item = {
  id: "M02-035",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Conditions: Nike names the ACG shoe on sale in August 2027 and supplies samples, or a hypothetical product brief applies. A private venue is secured. No event marks, route-side or athlete-zone placement.",
};

const PRODUCT_INPUT: Item = {
  id: "M02-036",
  cls: "hypothetical client input",
  kind: "hypothetical input",
  text:
    "The client confirms which shoe is on sale in August 2027 and supplies samples and approved function wording. If no ACG shoe can be named, a labelled hypothetical product brief (one shoe, two design-to-function pairs) applies; Picklejus is not used.",
};

const CONCEPT: Item = {
  id: "M02-022",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Drainage Workshop: a wet bench with clear troughs, uppers clamped above them, and a log for flexing the sole.",
};

const JOURNEY_NOTE: Item = {
  id: "M02-030",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Conceptual sequence, not a site plan · Venue, size and location are hypothetical client inputs",
};

const KPI: Item = {
  id: "M02-031",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Immediate comprehension: share of visitors who correctly match a shoe part to its brand-stated function, versus unexposed visitors at the same location. Status: planned, not yet measurable.",
};

const SUPPORTING: Item = {
  id: "M02-032",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text: "Supporting: sessions run as scheduled; share completing all matches.",
};

const RECALL: Item = {
  id: "M02-033",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text: "Optional: 7–14-day opt-in recall question.",
};

const NOT_SUCCESS: Item = {
  id: "M02-034",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Footfall, dwell time, number of displays, staff hours, satisfaction, social reach and sales are not success measures.",
};

const INTERPRETATION: Item[] = [
  {
    id: "S02-1 · B4",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "ACG has the clearest brand-stated design rationale for weather and terrain (drainage, zoned outsole, flexing plate), which suits a hands-on demonstration.",
    basis: ["TLR-SRC-031", "TLR-SRC-032"],
  },
  {
    id: "S02-1 · B4",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "It also carries the most conditions: no documented venue, no partner relationship found, product availability unknown, and Picklejus not available for the edition.",
  },
  {
    id: "S02-1 · B4",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "The design page describes a split plate, while the UK product page says “full-length carbon plate”. The model generation is unresolved, so the proposal uses only the drainage and flex claims and not the plate architecture.",
    basis: ["TLR-SRC-031", "TLR-SRC-032"],
  },
  {
    id: "S02-1 · B4",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "Entity scope: the internal Core “nike” records are not linked to the Atlas brand “nike-running-acg”, and Core has no ACG slug, so Core evidence is not treated as ACG evidence.",
  },
];

const RIGHTS: Item[] = [
  {
    id: "M02-037",
    cls: "research",
    kind: "sourced observation",
    text:
      "Partnership status: no official partner relationship found for Nike or ACG in the reviewed organiser sources. The “NIKE VISION” exhibitor entry (position 48) has an unknown relationship to Nike ACG. Whether any agreement exists is unknown.",
    sources: ["TLR-SRC-014", "TLR-SRC-015", "TLR-SRC-017", "TLR-SRC-016"],
  },
  {
    id: "M02-038",
    cls: "research",
    kind: "sourced observation",
    text:
      "Previous access: brand-reported 2026 activity — the ACG G.O.A.T. 1000 above Chamonix (Nike UK); an industry-affiliated agency reports five ACG activations “during the 2026 UTMB”, with organiser approval unknown; a Zurich retailer reports a UTMB 2026 trip with Nike ACG.",
    sources: ["TLR-SRC-026", "TLR-SRC-024", "TLR-SRC-025"],
  },
  {
    id: "M02-039",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "Future permissions: prior activity is not a future permission. No 2027 Village, course, refreshment-station or perimeter permission is assumed.",
  },
  {
    id: "M02-040",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "Unknown rights: terrain and municipal permits for a 2027 repeat of the vertical kilometre are unknown. Entity scopes are kept separate: NIKE, Inc. (newsroom, nike.com) and the Nike Korea ACG pop-up are not merged.",
  },
  {
    id: "M02-041",
    cls: "hypothetical client input",
    kind: "hypothetical input",
    text:
      "Fictional client assumptions: the client secures a private, non-event-branded venue in Chamonix town for race week and supplies the product.",
  },
  {
    id: "M02-042",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Activation branding: no event names, logos, hashtags or sponsor marks; no implied partnership; generic alpine themes. Event names appear only as factual research references.",
  },
];

export const S02_1: DevelopedCase = {
  id: "s02-1",
  code: "S02-1",
  series: M02.series,
  model: `${M02.code} · ${M02.pattern}`,
  modelHref: M02.href,
  demoId: "s02-1",

  /* ---- Phase 2 -----------------------------------------------------------
     The commission, quoted from the statements Layer B already carries. The
     question and the objective are the shared ones: that is the model's
     control, and a per-case copy of either would be a place for them to
     drift apart. */
  frame: { client: CLIENT, question: SHARED_QUESTION, objective: SHARED_OBJECTIVE },

  brandIdentity: {
    status: "awaiting",
    needs:
      "The approved brand-identity handoff for Nike ACG. The case carries what ACG publishes about the shoe; how the ACG line's own identity should be expressed in a space is a separate judgement, and no approved content supplies it.",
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
      "Sequence adjacency is derived from the approved journey. No further relation is stated: the venue is a hypothetical private town venue, so there is no plan, no footprint and nothing to read adjacency from beyond the sequence itself.",
  },

  hero: {
    slot: { src: null },
    waiting: "Hero image to come",
    note: "conceptual (labelled) · no event marks",
  },
  kicker: {
    id: "M02-007",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text: "Nike ACG — Chamonix race week 2027",
  },
  title: {
    id: "M02-006",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text: "Built to Drain.",
  },
  subtitle: {
    id: "M02-008",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "A temporary town workshop on how one ACG trail shoe handles water and terrain.",
  },
  disclosure: {
    id: "M02-009",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Hypothetical project. Fictional client, not a Nike commission. Facts are cited to public sources. No event names or marks in activation branding.",
  },

  opportunity: {
    label: "The opportunity",
    lead: "A design story you can test by hand.",
    insights: [
      { head: "2026", sub: "Brand-run vertical kilometre", item: INSIGHT_1 },
      { head: "Ultrafly", sub: "Drainage upper", item: INSIGHT_2 },
      { head: "Seoul", sub: "Gear Up Table, no race link", item: INSIGHT_3 },
    ],
  },

  recommendation: {
    item: RECOMMENDATION,
    head: "Run a small, temporary drainage workshop in a private town venue.",
    rest:
      "Visitors pour water through the upper, flex the sole over a root, and see why each part exists.",
    tag: "Consultant-led proposal · selected over two alternatives by consultant judgement",
  },
  why: WHY,
  condition: CONDITION,

  concept: {
    label: "The experience concept",
    item: CONCEPT,
    caption:
      "Conceptual only. The venue, its size and its location are hypothetical client inputs, and no actual site is used.",
    slots: [
      {
        id: "s02-1-drainage",
        name: "Water-drainage interaction",
        note: "Water poured through the upper over a clear trough.",
        slot: { src: null },
      },
      {
        id: "s02-1-flex",
        name: "Sole-flex interaction",
        note: "The sole flexed over a fixed log section.",
        slot: { src: null },
      },
    ],
  },

  journey: {
    label: "The experience",
    nodes: [
      {
        n: "01",
        name: "Street front",
        detail: "What does water do to a shoe?",
        id: "M02-024",
      },
      {
        n: "02",
        name: "Wet bench",
        detail: "Pour water through the upper.",
        id: "M02-025",
        accent: true,
      },
      { n: "03", name: "Root log", detail: "Flex the sole over a root.", id: "M02-026" },
      {
        n: "04",
        name: "Gear-up",
        detail: "Optional host-led fitting.",
        id: "M02-027",
        optional: true,
        rejoinsAt: "05",
      },
      { n: "05", name: "Exit check", detail: "One opt-in question.", id: "M02-028" },
      { n: "06", name: "Onward", detail: "Where the shoe is sold.", id: "M02-029" },
    ],
    note: JOURNEY_NOTE,
    slots: [
      {
        id: "s02-1-journey",
        name: "Journey diagram",
        note: "Conceptual sequence, not a site plan.",
        slot: { src: null },
      },
      {
        id: "s02-1-venue",
        name: "Temporary venue concept",
        note: "A private town venue. No actual site is used and none is assumed.",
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
              "Core (scope “nike”, not ACG-linked) documents an operable trail-proof zone for Beijing only; nothing for an Alpine event → Proof not primary",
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
              "temporary private venue (hypothetical); location unknown",
              "N8",
            ],
          ],
        },
      },
      { title: "Consultant interpretation", items: INTERPRETATION },
      {
        title: "Alternatives considered",
        table: {
          head: ["Option", "What it is", "Fit with Understood", "Main constraint", "Decision"],
          rows: [
            [
              "A. Drainage Workshop, private venue",
              "Water and flex demonstration with one shoe",
              "direct; checkable at exit",
              "venue and product to be secured by the client",
              "recommended (conditional)",
            ],
            [
              "B. Repeat the vertical kilometre",
              "Brand-run challenge above Chamonix",
              "weak; participation",
              "terrain permits unknown; risk of confusion with the event",
              "not selected",
            ],
            [
              "C. Bukchon-style pop-up",
              "Months-long cultural and community space",
              "weak for race week",
              "different logic (community programming); timescale",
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
              "Street front",
              "Pose one question",
              "Brand-only graphics; no event marks",
              "hypothetical venue",
            ],
            [
              "Wet bench",
              "Pour water through an upper",
              "Water supply and drainage; floor protection",
              "planning assumption",
            ],
            [
              "Root log",
              "Flex the sole",
              "Fixed log section; tethered samples",
              "planning assumption",
            ],
            [
              "Gear-up (optional)",
              "Fitting with a host",
              "Only if product stock is confirmed",
              "conditional",
            ],
            ["Exit check", "One opt-in question", "QR at exit", "consultant proposal"],
          ],
        },
        note:
          "No route-side, Village, athlete-zone or perimeter placement. The venue must not be positioned to create confusion with the event (organiser guidance, TLR-SRC-016).",
      },
      {
        title: "Measurement design",
        items: [KPI, SUPPORTING, RECALL, NOT_SUCCESS],
        note:
          "Comparison group: visitors at the same location who did not enter the experience, asked the same question. The question wording must use only brand-approved function statements. An exposed-versus-unexposed comparison is not causal evidence. If the client does not confirm a product and samples, a reduced version runs and no Product Understanding result is reported.",
      },
      {
        title: "Approval conditions, rights and access",
        items: [CONDITION, PRODUCT_INPUT, ...RIGHTS, OPERATIONAL_CONSTRAINT],
        note:
          "Academic reference versus public branding: this page names the event only as a factual research reference. A non-partner activation would carry no event names, logos, hashtags or sponsor marks, would not imply partnership, and would use generic alpine themes (organiser guidance for non-partners, TLR-SRC-016).",
      },
      {
        title: "Visual and diagram specifications (4)",
        intro:
          "The slots on this page stay reserved until the owner supplies the files. Each specification says what the asset must be and what it must not imply.",
        list: [
          {
            label: "V1 · illustrative",
            value:
              "Water running through a trail-shoe upper over a clear trough; no event marks [M02-043]",
          },
          {
            label: "V2 · documentary (licensed) or illustrative",
            value:
              "Chamonix street atmosphere without sponsor or event marks (optional) [M02-044]",
          },
          { label: "D1 · proposed", value: "Journey diagram [M02-045]" },
          {
            label: "D2 · proposed",
            value: "Drainage and flex interaction diagram [M02-046]",
          },
        ],
      },
    ],
    sourcesTitle: "Source appendix",
    sourcesIntro:
      "The S02-1 register only. Records shared with the UTMB research pass are referenced here, not copied, and no snippet-only, paid or restricted source is used.",
    sources: sourcesFor([
      "TLR-SRC-026",
      "TLR-SRC-027",
      "TLR-SRC-014",
      "TLR-SRC-015",
      "TLR-SRC-017",
      "TLR-SRC-016",
      "TLR-SRC-031",
      "TLR-SRC-032",
      "TLR-SRC-023",
      "TLR-SRC-024",
      "TLR-SRC-025",
      "Atlas case: ACG Bukchon Maru",
    ]),
    provenance: [
      {
        label: "Handoff",
        value: "Model 02 one-page handoff, 27 November 2026 — 132 items, 21 source records",
      },
      {
        label: "Case record",
        value: "S02-1 Nike ACG, Layer A and Layer B, 27 November 2026",
      },
    ],
    provenanceNote:
      "A minor owner-decision delta is expected from the research team. This page is the base package; the delta will be applied on top of it and every item carries the id it will be matched against.",
    closing: [
      "Lena Hart is a hypothetical client and the commission is invented to demonstrate the method. The brand, the event and the 2027 dates are real and documented outside this system.",
      "Historical facts and future planning assumptions are kept apart throughout. Product availability in August 2027 is unknown for this shoe, and nothing on this page assumes it.",
    ],
  },
};
