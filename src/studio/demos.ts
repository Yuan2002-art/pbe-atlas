import { encodeInput, type StrategyInput } from "@/strategy/engine/input";

/* ===========================================================================
   The approved demonstration briefs, in one place.

   Describe loads one into the form; Discover checks whether what finally
   arrived is still that brief. Both read this file, so the two can never
   disagree about what the approved context is.

   THE RULE THIS FILE EXISTS TO ENFORCE

   A developed consultancy case carries a consultant-authored
   recommendation. Attaching it to a context the user has since edited
   would lend an authored answer to inputs it was never written for — so
   the link to the developed case appears only where every value the brief
   set is still exactly what the brief set. One changed field and the
   Studio shows the engine's own answer alone, which is the honest result
   for a changed question.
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

const M02_QUESTION =
  "How can our brand use the race-week opportunity in Chamonix to help visitors better understand the design and function of our trail-running products?";

/* The Model 02 briefs share a question, a market, an activity and an
   objective: that is the model's point, and the three differ only in the
   brand. Technical substance stays unknown on all three, because the
   research records it as undocumented for an Alpine trail event — so the
   engine reaches the same limitation the research team documented, which
   is worth more as a demonstration than a configuration would be. */
function m02(
  id: string,
  label: string,
  sub: string,
  brand: string,
  caseHref: string,
): Demo {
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
    caseHref,
    caseLabel: `${label} — the developed consultancy case`,
  };
}

export const DEMOS: Demo[] = [

  {
    id: "s01-2",
    label: "Nike × F1",
    sub: "Race-week retail, Las Vegas",
    /* THE APPROVED v2 WORDING, not the earlier draft this card carried.
       `npm run validate` compares it against the package, so a reworded
       question upstream cannot leave a superseded one on the example
       card — the same guard the engine's framework bindings use. */
    question:
      "How can Nike's Las Vegas store help race-week visitors understand how Nike designs for the people behind Formula 1, not just sell merchandise?",
    input: {
      brand: "Nike",
      activity: "Formula 1 race-week retail",
      market: "Las Vegas",
      commitment: "onboarding",
      objective: "OBJ-PRODUCT-UNDERSTANDING",
    },
    caseHref: "/scenarios/s01-2",
    caseLabel: "Engineered for the Human — the developed consultancy case",
  },
  {
    id: "utmb",
    label: "UTMB",
    sub: "Race week, Chamonix",
    question:
      "How should a trail brand build into UTMB race week so that runners leave understanding what the product does?",
    input: {
      brand: "arcteryx",
      brandFromAtlas: true,
      activity: "Trail running",
      market: "Chamonix",
      commitment: "core",
      objective: "OBJ-TECH-CREDIBILITY",
    },
    caseHref: null,
  },
  {
    id: "arcteryx",
    label: "Arc'teryx",
    sub: "Climbing opportunities",
    question:
      "Which climbing-related opportunity should we build an experience around, and what would it have to prove?",
    input: {
      brand: "arcteryx",
      brandFromAtlas: true,
      activity: "Climbing",
      market: "Vancouver",
      commitment: "core",
      objective: "OBJ-CULTURAL-RELEVANCE",
    },
    caseHref: "/strategy/demonstration",
    caseLabel: "The approved Arc'teryx demonstration",
  },
  m02("s02-1", "Built to Drain.", "Nike ACG · private venue", "nike-running-acg", "/scenarios/s02-1"),
  m02("s02-2", "Three Layers, One Descent.", "Arc'teryx · own store", "arcteryx", "/scenarios/s02-2"),
  m02("s02-3", "Open the Race Shoe.", "HOKA · partner site", "hoka", "/scenarios/s02-3"),
];

/* ---- Groups ---------------------------------------------------------------
   Three more full-size cards would have made the first screen a list to
   scroll. One card opens into three brand choices instead, which is the
   same three briefs in a quarter of the height. */

export interface DemoGroup {
  id: string;
  label: string;
  sub: string;
  blurb: string;
}

export const DEMO_GROUPS: DemoGroup[] = [
  {
    id: "model-02",
    label: "Chamonix 2027",
    sub: "Three brands, one question",
    blurb:
      "One race week and one objective, read from three brands with different access to the event.",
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
