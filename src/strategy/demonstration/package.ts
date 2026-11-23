import fs from "node:fs";
import path from "node:path";

import PUBLIC_RUNTIME from "@/data/public-runtime/demonstration.json";

import {
  bullets,
  boldBlocks,
  claimRefs,
  findSection,
  plain,
  sections,
  subSections,
  table,
  tables,
  withoutClaimRefs,
} from "@/research/reading/md";
import type {
  Claim,
  ClaimLabel,
  CaseDecision,
  CompareRow,
  Contrast,
  Demonstration,
  DemoManifest,
  DesignHandoff,
  FormatVerdict,
  Hero,
  JourneyMoment,
  MeasurementRow,
  RationaleRow,
  Relationship,
  RelationshipType,
  Requirement,
  RequirementStatus,
  ScenarioRow,
  SensitivityRow,
  SourceLegend,
  TraceStep,
  ValidationSource,
} from "@/strategy/demonstration/types";

/* ===========================================================================
   The Final Demonstration adapter — the ONLY file that touches
   demonstration-handoff/.

   The fourth of its kind, and it keeps the same contract as the other three:
   one file reads the filesystem, nothing above it knows there is one, and it
   never throws. A missing or malformed package is a state the pages render.

   WHY IT READS MARKDOWN RATHER THAN A TRANSCRIPTION

   The demonstration is seventy thousand words of prose and tables. Copying
   it into TypeScript would make the next package a rewrite, and — worse —
   would make the Atlas the author of an approved document it is only meant
   to present. So the structured decisions come from the JSONL and the prose
   comes from the Markdown, read by heading. A heading the reader cannot find
   leaves that part of the page empty and adds a line to `problems`, which is
   visible in the provenance drawer.

   HOW PUBLIC SAFETY IS ENFORCED

   Two gates, both narrow.

   1. **Layer.** Every JSONL record carries one. The provenance records —
      which hold every SRC id, evidence id and source family flag — are
      `internal_provenance_appendix` and are read for exactly one thing: the
      PAC-family boolean below. Nothing else crosses.
   2. **Claim references.** The prose cites `[C-H01 · First-party /
      Interested]` inline. `withoutClaimRefs()` strips them from everything
      shown, and the legends are re-attached as their own mark. The refs
      themselves reach only the provenance disclosure.

   THE ONE DISTINCTION THE OWNER WAS MOST EXPLICIT ABOUT

   SFIA, OIA and PAC may belong to a single source family and must not read
   as independent corroboration of one another. ATRA is Industry-affiliated
   and a *separate* family, so that note must not appear on it. The package
   records the difference as a flag on the internal source records, so the
   adapter reads the flag and publishes a boolean. Deciding it from the
   claim's text — matching on "SFIA" — would put the note on any claim that
   happened to mention the acronym, including one contrasting it with ATRA.
   =========================================================================== */

const DIR = path.join(process.cwd(), "demonstration-handoff");

const FILES = {
  manifest: "manifest.json",
  full: "final-demonstration.md",
  records: "final-demonstration.jsonl",
  validation: "validation-sources.jsonl",
  contrastA: "contrast-a.md",
  contrastC: "contrast-c.md",
  notes: "public-product-notes.md",
} as const;

type Raw = Record<string, unknown>;

function read(name: string): string | null {
  try {
    const full = path.join(DIR, name);
    return fs.existsSync(full) ? fs.readFileSync(full, "utf8") : null;
  } catch {
    return null;
  }
}

function str(r: Raw, key: string, fallback = ""): string {
  const v = r[key];
  return typeof v === "string" ? v : fallback;
}

function bool(r: Raw, key: string, fallback = false): boolean {
  const v = r[key];
  return typeof v === "boolean" ? v : fallback;
}

function list(r: Raw, key: string): string[] {
  const v = r[key];
  if (!Array.isArray(v)) return [];
  return v.filter((x): x is string => typeof x === "string");
}

function strings(r: Raw, key: string): Record<string, string> {
  const v = r[key];
  if (!v || typeof v !== "object" || Array.isArray(v)) return {};
  const out: Record<string, string> = {};
  for (const [k, x] of Object.entries(v as Raw)) {
    if (typeof x === "string") out[k] = x;
  }
  return out;
}

function jsonl(text: string, file: string, problems: string[]): Raw[] {
  const out: Raw[] = [];
  text.split(/\r?\n/).forEach((line, i) => {
    const t = line.trim();
    if (!t) return;
    try {
      const parsed: unknown = JSON.parse(t);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        out.push(parsed as Raw);
      } else {
        problems.push(`${file} line ${i + 1} is not a record.`);
      }
    } catch {
      problems.push(`${file} line ${i + 1} could not be read as JSON.`);
    }
  });
  return out;
}

