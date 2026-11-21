/* ===========================================================================
   Checks the decision engine against the approved framework.

   Run by `npm run validate`. It is a check, not a test framework — this
   project deliberately has neither Jest nor Vitest, and adding one to run
   twenty assertions would be a worse trade than writing them out.

   WHAT IT ACTUALLY GUARDS

   Three different kinds of failure, and the first is the one that matters:

   1. **Drift between the engine and the package.** `bindings.ts` turns a
      handful of the package's prose rules into lookups. If a later package
      rewords one of those rules, the lookup is still there and still wrong.
      Every binding names the fragment it depends on, and this script asserts
      the fragment is still in the package.

   2. **The framework's own invariants.** Never three primary layers. Never
      a path that always chooses a flagship. Awareness stays exploratory. A
      consumer-side primary that cannot be measured stays "planned", never a
      proxy. These are checked by running the engine over a grid of inputs
      rather than by inspecting the code.

   3. **The system producing one answer for every question.** A
      decision-support system whose output does not change with its input is
      a brochure. The grid asserts the configurations actually differ.

   With no package installed it reports that and exits 0: the package is not
   committed, so a checkout without it is a normal state, not a failure.
   =========================================================================== */

import { getFramework } from "../src/strategy/framework/package";
import { brokenBindings } from "../src/strategy/engine/bindings";
import { unreadRequirements } from "../src/strategy/engine/requirements";
import { derive } from "../src/strategy/engine/derive";
import { EMPTY_INPUT, type StrategyInput } from "../src/strategy/engine/input";
import { ARCHETYPE_PRESETS } from "../src/strategy/engine/presets";

const failures: string[] = [];
const notes: string[] = [];

function check(condition: boolean, message: string) {
  if (!condition) failures.push(message);
}

function input(partial: Partial<StrategyInput>): StrategyInput {
  return { ...EMPTY_INPUT, ...partial };
}

const pkg = getFramework();

if (pkg.state.kind === "absent") {
  console.log("Strategy engine: no Framework package installed — skipped.");
  console.log("  (framework-handoff/latest is not committed; this is expected on a fresh checkout.)");
  process.exit(0);
}

console.log(`Strategy engine — checked against ${pkg.manifest?.packageVersion ?? "an unnamed package"}`);
console.log("");

/* ---------------------------------------------------------------------------
   1. The package itself
   ------------------------------------------------------------------------ */

check(pkg.manifest?.publicSafe === true, "The manifest does not mark the package public-safe.");
check(
  pkg.manifest?.coreModified === false,
  "The manifest reports canonical Research Core was modified.",
);
check(
  pkg.manifest?.productState.final_demonstration === "not_started",
  "The manifest no longer reports the final demonstration as not started.",
);
check(pkg.objectives.length > 0, "No objective families were read.");
check(pkg.measurementCards.length > 0, "No measurement cards were read.");
check(pkg.archetypes.length === 3, `Expected 3 test archetypes, read ${pkg.archetypes.length}.`);

if (pkg.state.kind === "ok" && pkg.state.problems.length) {
  for (const p of pkg.state.problems) notes.push(`package: ${p}`);
}

/* ---------------------------------------------------------------------------
   2. Bindings still bind
   ------------------------------------------------------------------------ */

for (const broken of brokenBindings(pkg)) failures.push(`binding: ${broken}`);
for (const unread of unreadRequirements(pkg.requirementRules.map((r) => r.element))) {
  failures.push(`requirement: ${unread}`);
}

/* ---------------------------------------------------------------------------
   3. Framework invariants, held in the package's own fields
   ------------------------------------------------------------------------ */

check(pkg.layerSelection?.threeCoPrimaryAllowed === false, "Three co-primary layers are allowed.");
check(pkg.layerSelection?.maxCoPrimary === 2, "The co-primary ceiling is not two.");
check(pkg.cultureModule?.compositeScore === false, "The culture module carries a composite score.");
check(
  pkg.brandExperienceModule?.compositeScore === false,
  "The brand experience module carries a composite score.",
);
check(pkg.qualityAxes?.combinedScore === false, "The quality axes carry a combined score.");
check(pkg.chainRules?.mergeChains === false, "The general and proof chains are marked mergeable.");
check(pkg.kpiRule?.proxySubstitution === false, "Proxy substitution is permitted.");
check(
  pkg.commercialLadder?.storeContextCountsAsSuccess === false,
  "Store context counts as experience success.",
);
check(
  pkg.objectives.filter((o) => !o.isDefault).every((o) => /exploratory/i.test(o.status ?? "")),
  "A non-default objective family is not marked Custom / Exploratory.",
);
check(
  pkg.archetypes.every((a) => !a.isFinalDemonstration && !a.brandAssigned),
  "A test archetype is marked as a final demonstration or carries a brand.",
);
check(
  pkg.privacy?.globalDefaultRetention === null,
  "A global default retention period is hardcoded in the package.",
);

