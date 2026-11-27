/* ===========================================================================
   The Client Scenario Portfolio.

   Three models for how a commission is framed, and the hypothetical
   engagements built inside them.

   THE DISTINCTION THIS FILE EXISTS TO HOLD

   A scenario page mixes four kinds of statement, and collapsing any two of
   them would be a research failure dressed as a presentation:

     REAL-WORLD CONTEXT   something that actually happened or exists — the
                          Nike x Formula 1 partnership, a race on a calendar,
                          a city. Documented outside this system.
     RESEARCH CORE        a record in the Atlas, with its own evidence level.
     CLIENT INTELLIGENCE  separately sourced material for one commission. It
                          is real research, it is NOT in the frozen Core, and
                          it never silently becomes Core.
     HYPOTHETICAL         the commission, the client, the persona, the brief.
                          Invented for demonstration, labelled everywhere.

   THE ONE THAT IS EASIEST TO GET WRONG

   Nike x Formula 1 is a real partnership. The frozen Research Core holds no
   F1 records, and that absence says something about the Core's scope — it
   says nothing whatever about whether the partnership exists. A page that
   let "no Atlas evidence" read as "invented" would be making exactly the
   mirror-image error the Atlas's first standing rule was written against.
   So the two are separate marks and the scenario says which is which, per
   block.

   WHAT IS NOT HERE

   No recommendations and no formats. Where approved content has not been
   supplied, the block states that it is awaiting content. The engine is not
   run on a scenario's behalf and no format is pre-selected: a recommendation
   invented to make a page look finished would carry exactly the authority of
   a derived one.
   =========================================================================== */

export type Provenance =
  | "real-world"
  | "research-core"
  | "client-intelligence"
  | "hypothetical"
  | "framework"
  | "consultant"
  | "creative"
  | "awaiting";

export const PROVENANCE_LABEL: Record<Provenance, string> = {
  "real-world": "Real-world context",
  "research-core": "Research Core evidence",
  "client-intelligence": "Client-specific intelligence",
  hypothetical: "Hypothetical client input",
  framework: "Framework analysis",
  consultant: "Consultant interpretation",
  creative: "Creative proposal",
  awaiting: "Awaiting approved content",
};

export const PROVENANCE_MEANING: Record<Provenance, string> = {
  "real-world":
    "Documented outside this system. Real, and not a claim of the Atlas's own.",
  "research-core":
    "A record in the TLR Atlas, carrying the evidence level stated on it.",
  "client-intelligence":
    "Separately sourced for this commission. Real research, held apart from the frozen Research Core and never merged into it.",
  hypothetical:
    "Supplied as a scenario input. The client, the persona and the commission are invented for demonstration.",
  framework:
    "Derived by the approved decision framework from the stated inputs, carrying the rule that produced it.",
  consultant:
    "A judgement made by the consultant. The framework did not produce it, and it is never presented as though it had.",
  creative:
    "A proposition for a designer to build from. Not a derived output and not a finding.",
  awaiting:
    "The approved content for this block has not been supplied. Nothing has been written in its place.",
};

/* THE DISTINCTION THIS SECTION EXISTS FOR, STATED ONCE MORE

   `framework` and `consultant` are the pair that must never blur. A
   consultant-authored recommendation labelled as engine-generated would
   borrow the framework's authority for a judgement the framework never
   made — and S01-2's recommendation is consultant-led. The label comes
   from which part of the system produced the value, never from how the
   sentence reads. */

/* ---- The eight blocks, in order ------------------------------------------
   The template every scenario page follows. The client's question and the
   recommendation carry the strongest hierarchy; the rest supports them. */

export const BLOCKS = [
  { n: "01", key: "persona", title: "The Client" },
  { n: "02", key: "question", title: "The Business Question" },
  { n: "03", key: "findings", title: "What TLR Discovered" },
  { n: "04", key: "recommendation", title: "Strategic Recommendation" },
  { n: "05", key: "proposition", title: "Experience Proposition" },
  { n: "06", key: "measurement", title: "How Success Would Be Evaluated" },
] as const;

/* The technical layer, behind disclosures. Decision traces, alternatives,
   source registers and methodology are kept and reachable; they are not
   what a client-facing case opens with. */
