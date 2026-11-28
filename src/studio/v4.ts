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
   THE UNSUPPORTED PROOF CONFIGURATION — withheld at this layer

   WHAT THE PACKAGE SAYS, verbatim, in two records of
   `framework-handoff/latest/decision-framework.jsonl`:

     layer_rule · PROOF
       "Primary if the objective is Trial, Product Understanding or
        Technical Credibility AND the brand has substance to make operable"

     input_field · Brand · if_unknown
       "If proof capability or cultural role is not documented, record
        unknown and DO NOT SELECT THAT LAYER AS PRIMARY ON ASSUMPTION."

   WHAT THE ENGINE ACTUALLY DOES

   It selects PROOF = Primary for those objectives even when
   `proofCapability` is "unknown", attaches the `if_unknown` sentence to the
   layer as a condition, and derives a format from the configuration. The
   configuration page prints that sentence directly underneath a Proof layer
   it has just made Primary.

   So the research team's S01-2 walkthrough is right: undocumented technical
   substance prevents a supported primary Proof configuration, and what the
   interface was showing as a "conditional recommendation" was a
   recommendation resting on exactly the assumption the package forbids.

   WHY THIS IS FIXED HERE AND NOT IN THE ENGINE

   The Framework and the engine are frozen and may not be changed without
   separate approval. The instruction where no supported configuration
   exists is to withhold it — which is a presentation decision, and this is
   the presentation layer. Discover therefore declines to present a
   direction and states the limitation, naming the rule and the missing
   input. `derive()` is untouched, every other route renders exactly what it
   rendered before, and the underlying defect is reported rather than
   papered over.
   ------------------------------------------------------------------------ */

export const PROOF_RULE =
  "Primary if the objective is Trial, Product Understanding or Technical Credibility and the brand has substance to make operable.";

export const PROOF_IF_UNKNOWN =
  "If proof capability or cultural role is not documented, record unknown and do not select that layer as primary on assumption.";

/** True where the engine has made Proof primary on an assumption the
 *  package forbids. The caller withholds the recommendation. */
export function proofPrimaryOnAssumption(
  input: StrategyInput,
  proofRole: string | undefined,
): boolean {
  return (
    needsTechnicalSubstance(input) &&
    input.proofCapability === "unknown" &&
    proofRole === "Primary"
  );
}