/* ---------------------------------------------------------------------------
   4. The engine, run over a grid
   ------------------------------------------------------------------------ */

interface Case {
  name: string;
  input: StrategyInput;
}

const grid: Case[] = [
  {
    name: "A · Community, onboarding, no proof capability",
    input: input({
      brand: "Scenario brand",
      activity: "road running",
      market: "a dense city",
      commitment: "onboarding",
      proofCapability: "no",
      objective: "OBJ-COMMUNITY",
    }),
  },
  {
    name: "B · Technical Credibility, core, proof capability documented",
    input: input({
      brand: "Scenario brand",
      activity: "trail running",
      market: "a region with trail access",
      commitment: "core",
      proofCapability: "yes",
      objective: "OBJ-TECH-CREDIBILITY",
    }),
  },
  {
    name: "C · Cultural Relevance, commitment unknown, local cultural role",
    input: input({
      brand: "Scenario brand",
      activity: "sport culture",
      market: "a major city",
      commitment: "unknown",
      culturalRole: "host of local creative and sport-culture communities",
      objective: "OBJ-CULTURAL-RELEVANCE",
    }),
  },
  {
    name: "D · Service / Utility",
    input: input({ brand: "S", activity: "running", market: "a city", objective: "OBJ-SERVICE-UTILITY" }),
  },
  {
    name: "E · Trial, repeat",
    input: input({
      brand: "S",
      activity: "running",
      market: "a city",
      commitment: "repeat",
      proofCapability: "yes",
      objective: "OBJ-TRIAL",
    }),
  },
  {
    name: "F · Product Understanding",
    input: input({
      brand: "S",
      activity: "running",
      market: "a city",
      proofCapability: "yes",
      objective: "OBJ-PRODUCT-UNDERSTANDING",
    }),
  },
  {
    name: "G · Retention, repeat",
    input: input({ brand: "S", activity: "running", market: "a city", commitment: "repeat", objective: "OBJ-RETENTION" }),
  },
  {
    name: "H · Participation, onboarding",
    input: input({ brand: "S", activity: "running", market: "a city", commitment: "onboarding", objective: "OBJ-PARTICIPATION" }),
  },
  {
    name: "I · Awareness (exploratory)",
    input: input({ brand: "S", activity: "running", market: "a city", objective: "OBJ-AWARENESS" }),
  },
  {
    name: "J · Commercial Support alone",
    input: input({ brand: "S", activity: "running", market: "a city", objective: "OBJ-COMMERCIAL-SUPPORT" }),
  },
  {
    name: "K · Technical Credibility + Community (co-primary)",
    input: input({
      brand: "S",
      activity: "trail running",
      market: "a city",
      commitment: "core",
      proofCapability: "yes",
      objective: "OBJ-TECH-CREDIBILITY",
      objectiveSecondary: "OBJ-COMMUNITY",
    }),
  },
  {
    name: "L · Community with the baseline condition switched off",
    input: input({
      brand: "S",
      activity: "running",
      market: "a small city",
      commitment: "onboarding",
      objective: "OBJ-COMMUNITY",
      conditionsOff: ["community-baseline-pressure"],
    }),
  },
  {
    name: "M · Brand Experience, cultural role supplied",
    input: input({
      brand: "S",
      activity: "running",
      market: "a city",
      culturalRole: "local creative communities",
      objective: "OBJ-BRAND-EXPERIENCE",
    }),
  },
];

const results = grid.map((c) => ({ ...c, out: derive(pkg, c.input) }));