export const SECONDARY_BLOCKS = [
  { key: "context", title: "Context and constraints" },
  { key: "trace", title: "Decision trace" },
  { key: "alternatives", title: "Alternatives considered" },
  { key: "sources", title: "Source register" },
  { key: "methodology", title: "Methodology" },
] as const;

export type SecondaryKey = (typeof SECONDARY_BLOCKS)[number]["key"];

export type BlockKey = (typeof BLOCKS)[number]["key"] | SecondaryKey;

export interface Block {
  provenance: Provenance;
  /** A short status line, where the block holds interim rather than final
   *  content. Printed above the body so a reader meets it first. */
  interim?: string;
  /** Options under exploration. Shown as a set, never resolved into one:
   *  choosing between them is the owner's to do, not this page's. */
  options?: { code: string; name: string; note?: string }[];
  /** Paragraphs. Empty where the block is awaiting content. */
  body: string[];
  /** Short labelled rows, for context and constraints. */
  rows?: { label: string; value: string; provenance?: Provenance }[];
  /** What is still needed before this block can be written. */
  needs?: string;
}

export interface Persona {
  /** Always hypothetical. The flag is not optional and is printed every
   *  time the persona appears. */
  name: string;
  role: string;
  brand: string;
  market: string | null;
  focus: string;
}

export interface ScenarioCase {
  id: string;
  model: string;
  code: string;
  title: string;
  /** The client's question, in the client's words. */
  question: string | null;
  persona: Persona;
  /** Studio inputs, where the owner has stated them. Used to offer the
   *  consultation — never to run it and print an answer here. */
  studio: Record<string, string> | null;
  /** True where the recommendation is the consultant's rather than the
   *  engine's. The page states it, and never shows a consultant-authored
   *  recommendation under a framework label. */
  recommendationIsConsultantLed: boolean;
  blocks: Partial<Record<BlockKey, Block>>;
}

export interface Model {
  id: string;
  code: string;
  pattern: string;
  subject: string;
  /** What the model demonstrates about the method. */
  premise: string;
  /** Real-world footing, stated as such. */
  realWorld: string;
  /** Atlas brand slugs this model draws evidence from, so the page can
     count records rather than assert coverage. */
  atlasBrands: { slug: string; label: string }[];
  /** The event edition this model sits on, where it has one. */
  atlasEvent: { slug: string; label: string } | null;
  personas: Persona[];
  cases: ScenarioCase[];
  /** Stated where the model is not yet developed. */
  status: string | null;
}

/* ---- S01-2 — the first developed scenario -------------------------------- */

