import data from "@/data/framework-v02.json";

/* ===========================================================================
   FRAMEWORK v0.2 — the authority layer, read-only.

   v0.1 IS NOT TOUCHED. `strategy/framework/` is the frozen Decision
   Framework, `strategy/engine/` is the frozen Engine, and both keep
   working exactly as before. v0.2 adds two readings beside them and a
   routing rule over the top. Owner decision OD-12: new records, never an
   overwrite.

   WHY THIS IMPORTS A JSON FILE RATHER THAN READING A FOLDER

   Same reason as the portfolio. `framework-v02-handoff/` is gitignored, so
   a Vercel build has never seen it, and the Decision Tool renders per
   request from a query string — a `process.cwd()` read does not survive
   into a serverless bundle. `npm run build-framework-v02` writes the
   export; `npm run validate` fails if the package is newer than it.

   THE ONE RULE THIS FILE EXISTS TO HOLD

   Strategic Fit and Readiness are two separate readings and are never
   merged into one score, grade or combined label (DR-3). There is
   deliberately no function here that returns a number.
   =========================================================================== */

export type FitReading =
  | "fit-reasoned"
  | "fit-conditional"
  | "fit-undetermined"
  | "fit-contradicted";

export type OutputStateName =
  | "Experience Recommendation"
  | "Opportunity Exploration"
  | "Further Research";

export interface OutputState {
  name: string;
  says: string;
  conditions: string;
}

export interface ReadinessRow {
  requirement: string;
  status: string;
  central: boolean;
  gapId: string | null;
  closureRoute: string | null;
  closingArtefact: string | null;
  searched: string | null;
  remaining: string | null;
}

export interface Opportunity {
  id: string;
  run: string;
  caseId: string;
  card: string;
  subDirection: string | null;
  title: string;
  description: string;
  objectiveServed: string;
  targetGroupMatch: string;
  fitReading: string;
  outputState: string;
  staysHypothesis: string;
  alternatives: string[];
  conditions: string[];
  /** Why the state is what it is, in the framework's own vocabulary.
   *  Held for a reviewer and never rendered: it is not a condition on
   *  the work, and under "Only on these terms" it read as one. */
  methodNote: string | null;
  /** The run's own wording before the in-house shorthand was taken out —
   *  "C2 alternative: …", "the v2 C2 direction". Kept so what the export
   *  changed stays visible and nothing is lost by the rendering. */
  raw: { title: string; description: string; conditions: string[] };
  readiness: ReadinessRow[];
}

export interface Run {
  id: string;
  folder: string;
  brand: string;
  context: string;
  rights: string;
  clientSummary: string;
  stateProposal: string;
}

export interface DecisionRule {
  id: string;
  status: string;
  od: string;
  rule: string;
  difference: string;
}

export interface ValueField {
  name: string;
  records: string;
  filledBy: string;
}

const PKG = data as unknown as {
  builtAt: string;
  package: { name: string; date: string; authority: string; authoritySha256: string };
  note: string;
  outputStates: OutputState[];
  targetGroupMatch: { value: string; meaning: string; example: string }[];
  valueFields: ValueField[];
  routing: string[][];
  rules: DecisionRule[];
  rights: { section: string; retiredSentence: string };
  runs: Run[];
  opportunities: Opportunity[];
  packageMtime: number;
};

export const V02 = PKG;

export function outputStates(): OutputState[] {
  return PKG.outputStates;
}

export function outputState(name: string): OutputState | undefined {
  return PKG.outputStates.find((s) => s.name === name);
}

export function opportunities(): Opportunity[] {
  return PKG.opportunities;
}

export function opportunitiesFor(caseId: string): Opportunity[] {
  return PKG.opportunities.filter((o) => o.caseId === caseId);
}

export function runFor(caseId: string): Run | undefined {
  const o = PKG.opportunities.find((x) => x.caseId === caseId);
  return o ? PKG.runs.find((r) => r.id === o.run) : undefined;
}

export function runs(): Run[] {
  return PKG.runs;
}

export function rules(): DecisionRule[] {
  return PKG.rules;
}

export function valueFields(): ValueField[] {
  return PKG.valueFields;
}

export const RETIRED_SENTENCE = PKG.rights.retiredSentence;

/* ---------------------------------------------------------------------------
   Plain language.

   The owner's instruction is explicit: the client-facing interface does not
   show internal rule codes, evidence classes, readiness tables or agent
   procedure. So the internal vocabulary stays in the package and in the
   export, and these are the words a reader sees. The mapping is one-way and
   lossless in the direction that matters — every plain phrase traces back to
   exactly one internal value, and the internal value is what the Methodology
   page prints.
   ------------------------------------------------------------------------ */

export const FIT_PLAIN: Record<string, string> = {
  "fit-reasoned": "Reasoned from what is documented",
  "fit-conditional": "Conditional on something still unconfirmed",
  "fit-undetermined": "Not yet determined",
  "fit-contradicted": "Contradicted by what is documented",
};

export const FIT_WHY: Record<string, string> = {
  "fit-reasoned":
    "The case for this direction rests on the brand's own documented position and on the context, without depending on anything unconfirmed.",
  "fit-conditional":
    "The direction serves the objective, but the reasoning depends in a material way on something not yet confirmed. It is written as a conditional direction, not as a recommendation.",
  "fit-undetermined":
    "There is not yet enough to judge whether this direction serves the objective.",
  "fit-contradicted":
    "What is documented argues against this direction.",
};

export const READINESS_PLAIN: Record<string, string> = {
  documented: "Documented",
  "partly documented": "Partly documented",
  "client-supplied (labelled)": "Supplied by the client",
  unknown: "Still to be confirmed",
  "not available": "Not available",
};

export const ROUTE_PLAIN: Record<string, string> = {
  A: "further desk research",
  B: "a confirmation from the client or the rights-holder",
  C: "a validation step — an observation, a trial or a test",
  D: "no route currently open",
};

export const STATE_PLAIN: Record<string, string> = {
  "Experience Recommendation": "We recommend this",
  "Opportunity Exploration": "We propose to explore this",
  "Further Research": "Not enough yet to propose this",
};

/** True where a reading is one of the four the framework defines. Used by
 *  the validator; a reading the package does not define is a bug, not a
 *  value to render. */
export function isFitReading(v: string): v is FitReading {
  return v in FIT_PLAIN;
}