for (const r of results) {
  if (!r.out.ok) {
    failures.push(`${r.name}: the engine produced nothing (${r.out.blocked ?? "no reason given"}).`);
    continue;
  }
  /* A guarded path is not a failure: it is the engine declining to configure
     an experience from a business objective alone, which is the behaviour
     the owner asked for. It is reported and then checked on its own terms. */
  if (r.out.needsExperienceObjective) {
    console.log(`  ${r.name}`);
    console.log("      guarded   no configuration; an experience objective is required");
    console.log("");
    continue;
  }
  const cfg = r.out.configuration!;
  const primaries = cfg.primaryLayers;
  const roles = cfg.layers.map((l) => `${l.layer}=${l.role}`).join(" ");
  const formats = r.out.format!.candidates;

  check(primaries.length <= 2, `${r.name}: ${primaries.length} primary layers.`);
  check(
    !(cfg.layers.filter((l) => l.role === "Primary").length > 2),
    `${r.name}: more than two layers marked Primary.`,
  );
  check(
    !cfg.layers.every((l) => l.role !== "Not needed") || primaries.length > 0,
    `${r.name}: all three layers activated with no primary.`,
  );

  console.log(`  ${r.name}`);
  console.log(`      layers    ${roles}`);
  console.log(`      format    ${formats.length ? formats.join(" / ") : "— no rule matched —"}`);
  console.log(
    `      stage     ${r.out.measurement?.stage.value ?? "—"}${
      r.out.measurement?.chain ? ` (${r.out.measurement.chain})` : ""
    }`,
  );
  console.log(
    `      KPIs      ${r.out.measurement?.kpis.length ?? 0}/${r.out.measurement?.ceiling.max ?? 0}${
      r.out.measurement?.kpis.some((k) => k.planned) ? "  · primary planned, not yet measurable" : ""
    }`,
  );
  console.log(
    `      programme ${r.out.programme.filter((p) => p.status === "Required").length} required, ${
      r.out.programme.filter((p) => p.status === "Optional").length
    } optional, ${r.out.programme.filter((p) => p.status === "Not needed").length} not needed`,
  );
  console.log(`      unknowns  ${r.out.unknowns.length}   why-not rows ${r.out.rationale.length}`);
  console.log("");
}

/* --- no system path always does the same thing ------------------------- */

/* Everything that actually produced a configuration. The guarded path is
   excluded from the "does the system vary" assertions, because its whole
   point is that it produces nothing. */
const ok = results.filter((r) => r.out.ok && r.out.configuration && r.out.format);

const everyFlagship = ok.every((r) =>
  r.out.format!.candidates.some((c) => /flagship/i.test(c)),
);
check(!everyFlagship, "Every input path chooses a flagship.");

const everyRecurring = ok.every((r) =>
  r.out.format!.candidates.some((c) => /recurring programme/i.test(c)),
);
check(!everyRecurring, "Every input path chooses a recurring programme.");

const everyThreeLayers = ok.every((r) =>
  r.out.configuration!.layers.every((l) => l.role !== "Not needed"),
);
check(!everyThreeLayers, "Every input path activates all three layers.");

const distinctConfigs = new Set(
  ok.map((r) =>
    r.out
      .configuration!.layers.map((l) => `${l.layer}:${l.role}`)
      .join("|"),
  ),
);
check(
  distinctConfigs.size >= 4,
  `Only ${distinctConfigs.size} distinct configurations across ${ok.length} inputs.`,
);

const distinctFormats = new Set(ok.map((r) => r.out.format!.candidates.join("/")));
check(
  distinctFormats.size >= 3,
  `Only ${distinctFormats.size} distinct format sets across ${ok.length} inputs.`,
);

/* --- the conditions actually do something ------------------------------- */

const withCondition = results.find((r) => r.name.startsWith("A ·"))!;
const withoutCondition = results.find((r) => r.name.startsWith("L ·"))!;
check(
  JSON.stringify(withCondition.out.diagnosis?.differentiation) !==
    JSON.stringify(withoutCondition.out.diagnosis?.differentiation),
  "Switching a context condition off changes nothing in the diagnosis.",
);

/* --- awareness stays exploratory ---------------------------------------- */

const awareness = results.find((r) => r.name.startsWith("I ·"))!;
check(awareness.out.exploratory, "Awareness is not flagged as exploratory.");
check(
  awareness.out.unknowns.some((u) => /Custom \/ Exploratory/i.test(u.why)),
  "The Awareness path does not record that no evidence base exists for it.",
);

/* --- consumer-side primaries stay planned -------------------------------- */

for (const r of ok) {
  const m = r.out.measurement;
  if (!m) continue;
  const consumer = /^yes/i.test(m.consumerValidation.required);
  if (consumer) {
    check(
      m.kpis.some((k) => k.slot === "primary" && k.planned),
      `${r.name}: a consumer-side objective does not carry a planned primary KPI.`,
    );
    check(
      !m.kpis.some((k) => k.slot === "primary" && /attendance|footfall/i.test(k.text)),
      `${r.name}: the primary KPI was replaced by an attendance proxy.`,
    );
  }
  check(
    m.kpis.length <= m.ceiling.max,
    `${r.name}: ${m.kpis.length} KPIs against a ceiling of ${m.ceiling.max}.`,
  );
  check(
    m.kpis.filter((k) => k.slot === "primary").length <= (m.ceiling.coPrimary ? 2 : 1),
    `${r.name}: more primary KPIs than the rule allows.`,
  );
}