const S01_2: ScenarioCase = {
  id: "s01-2",
  model: "model-01",
  code: "S01-2",
  title: "Nike × Formula 1 — Retail Experience Lead, Las Vegas",
  question:
    "Following the launch of the Nike × F1 partnership, how can Nike turn its Las Vegas retail presence into an experience that communicates the relationship between sport, speed and product innovation, rather than simply selling race-weekend merchandise?",
  persona: {
    name: "Daniel Okafor",
    role: "Retail Experience Lead",
    brand: "Nike",
    market: "Las Vegas",
    focus: "Formula 1 race-week retail",
  },
  studio: {
    brand: "Nike",
    act: "Formula 1 race-week retail",
    mkt: "Las Vegas",
    obj: "OBJ-PRODUCT-UNDERSTANDING",
  },
  /* THE RECOMMENDATION HERE IS CONSULTANT-LED.

     It is not an engine output and must never be labelled as one. The
     Studio can be run on these inputs — the page offers that — but what
     it returns is a separate thing from the consultant's recommendation,
     and conflating them would lend the framework's authority to a
     judgement the framework did not make. */
  recommendationIsConsultantLed: true,
  blocks: {
    persona: {
      provenance: "hypothetical",
      body: [
        "Daniel Okafor is a hypothetical client. The role, the brief and the commission are invented for demonstration; the partnership and the race week he is responding to are not.",
      ],
      rows: [
        { label: "Client", value: "Daniel Okafor", provenance: "hypothetical" },
        { label: "Role", value: "Retail Experience Lead", provenance: "hypothetical" },
        { label: "Brand", value: "Nike", provenance: "real-world" },
        { label: "Market", value: "Las Vegas", provenance: "real-world" },
        { label: "Occasion", value: "Formula 1 race week", provenance: "real-world" },
        { label: "Objective", value: "Product Understanding", provenance: "hypothetical" },
      ],
    },
    question: { provenance: "hypothetical", body: [] },

    findings: {
      provenance: "awaiting",
      body: [],
      needs:
        "The first targeted research dossier is complete and awaiting its public-safe handoff. Findings will be published here once supplied, separated into real-world context, Research Core evidence and client-specific intelligence. The frozen Research Core holds no Formula 1 records and will not be expanded to accommodate this scenario.",
    },

    /* The direction below is the research team's, arrived at by a
       consultant reading the framework — not by an executed software run.
       It carries the consultant mark everywhere it appears. */
    recommendation: {
      provenance: "consultant",
      interim:
        "Current consultant-led direction. Not an automated engine output, and not final — the approved creative strategy handoff is still outstanding.",
      body: [],
      rows: [
        { label: "Site", value: "Existing Nike Las Vegas retail location at Caesars Palace", provenance: "consultant" },
        { label: "Duration", value: "Temporary race-week experience", provenance: "consultant" },
        { label: "Primary objective", value: "Product Understanding", provenance: "consultant" },
        { label: "Configuration", value: "Conditional Proof-led", provenance: "consultant" },
        { label: "Supporting layers", value: "Participation and Culture, optional", provenance: "consultant" },
      ],
      needs:
        "The specific technical product input and the final creative concept are pending. Final case conclusions are published only after the approved public-safe handoff.",
    },

    proposition: {
      provenance: "creative",
      interim:
        "Three territories under exploration. These are not a recommendation, and none has been selected.",
      body: [],
      options: [
        { code: "A", name: "The Speed Lab" },
        { code: "B", name: "Engineered for the Human" },
        { code: "C", name: "From Track to Street" },
      ],
      needs:
        "The approved creative strategy has not been supplied. No concept is selected here and no design proposal is published.",
    },

    measurement: {
      provenance: "awaiting",
      body: [],
      needs:
        "Follows the recommendation: the measurement plan is derived from the objective and the success stage, and cannot be written before them.",
    },

    /* ---- Secondary, behind disclosures --------------------------------- */
    context: {
      provenance: "real-world",
      body: [
        "The Nike × Formula 1 partnership is real and documented outside this system. The frozen Research Core holds no Formula 1 records, which describes the Core's scope and says nothing about whether the partnership exists.",
        "Client-specific intelligence for this commission is sourced separately. It is held apart from the Core and marked as client intelligence wherever it appears — the frozen Core is not expanded to accommodate a scenario.",
      ],
      rows: [
        { label: "Partnership", value: "Nike × Formula 1", provenance: "real-world" },
        { label: "Occasion", value: "Formula 1 race week, Las Vegas", provenance: "real-world" },
        {
          label: "Records in Research Core",
          value: "None — the Core does not cover Formula 1",
          provenance: "research-core",
        },
        {
          label: "Commission",
          value: "Hypothetical, built to demonstrate the method",
          provenance: "hypothetical",
        },
      ],
    },
    trace: {
      provenance: "consultant",
      /* A documented walkthrough by the research team, not an executed
         software run. The distinction is the owner's and it is load-bearing:
         representing a read-through as an engine invocation would claim a
         provenance the output does not have. */
      interim:
        "A documented Framework assessment, read through by the research team. No software run has been executed for this scenario.",
      body: [
        "The assessment identifies three areas the Framework does not currently cover for this commission. They are recorded rather than worked around, and each one is a candidate for a future Framework decision rule.",
      ],
      rows: [
        { label: "Coverage gap", value: "Product-specific technical proof capability", provenance: "framework" },
        { label: "Coverage gap", value: "Motorsport spectator activity profiles", provenance: "framework" },
        { label: "Coverage gap", value: "Partnership and commercial rights", provenance: "framework" },
      ],
      needs:
        "The Studio can be run on these inputs at any time; what it returns is the Framework's own answer and a separate output from the consultant-led direction above.",
    },
    alternatives: {
      provenance: "awaiting",
      body: [],
      needs: "Alternatives considered are published with the approved recommendation.",
    },
    sources: {
      provenance: "awaiting",
      body: [],
      needs:
        "The source register is published with the research dossier. Each entry will carry its own class and, where it is client intelligence, will state that it is not Research Core.",
    },
    methodology: {
      provenance: "framework",
      body: [
        "Every commission follows the same five steps: understand the brief, investigate with the Atlas and client-specific intelligence, decide with the framework and the consultant's reading of it, create the experience proposition, and plan how its value would be evaluated.",
        "Where the framework does not cover a combination it says so and names the missing decision rule rather than producing an answer to fill the space.",
      ],
    },
  },
};

