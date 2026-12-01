import { encodeInput, type StrategyInput } from "@/strategy/engine/input";

/* ===========================================================================
   The approved demonstration briefs, in one place.

   Describe loads one into the form; Discover checks whether what finally
   arrived is still that brief. Both read this file, so the two can never
   disagree about what the approved context is.

   ELEVEN EXAMPLES, IN THREE GROUPS

   Every developed case is reachable from the Decision Tool, and they are
   grouped the way the portfolio is: one partnership read from five desks,
   one race week read by three brands, one brand reading three
   opportunities. A group is one card that opens into its options, which
   is eleven briefs in three rows instead of eleven.

   THE RULE THIS FILE EXISTS TO ENFORCE

   A developed consultancy case carries a consultant-authored
   recommendation. Attaching it to a context the user has since edited
   would lend an authored answer to inputs it was never written for — so
   the developed case is offered only where every value the brief set is
   still exactly what the brief set. One changed field and the Studio runs
   the engine and shows its own answer, which is the honest result for a
   changed question.

   WHAT A BRIEF MAY NOT DO IS INVENT A FACT. Where the approved record
   says a value is a client input — S01-4 names no market, because the
   room is the client's to choose — the brief leaves the field unset
   rather than filling it. An unset field is not compared, so the user
   supplying it is not a departure from the brief.
   =========================================================================== */

export interface Demo {
  id: string;
  label: string;
  sub: string;
  question: string;
  input: Partial<StrategyInput>;
  /** Set where the brief is one of several offered behind one card. */
  group?: string;
  /** The developed consultancy case, where one is published. */
  caseHref: string | null;
  caseLabel?: string;
}

/* ---- Model 01 — one partnership, five desks ------------------------------
   The business questions are the approved v2 persona cards' own, which
   `npm run validate` compares against the package: a superseded question
   on an example card is the quiet version of the failure this project
   keeps catching, a page stating what the authoritative record no longer
   says. */

function nike(
  id: string,
  label: string,
  sub: string,
  question: string,
  objective: string,
  extra: Partial<StrategyInput> = {},
): Demo {
  return {
    id,
    label,
    sub,
    group: "model-01",
    question,
    input: { brand: "Nike", activity: "Formula 1", objective, ...extra },
    caseHref: `/scenarios/${id}`,
    caseLabel: `${label} — the developed consultancy case`,
  };
}

/* ---- Model 02 — one race week, three brands ------------------------------
   The three share a question, a market, an activity and an objective: that
   is the model's point, and they differ only in the brand. */

const M02_QUESTION =
  "How can our brand use the race-week opportunity in Chamonix to help visitors better understand the design and function of our trail-running products?";

function chamonix(id: string, label: string, sub: string, brand: string): Demo {
  return {
    id,
    label,
    sub,
    group: "model-02",
    question: M02_QUESTION,
    input: {
      brand,
      brandFromAtlas: true,
      activity: "Trail running",
      market: "Chamonix",
      objective: "OBJ-PRODUCT-UNDERSTANDING",
    },
    caseHref: `/scenarios/${id}`,
    caseLabel: `${label} — the developed consultancy case`,
  };
}

/* ---- Model 03 — one brand, three opportunities --------------------------- */

const M03_QUESTION =
  "How can Arc'teryx earn technical credibility with climbers by sharing what it knows about climbing equipment, conditions and preparation, in ways that fit each setting and that we have the right to offer?";

function climbing(id: string, label: string, sub: string, market: string): Demo {
  return {
    id,
    label,
    sub,
    group: "model-03",
    question: M03_QUESTION,
    input: {
      brand: "arcteryx",
      brandFromAtlas: true,
      activity: "Climbing",
      market,
      objective: "OBJ-TECH-CREDIBILITY",
    },
    caseHref: `/scenarios/${id}`,
    caseLabel: `${label} — the developed consultancy case`,
  };
}