/* --- no causal wording below Level D ------------------------------------- */

for (const r of ok) {
  const level = r.out.measurement?.ladderLevel;
  if (!level) continue;
  const text = r.out.measurement!.kpis.map((k) => k.text).join(" ");
  if (!/Level D/i.test(level)) {
    /* A causal *claim*, not the word. The ladder's own definition names its
       five levels — "(A temporal, B matched participant, C comparative, D
       causal)" — and that enumeration is the thing teaching the reader that
       D is where causation starts. What must never appear below Level D is a
       claim: caused by, causal estimate, attributable to, drove, led to. */
    check(
      !/caused by|causal estimate|causal (?:effect|attribution|claim)|attributable to|\bdrove\b|\bled to\b/i.test(
        text,
      ),
      `${r.name}: a causal claim appears at ${level}.`,
    );
  }
  check(
    /commercially associated/i.test(text) || /Level D/i.test(level),
    `${r.name}: a linkage KPI at ${level} is not labelled commercially associated.`,
  );
}

/* --- uncertainty and the why-not table are always present ---------------- */

for (const r of ok) {
  check(r.out.unknowns.length > 0, `${r.name}: no unknowns recorded.`);
  check(r.out.whatCouldChange.length > 0, `${r.name}: nothing recorded that could change it.`);
  check(r.out.rationale.length >= 5, `${r.name}: fewer than five why-this-not-that rows.`);
  check(
    r.out.format!.rejected.some((x) => /flagship/i.test(x.question)),
    `${r.name}: "Why not a flagship?" is missing.`,
  );
  check(
    r.out.designHandoff!.avoid.length > 0 && r.out.designHandoff!.atmosphere.length >= 0,
    `${r.name}: the design handoff is empty.`,
  );
  const aesthetic = r.out.designHandoff!.atmosphere.join(" ");
  check(
    !/colour|color|material|furniture|timber|concrete|palette|moodboard/i.test(aesthetic),
    `${r.name}: aesthetic language reached the design handoff.`,
  );
}

/* --- no internal codes anywhere in the derivation ------------------------ */

for (const r of ok) {
  const blob = JSON.stringify(r.out);
  for (const pattern of [
    /\bF[1-6]\b/,
    /\bN(?:[1-9]|1[0-2])\b/,
    /\bt\d{2}u\b/,
    /research-handoff|framework-handoff|research-snapshot/i,
    /\b(?:MKT|EXP|SGE|BRD|AGY|SRC)-\d{6}\b/,
  ]) {
    check(!pattern.test(blob), `${r.name}: an internal identifier reached the derivation (${pattern}).`);
  }
}

/* ---------------------------------------------------------------------------
   4b. The two owner-patched paths, named
   ------------------------------------------------------------------------ */

/* Both were gaps the engine found by running, and both were closed by an
   owner decision on 2026-11-20 rather than by the engine guessing. These
   check that each still behaves the way the owner specified -- and, just as
   important, that neither patch leaked into a path it does not cover. */

const trial = results.find((r) => r.name.startsWith("E "))!;
if (trial.out.ok) {
  const f = trial.out.format!;
  console.log("  Trial at basic proof -- owner addendum");
  console.log(`      owner rule   ${f.ownerRule?.id ?? "none"}`);
  console.log(`      branches     ${f.candidates.join(" / ")}`);
  console.log(
    `      flagship     ${f.rejected.find((x) => /flagship/i.test(x.question))?.why.slice(0, 72)}...`,
  );
  console.log("");

  check(f.ownerRule?.id === "trial-basic-proof", "Trial at basic proof does not use the owner addendum.");
  check(
    !f.candidates.some((c) => /flagship/i.test(c)),
    "Trial at basic proof offers a flagship.",
  );
  check(
    f.candidates.includes("standard retail") &&
      f.candidates.includes("pop-up / temporary activation") &&
      f.candidates.includes("hybrid retail / event"),
    "Trial at basic proof does not offer the three branches the owner specified.",
  );
  check(
    /not chosen simply because Proof is Primary/i.test(
      f.rejected.find((x) => /flagship/i.test(x.question))?.why ?? "",
    ),
    "The flagship rejection does not carry the owner's reason.",
  );
  check(f.notSpecified === null, "Trial at basic proof still reports itself unspecified.");
}