/* ---------------------------------------------------------------------------
   Labels and legends
   ------------------------------------------------------------------------ */

const LEGENDS: SourceLegend[] = [
  "First-party / Interested",
  "Industry-affiliated",
  "Independent / Third-party",
  "Scenario Validation",
];

function toLegends(values: string[]): SourceLegend[] {
  const out: SourceLegend[] = [];
  for (const v of values) {
    const hit = LEGENDS.find((l) => l === v.trim());
    if (hit && !out.includes(hit)) out.push(hit);
  }
  return out;
}

/** The label, normalised to the four the package declares. A qualifier such
 *  as "FACT (DVS, not Core)" keeps its full text in `rawLabel` and sorts
 *  under FACT here; an unrecognised label becomes `other` rather than being
 *  forced into one of the four. */
function toLabel(raw: string): ClaimLabel {
  const t = raw.toUpperCase();
  if (t.startsWith("SCENARIO INPUT") || t.includes("ASSUMPTION")) {
    return "SCENARIO INPUT / ASSUMPTION";
  }
  if (t.startsWith("STRATEGIC INFERENCE")) return "STRATEGIC INFERENCE";
  if (t.startsWith("SIGNAL")) return "SIGNAL";
  if (t.startsWith("FACT")) return "FACT";
  return "other";
}

/** The flag the package puts on SFIA / OIA / PAC source records, and on
 *  nothing else. Matched on the flag, never on the claim's prose. */
const PAC_FLAG = /PAC family/i;

/* ---------------------------------------------------------------------------
   Requirements and relationships
   ------------------------------------------------------------------------ */

function toStatus(raw: string): { status: RequirementStatus; hypothesis: boolean } {
  const t = plain(raw).toLowerCase();
  const hypothesis = t.includes("hypothesis");
  if (t.startsWith("required")) return { status: "Required", hypothesis };
  if (t.startsWith("not needed")) return { status: "Not needed", hypothesis };
  if (t.startsWith("optional")) return { status: "Optional", hypothesis };
  return { status: "Optional", hypothesis };
}

const RELATIONSHIP_TYPES: RelationshipType[] = [
  "must be adjacent",
  "should be visible",
  "should be separated",
  "can be shared",
  "must connect outdoors",
];

function toRelationshipType(raw: string): RelationshipType {
  const t = plain(raw).toLowerCase().trim();
  return RELATIONSHIP_TYPES.find((x) => x === t) ?? "other";
}

/* ---------------------------------------------------------------------------
   The Hero
   ------------------------------------------------------------------------ */

