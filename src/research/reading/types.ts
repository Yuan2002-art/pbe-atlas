/* ===========================================================================
   The Reading layer's view models.

   THE SEPARATION THIS FILE EXISTS TO HOLD

   Research Core is Evidence: what a source states. The handoff package is
   Reading: what the research concluded from it. They are two different kinds
   of claim and the Atlas keeps them apart everywhere else — §1 Verified facts
   and §2 Strategic interpretation on a case page, evidence badge and
   proposition chip on the market overview. This layer is the same rule applied
   to a whole package.

   So: nothing here is ever merged into `core/schema.ts`'s types, and nothing
   here is ever given an evidence status. A Reading carries evidence ids so a
   reader can go and check, and that is the only direction the link runs.
   =========================================================================== */

/** The four-part shape every strategic finding is presented in. */
export interface StrategicReadingVM {
  /** Direct factual base — what the records state. */
  whatWeKnow: string[];
  /** Strategic inference, hedged and reversible. */
  whatItMayMean: string;
  /** Strategic relevance. */
  whyItMatters: string;
  /** Counter-evidence and falsifiers. */
  whatCouldChange: string[];
  /** The research's own hedge, where it stated one. */
  confidence: string | null;
  /** Core records behind the factual base, for the evidence drawer. */
  evidenceIds: string[];
}

export interface LensVM {
  name: string;
  description: string;
  /** Premium Positioning is carried but marked observational. */
  observationalOnly: boolean;
}

export interface ClusterVM {
  id: string;
  name: string;
  definition: string;
  units: number;
  brandGroups: number;
  /** The same counts with the densest brand removed, as the package reports. */
  exclTopBrand: string;
  reading: string;
  /** Unit codes in this cluster — landscape coding labels, not Core records. */
  members: string[];
}

export interface BrandRowVM {
  brand: string;
  proof: string;
  participation: string;
  culture: string;
  format: string;
  measurement: string;
  /** Coverage, shown separately from the assessment and never as a score.
   *  Split because a brand's row in the package's own unit table mixes the two
   *  and counting them together overstates the brand: Arc'teryx has seven rows
   *  but five experience units, the other two being filings wording. */
  experienceUnits: number;
  companyUnits: number;
  /** Unit codes, for the detail layer. */
  unitCodes: string[];
}

export interface BrandUnitVM {
  code: string;
  label: string;
  cluster: string;
  proof: string;
  participation: string;
  culture: string;
  steps: string;
  evidenceIds: string[];
}

export interface WhiteSpaceVM {
  id: string;
  description: string;
  units: string;
  nearestRecords: string[];
}

/** One of the four thesis-level gaps. */
export interface GapVM {
  id: string;
  name: string;
  rank: number;
  reading: StrategicReadingVM;
  /** The gap statement itself, distinct from the inference about it. */
  strategicGap: string;
  /** A future capability requirement — never a finished framework. */
  frameworkImplication: string;
}

/** A named step ladder: measurement maturity, or the proof consumer chain. */
export interface LadderStepVM {
  name: string;
  /** What the evidence reaches at this step, in the package's own words. */
  evidence: string;
  /** False where the package records nothing at this step. */
  reached: boolean;
  /** A count where the package gives one. */
  count: number | null;
}

export interface LandscapeVM {
  intro: string;
  lenses: LensVM[];
  summary: string[];
  clusters: ClusterVM[];
  brands: BrandRowVM[];
  unitsByBrand: Map<string, BrandUnitVM[]>;
  correction: string;
  readings: StrategicReadingVM[];
  /** The crowded/differentiated readings as one-line claims, with hedges. */
  claims: { text: string; confidence: string | null; evidenceIds: string[] }[];
  whiteSpaces: WhiteSpaceVM[];
  whiteSpaceCaveat: string;
  measurement: LadderStepVM[];
  coverageLimits: string[];
}

export interface ProofConstructVM {
  definition: string;
  currentRole: string[];
  lenses: LensVM[];
  whereItAppears: string[];
  chain: LadderStepVM[];
  whatCouldChange: string[];
}

export interface TechnicalLuxuryVM {
  preamble: string;
  hypothesis: string;
  verdict: string;
  verdictDetail: string[];
  survived: string[];
  removed: string[];
  reframed: string[];
  status: string[];
}

export interface HandoffManifest {
  packageVersion: string;
  createdAt: string;
  coreSnapshotVersion: string;
  publicSafe: boolean;
  coreModified: boolean;
  readingVersions: Record<string, string>;
  approvals: Record<string, string>;
  thesisState: Record<string, string>;
}

/** Never throws. A page asks for the state and renders what it gets. */
export type HandoffState =
  | { kind: "absent" }
  | { kind: "unreadable"; problems: string[] }
  | { kind: "ok"; manifest: HandoffManifest; problems: string[] };

export interface Handoff {
  state: HandoffState;
  manifest: HandoffManifest | null;
  landscape: LandscapeVM | null;
  gaps: GapVM[];
  proof: ProofConstructVM | null;
  technicalLuxury: TechnicalLuxuryVM | null;
}