/* The addendum must not fire anywhere else. */
for (const r of ok) {
  if (r.name.startsWith("E ")) continue;
  check(
    r.out.format!.ownerRule === null,
    `${r.name}: the Trial addendum fired on a path it does not cover.`,
  );
}

const commercialOnly = results.find((r) => r.name.startsWith("J "))!;
console.log("  Commercial Support alone -- owner guard");
console.log(`      guard        ${commercialOnly.out.needsExperienceObjective ? "set" : "NOT SET"}`);
console.log(`      offered      ${commercialOnly.out.needsExperienceObjective?.offer.length ?? 0} experience objectives`);
console.log(`      configuration ${commercialOnly.out.configuration ? "GENERATED" : "withheld"}`);
console.log(`      format        ${commercialOnly.out.format ? "GENERATED" : "withheld"}`);
console.log("");

check(
  !!commercialOnly.out.needsExperienceObjective,
  "Commercial Support alone does not return the experience-objective guard.",
);
check(
  commercialOnly.out.configuration === null,
  "Commercial Support alone still generates a configuration.",
);
check(commercialOnly.out.format === null, "Commercial Support alone still generates a format.");
check(
  commercialOnly.out.journey.length === 0 && commercialOnly.out.programme.length === 0,
  "Commercial Support alone still generates a journey or programme.",
);
check(
  commercialOnly.out.designHandoff === null && commercialOnly.out.rationale.length === 0,
  "Commercial Support alone still generates a design handoff or rationale.",
);
check(
  (commercialOnly.out.needsExperienceObjective?.offer.length ?? 0) === 9,
  "The guard does not offer the nine experience objectives the owner listed.",
);

/* The guard must not catch Service / Utility, which the package covers. */
const service = results.find((r) => r.name.startsWith("D "))!;
check(
  !service.out.needsExperienceObjective,
  "The guard caught Service / Utility, which the package has a format rule for.",
);
check(
  service.out.format!.candidates.length > 0,
  "Service / Utility lost its format.",
);

/* Commercial Support WITH an experience objective must still configure. */
const paired = derive(
  pkg,
  input({
    brand: "S",
    activity: "running",
    market: "a city",
    proofCapability: "yes",
    objective: "OBJ-TRIAL",
    objectiveSecondary: "OBJ-COMMERCIAL-SUPPORT",
  }),
);
check(
  !paired.needsExperienceObjective && !!paired.configuration,
  "Commercial Support beside an experience objective is blocked when it should not be.",
);

/* ---------------------------------------------------------------------------
   4c. Fail closed everywhere else
   ------------------------------------------------------------------------ */

const uncovered = ok.filter((r) => r.out.format!.notSpecified);
console.log(`  Uncovered Framework paths: ${uncovered.length}`);
for (const r of uncovered) {
  console.log(`      ${r.name}`);
  console.log(`          ${r.out.format!.notSpecified!.missingRule}`);
}
console.log("");

for (const r of ok) {
  const f = r.out.format!;
  /* Exactly one of the three states, never two and never none. */
  const states = [f.matchedRule !== null, f.ownerRule !== null, f.notSpecified !== null];
  check(
    states.filter(Boolean).length === 1,
    `${r.name}: the format is in ${states.filter(Boolean).length} states at once.`,
  );
  if (f.notSpecified) {
    check(
      f.candidates.length === 0,
      `${r.name}: a format was offered for a combination reported as unspecified.`,
    );
    check(
      f.notSpecified.statement ===
        "The current Framework does not specify a recommendation for this combination.",
      `${r.name}: the fail-closed sentence has drifted.`,
    );
    check(
      f.notSpecified.missingRule.length > 20,
      `${r.name}: the missing decision rule is not identified.`,
    );
  }
}

/* ---------------------------------------------------------------------------
   5. The three archetypes, as QA cases
   ------------------------------------------------------------------------ */

/* The approved archetypes apply the same framework by hand. Running the
   engine on their inputs and diffing the result is the only check that the
   engine reads the rules the way their author did. A divergence is reported,
   never auto-corrected: two are known and recorded in `requirements.ts`. */

const ARCHETYPE_INPUTS: Record<string, { input: StrategyInput; expectPrimary: string }> =
  Object.fromEntries(
    ARCHETYPE_PRESETS.map((p) => [p.id, { input: p.input, expectPrimary: p.expectPrimary }]),
  );

