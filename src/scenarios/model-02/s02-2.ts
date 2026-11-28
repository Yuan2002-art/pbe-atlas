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
   S02-2 — Arc'teryx, Chamonix race week 2027. "Three Layers, One Descent."

   THE CASE WITH THE FEWEST UNKNOWN PERMISSIONS, WHICH IS NOT THE SAME AS NONE

   The venue is the brand's own store at a published address, so no event
   permission is needed for what happens inside it. That removes the access
   question; it does not remove every permission. Whether the organiser's
   ambush rules — written for exhibitors — reach a nearby store is unknown,
   so they are followed conservatively rather than reasoned away.

   This is the research team's feasibility preference for owner-led spatial
   design. The owner's portfolio priority is HOKA, and the two decisions are
   kept apart: see `shared.ts`.
   =========================================================================== */

const CLIENT: Item = {
  id: "M02-052",
  cls: "hypothetical client input",
  kind: "hypothetical input",
  text: "Tom Reyes — Brand Experience Director, Arc'teryx (fictional persona)",
};

const CONTEXT_COPY: Item = {
  id: "M02-057",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Arc'teryx runs a store on Rue du Docteur Paccard, Chamonix. The 2027 race week runs 22–28 August. No official partner relationship was found in the sources reviewed.",
};

const CONTEXT_ITEMS: Item[] = [
  {
    id: "M02-053",
    cls: "research",
    kind: "sourced observation",
    text: "Arc'teryx Chamonix store, 265 Rue du Docteur Paccard.",
    sources: ["TLR-SRC-019"],
  },
  {
    id: "M02-054",
    cls: "research",
    kind: "sourced observation",
    text: "2027 edition: 22–28 August, adapted schedule (factual reference only).",
    sources: ["TLR-SRC-027"],
  },
  {
    id: "M02-055",
    cls: "research",
    kind: "sourced observation",
    text:
      "Arc'teryx does not appear on the organiser’s partners page, Village page, 2026 animation programme or 2026 exhibitor guide. This is not evidence that no agreement exists.",
    sources: ["TLR-SRC-014", "TLR-SRC-015", "TLR-SRC-017", "TLR-SRC-016"],
  },
  {
    id: "M02-056",
    cls: "hypothetical client input",
    kind: "hypothetical input",
    text: "The commission, the persona and the choice of the 2027 edition are hypothetical.",
  },
];

const INSIGHT_1: Item = {
  id: "M02-058",
  cls: "research",
  kind: "sourced observation",
  text:
    "Arc'teryx says its Chamonix store regularly hosts clinics, guest talks and run clubs.",
  sources: ["TLR-SRC-019"],
};

const INSIGHT_2: Item = {
  id: "M02-059",
  cls: "research",
  kind: "sourced observation",
  text:
    "A retailer co-host announced a 2026 race-week store programme with an aid station, Strava challenges and a limited Sylan 2 edition.",
  sources: ["TLR-SRC-021"],
  note:
    "Whether the organiser consented to the event name used in that programme is unknown.",
};

const INSIGHT_3: Item = {
  id: "M02-060",
  cls: "research",
  kind: "sourced observation",
  text:
    "Arc'teryx describes the Sylan 2’s three-layer midsole, a carbon plate for stability and spaced lugs that shed mud. August 2027 availability is unknown.",
  sources: ["TLR-SRC-029", "TLR-SRC-030"],
};

const RECOMMENDATION: Item = {
  id: "M02-061",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Make the store a build-up table: visitors assemble the Sylan 2’s three midsole layers, compare lug spacing in mud, and leave knowing why each part is there.",
};

const WHY: Item = {
  id: "M02-063",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Own premises need no event permission and clinics are documented, so access risk is lowest. The design story is published in detail, so understanding can be checked against the brand’s own words.",
};

const CONDITION: Item = {
  id: "M02-077",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Conditions: Arc'teryx confirms the 2027 shoe and supplies samples. No event names, marks or implied partnership. Store layout is a planning assumption.",
};

