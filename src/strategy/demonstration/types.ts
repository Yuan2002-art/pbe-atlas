/* ===========================================================================
   The Final Demonstration's view models.

   WHERE THIS SITS

   Six layers now, and they are still never merged:

     EVIDENCE       what a source states              src/research/core
     READING        what the research concluded       src/research/reading
     FRAMEWORK      how a decision is made            src/strategy/framework
     SCENARIO INPUT what a user supplied              the query string
     GENERATED BRIEF the framework applied to that    derived per request
     DEMONSTRATION  one approved worked example       src/strategy/demonstration

   The Demonstration is the last of them and it writes to none of the others.
   It is a worked example of the method, not a finding, not a framework, and
   not proof that the experiences it describes would work.

   THE LABELS THAT MUST NEVER COLLAPSE

   FACT · SIGNAL · STRATEGIC INFERENCE · SCENARIO INPUT / ASSUMPTION.

   A scenario assumption drawn like a research fact is the single most
   damaging thing this layer could do, because a demonstration is persuasive
   by construction: it reads as a finished piece of work. Every type below
   that can carry a claim carries its label with it, and the components draw
   the four differently.
   =========================================================================== */

export type DemoState =
  | { kind: "ok"; problems: string[] }
  | { kind: "absent" }
  | { kind: "unreadable"; problems: string[] };

export interface DemoManifest {
  packageVersion: string;
  createdAt: string;
  sourceVersion: string;
  publicSafe: boolean;
  coreModified: boolean;
  frameworkModified: boolean;
  kpiModified: boolean;
  briefSystemModified: boolean;
  newResearch: boolean;
  productState: Record<string, string>;
  layers: string[];
  sourceLegend: string[];
  renderingsIncluded: boolean;
  floorPlansIncluded: boolean;
}

/* ---------------------------------------------------------------------------
   Labels and legends
   ------------------------------------------------------------------------ */

/** The four evidence labels, as the package writes them. A fifth value seen
 *  in a later package renders under `other` rather than being forced into
 *  one of these — guessing which would be the collapse the rule forbids. */
export type ClaimLabel =
  | "FACT"
  | "SIGNAL"
  | "STRATEGIC INFERENCE"
  | "SCENARIO INPUT / ASSUMPTION"
  | "other";

/** The four public source classes. Exactly four, named by the owner. */
export type SourceLegend =
  | "First-party / Interested"
  | "Industry-affiliated"
  | "Independent / Third-party"
  | "Scenario Validation";

export interface Claim {
  ref: string;
  case: string;
  /** As written — "FACT (DVS, not Core)" keeps its qualifier. */
  rawLabel: string;
  label: ClaimLabel;
  text: string;
  legends: SourceLegend[];
  /**
   * True only where the claim's sources carry the package's PAC-family flag.
   *
   * This is the distinction the owner was most explicit about: SFIA, OIA and
   * PAC may belong to one source family and must not be read as independent
   * corroboration of each other, while ATRA is Industry-affiliated and a
   * separate family. The flag lives in the internal provenance records, so
   * it is read there and surfaced as this boolean — the flag text, the
   * source ids and the evidence ids never leave the adapter.
   */
  pacFamily: boolean;
}

export interface ValidationSource {
  id: string;
  label: string;
  url: string;
  title: string;
  publisherType: string;
  official: string;
  interested: string;
  usedFor: string;
  summary: string;
  accessed: string;
  presentationUse: string;
  coreStatus: string;
}

/* ---------------------------------------------------------------------------
   Cases
   ------------------------------------------------------------------------ */

/** The structured decision for one case, from the JSONL. Rendered as the
 *  recommendation; never recomputed by the engine. */