console.log("  Archetype comparison — engine output against the approved Brief");
console.log("");

let divergences = 0;
for (const a of pkg.archetypes) {
  const spec = ARCHETYPE_INPUTS[a.id];
  if (!spec) {
    notes.push(`${a.id}: no comparison inputs are defined for it.`);
    continue;
  }
  const out = derive(pkg, spec.input);
  if (!out.ok) {
    failures.push(`${a.id}: the engine produced nothing for the comparison inputs.`);
    continue;
  }

  console.log(`  ${a.id} — ${a.archetype}`);
  check(
    out.configuration!.primaryLayers.includes(spec.expectPrimary as never),
    `${a.id}: engine primary layer is ${out.configuration!.primaryLayers.join("+")}, expected ${spec.expectPrimary}.`,
  );

  /* Layer roles */
  for (const [name, approved] of Object.entries(a.configuration?.layers ?? {})) {
    const engine = out.configuration!.layers.find((l) => l.layer === name);
    const same = engine?.role === approved.role;
    if (!same) divergences += 1;
    console.log(
      `      ${name.padEnd(14)} approved ${approved.role.padEnd(12)} engine ${engine?.role ?? "—"}${same ? "" : "   ← differs"}`,
    );
    check(same, `${a.id}: layer ${name} is ${engine?.role} but the approved Brief says ${approved.role}.`);
  }

  /* Programme statuses */
  const approvedStatus = new Map<string, string>();
  for (const x of a.requirements?.required ?? []) approvedStatus.set(x.element, "Required");
  for (const x of a.requirements?.optional ?? []) approvedStatus.set(x.element, "Optional");
  for (const x of a.requirements?.notNeeded ?? []) approvedStatus.set(x.element, "Not needed");

  const differing: string[] = [];
  for (const p of out.programme) {
    const approved = approvedStatus.get(p.element);
    if (approved && approved !== p.status) {
      differing.push(`${p.element}: approved ${approved}, engine ${p.status}`);
    }
  }
  divergences += differing.length;
  console.log(
    `      programme      ${approvedStatus.size - differing.length}/${approvedStatus.size} element decisions agree`,
  );
  for (const d of differing) console.log(`          · ${d}`);

  /* The success stage is a hard match: the Brief states it outright. */
  const approvedStage = (a.measurement?.stage ?? "").replace(/\s*\(.*\)\s*$/, "").trim();
  const engineStage = out.measurement?.stage.value ?? "";
  /* Containment, not equality: the culture-led Brief writes its stage as
     "valued / trusted via the Culture Valuation Module", which names the
     stage and then says which module measures it. The engine keeps those
     two apart — the stage in `stage`, the module in `cultureDimensions` —
     so the stage has to be found inside the approved phrase rather than
     match it character for character. */
  check(
    !approvedStage || approvedStage.startsWith(engineStage),
    `${a.id}: engine success stage "${engineStage}" is not the stage the approved Brief names ("${approvedStage}").`,
  );
  console.log(`      stage          approved ${approvedStage || "—"}   engine ${engineStage}`);

  /* A planned primary in the approved Brief must be planned in the engine. */
  const approvedPlanned = /planned — not yet measurable/i.test(a.measurement?.primary ?? "");
  const enginePlanned = out.measurement?.kpis.some((k) => k.slot === "primary" && k.planned) ?? false;
  check(
    approvedPlanned === enginePlanned,
    `${a.id}: approved Brief marks the primary KPI planned=${approvedPlanned}, engine says ${enginePlanned}.`,
  );
  console.log(`      primary KPI    planned: approved ${approvedPlanned}, engine ${enginePlanned}`);
  console.log("");
}

console.log(`  Archetype divergences (reported, not corrected): ${divergences}`);
console.log("");

/* ---------------------------------------------------------------------------
   Report
   ------------------------------------------------------------------------ */

console.log(`  distinct configurations : ${distinctConfigs.size} across ${ok.length} inputs`);
console.log(`  distinct format sets    : ${distinctFormats.size}`);
console.log(
  `  paths with no matching format rule : ${ok.filter((r) => !r.out.format!.candidates.length).length}`,
);
console.log("");

for (const n of notes) console.log(`  note: ${n}`);
if (notes.length) console.log("");

if (failures.length) {
  console.error(`Strategy engine: ${failures.length} problem(s).`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log("Strategy engine: all checks pass.");
