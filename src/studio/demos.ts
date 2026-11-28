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
  /** The developed consultancy case, where one is published. */
  caseHref: string | null;
  caseLabel?: string;
}

export const DEMOS: Demo[] = [
  {
    id: "s01-2",
    label: "Nike × F1",
    sub: "Race-week retail, Las Vegas",
    question:
      "Following the launch of the Nike × F1 partnership, how can Nike turn its Las Vegas retail presence into an experience that communicates the relationship between sport, speed and product innovation, rather than simply selling race-weekend merchandise?",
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
];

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
