import { EMPTY_INPUT, type StrategyInput } from "@/strategy/engine/input";

/* ===========================================================================
   Archetype presets — the inputs that reproduce each approved Brief.

   The archetypes are written as prose: "a specialty running brand with one
   established retail hub", "standard fitting only; no documented technical
   proof capability". This file is that prose read back into the five input
   fields, so the engine can be run on the same context the Brief's author
   worked from.

   It is the system's own QA. `npm run validate` runs each preset through the
   engine and diffs the result against the approved Brief — layer roles,
   success stage, every programme element. Two decisions diverge and both are
   recorded in `requirements.ts`; everything else agrees, and a change that
   breaks that agreement fails the check rather than shipping quietly.

   **A preset is not the archetype.** The archetype page renders the approved
   Brief, as written. Loading a preset runs the engine, which produces a
   separate derived Brief. The two are shown as what they are, and the page
   says so where it offers the control.
   =========================================================================== */

export interface Preset {
  /** The archetype id in the package. */
  id: string;
  /** Which layer the approved Brief makes primary — printed beside the
   *  control so a reader knows what to look for in the engine's output. */
  expectPrimary: "PROOF" | "PARTICIPATION" | "CULTURE";
  input: StrategyInput;
}

export const ARCHETYPE_PRESETS: Preset[] = [
  {
    id: "TEST-ARCHETYPE-A",
    expectPrimary: "PARTICIPATION",
    input: {
      ...EMPTY_INPUT,
      brand: "A specialty running brand",
      brandRole: "One established retail hub; free, open weekly group runs from the store",
      proofCapability: "no",
      activity: "Road running",
      commitment: "onboarding",
      market: "A dense city with a strong running scene",
      marketNote: "Many free, open store runs are already offered locally",
      objective: "OBJ-COMMUNITY",
    },
  },
  {
    id: "TEST-ARCHETYPE-B",
    expectPrimary: "PROOF",
    input: {
      ...EMPTY_INPUT,
      brand: "An outdoor / trail brand",
      brandRole: "In-store product information, try-on and occasional clinics",
      proofCapability: "yes",
      activity: "Trail running",
      commitment: "core",
      market: "A city or region with direct trail access",
      marketNote: "Product education and clinics are offered by several brands",
      objective: "OBJ-TECH-CREDIBILITY",
    },
  },
  {
    id: "TEST-ARCHETYPE-C",
    expectPrimary: "CULTURE",
    input: {
      ...EMPTY_INPUT,
      brand: "A performance brand with culture-led concept stores",
      brandRole: "Culture-led concept stores and one-time activations",
      culturalRole: "Host of local creative and sport-culture communities",
      activity: "Sport culture — football culture, personal style",
      commitment: "unknown",
      market: "A major city with an active local creative scene",
      marketNote: "Several brands run culture-led concept stores in such cities",
      objective: "OBJ-CULTURAL-RELEVANCE",
    },
  },
];

export function presetFor(id: string): Preset | null {
  return ARCHETYPE_PRESETS.find((p) => p.id === id) ?? null;
}