const PRODUCT_INPUT: Item = {
  id: "M02-078",
  cls: "hypothetical client input",
  kind: "hypothetical input",
  text:
    "The client confirms which shoe is on sale in August 2027 and supplies samples and approved function wording.",
};

const CONCEPT: Item = {
  id: "M02-064",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Build-Up Table: a workshop counter where the shoe is rebuilt layer by layer beside a mud tray, with alpine, not event, graphics.",
};

const JOURNEY_NOTE: Item = {
  id: "M02-072",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Conceptual sequence, not a store plan · Store layout and sizes are hypothetical; the real plan is not sourced",
};

const KPI: Item = {
  id: "M02-073",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Immediate comprehension: share of visitors who correctly match a shoe part to its brand-stated function, versus unexposed visitors at the same location. Status: planned, not yet measurable.",
};

const SUPPORTING: Item = {
  id: "M02-074",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text: "Supporting: sessions run as scheduled; share completing all matches.",
};

const RECALL: Item = {
  id: "M02-075",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text: "Optional: 7–14-day opt-in recall question.",
};

const NOT_SUCCESS: Item = {
  id: "M02-076",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "Footfall, dwell time, number of displays, staff hours, satisfaction, social reach and sales are not success measures.",
};

const INTERPRETATION: Item[] = [
  {
    id: "S02-2 · B4",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "The store removes most permission risk. It is the only case where the venue is documented and controlled by the client.",
  },
  {
    id: "S02-2 · B4",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "The published design story maps to a hands-on sequence: three named layers, a stated purpose for the plate (stability), and a stated reason for the lug spacing (mud).",
    basis: ["TLR-SRC-029", "TLR-SRC-030"],
  },
  {
    id: "S02-2 · B4",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "The documented clinic and run-club practice matches K5’s “event (clinic)” output, so this case fits the documented format most closely.",
    basis: ["TLR-SRC-019"],
  },
  {
    id: "S02-2 · B4",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "Overlap flag: the approved Final Demonstration already uses Arc'teryx × trail. This case changes the market (Chamonix) and the objective (Understood), but the brand overlap remains, and the Model 03 work may also feature Arc'teryx.",
  },
];

const RIGHTS: Item[] = [
  {
    id: "M02-079",
    cls: "research",
    kind: "sourced observation",
    text:
      "Partnership status: no official partner relationship found in the reviewed organiser sources (partners page, Village page, 2026 animation programme, 2026 exhibitor guide). Whether any agreement exists is unknown.",
    sources: ["TLR-SRC-014", "TLR-SRC-015", "TLR-SRC-017", "TLR-SRC-016"],
  },
  {
    id: "M02-080",
    cls: "research",
    kind: "sourced observation",
    text:
      "Previous access: a brand-owned store in Chamonix, with clinics, talks and run clubs; Echoes announced for “later this summer”; a co-host announced a 24–30 August 2026 store programme. Whether the organiser consented to the event name in that programme is unknown.",
    sources: ["TLR-SRC-019", "TLR-SRC-020", "TLR-SRC-021"],
  },
  {
    id: "M02-081",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "Future permissions: no event permission is needed or assumed for activity inside the brand’s own store. No Village, course, aid-station or perimeter permission is assumed.",
  },
  {
    id: "M02-082",
    cls: "consultant proposal",
    kind: "consultant interpretation",
    text:
      "Unknown rights: whether the organiser’s ambush rules (written for exhibitors) apply to a nearby store is unknown, so they are followed conservatively — no event names, logos or hashtags, and no implied partnership.",
    basis: ["TLR-SRC-016"],
  },
  {
    id: "M02-083",
    cls: "hypothetical client input",
    kind: "hypothetical input",
    text:
      "Fictional client assumptions: the client runs the experience inside its Chamonix store during race week, with generic alpine theming only.",
  },
  {
    id: "M02-084",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Activation branding: no event names, logos, hashtags or sponsor marks; no implied partnership; generic alpine themes. Event names appear only as factual research references.",
  },
];

