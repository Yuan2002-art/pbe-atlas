import type { ObjectiveFamily } from "@/strategy/framework/types";
import type { StrategyInput } from "@/strategy/engine/input";

/* ===========================================================================
   The three-stage consultation — the parts that are decisions, not markup.

   Describe → Refine → Discover replaces the eight-screen questionnaire. The
   engine, the encoding, `isRunnable()`, `missingFields()` and the
   fail-closed rules are all untouched: what changed is how many screens it
   takes to fill a `StrategyInput`, not what one is.
   =========================================================================== */

/* ---------------------------------------------------------------------------
   Plain English for every objective

   The framework's names are precise and opaque — "Technical Credibility"
   tells a consultant what the family is and a client nothing. Each one keeps
   its framework name as the chip label and gains a sentence saying what it
   means in practice.

   EVERY supported objective is here, including the ones that are rarely
   chosen. Hiding Awareness or Service / Utility behind "advanced" would make
   the interface quietly narrower than the framework, which is the opposite
   of what a decision-support tool is for. The map is keyed by the package's
   own keys and anything the package adds later falls through to its own
   name rather than disappearing.
   ------------------------------------------------------------------------ */

export const OBJECTIVE_PLAIN: Record<string, string> = {
  "OBJ-PRODUCT-UNDERSTANDING":
    "Help people grasp what the product does and why it is built that way.",
  "OBJ-TRIAL": "Get the product onto people — fitting, testing, trying it out.",
  "OBJ-TECH-CREDIBILITY":
    "Make a technical claim believable by letting people see or use the proof.",
  "OBJ-PARTICIPATION": "Get people doing the activity with the brand, not just watching.",
  "OBJ-COMMUNITY": "Give a scene somewhere to gather, regularly.",
  "OBJ-CULTURAL-RELEVANCE": "Give the brand a place in a city, a scene or a culture.",
  "OBJ-RETENTION": "Give people already with the brand a reason to come back.",
  "OBJ-BRAND-EXPERIENCE": "Build what the brand stands for, broadly.",
  "OBJ-COMMERCIAL-SUPPORT":
    "Support selling. On its own this cannot decide an experience — the framework asks for an experience objective beside it.",
  "OBJ-SERVICE-UTILITY": "Provide a service: repair, storage, fitting, somewhere to change.",
  "OBJ-AWARENESS":
    "Be noticed. The framework treats this as exploratory only and will not derive a format from it alone.",
};

export function plainFor(o: ObjectiveFamily): string {
  return OBJECTIVE_PLAIN[o.key] ?? o.note ?? "";
}

/* ---------------------------------------------------------------------------
   The one conditional field

   Technical substance is the only field promoted out of Advanced Context,
   and only for the objectives whose proof level the framework reads it for.

   The package's own typical-primary-layer mapping is what decides this:
   Product Understanding, Trial and Technical Credibility are the three
   objectives typed to the Proof layer, and the proof-level binding reads a
   documented capability directly for each of them. Product Understanding is
   included on the owner's instruction and on that evidence — S01-2 is the
   worked example, where the recommendation is conditional on product
   information that has not been supplied.

   This is a disclosure rule, not an engine rule. Nothing here changes what
   `derive()` does with the field; it changes whether a consultant is asked
   for it before the analysis runs instead of after.
   ------------------------------------------------------------------------ */

export const PROOF_SENSITIVE = new Set([
  "OBJ-PRODUCT-UNDERSTANDING",
  "OBJ-TRIAL",
  "OBJ-TECH-CREDIBILITY",
]);

export function needsTechnicalSubstance(input: StrategyInput): boolean {
  return (
    (!!input.objective && PROOF_SENSITIVE.has(input.objective)) ||
    (!!input.objectiveSecondary && PROOF_SENSITIVE.has(input.objectiveSecondary))
  );
}

/** True where the question is being asked and has not been answered. The
 *  interface says what is missing; it never fills it in. */
export function technicalSubstanceOutstanding(input: StrategyInput): boolean {
  return needsTechnicalSubstance(input) && input.proofCapability === "unknown";
}

/* ---------------------------------------------------------------------------
   Recommendation provenance — the four approved states

   The label comes from which part of the system produced the answer, never
   from how the answer reads. A consultant's judgement under an engine label
   borrows an authority it does not have, and a fail-closed engine must never
   be dressed as a successful recommendation.
   ------------------------------------------------------------------------ */

export type Provenance = "engine" | "consultant" | "conditional" | "incomplete";

export const PROVENANCE: Record<Provenance, { label: string; meaning: string }> = {
  engine: {
    label: "Engine recommendation",
    meaning:
      "Derived by the approved decision framework from the context confirmed above, with the rule behind each step available below.",
  },
  consultant: {
    label: "Consultant-led recommendation",
    meaning:
      "Authored by the research team. The framework was read in arriving at it; it is not an automated output.",
  },
  conditional: {
    label: "Conditional recommendation",
    meaning:
      "Derived, but resting on an assumption that has not been confirmed. The condition is stated with it.",
  },
  incomplete: {
    label: "Further information required",
    meaning:
      "The framework does not support a recommendation from what has been supplied. What is missing is named rather than guessed at.",
  },
};

/** Classify an engine result. `consultant` is never inferred — it is set by
 *  a scenario that carries an authored recommendation, and this function is
 *  not asked about those. */
export function classify(args: {
  ok: boolean;
  hasFormat: boolean;
  notSpecified: boolean;
  needsExperienceObjective: boolean;
  outstandingConditions: number;
}): Provenance {
  if (!args.ok || !args.hasFormat || args.notSpecified || args.needsExperienceObjective) {
    return "incomplete";
  }
  return args.outstandingConditions > 0 ? "conditional" : "engine";
}

/* ---------------------------------------------------------------------------
   THE PROOF LAYER RULE — quoted, not re-implemented

   The engine used to select PROOF as the primary layer for a Proof-typical
   objective on the objective alone, ignoring the second half of the
   package's own rule — "AND the brand has substance to make operable" — and
   then attach the Brand `if_unknown` prohibition to the layer as a
   "condition". The interface withheld the result here, at the presentation
   layer, because the Framework and the engine were frozen.

   That was a patch over a defect, and it is gone. `deriveConfiguration()`
   now tests both halves of the rule, so the lead is withheld in the engine
   and every route that calls `derive()` gets the same answer. What is left
   here is the rule's text, quoted on the page that reports the limitation.
   ------------------------------------------------------------------------ */

export const PROOF_RULE =
  "Primary if the objective is Trial, Product Understanding or Technical Credibility and the brand has substance to make operable.";
