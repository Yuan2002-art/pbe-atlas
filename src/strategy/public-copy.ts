/* ===========================================================================
   The public voice of the decision system.

   Same job as `research/reading/public-copy.ts`, and the same rule: every
   reader-facing phrase that is NOT lifted from the approved package lives
   here, in one table, so the editorial voice can be read and changed in one
   place and no component is quietly inventing wording.

   THE RULE EVERY ENTRY KEEPS

   **A shorter sentence may not be a stronger one, and a derived sentence may
   not add a claim.** Nothing here states a finding, recommends anything, or
   characterises the market. These are labels, scaffolding and the system's
   own description of what it is doing.

   The one place this file comes close to content is `STRATEGIC_QUALITIES`,
   and every entry there carries the approved sentence it was lifted from.
   =========================================================================== */

export const SYSTEM_TITLE = "Build the right experience for the right context.";

export const SYSTEM_DESCRIPTION =
  "Define the brand, activity, market and objective. The system uses the research framework to diagnose what should be primary, what is baseline, what can differentiate, and how success should be measured.";

/** The flow, in four words, for the landing page. The package's own seven
 *  flow steps are printed underneath it; this is the shape, not a
 *  replacement. */
export const SYSTEM_SHAPE = ["Context", "Diagnosis", "Configuration", "Brief"];

/** Said once, at the top of the system, and repeated nowhere. The thesis is
 *  the framework; the interface is an instrument for applying it. */
export const NOT_A_MODEL =
  "Every recommendation on these pages is produced by the approved decision framework applied to the inputs above it. No language model writes the recommendation, nothing is scored, and each step prints the rule it followed.";

export const SCENARIO_INPUT_NOTE =
  "A Scenario Input is something you supplied. It is not evidence, not a research finding, and it is not checked against the Atlas.";

export const EVIDENCE_CONTEXT_NOTE =
  "Shown because this brand is in the Atlas. It is context for reading the recommendation, and it does not feed the recommendation: the framework sees only the fields you typed.";

/** The two vocabularies a reader meets in the measurement view, each
 *  explained once where it first appears. */
export const CHAIN_GLOSS =
  "A chain is the sequence an experience can be shown to have reached. Not every experience must reach every stage, and a stage is only claimed where a method can show it.";

export const PROOF_CHAIN_GLOSS =
  "Technical proof has its own chain, kept separate from the general one. Presenting a demonstration is not the same as someone using it, and using it is not the same as believing it.";

/* ---------------------------------------------------------------------------
   Strategic qualities for the design handoff
   ------------------------------------------------------------------------ */

/**
 * Atmosphere in a Design Handoff is a set of strategic qualities, never a
 * visual direction: no colours, materials, furniture or style language. The
 * package is explicit that aesthetic direction appearing before strategic
 * logic is a failure mode.
 *
 * So each quality below is a short phrase taken from an approved sentence,
 * with that sentence carried beside it. A quality that cannot name its
 * source does not belong in this table.
 */
export interface StrategicQuality {
  quality: string;
  /** The approved sentence the phrase was taken from. */
  from: string;
}

export const STRATEGIC_QUALITIES = {
  lowBarrier: {
    quality: "A low barrier to entry",
    from: "Onboarding / Casual → open entry or low-barrier booked entry.",
  },
  continuity: {
    quality: "Continuity between visits",
    from: "Repeat → recurring + progression.",
  },
  activitySpecific: {
    quality: "Conditions specific to the activity",
    from: "Core / Expert → activity-specific, possibly gated by capacity or skill.",
  },
  testable: {
    quality: "A claim that can be tested, not only shown",
    from: "Presented ≠ Used; Used ≠ Understood.",
  },
  repeatable: {
    quality: "Repeatable conditions across sessions",
    from: "Differentiation through proof needs operable or specialized proof.",
  },
  localAuthorship: {
    quality: "Local authorship, visibly held by the people it is for",
    from: "Culture is configured as its own layer — dedicated or layered, local or global.",
  },
  separableCulture: {
    quality: "Culture legible without a technical claim beside it",
    from: "No necessary link between culture and technical legitimacy; culture never implies premium.",
  },
  countableWithoutGating: {
    quality: "Countable without being gated",
    from: "Countability is never a selection reason; open entry kept where the audience is onboarding.",
  },
  serviceCompletion: {
    quality: "A task that can be completed and seen to be completed",
    from: "Utility is satisfied by use and task completion; utility use ≠ brand value.",
  },
} satisfies Record<string, StrategicQuality>;

/* ---------------------------------------------------------------------------
   Route copy
   ------------------------------------------------------------------------ */

export const STRATEGY_INTRO = {
  landing: {
    eyebrow: "Decision system",
    lede: SYSTEM_DESCRIPTION,
  },
  input: {
    title: "Define the context",
    lede: "Five inputs. Anything you do not know stays unknown — the system records it and carries it into the Brief rather than filling it in.",
  },
  diagnosis: {
    title: "Diagnosis",
    lede: "Who the experience is for, what the market already treats as standard, and what the objective needs before any format is chosen.",
  },
  configuration: {
    title: "Configuration",
    lede: "Proof, Participation and Culture are decided separately. One is primary by default; the format follows afterwards.",
  },
  measurement: {
    title: "Measurement",
    lede: "One success stage, one primary KPI, and the limits on what it can be read to mean.",
  },
  brief: {
    title: "Experience Brief",
    lede: "Ten blocks, assembled from the steps above. Everything in it traces to a rule you can read.",
  },
  archetypes: {
    title: "System tests",
    lede: "Three worked archetypes approved with the framework. They exercise the system end to end and no brand is attached to any of them.",
  },
  scenarios: {
    title: "Future demonstration",
    lede: "Owner-selected scenarios for a demonstration that has not started. Every value on this page is a Scenario Input.",
  },
};

/** Printed on the archetype pages, every time. */
export const ARCHETYPE_WARNING =
  "A system test, written and approved with the framework. No final brand is assigned, and it is not a finished case.";

/** Printed on the scenarios page, every time. */
export const SCENARIO_WARNING =
  "Owner-selected scenarios for a future demonstration. Every brand, activity, market and objective here is a Scenario Input — an owner decision about what to demonstrate later, not a research finding. No Brief has been generated for any of them.";

export const NO_RULE_NOTE =
  "The approved framework has no rule for this combination. That is stated rather than filled in: a decision-support system that guesses where its framework is silent is worse than one that says where it stops.";
