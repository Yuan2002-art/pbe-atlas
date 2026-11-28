import type { LayerName, LayerRole } from "@/strategy/framework/types";

/* ===========================================================================
   What the engine produces.

   THE ONE PROPERTY EVERY TYPE HERE HAS

   **Nothing is asserted without saying where it came from.** Almost every
   field below is paired with a `because` — the sentence from the approved
   package that produced it. The interface prints those sentences, which is
   what separates this from a recommendation engine: the reader can see the
   rule, disagree with it, and change the input.

   An engine output is never a finding. It is the approved framework applied
   to inputs somebody typed.
   =========================================================================== */

/** A derived value with the rule that produced it. */
export interface Derived<T> {
  value: T;
  /** The approved sentence this was read from. Printed, not paraphrased. */
  because: string;
  /** Where that sentence lives, for the provenance layer. */
  source: string;
}

export function derived<T>(value: T, because: string, source: string): Derived<T> {
  return { value, because, source };
}

/** Something the system does not know and refuses to guess. Unknown is never
 *  rendered as zero, and never silently dropped. */
export interface Unknown {
  what: string;
  why: string;
  /** What would resolve it. */
  resolve: string;
}

export type ProofLevel =
  | "none"
  | "informational"
  | "basic trial / fitting"
  | "operable"
  | "specialized / destination";

export const PROOF_LEVELS: ProofLevel[] = [
  "none",
  "informational",
  "basic trial / fitting",
  "operable",
  "specialized / destination",
];

export type CultureMode =
  | "none"
  | "local"
  | "global brand culture"
  | "collaboration"
  | "art / fashion / music / archive"
  | "identity / belonging"
  | "not supplied";

export const CULTURE_MODES: CultureMode[] = [
  "none",
  "local",
  "global brand culture",
  "collaboration",
  "art / fashion / music / archive",
  "identity / belonging",
];

export type ParticipationStructure =
  | "open"
  | "recurring"
  | "progression-based"
  | "gated / membership"
  | "activity-specific"
  | "identity-specific"
  | "one-time";

export const PARTICIPATION_STRUCTURES: ParticipationStructure[] = [
  "open",
  "recurring",
  "progression-based",
  "gated / membership",
  "activity-specific",
  "identity-specific",
  "one-time",
];

/* ---------------------------------------------------------------------------
   Diagnosis
   ------------------------------------------------------------------------ */

export interface BaselineItem {
  /** What the market already treats as standard. */
  what: string;
  /** The condition that made it baseline. */
  because: string;
}

export interface Diagnosis {
  participationProfile: Derived<string>;
  baseline: BaselineItem[];
  /** Where the recommendation may move beyond baseline. Never derived from
   *  dataset rarity — the package is explicit that rarity is a hypothesis. */
  differentiation: Derived<string>[];
  proofNeed: Derived<ProofLevel>;
  /** Set when the objective requires Proof but the brand's capability is
   *  recorded unknown. The layer still follows the objective; the condition
   *  travels with it into 09 Uncertainty. */
  proofConditional: string | null;
  cultureNeed: Derived<CultureMode>;
  cultureDedicated: Derived<string> | null;
  participationStructure: Derived<ParticipationStructure[]>;
  /** The rarity guard, printed wherever differentiation is shown. */
  rarityGuard: string;
  /** Keys of the context conditions that bear on THIS configuration.
   *
   *  The package ships six and a given scenario is shaped by three or four.
   *  Printing all six every time would turn a set of watch variables into a
   *  standing claim about every market — which is precisely what the
   *  package says they are not. */
  conditionsInPlay: string[];
}

/* ---------------------------------------------------------------------------
   Configuration
   ------------------------------------------------------------------------ */

export interface LayerConfig {
  layer: LayerName;
  role: LayerRole;
  /** Why this role, in the rule's own words. */
  because: string;
  /** A condition attached to the role, e.g. an undocumented capability. */
  conditional: string | null;
  /** Permanent infrastructure / temporary activation / in-session element /
   *  outdoor route, where the layer is selected. */
  permanence: string[];
}

export interface Configuration {
  layers: LayerConfig[];
  primaryLayers: LayerName[];
  coPrimary: boolean;
  /** Set where the objective selects no layer at all — Service / Utility,
   *  Commercial Support without an experience objective beside it, or a
   *  Proof-typical objective whose proof capability is not documented. */
  noPrimaryReason: string | null;
  /** What would resolve it. The three cases have three different remedies
   *  and printing one remedy for all of them sends a reader to fix the
   *  wrong input. */
  noPrimaryResolve: string | null;
  /** The ceiling rules, printed beside the configuration so a reader can see
   *  the constraint rather than infer it. */
  rules: string[];
}

/* ---------------------------------------------------------------------------
   Format
   ------------------------------------------------------------------------ */

export interface RejectedFormat {
  question: string;
  format: string;
  /** The approved rule this format belongs to, and why the configuration
   *  does not match it. */
  why: string;
  rule: string | null;
}