export const DEMOS: Demo[] = [
  nike(
    "s01-1",
    "One Frame, Many Doors",
    "Global Brand Experience Director",
    "Should F1 be a permanent, temporary or no part of Nike's owned stores, and which experience layer should lead?",
    "OBJ-BRAND-EXPERIENCE",
  ),
  nike(
    "s01-2",
    "Engineered for the Human",
    "Retail Experience Lead · Las Vegas",
    "How can Nike's Las Vegas store help race-week visitors understand how Nike designs for the people behind Formula 1, not just sell merchandise?",
    "OBJ-PRODUCT-UNDERSTANDING",
    { market: "Las Vegas", commitment: "onboarding" },
  ),
  nike(
    "s01-3",
    "The Fan Commons",
    "Fan Engagement Director · Las Vegas",
    "What role should a physical Nike experience play for F1 fans around a race weekend, and how would success be judged beyond reach?",
    "OBJ-CULTURAL-RELEVANCE",
    { market: "Las Vegas" },
  ),
  /* No market: the approved record states that the market and the room are
     client inputs, so the brief names neither. */
  nike(
    "s01-4",
    "Season One",
    "Women's Marketing / F1 ACADEMY Lead",
    "How can Nike turn newer female F1 fans' interest into a recurring, in-person place in motorsport culture, where they belong, learn the sport and the people behind it, and come back through the season?",
    "OBJ-PARTICIPATION",
  ),
  nike(
    "s01-5",
    "Home Straight Austin",
    "Regional Marketing Director · Austin",
    "How should an F1-related Nike experience be localised in Austin so it serves local communities?",
    "OBJ-COMMUNITY",
    { market: "Austin" },
  ),

  chamonix("s02-1", "Built to Drain.", "Nike ACG · private venue", "nike-running-acg"),
  chamonix("s02-2", "Three Layers, One Descent.", "Arc'teryx · own store", "arcteryx"),
  chamonix("s02-3", "Open the Race Shoe.", "HOKA · partner site", "hoka"),

  climbing("m03-c1", "Wall to Rock", "LA28 Olympic climbing", "Los Angeles"),
  climbing("m03-c2", "Care & Conditions", "World Climbing Series", "Innsbruck"),
  climbing("m03-c3", "Field Notes", "Arc'teryx Climb Academy", "Squamish"),
];

/* ---- Groups ---------------------------------------------------------------
   Eleven full-size cards would have made the first screen a list to
   scroll. Three cards open into their briefs instead. */

export interface DemoGroup {
  id: string;
  label: string;
  sub: string;
  blurb: string;
}

export const DEMO_GROUPS: DemoGroup[] = [
  {
    id: "model-01",
    label: "Nike × Formula 1",
    sub: "Five desks, one partnership",
    blurb:
      "The same real partnership read from five different desks inside one brand. The briefs differ because the questions do.",
  },
  {
    id: "model-02",
    label: "Chamonix 2027",
    sub: "Three brands, one question",
    blurb:
      "One race week and one objective, read from three brands with different access to the event.",
  },
  {
    id: "model-03",
    label: "Arc'teryx · climbing",
    sub: "Three opportunities, one brand",
    blurb:
      "One brand and one question against three settings, each with a different right to be there.",
  },
];

export function demosInGroup(groupId: string): Demo[] {
  return DEMOS.filter((d) => d.group === groupId);
}

export function demoById(id: string | null): Demo | null {
  return id ? DEMOS.find((d) => d.id === id) ?? null : null;
}

/** True where every value the brief set is still exactly what it set. A
 *  field the brief left alone is not compared — the brief made no claim
 *  about it, so the user filling it in is not a departure from the brief. */
export function matchesBrief(demo: Demo, input: StrategyInput): boolean {
  return (Object.keys(demo.input) as (keyof StrategyInput)[]).every(
    (k) => input[k] === demo.input[k],
  );
}

/* The engine's empty input, so a brief only has to name what it sets. One
   copy, here, because a second one would drift. */
export const EMPTY_INPUT: StrategyInput = {
  brand: "",
  brandFromAtlas: false,
  brandRole: "",
  proofCapability: "unknown",
  culturalRole: "",
  activity: "",
  commitment: "unknown",
  market: "",
  marketNote: "",
  objective: null,
  objectiveSecondary: null,
  price: "unknown",
  paid: "unknown",
  premiumIntent: "unknown",
  conditionsOff: [],
};

/** The brief as a complete input. */
export function briefInput(demo: Demo): StrategyInput {
  return { ...EMPTY_INPUT, ...demo.input };
}

/** A link that loads the brief into the consultation, carrying the brief's
 *  identity so Discover can recognise it at the far end. */
export function briefHref(demo: Demo, stage: "refine" | "discover" = "refine"): string {
  const q = new URLSearchParams(encodeInput(briefInput(demo)));
  q.set("cq", demo.question);
  q.set("demo", demo.id);
  return `/studio/${stage}?${q.toString()}`;
}
