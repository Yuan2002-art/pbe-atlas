import fs from "node:fs";
import path from "node:path";

import PUBLIC_RUNTIME from "@/data/public-runtime/strategy.json";

import type {
  ArchetypeBrief,
  BrandExperienceModule,
  BriefBlock,
  Chain,
  ChainRules,
  CommercialLadder,
  ConsumerValidation,
  ContextCondition,
  CultureModule,
  DecisionTableRule,
  DiagnosisStep,
  FailureMode,
  FrameworkManifest,
  FrameworkPackage,
  FormatRule,
  InputField,
  JourneyRule,
  KpiRule,
  LayerName,
  LayerRule,
  LayerSelectionRules,
  MeasurementCard,
  MeasurementMethod,
  ObjectiveFamily,
  PrivacyDefaults,
  ProofStage,
  QualityAxes,
  RequirementRule,
  ScenarioInput,
  TimeWindowDefaults,
  TranslationRule,
} from "@/strategy/framework/types";

/* ===========================================================================
   The Framework adapter — the ONLY file that touches the handoff package.

   Same boundary the Atlas keeps everywhere else: `lib/content.ts` for the
   Markdown records, `research/core/snapshot.ts` for Evidence,
   `research/reading/handoff.ts` for the Reading package, and this for the
   Framework. Everything above it speaks in view models, so if the package
   ever becomes an API this becomes a client and nothing else changes.

   THE RULE THAT GOVERNS THIS FILE

   **The package is the authority on decision logic. Nothing here invents a
   rule, and nothing here reads a rule out of Evidence.** Record counts in the
   Atlas say what brands have done; they never say what a brand should do.
   Where the package has no rule for a case, the interface says so — it does
   not fall back on a guess.

   HOW PUBLIC SAFETY IS ENFORCED, IN ONE LINE

   Every record carries `layer`. The package's own internal codes — the F1–F6
   theme codes behind the Context Conditions and the N1–N12 node codes behind
   the diagnosis steps — live exclusively inside records marked
   `appendix_internal_traceability`. `primaryOnly()` drops those records
   before anything is projected, so the codes cannot reach a view model, let
   alone a page. The one exception is deliberate and narrow: the objective
   families' evidence hedges are read out of their appendix records, because
   a thin-evidence warning belongs beside the objective it qualifies. Those
   carry evidence ids and no theme or node codes, and the ids render only
   inside the provenance disclosure.

   NEVER THROWS. A missing, truncated or malformed package is a state the
   pages render, not an exception that takes the site down. The whole product
   is a decision-support system over somebody else's export; the failure mode
   that matters is a page that quietly shows half a framework, so every
   shortfall is collected into `state.problems` and surfaced.
   =========================================================================== */

const DIR = path.join(process.cwd(), "framework-handoff", "latest");

const FILES = {
  manifest: "manifest.json",
  decision: "decision-framework.jsonl",
  kpi: "kpi-measurement.jsonl",
  brief: "experience-brief-system.jsonl",
  owner: "owner-decisions.md",
} as const;

type Raw = Record<string, unknown>;

/* ---------------------------------------------------------------------------
   Tiny, total readers. Each returns a usable value or a stated fallback.
   ------------------------------------------------------------------------ */