function buildHero(
  full: Map<string, string>,
  problems: string[],
): Hero | null {
  const sectionA = findSection(full, "A. Hero Case Full Demonstration");
  if (!sectionA) {
    problems.push("Section A (the Hero case) was not found.");
    return null;
  }
  const sub = subSections(sectionA);
  const want = (needle: string): string => {
    const body = findSection(sub, needle);
    if (!body) problems.push(`Hero sub-section "${needle}" was not found.`);
    return body ?? "";
  };

  /* --- 01 CONTEXT -------------------------------------------------------- */
  const contextBody = want("01 CONTEXT");
  const contextTable = table(contextBody);
  const context = (contextTable?.rows ?? []).map((r) => ({
    topic: plain(r[0]),
    shows: withoutClaimRefs(plain(r[1])),
    label: plain(r[2] ?? ""),
    refs: claimRefs(r[3] ?? "").map((c) => c.ref),
  }));

  /* --- 05 FORMAT & JOURNEY — two tables under one heading ---------------- */
  const formatBody = want("05 FORMAT & JOURNEY");
  const formatTables = tables(formatBody);
  const formats: FormatVerdict[] = (formatTables[0]?.rows ?? []).map((r) => ({
    format: plain(r[0]),
    verdict: plain(r[1]),
    reason: withoutClaimRefs(plain(r[2])),
  }));
  const journey: JourneyMoment[] = (formatTables[1]?.rows ?? []).map((r) => ({
    moment: plain(r[0]),
    action: withoutClaimRefs(plain(r[1])),
    spatialNeed: plain(r[2]),
    measurement: plain(r[3]),
  }));
  if (!journey.length) {
    problems.push("The Hero participant journey table was not found in section A.5.");
  }

  /* --- D. Spatial / programme logic — requirements + relationships ------- */
  const sectionD = findSection(full, "D. Hero Spatial");
  const dTables = sectionD ? tables(sectionD) : [];
  const requirements: Requirement[] = (dTables[0]?.rows ?? []).map((r) => {
    const { status, hypothesis } = toStatus(r[1]);
    return {
      requirement: plain(r[0]),
      status,
      hypothesis,
      why: withoutClaimRefs(plain(r[2])),
    };
  });
  const relationships: Relationship[] = (dTables[1]?.rows ?? []).map((r) => {
    const pair = plain(r[0]).split(/\s*↔\s*/);
    return {
      a: pair[0] ?? plain(r[0]),
      b: pair[1] ?? "",
      type: toRelationshipType(r[1]),
      reason: withoutClaimRefs(plain(r[2])),
    };
  });
  const derivedOrder =
    sectionD
      ?.split("\n")
      .find((l) => l.includes("Derived order"))
      ?.replace(/^\*\*Derived order\*\*[^:]*:?\s*/, "")
      .replace(/\*\*/g, "")
      .trim() ?? "";

  /* --- E. Measurement ---------------------------------------------------- */
  const sectionE = findSection(full, "E. Hero Measurement Plan");
  const measurement: MeasurementRow[] = (table(sectionE ?? "")?.rows ?? []).map((r) => ({
    field: plain(r[0]),
    content: withoutClaimRefs(plain(r[1])),
  }));

  /* --- F. Design handoff ------------------------------------------------- */
  const sectionF = findSection(full, "F. Hero Design Handoff");
  const handoff = sectionF ? buildHandoff(sectionF) : null;

  /* --- B. Decision trace ------------------------------------------------- */
  const sectionB = findSection(full, "B. Hero Decision Trace");
  const trace: TraceStep[] = (table(sectionB ?? "")?.rows ?? []).map((r) => ({
    step: plain(r[0]),
    decision: withoutClaimRefs(plain(r[1])),
    why: withoutClaimRefs(plain(r[2])),
    whatWouldChange: withoutClaimRefs(plain(r[3])),
  }));
  if (!trace.length) problems.push("The Hero decision trace was not found.");

  /* --- the short prose blocks -------------------------------------------- */
  const strategy = want("03 EXPERIENCE STRATEGY")
    .split("\n")
    .filter((l) => l.trim().startsWith(">"))
    .map((l) => l.replace(/^>\s*/, "").trim())
    .join(" ");

  const configuration = (table(want("04 CONFIGURATION"))?.rows ?? []).map((r) => ({
    layer: plain(r[0]),
    role: plain(r[1]),
    details: withoutClaimRefs(plain(r[2])),
  }));

  return {
    executiveRecommendation: withoutClaimRefs(
      want("A.0 Executive Recommendation").replace(/\*\*/g, "").trim(),
    ),
    experienceStrategy: strategy,
    context,
    diagnosis: bullets(want("02 DIAGNOSIS")).map((b) => withoutClaimRefs(plain(b))),
    configuration,
    formats,
    journey,
    requirements,
    derivedOrder,
    relationships,
    measurement,
    rationale: (table(want("08 RATIONALE"))?.rows ?? []).map(
      (r): RationaleRow => ({
        decision: plain(r[0]),
        chosen: plain(r[1]),
        rejected: plain(r[2]),
        why: withoutClaimRefs(plain(r[3])),
      }),
    ),
    uncertainty: bullets(want("09 UNCERTAINTY")).map((b) => withoutClaimRefs(plain(b))),
    handoff,
    trace,
  };
}

function buildHandoff(body: string): DesignHandoff {
  const items = bullets(body).map((b) => plain(b));
  const pick = (needle: string): string => {
    const hit = items.find((i) => i.toUpperCase().startsWith(needle.toUpperCase()));
    if (!hit) return "";
    const colon = hit.indexOf(":");
    return colon === -1 ? hit : hit.slice(colon + 1).trim();
  };
  const split = (text: string): string[] =>
    text
      .replace(/\.$/, "")
      .split(/;\s*/)
      .map((s) => s.replace(/^\(\d+\)\s*/, "").trim())
      .filter(Boolean);

  return {
    principle: pick("EXPERIENCE PRINCIPLE"),
    primaryLayer: pick("PRIMARY LAYER"),
    supportingLayer: pick("SUPPORTING LAYER"),
    mustEnable: split(pick("MUST ENABLE")),
    mustAvoid: split(pick("MUST AVOID")),
    programmePriorities: split(pick("PROGRAMME PRIORITIES")),
    spatialRelationships: pick("SPATIAL RELATIONSHIPS"),
    atmosphere: split(
      pick("ATMOSPHERE / EXPRESSION").replace(/^\(strategic qualities only\)\s*:?\s*/i, ""),
    ),
  };
}