export interface CaseDecision {
  key: "Hero" | "Sensitivity" | "A" | "C";
  inputs: string;
  inputsLabel: string;
  primaryLayer: string;
  supporting: string;
  culture: string;
  proofLevel: string;
  participationStructure: string;
  format: string;
  permanence: string;
  successStage: string;
  primaryKpi: string;
  primaryKpiStatus: string;
  processKpis: string[];
  diagnostic: string;
  commercial: string;
  window: string;
  repair: string;
  host: string;
  participationNote: string;
  cultureCadence: string;
}

export interface ScenarioRow {
  case: string;
  brand: string;
  activity: string;
  market: string;
  objective: string;
  valuePosition: string;
}

export interface TraceStep {
  step: string;
  decision: string;
  why: string;
  whatWouldChange: string;
}

export interface FormatVerdict {
  format: string;
  verdict: string;
  reason: string;
}

export interface JourneyMoment {
  moment: string;
  action: string;
  spatialNeed: string;
  measurement: string;
}

export type RequirementStatus = "Required" | "Optional" | "Not needed";

export interface Requirement {
  requirement: string;
  status: RequirementStatus;
  /** True where the status is conditional on a hypothesis — the visible
   *  repair point. Drawn so the uncertainty is legible, never as a plain
   *  "Optional". */
  hypothesis: boolean;
  why: string;
}

export type RelationshipType =
  | "must be adjacent"
  | "should be visible"
  | "should be separated"
  | "can be shared"
  | "must connect outdoors"
  | "other";

export interface Relationship {
  a: string;
  b: string;
  type: RelationshipType;
  reason: string;
}

export interface MeasurementRow {
  field: string;
  content: string;
}

export interface RationaleRow {
  decision: string;
  chosen: string;
  rejected: string;
  why: string;
}

export interface SensitivityRow {
  dimension: string;
  hero: string;
  variant: string;
  whatChanged: string;
}

export interface CompareRow {
  dimension: string;
  hero: string;
  contrastA: string;
  contrastC: string;
}

export interface DesignHandoff {
  principle: string;
  primaryLayer: string;
  supportingLayer: string;
  mustEnable: string[];
  mustAvoid: string[];
  programmePriorities: string[];
  spatialRelationships: string;
  atmosphere: string[];
}

/* ---------------------------------------------------------------------------
   The Hero, assembled
   ------------------------------------------------------------------------ */

export interface Hero {
  executiveRecommendation: string;
  experienceStrategy: string;
  /** 01 CONTEXT — a table of topic / what the evidence shows / label. */
  context: { topic: string; shows: string; label: string; refs: string[] }[];
  diagnosis: string[];
  configuration: { layer: string; role: string; details: string }[];
  formats: FormatVerdict[];
  journey: JourneyMoment[];
  requirements: Requirement[];
  derivedOrder: string;
  relationships: Relationship[];
  measurement: MeasurementRow[];
  rationale: RationaleRow[];
  uncertainty: string[];
  handoff: DesignHandoff | null;
  trace: TraceStep[];
}

/** One condensed contrast. The package writes these as prose under bold
 *  block headings rather than as tables, so they are carried as blocks and
 *  rendered in order. */
export interface Contrast {
  key: "A" | "C";
  title: string;
  blocks: { heading: string; body: string }[];
}

export interface Demonstration {
  state: DemoState;
  manifest: DemoManifest | null;

  /** The intended public flow, from the package's own note. */
  flow: string[];
  whatThisIsNot: string[];
  scenarioInputs: ScenarioRow[];
  ownerAssumptions: { case: string; assumption: string }[];

  decisions: Record<string, CaseDecision>;
  claims: Claim[];
  validationSources: ValidationSource[];

  hero: Hero | null;
  sensitivity: SensitivityRow[];
  sensitivityResult: string;
  contrasts: Contrast[];
  compare: CompareRow[];
  compareReading: string;
  contribution: { case: string; input: string; evidence: string; decision: string; inference: string; handoff: string }[];
  assessment: { question: string; answer: string }[];
  openDecisions: string[];
  visualInputs: { visual: string; purpose: string; information: string; type: string }[];
}