function readFile(name: string): string | null {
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

function strOrNull(r: Raw, key: string): string | null {
  const v = r[key];
  return typeof v === "string" ? v : null;
}

function bool(r: Raw, key: string, fallback = false): boolean {
  const v = r[key];
  return typeof v === "boolean" ? v : fallback;
}

function num(r: Raw, key: string, fallback: number): number {
  const v = r[key];
  return typeof v === "number" && Number.isFinite(v) ? v : fallback;
}

function list(r: Raw, key: string): string[] {
  const v = r[key];
  if (!Array.isArray(v)) return [];
  return v.filter((x): x is string => typeof x === "string");
}

function obj(r: Raw, key: string): Raw | null {
  const v = r[key];
  return v && typeof v === "object" && !Array.isArray(v) ? (v as Raw) : null;
}

function rows(r: Raw, key: string): Raw[] {
  const v = r[key];
  if (!Array.isArray(v)) return [];
  return v.filter((x): x is Raw => !!x && typeof x === "object" && !Array.isArray(x));
}

/** Parse JSON Lines, reporting the lines it could not read rather than
 *  stopping at the first one. A package half-written by an interrupted export
 *  should render the half that is sound and say what is missing. */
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

/** The public-safety gate. Everything projected into a view model passes
 *  through here first, so an appendix record cannot reach a page by being
 *  forgotten at one call site. */
function primaryOnly(records: Raw[]): Raw[] {
  return records.filter((r) => str(r, "layer") === "primary");
}

function ofType(records: Raw[], type: string): Raw[] {
  return records.filter((r) => str(r, "record_type") === type);
}

/* ---------------------------------------------------------------------------
   Manifest
   ------------------------------------------------------------------------ */

function toManifest(raw: Raw): FrameworkManifest {
  const strings = (key: string): Record<string, string> => {
    const o = obj(raw, key);
    if (!o) return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(o)) {
      if (typeof v === "string") out[k] = v;
    }
    return out;
  };
  return {
    packageVersion: str(raw, "package_version", "version not stated"),
    createdAt: str(raw, "created_at"),
    publicSafe: bool(raw, "public_safe"),
    coreModified: bool(raw, "canonical_core_modified"),
    newResearch: bool(raw, "new_research_performed"),
    versions: strings("included_versions"),
    approvals: strings("owner_approved_status"),
    productState: strings("product_state"),
  };
}

/* ---------------------------------------------------------------------------
   Context Conditions
   ------------------------------------------------------------------------ */

/** A url-safe key from the client-facing name. Derived rather than written
 *  down so a renamed condition cannot end up with a key that still says the
 *  old name — and so the package's own theme codes are never needed for
 *  addressing. */
