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
  | "awaiting";

export const PROVENANCE_LABEL: Record<Provenance, string> = {
  "real-world": "Real-world context",
  "research-core": "Research Core",
  "client-intelligence": "Client intelligence",
  hypothetical: "Hypothetical",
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
    "Invented for demonstration. The client, the persona and the commission are not real.",
  awaiting:
    "The approved content for this block has not been supplied. Nothing has been written in its place.",
};

/* ---- The eight blocks, in order ------------------------------------------
   The template every scenario page follows. The client's question and the
   recommendation carry the strongest hierarchy; the rest supports them. */

export const BLOCKS = [
  { n: "01", key: "persona", title: "Client Persona" },
  { n: "02", key: "question", title: "Business Question" },
  { n: "03", key: "context", title: "Context and Constraints" },
  { n: "04", key: "intelligence", title: "Research Intelligence" },
  { n: "05", key: "engine", title: "Engine Analysis" },
  { n: "06", key: "recommendation", title: "Consultant Recommendation" },
  { n: "07", key: "proposition", title: "Experience Proposition" },
  { n: "08", key: "measurement", title: "Measurement" },
] as const;

export type BlockKey = (typeof BLOCKS)[number]["key"];

export interface Block {
  provenance: Provenance;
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
  blocks: {
    persona: {
      provenance: "hypothetical",
      body: [
        "Daniel Okafor is a hypothetical client. The role, the brief and the commission are invented for demonstration; the partnership and the race week he is responding to are not.",
      ],
      rows: [
        { label: "Role", value: "Retail Experience Lead", provenance: "hypothetical" },
        { label: "Brand", value: "Nike", provenance: "real-world" },
        { label: "Market", value: "Las Vegas", provenance: "real-world" },
        { label: "Objective", value: "Product Understanding", provenance: "hypothetical" },
      ],
    },
    question: {
      provenance: "hypothetical",
      body: [],
    },
    context: {
      provenance: "real-world",
      body: [
        "The Nike × Formula 1 partnership is real and documented outside this system. The frozen Research Core holds no Formula 1 records, which describes the Core's scope and says nothing about whether the partnership exists.",
        "Client-specific intelligence for this commission is being sourced separately. It will be held apart from the Core and marked as client intelligence wherever it appears — the frozen Core is not expanded to accommodate a scenario.",
      ],
      rows: [
        {
          label: "Partnership",
          value: "Nike × Formula 1",
          provenance: "real-world",
        },
        {
          label: "Occasion",
          value: "Formula 1 race week, Las Vegas",
          provenance: "real-world",
        },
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
    intelligence: {
      provenance: "awaiting",
      body: [],
      needs:
        "Separately sourced client intelligence for Formula 1 race-week retail in Las Vegas. It will carry its own sources and will not be merged into the frozen Research Core.",
    },
    engine: {
      provenance: "awaiting",
      body: [],
      needs:
        "The consultation has not been run for this scenario. The inputs above can be opened in the Studio, where the framework derives the configuration and the format with the rule shown for each step. No format has been selected here, and none will be until the consultation is run.",
    },
    recommendation: {
      provenance: "awaiting",
      body: [],
      needs: "The approved strategic recommendation has not been supplied.",
    },
    proposition: {
      provenance: "awaiting",
      body: [],
      needs: "The approved creative brief has not been supplied.",
    },
    measurement: {
      provenance: "awaiting",
      body: [],
      needs:
        "Follows the recommendation: the measurement plan is derived from the objective and the success stage, and cannot be written before them.",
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