/* ---------------------------------------------------------------------------
   Contrasts — prose under bold block headings
   ------------------------------------------------------------------------ */

function buildContrast(key: "A" | "C", md: string | null): Contrast | null {
  if (!md) return null;
  const secs = sections(md);
  const body =
    findSection(secs, key === "A" ? "G. Contrast A" : "H. Contrast C") ?? md;
  const blocks = boldBlocks(body);
  const out: { heading: string; body: string }[] = [];
  for (const [heading, text] of blocks) {
    const clean = withoutClaimRefs(text).trim();
    if (clean) out.push({ heading: plain(heading), body: clean });
  }
  const title = (md.split("\n")[0] ?? "").replace(/^#\s*/, "").trim();
  return { key, title, blocks: out };
}

/* ---------------------------------------------------------------------------
   The one entry point
   ------------------------------------------------------------------------ */

const ABSENT: Demonstration = {
  state: { kind: "absent" },
  manifest: null,
  flow: [],
  whatThisIsNot: [],
  scenarioInputs: [],
  ownerAssumptions: [],
  decisions: {},
  claims: [],
  validationSources: [],
  hero: null,
  sensitivity: [],
  sensitivityResult: "",
  contrasts: [],
  compare: [],
  compareReading: "",
  contribution: [],
  assessment: [],
  openDecisions: [],
  visualInputs: [],
};

let cached: Demonstration | null = null;

function build(): Demonstration {
  const manifestRaw = read(FILES.manifest);
  const fullRaw = read(FILES.full);
  const recordsRaw = read(FILES.records);

  if (!manifestRaw && !fullRaw && !recordsRaw) return ABSENT;

  const problems: string[] = [];

  /* --- manifest ----------------------------------------------------------- */
  let manifest: DemoManifest | null = null;
  if (manifestRaw) {
    try {
      const m = JSON.parse(manifestRaw) as Raw;
      manifest = {
        packageVersion: str(m, "package_version", "version not stated"),
        createdAt: str(m, "created_at"),
        sourceVersion: str(m, "source_demonstration_version"),
        publicSafe: bool(m, "public_safe"),
        coreModified: bool(m, "canonical_core_modified"),
        frameworkModified: bool(m, "framework_modified"),
        kpiModified: bool(m, "kpi_architecture_modified"),
        briefSystemModified: bool(m, "brief_system_modified"),
        newResearch: bool(m, "new_research_performed"),
        productState: strings(m, "product_state"),
        layers: list(m, "layers"),
        sourceLegend: list(m, "source_legend"),
        renderingsIncluded: bool(m, "renderings_included"),
        floorPlansIncluded: bool(m, "floor_plans_included"),
      };
    } catch {
      problems.push("manifest.json could not be read as JSON.");
    }
  } else {
    problems.push("manifest.json is missing, so the package version is unknown.");
  }

  /* A package that says it changed something it must not have is a stop
     sign, not a style note. */
  if (manifest) {
    if (!manifest.publicSafe) problems.push("The manifest does not mark this package public-safe.");
    if (manifest.coreModified) problems.push("The manifest reports canonical Research Core was modified.");
    if (manifest.frameworkModified) problems.push("The manifest reports the Framework was modified.");
    if (manifest.kpiModified) problems.push("The manifest reports the KPI architecture was modified.");
    if (manifest.briefSystemModified) problems.push("The manifest reports the Brief system was modified.");
    if (manifest.renderingsIncluded || manifest.floorPlansIncluded) {
      problems.push("The manifest reports renderings or floor plans in the package.");
    }
  }

  /* --- records ------------------------------------------------------------ */
  const records = recordsRaw ? jsonl(recordsRaw, FILES.records, problems) : [];
  const validationRaw = read(FILES.validation);
  const validationRecords = validationRaw
    ? jsonl(validationRaw, FILES.validation, problems)
    : [];

  const provenance = new Map<string, Raw>();
  for (const r of records) {
    if (str(r, "record_type") === "provenance") provenance.set(str(r, "claim_ref"), r);
  }

  const claims: Claim[] = records
    .filter(
      (r) => str(r, "record_type") === "claim" && str(r, "layer") === "final_demonstration",
    )
    .map((r): Claim => {
      const ref = str(r, "claim_ref");
      const prov = provenance.get(ref);
      /* The only thing read out of the internal layer: whether any of this
         claim's sources carries the SFIA / OIA / PAC family flag. */
      let pacFamily = false;
      const sources = prov?.sources;
      if (Array.isArray(sources)) {
        for (const s of sources) {
          if (!s || typeof s !== "object") continue;
          const flags = (s as Raw).flags;
          if (Array.isArray(flags) && flags.some((f) => typeof f === "string" && PAC_FLAG.test(f))) {
            pacFamily = true;
          }
        }
      }
      const rawLabel = str(r, "label");
      return {
        ref,
        case: str(r, "case"),
        rawLabel,
        label: toLabel(rawLabel),
        text: str(r, "text"),
        legends: toLegends(list(r, "source_legend")),
        pacFamily,
      };
    });

  const decisions: Record<string, CaseDecision> = {};
  for (const r of records) {
    if (str(r, "record_type") !== "case_decision") continue;
    const key = str(r, "case") as CaseDecision["key"];
    decisions[key] = {
      key,
      inputs: str(r, "inputs"),
      inputsLabel: str(r, "inputs_label"),
      primaryLayer: str(r, "primary_layer"),
      supporting: str(r, "supporting"),
      culture: str(r, "culture"),
      proofLevel: str(r, "proof_level"),
      participationStructure: str(r, "participation_structure"),
      format: str(r, "format"),
      permanence: str(r, "permanence"),
      successStage: str(r, "success_stage"),
      primaryKpi: str(r, "primary_kpi"),
      primaryKpiStatus: str(r, "primary_kpi_status"),
      processKpis: list(r, "process_kpis"),
      diagnostic: str(r, "diagnostic"),
      commercial: str(r, "commercial"),
      window: str(r, "window"),
      repair: str(r, "repair"),
      host: str(r, "host"),
      participationNote: str(r, "participation_note"),
      cultureCadence: str(r, "culture_cadence"),
    };
  }
  for (const key of ["Hero", "Sensitivity", "A", "C"]) {
    if (!decisions[key]) problems.push(`The approved decision record for case "${key}" is missing.`);
  }

  const validationSources: ValidationSource[] = validationRecords.map((r) => ({
    id: str(r, "id"),
    label: str(r, "label"),
    url: str(r, "url"),
    title: str(r, "title"),
    publisherType: str(r, "public_source_type"),
    official: str(r, "official_status"),
    interested: str(r, "interested_status"),
    usedFor: str(r, "used_for"),
    summary: str(r, "summary"),
    accessed: str(r, "accessed"),
    presentationUse: str(r, "presentation_use"),
    coreStatus: str(r, "core_status"),
  }));

  /* --- the Markdown ------------------------------------------------------- */
  const full = fullRaw ? sections(fullRaw) : new Map<string, string>();
  if (!fullRaw) problems.push("final-demonstration.md is missing.");

  const head = full.get("") ?? "";
  const headTable = table(head);
  const scenarioInputs: ScenarioRow[] = (headTable?.rows ?? []).map((r) => ({
    case: plain(r[0]),
    brand: plain(r[1]),
    activity: plain(r[2]),
    market: plain(r[3]),
    objective: plain(r[4]),
    valuePosition: plain(r[5]),
  }));

  const assumptionsBody = findSection(full, "Owner demonstration assumptions") ?? "";
  const ownerAssumptions = (table(assumptionsBody)?.rows ?? []).map((r) => ({
    case: plain(r[0]),
    assumption: plain(r[1]),
  }));

  const sensitivityBody = findSection(full, "C. Hero Sensitivity Test") ?? "";
  const sensitivity: SensitivityRow[] = (table(sensitivityBody)?.rows ?? []).map((r) => ({
    dimension: plain(r[0]),
    hero: withoutClaimRefs(plain(r[1])),
    variant: withoutClaimRefs(plain(r[2])),
    whatChanged: withoutClaimRefs(plain(r[3])),
  }));
  const sensitivityResult = withoutClaimRefs(
    sensitivityBody
      .split("\n")
      .find((l) => l.trim().startsWith("Result:"))
      ?.replace(/^Result:\s*/, "")
      .trim() ?? "",
  );

  const compareBody = findSection(full, "I. Cross-Case Comparison") ?? "";
  const compare: CompareRow[] = (table(compareBody)?.rows ?? []).map((r) => ({
    dimension: plain(r[0]),
    hero: plain(r[1]),
    contrastA: plain(r[2]),
    contrastC: plain(r[3]),
  }));
  const compareReading =
    compareBody
      .split("\n")
      .find((l) => l.trim().startsWith("Reading:"))
      ?.replace(/^Reading:\s*/, "")
      .trim() ?? "";

  const contributionBody = findSection(full, "J. System Contribution") ?? "";
  const contribution = (table(contributionBody)?.rows ?? []).map((r) => ({
    case: plain(r[0]),
    input: plain(r[1]),
    evidence: withoutClaimRefs(plain(r[2])),
    decision: plain(r[3]),
    inference: plain(r[4]),
    handoff: plain(r[5]),
  }));

  const visualBody = findSection(full, "K. Visual Brief Inputs") ?? "";
  const visualInputs = (table(visualBody)?.rows ?? []).map((r) => ({
    visual: plain(r[0]),
    purpose: plain(r[1]),
    information: plain(r[2]),
    type: plain(r[3]),
  }));

  const assessmentBody = findSection(full, "M. Final Thesis Demonstration Assessment") ?? "";
  const assessment = assessmentBody
    .split(/\n(?=\d+\.\s+\*\*)/)
    .map((block) => {
      const m = /\*\*(.+?)\*\*\s*(.*)/s.exec(block);
      if (!m) return null;
      return { question: plain(m[1]).trim(), answer: withoutClaimRefs(plain(m[2])).trim() };
    })
    .filter((x): x is { question: string; answer: string } => !!x && !!x.answer);

  const openBody = findSection(full, "N. Open Owner Decisions") ?? "";
  const openDecisions = openBody
    .split(/\n(?=\d+\.\s)/)
    .map((b) => withoutClaimRefs(plain(b.replace(/^\d+\.\s*/, ""))).trim())
    .filter((b) => b && !b.startsWith("Status after"));

  const hero = buildHero(full, problems);

  const contrasts = [
    buildContrast("A", read(FILES.contrastA)),
    buildContrast("C", read(FILES.contrastC)),
  ].filter((c): c is Contrast => !!c);
  if (contrasts.length !== 2) problems.push("A condensed contrast brief is missing.");

  /* The flow and the "what this is not" list are stated in the notes file and
     in the document head. Read from the notes, which states them as lists. */
  const notes = read(FILES.notes) ?? "";
  const notesSecs = sections(notes);
  const flow = (findSection(notesSecs, "Intended public flow") ?? "")
    .replace(/\*\*/g, "")
    .split(/→/)
    .map((s) => s.trim())
    .filter(Boolean);
  const whatThisIsNot = bullets(findSection(notesSecs, "What to integrate") ?? "").map((b) =>
    plain(b),
  );

  return {
    state: { kind: "ok", problems },
    manifest,
    flow,
    whatThisIsNot,
    scenarioInputs,
    ownerAssumptions,
    decisions,
    claims,
    validationSources,
    hero,
    sensitivity,
    sensitivityResult,
    contrasts,
    compare,
    compareReading,
    contribution,
    assessment,
    openDecisions,
    visualInputs,
  };
}

/* The approved package is not committed, so a deployed build reads the
   committed export instead. See the long note in `framework/package.ts` for
   why the export is imported rather than read from disk, and why the package
   still wins wherever it is installed. */

function fromExport(): Demonstration | null {
  const d = PUBLIC_RUNTIME as unknown as Demonstration;
  return d?.state?.kind === "ok" ? d : null;
}

/** The demonstration, memoised in production only — the same rule the rest
 *  of the Atlas follows. */
export function getDemonstration(): Demonstration {
  if (process.env.NODE_ENV === "production" && cached) return cached;
  const built = fs.existsSync(DIR) ? build() : (fromExport() ?? build());
  if (process.env.NODE_ENV === "production") cached = built;
  return built;
}

/* ---------------------------------------------------------------------------
   Lookups
   ------------------------------------------------------------------------ */

export function claimsFor(demo: Demonstration, caseKey: string): Claim[] {
  return demo.claims.filter((c) => c.case === caseKey);
}

export function claimByRef(demo: Demonstration, ref: string): Claim | null {
  return demo.claims.find((c) => c.ref === ref) ?? null;
}

/** True where the package is installed and the Hero could be assembled —
 *  the one check every demonstration page makes before rendering. */
export function demonstrationReady(demo: Demonstration): boolean {
  return demo.state.kind === "ok" && !!demo.hero && Object.keys(demo.decisions).length > 0;
}