/* ---- The three models ----------------------------------------------------- */

export const MODELS: Model[] = [
  {
    id: "model-01",
    code: "Model 01",
    pattern: "One Partnership, Multiple Perspectives",
    subject: "Nike × Formula 1",
    premise:
      "One partnership, read from five different desks. The same real-world situation produces different briefs depending on who is asking, and the framework returns different answers because the objectives genuinely differ — not because the method is unstable.",
    realWorld:
      "The Nike × Formula 1 partnership is real. The Research Core holds no Formula 1 records, so every scenario in this model rests on separately sourced client intelligence rather than on Atlas evidence.",
    atlasBrands: [],
    atlasEvent: null,
    personas: [
      {
        name: "Global Brand Experience Director",
        role: "Global Brand Experience Director",
        brand: "Nike",
        market: null,
        focus: "What the partnership should mean as an experience, globally",
      },
      {
        name: "Daniel Okafor",
        role: "Retail Experience Lead",
        brand: "Nike",
        market: "Las Vegas",
        focus: "Race-week retail that explains the product rather than selling merchandise",
      },
      {
        name: "Fan Engagement Director",
        role: "Fan Engagement Director",
        brand: "Nike",
        market: null,
        focus: "Reaching an audience that arrives for the race, not for the brand",
      },
      {
        name: "Women's Marketing / F1 ACADEMY Experience Lead",
        role: "Women's Marketing / F1 ACADEMY Experience Lead",
        brand: "Nike",
        market: null,
        focus: "An audience the sport is actively building",
      },
      {
        name: "Regional Marketing Director",
        role: "Regional Marketing Director",
        brand: "Nike",
        market: null,
        focus: "What travels to a region and what has to be built there",
      },
    ],
    cases: [S01_2],
    status: null,
  },

  {
    id: "model-02",
    code: "Model 02",
    pattern: "One Event, Multiple Brands",
    subject: "UTMB",
    premise:
      "One race week, and the brands that build into it. The same event, the same dates and the same audience produce different experiences because the brands arrive with different objectives — which is the clearest demonstration that the format follows the objective rather than the occasion.",
    realWorld:
      "UTMB Mont-Blanc is a real event with real editions, and the Atlas holds researched records of branded spaces built around them. Those records are research; the commissions in this model are not.",
    atlasBrands: [
      { slug: "nike-running-acg", label: "Nike ACG" },
      { slug: "arcteryx", label: "Arc'teryx" },
      { slug: "hoka", label: "HOKA" },
    ],
    atlasEvent: { slug: "utmb-mont-blanc-2026", label: "UTMB Mont-Blanc 2026" },
    personas: [],
    cases: [],
    status:
      "Scenario briefs for this model have not been written. The researched records behind it are already in the Atlas and are linked below.",
  },

  {
    id: "model-03",
    code: "Model 03",
    pattern: "One Client, Multiple Opportunities",
    subject: "Arc'teryx",
    premise:
      "One brand, one director, several possible commissions. Holding the client constant and changing the opportunity is what shows that the framework is answering the question rather than describing the brand.",
    realWorld:
      "Arc'teryx is a real brand and the Atlas holds researched records of its activations. The director and the commissions are hypothetical.",
    atlasBrands: [{ slug: "arcteryx", label: "Arc'teryx" }],
    atlasEvent: null,
    personas: [
      {
        name: "Brand Experience Director",
        role: "Brand Experience Director",
        brand: "Arc'teryx",
        market: null,
        focus: "The same director across several climbing-related event opportunities",
      },
    ],
    cases: [],
    status:
      "The specific opportunities are being researched separately. The approved worked demonstration for Arc'teryx is already published under the Decision Studio and is linked below.",
  },
];

export function modelById(id: string): Model | null {
  return MODELS.find((m) => m.id === id) ?? null;
}

export function caseById(id: string): { model: Model; scenario: ScenarioCase } | null {
  for (const model of MODELS) {
    const scenario = model.cases.find((c) => c.id === id);
    if (scenario) return { model, scenario };
  }
  return null;
}

export const ALL_CASES = MODELS.flatMap((m) => m.cases);
