/* ===========================================================================
   The Framework layer's view models.

   WHERE THIS SITS

   The Atlas now carries four separate layers, and they are never merged:

     EVIDENCE    what a source states            src/research/core
     READING     what the research concluded     src/research/reading
     FRAMEWORK   how a decision is made          src/strategy/framework  ← here
     SCENARIO    what a user supplied            src/strategy/engine/input

   A fifth thing, the generated Brief, is produced from the last two and
   stored nowhere: it is derived on each request from the URL.

   The Framework layer is the authority for decision logic. Evidence and
   Reading are the authority for what is known. The link runs one way: a
   Brief may cite evidence for context, and evidence never changes a rule.
   =========================================================================== */

/* ---------------------------------------------------------------------------
   Package state
   ------------------------------------------------------------------------ */

export type PackageState =
  | { kind: "ok"; problems: string[] }
  | { kind: "absent" }
  | { kind: "unreadable"; problems: string[] };

export interface FrameworkManifest {
  packageVersion: string;
  createdAt: string;
  publicSafe: boolean;
  coreModified: boolean;
  newResearch: boolean;
  versions: Record<string, string>;
  approvals: Record<string, string>;
  productState: Record<string, string>;
}

/* ---------------------------------------------------------------------------
   Decision framework
   ------------------------------------------------------------------------ */

/** A Context Condition — what the package calls a watch variable.
 *
 *  These are NOT universal truths and the interface must not present them as
 *  findings. Each is a switch the user can turn off, and `status` carries the
 *  package's own hedge (Value Tension is "weak / open"). */
export interface ContextCondition {
  /** Stable url-safe key, derived from the client-facing name. The package's
   *  own theme codes (F1–F6) sit in an appendix record and never reach the
   *  interface — see `package.ts`. */
  key: string;
  name: string;
  status: string;
  meaning: string;
  ifOn: string;
  ifOff: string;
  invariant: string;
  measurementEffect: string;
  /** Weak / open conditions have no directional state and are never used to
   *  move a recommendation. Value Tension is the only one. */
  directional: boolean;
}

export interface InputField {
  name: string;
  fields: string[];
  ifUnknown: string;
}

export interface ObjectiveFamily {
  key: string;
  name: string;
  /** False for Awareness, which is Custom / Exploratory only. */
  isDefault: boolean;
  status: string | null;
  defaultSuccessStage: string | null;
  chain: string | null;
  typicalPrimaryLayer: string | null;
  note: string | null;
  /** From the appendix traceability records: the research's own hedge on how
   *  well this family is evidenced. Shown as a caution, never as a score. */
  thinEvidence: boolean;
  evidenceStatus: string | null;
  evidenceIds: string[];
}

export interface DiagnosisStep {
  name: string;
  question: string;
  output: string;
  flowStage: string;
}

export type LayerName = "PROOF" | "PARTICIPATION" | "CULTURE";
export type LayerRole = "Primary" | "Supporting" | "Not needed";

export interface LayerRule {
  layer: LayerName;
  roles: LayerRole[];
  rule: string;
}

export interface LayerSelectionRules {
  rules: string[];
  maxCoPrimary: number;
  defaultPrimary: number;
  threeCoPrimaryAllowed: boolean;
}

export interface FormatRule {
  configuration: string;
  candidateFormats: string[];
}

export interface FailureMode {
  failure: string;
  risk: string | null;
  guard: string;
}

/* ---------------------------------------------------------------------------
   KPI & measurement
   ------------------------------------------------------------------------ */

export interface Chain {
  name: string;
  stages: string[];
}

export interface ChainRules {
  notEqual: string[];
  guards: string[];
  culture: string;
  mergeChains: boolean;
}

export interface MeasurementCard {
  objective: string;
  recommendedSuccessStage: string;
  whyThisStage: string;
  coreMetricFamily: string;
  supportingMetrics: string;
  collectionMethod: string;
  minimumDataNeeded: string;
  interpretationLimit: string;
  wrongProxies: string;
  consumerSideDataRequired: string;
  evidenceStatusOfLogic: string;
  consumerSideStatus: string | null;
}

export interface KpiRule {
  primary: number;
  process: string;
  diagnosticOptional: number;
  businessLinkageOptional: number;
  ceiling: number;
  ceilingCoPrimary: number;
  unmeasurablePrimary: string;
  proxySubstitution: boolean;
}

export interface ProofStage {
  stage: string;
  metricFamily: string;
  method: string;
  consumerSide: boolean;
  consumerSideStatus: string | null;
  limit: string;
}

export interface CultureDimension {
  name: string;
  type: string;
  condition: string | null;
}

export interface CultureModule {
  dimensions: CultureDimension[];
  excluded: string[];
  intentToReturn: string;
  compositeScore: boolean;
  consumerSideStatus: string | null;
  minProcessStage: string;
  intendedStage: string;
}

export interface BrandExperienceModule {
  core: string[];
  comparisonOnly: string[];
  diagnostic: string[];
  compositeScore: boolean;
  consumerSideStatus: string | null;
}

export interface LadderLevel {
  level: string;
  shows: string;
  reporting: string;
}

export interface CommercialLadder {
  levels: LadderLevel[];
  storeContextCountsAsSuccess: boolean;
}