export function conditionKey(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toCondition(r: Raw): ContextCondition {
  const status = str(r, "status");
  return {
    key: conditionKey(str(r, "name")),
    name: str(r, "name"),
    status,
    meaning: str(r, "meaning"),
    ifOn: str(r, "if_on"),
    ifOff: str(r, "if_off"),
    invariant: str(r, "invariant"),
    measurementEffect: str(r, "measurement_effect"),
    /* The package marks exactly one condition as having no directional state.
       Reading that off `status` rather than naming the condition means a
       second weak condition in a later package behaves correctly with no
       code change. */
    directional: !/weak|open/i.test(status),
  };
}

/* ---------------------------------------------------------------------------
   Objective families, with their evidence hedge
   ------------------------------------------------------------------------ */

function toObjectives(decision: Raw[]): ObjectiveFamily[] {
  /* The hedge lives in the appendix layer, keyed by the family's name. It is
     read here and nowhere else; `thinEvidence` is a caution printed beside
     the objective, and the ids go only to the provenance disclosure. */
  const hedge = new Map<string, Raw>();
  for (const r of ofType(decision, "traceability")) {
    const item = str(r, "item");
    if (item) hedge.set(item, r);
  }

  return primaryOnly(ofType(decision, "objective_family")).map((r) => {
    const name = str(r, "name");
    const h = hedge.get(name);
    return {
      key: str(r, "key"),
      name,
      isDefault: bool(r, "default"),
      status: strOrNull(r, "status"),
      defaultSuccessStage: strOrNull(r, "default_success_stage"),
      chain: strOrNull(r, "chain"),
      typicalPrimaryLayer: strOrNull(r, "typical_primary_layer"),
      note: strOrNull(r, "note"),
      thinEvidence: h ? bool(h, "thin_evidence") : false,
      evidenceStatus: h ? strOrNull(h, "evidence_status") : null,
      evidenceIds: h ? list(h, "evidence_ids") : [],
    };
  });
}

/* ---------------------------------------------------------------------------
   Archetypes — the three approved Briefs, read as written
   ------------------------------------------------------------------------ */

function briefRecords(brief: Raw[]): Map<string, Raw[]> {
  const byId = new Map<string, Raw[]>();
  for (const r of primaryOnly(brief)) {
    const id = str(r, "brief");
    if (!id) continue;
    const bucket = byId.get(id);
    if (bucket) bucket.push(r);
    else byId.set(id, [r]);
  }
  return byId;
}

function toArchetype(id: string, records: Raw[]): ArchetypeBrief {
  const pick = (type: string): Raw | null =>
    records.find((r) => str(r, "record_type") === type) ?? null;

  const head = records[0] ?? {};
  const inputs = pick("brief_inputs");
  const diagnosis = pick("brief_diagnosis");
  const config = pick("brief_layer_configuration");
  const format = pick("brief_format");
  const journey = pick("brief_journey");
  const req = pick("brief_programme_requirements");
  const plan = pick("brief_measurement_plan");
  const rationale = pick("brief_rationale");
  const unknowns = pick("brief_unknowns");
  const handoff = pick("brief_design_handoff");

  const layers: Record<string, { role: string; detail: Record<string, unknown> }> = {};
  const rawLayers = config ? obj(config, "layers") : null;
  if (rawLayers) {
    for (const [name, value] of Object.entries(rawLayers)) {
      if (!value || typeof value !== "object") continue;
      const v = value as Raw;
      layers[name] = {
        role: str(v, "role", "Not needed"),
        detail: (obj(v, "detail") ?? {}) as Record<string, unknown>,
      };
    }
  }

  const permanenceRaw = format ? obj(format, "permanence") : null;
  const permLayers: Record<string, string[]> = {};
  const permLayersRaw = permanenceRaw ? obj(permanenceRaw, "layers") : null;
  if (permLayersRaw) {
    for (const [name, value] of Object.entries(permLayersRaw)) {
      if (Array.isArray(value)) {
        permLayers[name] = value.filter((x): x is string => typeof x === "string");
      }
    }
  }

  const quality: Record<string, string> = {};
  const qRaw = plan ? obj(plan, "quality") : null;
  if (qRaw) {
    for (const [k, v] of Object.entries(qRaw)) {
      if (typeof v === "string") quality[k] = v;
    }
  }

  const elementList = (r: Raw | null, key: string) =>
    r
      ? rows(r, key).map((x) => ({ element: str(x, "element"), why: str(x, "why") }))
      : [];

  return {
    id,
    archetype: str(head, "archetype"),
    label: str(head, "label", "test archetype — no final brand assigned"),
    isFinalDemonstration: bool(head, "is_final_demonstration"),
    brandAssigned: strOrNull(head, "brand_assigned"),
    inputs: inputs
      ? {
          brand: list(inputs, "brand"),
          activity: list(inputs, "activity"),
          market: list(inputs, "market"),
          objective: list(inputs, "objective"),
          value: list(inputs, "value"),
          context: list(inputs, "context"),
        }
      : null,
    diagnosis: diagnosis
      ? {
          profile: str(diagnosis, "profile"),
          baseline: str(diagnosis, "baseline"),
          differentiation: str(diagnosis, "differentiation"),
          proof: str(diagnosis, "proof"),
          culture: str(diagnosis, "culture"),
          structure: str(diagnosis, "structure"),
        }
      : null,
    configuration: config
      ? { experienceStrategy: str(config, "experience_strategy"), layers }
      : null,
    format: format
      ? {
          chosen: str(format, "chosen"),
          why: str(format, "why"),
          whyNot: rows(format, "why_not").map((x) => ({
            q: str(x, "q"),
            a: str(x, "a"),
          })),
          permanence: permanenceRaw
            ? {
                chosen: str(permanenceRaw, "chosen"),
                why: str(permanenceRaw, "why"),
                layers: permLayers,
              }
            : null,
        }
      : null,
    journey: journey
      ? rows(journey, "moments").map((x) => ({
          moment: str(x, "moment"),
          text: str(x, "text"),
        }))
      : [],
    requirements: req
      ? {
          required: elementList(req, "required"),
          optional: elementList(req, "optional"),
          notNeeded: elementList(req, "not_needed"),
          spatialRelationships: list(req, "spatial_relationships"),
        }
      : null,
    measurement: plan
      ? {
          objective: str(plan, "objective"),
          stage: str(plan, "stage"),
          primary: str(plan, "primary"),
          process: list(plan, "process"),
          diagnostic: str(plan, "diagnostic"),
          commercial: str(plan, "commercial"),
          method: str(plan, "method"),
          window: str(plan, "window"),
          quality,
          limit: str(plan, "limit"),
          cv: str(plan, "cv"),
          privacy: str(plan, "privacy"),
          failure: str(plan, "failure"),
        }
      : null,
    rationale: rationale
      ? rows(rationale, "rows").map((x) => ({
          decision: str(x, "decision"),
          chosen: str(x, "chosen"),
          rejected: str(x, "rejected"),
          why: str(x, "why"),
        }))
      : [],
    unknowns: unknowns
      ? {
          basis: str(unknowns, "basis"),
          inference: str(unknowns, "inference"),
          unknown: str(unknowns, "unknown"),
          change: str(unknowns, "change"),
        }
      : null,
    designHandoff: handoff
      ? {
          principle: str(handoff, "principle"),
          primary: str(handoff, "primary"),
          supporting: str(handoff, "supporting"),
          enable: list(handoff, "enable"),
          avoid: list(handoff, "avoid"),
          atmosphere: list(handoff, "atmosphere"),
        }
      : null,
  };
}

/* ---------------------------------------------------------------------------
   Scenario Inputs — read from the owner-decisions table
   ------------------------------------------------------------------------ */

/** The future demonstration scenarios live in one Markdown table in
 *  `owner-decisions.md`. They are read, never derived, and every field is a
 *  Scenario Input: an owner's decision about what to demonstrate later, not
 *  a finding and not a Brief. Parsing fails soft — an unreadable table means
 *  no scenarios are offered, never a wrong one. */
function toScenarios(md: string | null): ScenarioInput[] {
  if (!md) return [];
  const lines = md.split(/\r?\n/);
  const out: ScenarioInput[] = [];
  let inTable = false;
  for (const line of lines) {
    const t = line.trim();
    if (!t.startsWith("|")) {
      if (inTable) break;
      continue;
    }
    const cells = t
      .split("|")
      .slice(1, -1)
      .map((c) => c.trim());
    if (cells.length < 6) continue;
    if (/^-+$/.test(cells[0].replace(/[^-]/g, "-")) && cells[0].includes("-")) continue;
    if (/^role$/i.test(cells[0])) {
      inTable = true;
      continue;
    }
    if (!inTable) continue;
    out.push({
      role: cells[0],
      brand: cells[1],
      activity: cells[2],
      market: cells[3],
      objective: cells[4],
      relatedArchetype: cells[5],
    });
  }
  return out;
}

/* ---------------------------------------------------------------------------
   The one entry point
   ------------------------------------------------------------------------ */

const ABSENT: FrameworkPackage = {
  state: { kind: "absent" },
  manifest: null,
  flow: [],
  contextConditions: [],
  inputFields: [],
  objectives: [],
  diagnosisSteps: [],
  layerRules: [],
  layerSelection: null,
  formatRules: [],
  invariants: [],
  rationaleRows: null,
  generalChain: null,
  proofChain: null,
  chainRules: null,
  stageDefaults: {},
  measurementCards: [],
  kpiRule: null,
  proofStages: [],
  cultureModule: null,
  brandExperienceModule: null,
  commercialLadder: null,
  qualityAxes: null,
  privacy: null,
  timeWindows: null,
  methods: [],
  consumerValidation: [],
  briefBlocks: [],
  briefScreens: "3–5",
  translationRules: [],
  journeyRules: [],
  requirementRules: [],
  archetypes: [],
  scenarios: [],
  failureModes: [],
};

let cached: FrameworkPackage | null = null;

function build(): FrameworkPackage {
  const manifestRaw = readFile(FILES.manifest);
  const decisionRaw = readFile(FILES.decision);
  const kpiRaw = readFile(FILES.kpi);
  const briefRaw = readFile(FILES.brief);
  const ownerRaw = readFile(FILES.owner);

  if (!manifestRaw && !decisionRaw && !kpiRaw && !briefRaw) return ABSENT;

  const problems: string[] = [];

  let manifest: FrameworkManifest | null = null;
  if (manifestRaw) {
    try {
      const parsed: unknown = JSON.parse(manifestRaw);
      if (parsed && typeof parsed === "object") manifest = toManifest(parsed as Raw);
      else problems.push("manifest.json is not an object.");
    } catch {
      problems.push("manifest.json could not be read as JSON.");
    }
  } else {
    problems.push("manifest.json is missing, so the package version is unknown.");
  }

  const decision = decisionRaw ? jsonl(decisionRaw, FILES.decision, problems) : [];
  const kpi = kpiRaw ? jsonl(kpiRaw, FILES.kpi, problems) : [];
  const brief = briefRaw ? jsonl(briefRaw, FILES.brief, problems) : [];

  if (!decision.length) problems.push("The decision framework holds no records.");
  if (!kpi.length) problems.push("The measurement architecture holds no records.");
  if (!brief.length) problems.push("The Brief system holds no records.");

  /* --- decision framework ------------------------------------------------ */
  const flowRec = primaryOnly(ofType(decision, "flow"))[0] ?? null;
  const selectionRec = primaryOnly(ofType(decision, "layer_selection_rules"))[0] ?? null;
  const invariantRec = primaryOnly(ofType(decision, "invariants"))[0] ?? null;
  const rationaleRec = primaryOnly(ofType(decision, "rationale_rule"))[0] ?? null;

  const layerSelection: LayerSelectionRules | null = selectionRec
    ? {
        rules: list(selectionRec, "rules"),
        maxCoPrimary: num(selectionRec, "max_co_primary", 2),
        defaultPrimary: num(selectionRec, "default_primary", 1),
        threeCoPrimaryAllowed: bool(selectionRec, "three_co_primary_allowed"),
      }
    : null;

  const layerRules: LayerRule[] = primaryOnly(ofType(decision, "layer_rule")).map((r) => ({
    layer: str(r, "layer_name") as LayerName,
    roles: list(r, "roles") as LayerRule["roles"],
    rule: str(r, "rule"),
  }));

  const formatRules: FormatRule[] = primaryOnly(ofType(decision, "format_rule")).map(
    (r) => ({
      configuration: str(r, "configuration"),
      candidateFormats: list(r, "candidate_formats"),
    }),
  );

  const rationaleRows: DecisionTableRule | null = rationaleRec
    ? {
        mandatoryRows: list(rationaleRec, "mandatory_rows"),
        rowFields: list(rationaleRec, "row_fields"),
      }
    : null;

  /* --- measurement ------------------------------------------------------- */
  const chains = primaryOnly(ofType(kpi, "chain")).map(
    (r): Chain => ({ name: str(r, "name"), stages: list(r, "stages") }),
  );
  const generalChain = chains.find((c) => /general/i.test(c.name)) ?? null;
  const proofChain = chains.find((c) => /proof/i.test(c.name)) ?? null;

  const rulesRec = primaryOnly(ofType(kpi, "rules"))[0] ?? null;
  const chainRules: ChainRules | null = rulesRec
    ? {
        notEqual: list(rulesRec, "not_equal_rules"),
        guards: list(rulesRec, "guards"),
        culture: str(rulesRec, "culture"),
        mergeChains: bool(rulesRec, "merge_chains"),
      }
    : null;

  const stageDefaults: FrameworkPackage["stageDefaults"] = {};
  for (const r of primaryOnly(ofType(kpi, "objective_stage_default"))) {
    stageDefaults[str(r, "objective")] = {
      stage: strOrNull(r, "stage"),
      chain: strOrNull(r, "chain"),
    };
  }

  const measurementCards: MeasurementCard[] = primaryOnly(
    ofType(kpi, "measurement_card"),
  ).map((r) => ({
    objective: str(r, "objective"),
    recommendedSuccessStage: str(r, "recommended_success_stage"),
    whyThisStage: str(r, "why_this_stage"),
    coreMetricFamily: str(r, "core_metric_family"),
    supportingMetrics: str(r, "supporting_metrics"),
    collectionMethod: str(r, "collection_method"),
    minimumDataNeeded: str(r, "minimum_data_needed"),
    interpretationLimit: str(r, "interpretation_limit"),
    wrongProxies: str(r, "wrong_proxies"),
    consumerSideDataRequired: str(r, "consumer_side_data_required"),
    evidenceStatusOfLogic: str(r, "evidence_status_of_the_measurement_logic"),
    consumerSideStatus: strOrNull(r, "consumer_side_status"),
  }));

  const kpiRec = primaryOnly(ofType(kpi, "kpi_rule"))[0] ?? null;
  const kpiRule: KpiRule | null = kpiRec
    ? {
        primary: num(kpiRec, "primary", 1),
        process: str(kpiRec, "process", "1–2"),
        diagnosticOptional: num(kpiRec, "diagnostic_optional", 1),
        businessLinkageOptional: num(kpiRec, "business_linkage_optional", 1),
        ceiling: num(kpiRec, "ceiling", 5),
        ceilingCoPrimary: num(kpiRec, "ceiling_co_primary", 6),
        unmeasurablePrimary: str(kpiRec, "unmeasurable_primary", "planned — not yet measurable"),
        proxySubstitution: bool(kpiRec, "proxy_substitution"),
      }
    : null;

  const proofStages: ProofStage[] = primaryOnly(ofType(kpi, "proof_stage")).map((r) => ({
    stage: str(r, "stage"),
    metricFamily: str(r, "metric_family"),
    method: str(r, "method"),
    consumerSide: bool(r, "consumer_side"),
    consumerSideStatus: strOrNull(r, "consumer_side_status"),
    limit: str(r, "limit"),
  }));

  const cultureRec = primaryOnly(ofType(kpi, "culture_module"))[0] ?? null;
  const cultureModule: CultureModule | null = cultureRec
    ? {
        dimensions: rows(cultureRec, "dimensions").map((d) => ({
          name: str(d, "name"),
          type: str(d, "type"),
          condition: strOrNull(d, "condition"),
        })),
        excluded: list(cultureRec, "excluded"),
        intentToReturn: str(cultureRec, "intent_to_return"),
        compositeScore: bool(cultureRec, "composite_score"),
        consumerSideStatus: strOrNull(cultureRec, "consumer_side_status"),
        minProcessStage: str(cultureRec, "min_process_stage"),
        intendedStage: str(cultureRec, "intended_stage"),
      }
    : null;

  const beRec = primaryOnly(ofType(kpi, "brand_experience_module"))[0] ?? null;
  const brandExperienceModule: BrandExperienceModule | null = beRec
    ? {
        core: list(beRec, "core"),
        comparisonOnly: list(beRec, "comparison_only"),
        diagnostic: list(beRec, "diagnostic"),
        compositeScore: bool(beRec, "composite_score"),
        consumerSideStatus: strOrNull(beRec, "consumer_side_status"),
      }
    : null;

  const ladderRec = primaryOnly(ofType(kpi, "commercial_ladder"))[0] ?? null;
  const commercialLadder: CommercialLadder | null = ladderRec
    ? {
        levels: rows(ladderRec, "levels").map((l) => ({
          level: str(l, "level"),
          shows: str(l, "shows"),
          reporting: str(l, "reporting"),
        })),
        storeContextCountsAsSuccess: bool(ladderRec, "store_context_counts_as_success"),
      }
    : null;

  const axesRec = primaryOnly(ofType(kpi, "quality_axes"))[0] ?? null;
  const qualityAxes: QualityAxes | null = axesRec
    ? (() => {
        const axes: Record<string, string[]> = {};
        const a = obj(axesRec, "axes");
        if (a) {
          for (const [k, v] of Object.entries(a)) {
            if (Array.isArray(v)) {
              axes[k] = v.filter((x): x is string => typeof x === "string");
            }
          }
        }
        return { axes, combinedScore: bool(axesRec, "combined_score") };
      })()
    : null;

  const privacyRec = primaryOnly(ofType(kpi, "privacy_defaults"))[0] ?? null;
  const privacy: PrivacyDefaults | null = privacyRec
    ? {
        items: list(privacyRec, "items"),
        retentionPeriod: str(privacyRec, "retention_period", "configurable"),
        globalDefaultRetention: strOrNull(privacyRec, "global_default_retention"),
      }
    : null;

  const windowRec = primaryOnly(ofType(kpi, "time_window_defaults"))[0] ?? null;
  const timeWindows: TimeWindowDefaults | null = windowRec
    ? (() => {
        const defaults: Record<string, string> = {};
        const d = obj(windowRec, "defaults");
        if (d) {
          for (const [k, v] of Object.entries(d)) {
            if (typeof v === "string") defaults[k] = v;
          }
        }
        return { defaults, researchTruth: bool(windowRec, "research_truth") };
      })()
    : null;

  const methods: MeasurementMethod[] = primaryOnly(ofType(kpi, "method")).map((r) => ({
    group: str(r, "group"),
    method: str(r, "method"),
    stage: str(r, "stage"),
    bias: str(r, "bias"),
    privacy: str(r, "privacy"),
  }));

  const consumerValidation: ConsumerValidation[] = primaryOnly(
    ofType(kpi, "consumer_validation"),
  ).map((r) => ({
    construct: str(r, "construct"),
    ask: str(r, "ask"),
    when: str(r, "when"),
    who: str(r, "who"),
    comparison: str(r, "comparison"),
    consumerSideStatus: strOrNull(r, "consumer_side_status"),
    executed: bool(r, "executed"),
  }));

  /* --- Brief system ------------------------------------------------------ */
  const templateRec = primaryOnly(ofType(brief, "brief_template"))[0] ?? null;
  const briefBlocks: BriefBlock[] = templateRec
    ? rows(templateRec, "blocks").map((b) => ({
        block: str(b, "block"),
        content: str(b, "content"),
      }))
    : [];

  const translationRules: TranslationRule[] = primaryOnly(
    ofType(brief, "translation_rule"),
  ).map((r) => ({ rule: str(r, "rule"), text: str(r, "text") }));

  const journeyRules: JourneyRule[] = primaryOnly(ofType(brief, "journey_rule")).map(
    (r) => ({
      moment: str(r, "moment"),
      include: str(r, "include") === "always" ? "always" : "conditional",
      condition: str(r, "condition"),
      purpose: str(r, "purpose"),
    }),
  );

  const requirementRules: RequirementRule[] = primaryOnly(
    ofType(brief, "requirement_rule"),
  ).map((r) => ({
    element: str(r, "element"),
    requiredWhen: str(r, "required_when"),
    values: list(r, "values"),
  }));

  const archetypes: ArchetypeBrief[] = [];
  for (const [id, records] of briefRecords(brief)) {
    if (!id.startsWith("TEST-ARCHETYPE")) continue;
    archetypes.push(toArchetype(id, records));
  }
  archetypes.sort((a, b) => a.id.localeCompare(b.id));

  /* An archetype that lost its label, or acquired a brand, is a package
     problem and must be visible — the whole point of the label is that these
     are never read as finished cases. */
  for (const a of archetypes) {
    if (a.isFinalDemonstration || a.brandAssigned) {
      problems.push(
        `${a.id} is marked as a final demonstration or carries a brand; it is shown as a system test regardless.`,
      );
    }
  }

  /* --- failure modes, across all three documents ------------------------- */
  const failureModes: FailureMode[] = [...decision, ...kpi, ...brief]
    .filter((r) => str(r, "record_type") === "failure_mode" && str(r, "layer") === "primary")
    .map((r) => ({
      failure: str(r, "failure"),
      risk: strOrNull(r, "risk"),
      guard: str(r, "guard"),
    }));

  const pkg: FrameworkPackage = {
    state: { kind: "ok", problems },
    manifest,
    flow: flowRec ? list(flowRec, "steps") : [],
    contextConditions: primaryOnly(ofType(decision, "context_condition")).map(toCondition),
    inputFields: primaryOnly(ofType(decision, "input_field")).map(
      (r): InputField => ({
        name: str(r, "name"),
        fields: list(r, "fields"),
        ifUnknown: str(r, "if_unknown"),
      }),
    ),
    objectives: toObjectives(decision),
    diagnosisSteps: primaryOnly(ofType(decision, "diagnosis_step")).map(
      (r): DiagnosisStep => ({
        name: str(r, "name"),
        question: str(r, "question"),
        output: str(r, "output"),
        flowStage: str(r, "flow_stage"),
      }),
    ),
    layerRules,
    layerSelection,
    formatRules,
    invariants: invariantRec ? list(invariantRec, "items") : [],
    rationaleRows,
    generalChain,
    proofChain,
    chainRules,
    stageDefaults,
    measurementCards,
    kpiRule,
    proofStages,
    cultureModule,
    brandExperienceModule,
    commercialLadder,
    qualityAxes,
    privacy,
    timeWindows,
    methods,
    consumerValidation,
    briefBlocks,
    briefScreens: templateRec ? str(templateRec, "primary_screens", "3–5") : "3–5",
    translationRules,
    journeyRules,
    requirementRules,
    archetypes,
    scenarios: toScenarios(ownerRaw),
    failureModes,
  };

  /* A package that says it is not public-safe, or that canonical Core was
     touched, is a stop sign rather than a style note. */
  if (manifest && !manifest.publicSafe) {
    problems.push("The manifest does not mark this package public-safe.");
  }
  if (manifest && manifest.coreModified) {
    problems.push("The manifest reports that canonical Research Core was modified.");
  }

  return pkg;
}

/* ---------------------------------------------------------------------------
   Two sources, one object

   The approved package is a read-only import from another workstream and is
   not committed, so a deployed build never has it. `src/data/public-runtime/`
   holds what this function returned when it last ran with the package
   installed — the same object, written out by `npm run export-public-runtime`
   and committed.

   The package wins wherever it is present, which keeps development exactly as
   it was: edit the package, reload, see it. The export is read only when
   there is no package to read, which is every deployed build.

   It is imported rather than read from disk on purpose. Several Strategy
   routes take their scenario from the query string and are therefore rendered
   per request, so the data has to survive into the serverless bundle; a
   `path.join(process.cwd(), …)` read is not something a bundler can follow.
   ------------------------------------------------------------------------ */

function fromExport(): FrameworkPackage | null {
  const e = PUBLIC_RUNTIME as unknown as FrameworkPackage;
  return e?.state?.kind === "ok" ? e : null;
}

/** The framework, memoised in production only — the same rule the rest of
 *  the Atlas follows, so editing the package in development and reloading is
 *  enough. */
export function getFramework(): FrameworkPackage {
  if (process.env.NODE_ENV === "production" && cached) return cached;
  /* `build()` is also the fallback for a missing export: it returns the
     absent state rather than throwing, which is what every page expects. */
  const built = fs.existsSync(DIR) ? build() : (fromExport() ?? build());
  if (process.env.NODE_ENV === "production") cached = built;
  return built;
}

/* ---------------------------------------------------------------------------
   Small lookups the engine and the pages both want
   ------------------------------------------------------------------------ */

export function objectiveByKey(
  pkg: FrameworkPackage,
  key: string | null,
): ObjectiveFamily | null {
  if (!key) return null;
  return pkg.objectives.find((o) => o.key === key) ?? null;
}

export function cardFor(
  pkg: FrameworkPackage,
  objectiveName: string | null,
): MeasurementCard | null {
  if (!objectiveName) return null;
  return pkg.measurementCards.find((c) => c.objective === objectiveName) ?? null;
}

export function layerRuleFor(pkg: FrameworkPackage, layer: LayerName): LayerRule | null {
  return pkg.layerRules.find((r) => r.layer === layer) ?? null;
}

export function translationRule(pkg: FrameworkPackage, name: string): string | null {
  return pkg.translationRules.find((r) => r.rule === name)?.text ?? null;
}

export function conditionByKey(
  pkg: FrameworkPackage,
  key: string,
): ContextCondition | null {
  return pkg.contextConditions.find((c) => c.key === key) ?? null;
}