export interface FormatChoice {
  candidates: string[];
  /** The format rule whose configuration matched. Null means the package has
   *  no rule for this configuration, which is stated rather than papered
   *  over with a guess. */
  matchedRule: string | null;
  why: string;
  permanence: Derived<string>;
  rejected: RejectedFormat[];
  /** Where no rule matched: the rules that would match if one stated fact
   *  were different, and which fact that is. Shown instead of a guess —
   *  "the framework covers this combination one step away" is useful; a
   *  format invented to fill the hole is not. */
  nearest: { rule: string; ifChanged: string; candidates: string[] }[];
  /** Set where the rule that matched has a clause the system cannot test —
   *  see PARTIAL_PREDICATES. The candidates are then unresolved candidates
   *  rather than a supported recommendation, and the pages that answer a
   *  client must not present them as the answer. */
  unresolved: { rule: string; untested: string; why: string } | null;
  /** Set where an owner addendum produced this result rather than a rule in
   *  the approved package. The interface says which, every time: the Atlas
   *  must never report an owner decision as something the Framework says. */
  ownerRule: {
    id: string;
    approved: string;
    statedAs: string;
    gap: string;
    branches: { condition: string; format: string }[];
  } | null;
  /** Set where neither the package nor an addendum covers this combination.
   *  Carries the standing sentence and, always with it, the decision that is
   *  missing — "no rule" on its own is a dead end, and naming the missing
   *  rule is what gets the framework extended. */
  notSpecified: { statement: string; missingRule: string } | null;
  /** The standing guard, printed with every format decision. */
  guard: string;
}

/* ---------------------------------------------------------------------------
   Journey and programme
   ------------------------------------------------------------------------ */

export interface JourneyMoment {
  moment: string;
  purpose: string;
  /** Why it is in this journey — "always", or the layer that brought it. */
  because: string;
}

export type RequirementStatus = "Required" | "Optional" | "Not needed";

export interface ProgrammeElement {
  element: string;
  status: RequirementStatus;
  /** The rule's `required_when`, and what in this configuration met it. */
  why: string;
}

/* ---------------------------------------------------------------------------
   Measurement
   ------------------------------------------------------------------------ */

export interface Kpi {
  /** primary | process | diagnostic | linkage — the four slots the KPI rule
   *  allows, and the only four. */
  slot: "primary" | "process" | "diagnostic" | "linkage";
  text: string;
  /** True where the real outcome cannot be measured yet. The package forbids
   *  replacing it with a proxy, so it is shown, labelled, and left. */
  planned: boolean;
}

export interface QualityLabel {
  axis: string;
  value: string;
  /** The sentence in the measurement card the label was read from. */
  readFrom: string;
}

export interface MeasurementPlan {
  objective: string;
  /** The intended success stage and which chain it belongs to. */
  stage: Derived<string>;
  chain: "general chain" | "Proof chain" | null;
  /** Where Proof is selected, its own target stage — never merged with the
   *  general chain. */
  proofStage: string | null;
  kpis: Kpi[];
  quality: QualityLabel[];
  method: string;
  window: Derived<string> | null;
  interpretationLimit: string;
  wrongProxies: string;
  consumerValidation: {
    required: string;
    constructs: string[];
    status: string | null;
    executed: boolean;
  };
  privacy: string[];
  failureCondition: string;
  /** Set when Culture is selected: the module's dimensions, filtered to the
   *  ones whose condition this configuration meets. */
  cultureDimensions: { name: string; type: string; included: boolean; why: string }[];
  /** Set when Commercial Support is an objective. */
  ladderLevel: string | null;
  ceiling: { used: number; max: number; coPrimary: boolean };
}

/* ---------------------------------------------------------------------------
   The whole derivation
   ------------------------------------------------------------------------ */

export interface RationaleRow {
  decision: string;
  chosen: string;
  rejected: string;
  why: string;
}

export interface DesignHandoff {
  principle: string;
  primary: string;
  supporting: string;
  enable: string[];
  avoid: string[];
  atmosphere: string[];
}

export interface Derivation {
  /** Null when the package is absent or the input has no objective. Every
   *  page checks this rather than rendering an empty framework. */
  ok: boolean;
  blocked: string | null;
  /** Set where the configuration has no leading layer AND the format rule
   *  that matched does not itself contemplate one — so a format came back
   *  for a configuration with nothing leading it.
   *
   *  It is not an error state in general: the package has an approved rule
   *  whose own words are "Service / Utility objective; no layer primary",
   *  and that case is supported. This flag is for the other case, where the
   *  lead was withheld because an input the rule requires is missing. The
   *  format candidates are still carried, because what the rule set matches
   *  is a fact worth showing — but it is not a recommendation, and the
   *  pages that answer a client must not print it as one. */
  configurationUnsupported: { why: string; resolve: string } | null;

  objectiveName: string | null;
  secondaryName: string | null;
  exploratory: boolean;
  thinEvidence: string | null;

  /** The Brief's 03 block. Assembled, never free-written: the package lists
   *  "Brief becomes generic agency language" as a failure mode and requires
   *  the statement to name the audience, the objective, the mechanism and
   *  the baseline or proxy it rejects. All four come from the steps above,
   *  so the sentence cannot drift away from the diagnosis it summarises. */
  experienceStrategy: string | null;

  /** Set when the objectives supplied cannot select a layer at all, and an
   *  experience objective is required before anything can be configured.
   *
   *  While it is set, the configuration, the format, the journey, the
   *  programme, the rationale, the design handoff and the whole Brief are
   *  withheld — not emptied and drawn, withheld. The guard exists because
   *  the alternative is the system quietly picking an experience mechanism
   *  nobody asked for, and a recommendation nobody asked for is the one
   *  output a decision-support system must never produce. */
  needsExperienceObjective: {
    message: string;
    explanation: string;
    offer: { key: string; name: string }[];
  } | null;

  diagnosis: Diagnosis | null;
  configuration: Configuration | null;
  format: FormatChoice | null;
  journey: JourneyMoment[];
  programme: ProgrammeElement[];
  measurement: MeasurementPlan | null;
  rationale: RationaleRow[];
  unknowns: Unknown[];
  whatCouldChange: string[];
  designHandoff: DesignHandoff | null;
}