export interface QualityAxes {
  axes: Record<string, string[]>;
  combinedScore: boolean;
}

export interface PrivacyDefaults {
  items: string[];
  retentionPeriod: string;
  globalDefaultRetention: string | null;
}

export interface TimeWindowDefaults {
  defaults: Record<string, string>;
  researchTruth: boolean;
}

export interface MeasurementMethod {
  group: string;
  method: string;
  stage: string;
  bias: string;
  privacy: string;
}

export interface ConsumerValidation {
  construct: string;
  ask: string;
  when: string;
  who: string;
  comparison: string;
  consumerSideStatus: string | null;
  executed: boolean;
}

/* ---------------------------------------------------------------------------
   Experience Brief system
   ------------------------------------------------------------------------ */

export interface BriefBlock {
  block: string;
  content: string;
}

export interface TranslationRule {
  rule: string;
  text: string;
}

export interface JourneyRule {
  moment: string;
  include: "always" | "conditional";
  condition: string;
  purpose: string;
}

export interface RequirementRule {
  element: string;
  requiredWhen: string;
  values: string[];
}

export interface DecisionTableRule {
  mandatoryRows: string[];
  rowFields: string[];
}

/** One of the three approved test archetypes, as the package wrote it.
 *
 *  These are rendered verbatim and never regenerated. They are the system's
 *  QA cases: an approved Brief the engine's own output can be read against.
 *  `label` and `brandAssigned` are carried so the interface can say, on every
 *  screen, that no final brand is attached. */
export interface ArchetypeBrief {
  id: string;
  archetype: string;
  label: string;
  isFinalDemonstration: boolean;
  brandAssigned: string | null;
  inputs: {
    brand: string[];
    activity: string[];
    market: string[];
    objective: string[];
    value: string[];
    context: string[];
  } | null;
  diagnosis: {
    profile: string;
    baseline: string;
    differentiation: string;
    proof: string;
    culture: string;
    structure: string;
  } | null;
  configuration: {
    experienceStrategy: string;
    layers: Record<string, { role: string; detail: Record<string, unknown> }>;
  } | null;
  format: {
    chosen: string;
    why: string;
    whyNot: { q: string; a: string }[];
    permanence: {
      chosen: string;
      why: string;
      layers: Record<string, string[]>;
    } | null;
  } | null;
  journey: { moment: string; text: string }[];
  requirements: {
    required: { element: string; why: string }[];
    optional: { element: string; why: string }[];
    notNeeded: { element: string; why: string }[];
    spatialRelationships: string[];
  } | null;
  measurement: {
    objective: string;
    stage: string;
    primary: string;
    process: string[];
    diagnostic: string;
    commercial: string;
    method: string;
    window: string;
    quality: Record<string, string>;
    limit: string;
    cv: string;
    privacy: string;
    failure: string;
  } | null;
  rationale: {
    decision: string;
    chosen: string;
    rejected: string;
    why: string;
  }[];
  unknowns: {
    basis: string;
    inference: string;
    unknown: string;
    change: string;
  } | null;
  designHandoff: {
    principle: string;
    primary: string;
    supporting: string;
    enable: string[];
    avoid: string[];
    atmosphere: string[];
  } | null;
}

/** A future demonstration scenario, read from `owner-decisions.md`.
 *
 *  Everything in one of these is a Scenario Input: an owner decision about
 *  what to demonstrate later, not a research finding and not a completed
 *  Brief. The interface says so on every row. */
export interface ScenarioInput {
  role: string;
  brand: string;
  activity: string;
  market: string;
  objective: string;
  relatedArchetype: string;
}

/* ---------------------------------------------------------------------------
   The whole package
   ------------------------------------------------------------------------ */

export interface FrameworkPackage {
  state: PackageState;
  manifest: FrameworkManifest | null;

  flow: string[];
  contextConditions: ContextCondition[];
  inputFields: InputField[];
  objectives: ObjectiveFamily[];
  diagnosisSteps: DiagnosisStep[];
  layerRules: LayerRule[];
  layerSelection: LayerSelectionRules | null;
  formatRules: FormatRule[];
  invariants: string[];
  rationaleRows: DecisionTableRule | null;

  generalChain: Chain | null;
  proofChain: Chain | null;
  chainRules: ChainRules | null;
  stageDefaults: Record<string, { stage: string | null; chain: string | null }>;
  measurementCards: MeasurementCard[];
  kpiRule: KpiRule | null;
  proofStages: ProofStage[];
  cultureModule: CultureModule | null;
  brandExperienceModule: BrandExperienceModule | null;
  commercialLadder: CommercialLadder | null;
  qualityAxes: QualityAxes | null;
  privacy: PrivacyDefaults | null;
  timeWindows: TimeWindowDefaults | null;
  methods: MeasurementMethod[];
  consumerValidation: ConsumerValidation[];

  briefBlocks: BriefBlock[];
  briefScreens: string;
  translationRules: TranslationRule[];
  journeyRules: JourneyRule[];
  requirementRules: RequirementRule[];

  archetypes: ArchetypeBrief[];
  scenarios: ScenarioInput[];

  failureModes: FailureMode[];
}