export const S02_2: DevelopedCase = {
  id: "s02-2",
  code: "S02-2",
  series: M02.series,
  model: `${M02.code} · ${M02.pattern}`,
  modelHref: M02.href,
  demoId: "s02-2",

  /* ---- Phase 2 -----------------------------------------------------------
     The commission, quoted from the statements Layer B already carries. The
     question and the objective are the shared ones: that is the model's
     control, and a per-case copy of either would be a place for them to
     drift apart. */
  frame: { client: CLIENT, question: SHARED_QUESTION, objective: SHARED_OBJECTIVE },

  brandIdentity: {
    status: "awaiting",
    needs:
      "The approved brand-identity handoff for Arc'teryx. The case carries the store, the product story and the access position; how the brand's identity should be expressed inside its own store is a separate judgement, and no approved content supplies it.",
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
      "Sequence adjacency is derived from the approved journey. No further relation is stated: the store layout is a planning assumption and the plan is unknown, so nothing else is read.",
  },

  hero: {
    slot: { src: null },
    waiting: "Hero image to come",
    note: "conceptual (labelled) · no event marks",
  },
  kicker: {
    id: "M02-049",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text: "Arc'teryx — Chamonix race week 2027",
  },
  title: {
    id: "M02-048",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text: "Three Layers, One Descent.",
  },
  subtitle: {
    id: "M02-050",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text: "An in-store experience that explains how one trail shoe is built.",
  },
  disclosure: {
    id: "M02-051",
    cls: "consultant proposal",
    kind: "consultant proposal",
    text:
      "Hypothetical project. Fictional client, not an Arc'teryx commission. Facts are cited to public sources. No event names or marks in activation branding.",
  },

  opportunity: {
    label: "The opportunity",
    lead: "A room the brand already controls, and a shoe it has already explained.",
    insights: [
      { head: "Store", sub: "Clinics, talks, run clubs", item: INSIGHT_1 },
      { head: "2026", sub: "Co-hosted race-week programme", item: INSIGHT_2 },
      { head: "Sylan 2", sub: "Three-layer midsole", item: INSIGHT_3 },
    ],
  },

  recommendation: {
    item: RECOMMENDATION,
    head: "Make the store a build-up table.",
    rest:
      "Visitors assemble the Sylan 2’s three midsole layers, compare lug spacing in mud, and leave knowing why each part is there.",
    tag: "Consultant-led proposal · selected over two alternatives by consultant judgement",
  },
  why: WHY,
  condition: CONDITION,

  concept: {
    label: "The experience concept",
    item: CONCEPT,
    caption:
      "Conceptual only. The store’s layout and dimensions are planning assumptions — the real plan is not sourced.",
    slots: [
      {
        id: "s02-2-midsole",
        name: "Exploded midsole assembly",
        note: "Three named layers, stacked in order.",
        slot: { src: null },
      },
      {
        id: "s02-2-lugs",
        name: "Lug-spacing interaction",
        note: "Spaced and close lugs compared in a mud tray.",
        slot: { src: null },
      },
    ],
  },

  journey: {
    label: "The experience",
    nodes: [
      {
        n: "01",
        name: "Doorway",
        detail: "What keeps a fast shoe stable on rough ground?",
        id: "M02-066",
      },
      {
        n: "02",
        name: "Build-up table",
        detail: "Stack foam, plate and carrier in order.",
        id: "M02-067",
        accent: true,
      },
      {
        n: "03",
        name: "Mud tray",
        detail: "Compare spaced and close lugs.",
        id: "M02-068",
      },
      {
        n: "04",
        name: "Clinic",
        detail: "Optional short fitting clinic in store.",
        id: "M02-069",
        optional: true,
        rejoinsAt: "05",
      },
      { n: "05", name: "Exit check", detail: "One opt-in question.", id: "M02-070" },
      { n: "06", name: "Store floor", detail: "Range on sale as normal.", id: "M02-071" },
    ],
    note: JOURNEY_NOTE,
    slots: [
      {
        id: "s02-2-journey",
        name: "Journey diagram",
        note: "Conceptual sequence, not a store plan.",
        slot: { src: null },
      },
      {
        id: "s02-2-store",
        name: "Store-based experience concept",
        note: "The real store plan is not sourced and is not used.",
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
              "Core documents informational / clinic-type proof; operable trail proof is undocumented. Unknown for an Alpine event → Proof not primary",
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
              "permanent brand-owned store (Core: store opened 2025)",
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
              "A. Build-Up Table in store",
              "Assemble the three layers; compare lug spacing on a mud tray",
              "direct; checkable at exit",
              "layer and lug samples from the client",
              "recommended",
            ],
            [
              "B. Challenge programme",
              "Strava-style challenges from the store (2026 co-host precedent)",
              "weak; participation, not comprehension",
              "measures effort, not understanding",
              "not selected",
            ],
            [
              "C. Route-side aid station",
              "Brand presence along the course",
              "weak",
              "non-partner; ambush rules; permissions unknown",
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
              "Doorway",
              "Pose one question",
              "Window or entrance graphic, alpine theme only",
              "planning assumption",
            ],
            [
              "Build-up table",
              "Stack drop-in, plate, carrier",
              "Exploded-layer samples (client supply), 1–2 hosts",
              "planning assumption",
            ],
            [
              "Mud tray",
              "Compare spaced vs close lugs",
              "Washable tray; current and predecessor outsole samples (client supply)",
              "planning assumption",
            ],
            [
              "Clinic (optional)",
              "Short fitting clinic",
              "Uses the existing clinic format",
              "conditional",
            ],
            ["Exit check", "One opt-in question", "QR at till or exit", "consultant proposal"],
          ],
        },
        note:
          "Store size and layout are not sourced. Everything sits inside the store; no street, route or Village use.",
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
              "Hands stacking midsole layers on a workshop counter; alpine setting, no event marks [M02-085]",
          },
          {
            label: "V2 · documentary if licensed; otherwise illustrative",
            value: "Arc'teryx Chamonix store frontage [M02-086]",
          },
          { label: "D1 · proposed", value: "Journey diagram [M02-087]" },
          { label: "D2 · proposed", value: "Three-layer build-up diagram [M02-088]" },
        ],
      },
    ],
    sourcesTitle: "Source appendix",
    sourcesIntro:
      "The S02-2 register only. Records shared with the UTMB research pass are referenced here, not copied, and no snippet-only, paid or restricted source is used.",
    sources: sourcesFor([
      "TLR-SRC-019",
      "TLR-SRC-020",
      "TLR-SRC-021",
      "TLR-SRC-027",
      "TLR-SRC-014",
      "TLR-SRC-015",
      "TLR-SRC-017",
      "TLR-SRC-016",
      "TLR-SRC-029",
      "TLR-SRC-030",
    ]),
    provenance: [
      {
        label: "Handoff",
        value: "Model 02 one-page handoff, 27 November 2026 — 132 items, 21 source records",
      },
      {
        label: "Case record",
        value: "S02-2 Arc'teryx, Layer A and Layer B, 27 November 2026",
      },
    ],
    provenanceNote:
      "A minor owner-decision delta is expected from the research team. This page is the base package; the delta will be applied on top of it and every item carries the id it will be matched against.",
    closing: [
      "Tom Reyes is a hypothetical client and the commission is invented to demonstrate the method. The brand, the store, the event and the 2027 dates are real and documented outside this system.",
      "Brand-controlled premises reduce dependence on event access rights. They do not establish exemption from all permissions, and the page says which questions remain open rather than treating the store as a clearance.",
    ],
  },
};
