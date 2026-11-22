/* ===========================================================================
   Checks the Final Demonstration package and the adapter that reads it.

   Run by `npm run validate`. Same shape as the strategy-engine check and for
   the same reason: this project has no test framework, and adding one to run
   thirty assertions would be a worse trade than writing them out.

   WHAT IT GUARDS

   1. **The package is what it says it is** — checksummed flags, and that it
      still reports Core, Framework, KPI architecture and Brief system
      unmodified.
   2. **Every approved output is reproduced, not re-derived.** The Hero's
      recommendation, its KPI status and its format verdicts are asserted
      against the values the owner stated, so an adapter that silently reads
      the wrong table fails here rather than on the page.
   3. **The distinctions that must never collapse.** The four labels, the
      four source legends, ATRA as Industry-affiliated but NOT PAC-family,
      the PAC-family note on SFIA / OIA / PAC, and repair always carrying its
      hypothesis status.
   4. **No internal identifier reaches a view model.** Claim refs are a
      traceability layer; SRC and evidence ids must not leave the adapter at
      all.

   With no package installed it reports that and exits 0, because the package
   is not committed.
   =========================================================================== */

import { getDemonstration, demonstrationReady } from "../src/strategy/demonstration/package";

const failures: string[] = [];
const notes: string[] = [];

function check(condition: boolean, message: string) {
  if (!condition) failures.push(message);
}

const demo = getDemonstration();

if (demo.state.kind === "absent") {
  console.log("Final Demonstration: no package installed — skipped.");
  console.log("  (demonstration-handoff/ is not committed; this is expected on a fresh checkout.)");
  process.exit(0);
}

console.log(
  `Final Demonstration — checked against package ${demo.manifest?.packageVersion ?? "(unnamed)"}`,
);
console.log("");

/* ---------------------------------------------------------------------------
   1. The package
   ------------------------------------------------------------------------ */

check(demo.manifest?.packageVersion === "1.1", "The package is not version 1.1.");
check(demo.manifest?.publicSafe === true, "The package is not marked public-safe.");
check(demo.manifest?.coreModified === false, "The package reports canonical Core was modified.");
check(demo.manifest?.frameworkModified === false, "The package reports the Framework was modified.");
check(demo.manifest?.kpiModified === false, "The package reports the KPI architecture was modified.");
check(demo.manifest?.briefSystemModified === false, "The package reports the Brief system was modified.");
check(demo.manifest?.newResearch === false, "The package reports new research was performed.");
check(
  demo.manifest?.productState.final_demonstration === "approved_v0.1",
  "The product state no longer reports the demonstration approved at v0.1.",
);
check(
  demo.manifest?.productState.final_presentation === "not_started" &&
    demo.manifest?.productState.final_renderings === "not_started",
  "The product state no longer reports the presentation and renderings not started.",
);
check(
  demo.manifest?.renderingsIncluded === false && demo.manifest?.floorPlansIncluded === false,
  "The package reports renderings or floor plans included.",
);
check(demonstrationReady(demo), "The demonstration could not be assembled.");

if (demo.state.kind === "ok") {
  for (const p of demo.state.problems) notes.push(p);
}

/* ---------------------------------------------------------------------------
   2. The source legend — exactly four, and ATRA is not PAC-family
   ------------------------------------------------------------------------ */

const LEGEND = [
  "First-party / Interested",
  "Industry-affiliated",
  "Independent / Third-party",
  "Scenario Validation",
];
check(
  JSON.stringify(demo.manifest?.sourceLegend) === JSON.stringify(LEGEND),
  `The source legend is not the four approved classes: ${JSON.stringify(demo.manifest?.sourceLegend)}`,
);

const usedLegends = new Set(demo.claims.flatMap((c) => c.legends));
console.log("  Source legend");
for (const l of LEGEND) {
  const n = demo.claims.filter((c) => c.legends.includes(l as never)).length;
  console.log(`      ${l.padEnd(26)} ${n} claims`);
  check(usedLegends.has(l as never) || n === 0, `Legend "${l}" was read but never attached.`);
}
check(usedLegends.size > 0, "No claim carries a source legend.");
for (const c of demo.claims) {
  check(c.legends.length > 0, `Claim ${c.ref} carries no source legend.`);
}
console.log("");

/* ATRA: Industry-affiliated, and NOT carrying the PAC-family note. */
const atra = demo.claims.filter((c) => /\bATRA\b/.test(c.text));
check(atra.length > 0, "No ATRA claim was found to check.");
for (const c of atra) {
  check(
    c.legends.includes("Industry-affiliated"),
    `ATRA claim ${c.ref} is not Industry-affiliated: ${c.legends.join(", ")}`,
  );
  check(!c.pacFamily, `ATRA claim ${c.ref} was marked PAC-family; ATRA is a separate family.`);
}

/* SFIA / OIA / PAC: Industry-affiliated AND carrying the family note. */
const pac = demo.claims.filter((c) => /SFIA|\bOIA\b|Physical Activity Council/.test(c.text));
check(pac.length > 0, "No SFIA / OIA / PAC claim was found to check.");
for (const c of pac) {
  check(
    c.legends.includes("Industry-affiliated"),
    `PAC-family claim ${c.ref} is not Industry-affiliated.`,
  );
  check(c.pacFamily, `PAC-family claim ${c.ref} lost its same-family note.`);
}
console.log("  Source families");
console.log(`      ATRA claims         ${atra.map((c) => c.ref).join(", ")} — industry-affiliated, no family note`);
console.log(`      SFIA / OIA / PAC    ${pac.map((c) => c.ref).join(", ")} — industry-affiliated + family note`);
console.log("");

/* ---------------------------------------------------------------------------
   3. The four labels stay distinct
   ------------------------------------------------------------------------ */

const labels = new Set(demo.claims.map((c) => c.label));
console.log("  Evidence labels in use:", [...labels].join(", "));
check(!labels.has("other"), "A claim carries a label the four-way vocabulary does not cover.");
console.log("");

/* ---------------------------------------------------------------------------
   4. The Hero reproduces the approved outputs
   ------------------------------------------------------------------------ */

const hero = demo.decisions.Hero;
check(!!hero, "The Hero decision record is missing.");
if (hero) {
  console.log("  Hero — approved outputs");
  const expect: [string, string, string][] = [
    ["primary layer", hero.primaryLayer, "Proof"],
    ["supporting", hero.supporting, "Participation"],
    ["culture", hero.culture, "Not needed"],
    ["proof level", hero.proofLevel, "operable"],
    ["format", hero.format, "training base"],
    ["success stage", hero.successStage, "Believed"],
    ["primary KPI status", hero.primaryKpiStatus, "planned — not yet measurable"],
    ["repair", hero.repair, "hypothesis to test"],
  ];
  for (const [name, actual, needle] of expect) {
    const ok = actual.toLowerCase().includes(needle.toLowerCase());
    console.log(`      ${name.padEnd(20)} ${actual}${ok ? "" : "   ← expected " + needle}`);
    check(ok, `Hero ${name} is "${actual}", expected to contain "${needle}".`);
  }
  check(
    /fallback/i.test(hero.format),
    "The Hero format no longer records travelling activation as fallback only.",
  );
  console.log("");
}

/* The format verdicts: flagship rejected, travelling fallback only. */
const formats = demo.hero?.formats ?? [];
check(formats.length > 0, "The Hero format test table was not read.");
const verdict = (needle: string) =>
  formats.find((f) => f.format.toLowerCase().includes(needle))?.verdict ?? "";
check(/recommended/i.test(verdict("training base")), "The training base is not the recommendation.");
check(
  /^rejected/i.test(verdict("flagship")),
  `Flagship is not rejected: "${verdict("flagship")}"`,
);
check(
  /fallback/i.test(verdict("travelling")),
  `Travelling activation is not fallback only: "${verdict("travelling")}"`,
);
check(
  /not recommended/i.test(verdict("destination")),
  `The destination environment is not marked not-recommended: "${verdict("destination")}"`,
);
console.log("  Hero format verdicts");
for (const f of formats) console.log(`      ${f.verdict.padEnd(26)} ${f.format}`);
console.log("");

/* ---------------------------------------------------------------------------
   5. Journey, requirements, relationships, measurement
   ------------------------------------------------------------------------ */

const journey = demo.hero?.journey ?? [];
check(journey.length === 8, `The Hero journey has ${journey.length} moments, expected 8.`);
check(
  journey.every((m) => m.action && m.spatialNeed !== undefined && m.measurement !== undefined),
  "A journey moment is missing one of its three lanes.",
);
check(
  journey.some((m) => /repair/i.test(m.moment)),
  "The journey has no repair / service moment.",
);

const reqs = demo.hero?.requirements ?? [];
check(reqs.length === 12, `The Hero has ${reqs.length} requirements, expected 12.`);
const retail = reqs.find((r) => /retail adjacency/i.test(r.requirement));
check(retail?.status === "Not needed", "Retail adjacency is not marked Not needed.");
const repairReq = reqs.find((r) => /visible repair/i.test(r.requirement));
check(!!repairReq?.hypothesis, "The visible repair requirement lost its hypothesis status.");

const rels = demo.hero?.relationships ?? [];
check(rels.length === 10, `The Hero has ${rels.length} relationships, expected 10.`);
check(
  !rels.some((r) => r.type === "other"),
  "A relationship uses a type outside the five approved kinds.",
);
check(rels.every((r) => r.a && r.b), "A relationship is missing one of its two ends.");

const measurement = demo.hero?.measurement ?? [];
const primaryKpiRow = measurement.find((m) => /primary kpi/i.test(m.field));
check(
  !!primaryKpiRow && /planned — not yet measurable/i.test(primaryKpiRow.content),
  "The Hero primary KPI is no longer planned — not yet measurable.",
);
for (const proxy of ["attendance", "satisfaction", "NPS"]) {
  check(
    measurement.some((m) => /wrong prox/i.test(m.field) && m.content.toLowerCase().includes(proxy.toLowerCase())),
    `The wrong-proxies row no longer rules out ${proxy}.`,
  );
}

console.log("  Hero structure");
console.log(`      journey moments     ${journey.length}`);
console.log(`      requirements        ${reqs.filter((r) => r.status === "Required").length} required, ${reqs.filter((r) => r.status === "Optional").length} optional, ${reqs.filter((r) => r.status === "Not needed").length} not needed`);
console.log(`      relationships       ${rels.length}  (${[...new Set(rels.map((r) => r.type))].length} types)`);
console.log(`      measurement rows    ${measurement.length}`);
console.log(`      decision trace      ${demo.hero?.trace.length ?? 0} steps`);
console.log(`      rationale rows      ${demo.hero?.rationale.length ?? 0}`);
console.log("");

/* ---------------------------------------------------------------------------
   6. Sensitivity changes the recommendation
   ------------------------------------------------------------------------ */

const sens = demo.decisions.Sensitivity;
check(!!sens, "The sensitivity decision record is missing.");
if (sens && hero) {
  check(
    sens.primaryLayer !== hero.primaryLayer,
    "The sensitivity variant has the same primary layer as the Hero.",
  );
  check(
    sens.format !== hero.format,
    "The sensitivity variant has the same format as the Hero.",
  );
  check(
    sens.successStage !== hero.successStage,
    "The sensitivity variant has the same success stage as the Hero.",
  );
  console.log("  Sensitivity — only the objective changes");
  console.log(`      Hero      ${hero.primaryLayer} primary · ${hero.format.split(";")[0]} · ${hero.successStage}`);
  console.log(`      Variant   ${sens.primaryLayer} primary · ${sens.format} · ${sens.successStage}`);
  console.log("");
}
check(demo.sensitivity.length > 0, "The sensitivity comparison table was not read.");
check(!!demo.sensitivityResult, "The sensitivity result statement was not read.");

/* ---------------------------------------------------------------------------
   7. Contrasts and comparison
   ------------------------------------------------------------------------ */

check(demo.contrasts.length === 2, `Read ${demo.contrasts.length} contrast briefs, expected 2.`);
for (const c of demo.contrasts) {
  check(c.blocks.length >= 6, `Contrast ${c.key} has only ${c.blocks.length} blocks.`);
}
check(demo.compare.length >= 16, `The comparison has ${demo.compare.length} dimensions, expected at least 16.`);
check(!!demo.compareReading, "The comparison reading was not read.");

const a = demo.decisions.A;
const c = demo.decisions.C;
if (a && c && hero) {
  const layers = [hero.primaryLayer, a.primaryLayer, c.primaryLayer];
  check(
    new Set(layers).size === 3,
    `The three cases do not have three different primary layers: ${layers.join(", ")}`,
  );
  check(
    !layers.some((l) => /flagship/i.test(l)) &&
      ![hero.format, a.format, c.format].some((f) => /flagship/i.test(f)),
    "A case defaults to a flagship.",
  );
  check(
    c.primaryKpiStatus.includes("planned"),
    "Contrast C's primary KPI lost its planned status.",
  );
  check(
    /relevance/i.test(c.primaryKpi),
    "Contrast C's primary KPI is not cultural relevance.",
  );
  check(
    /identity fit/i.test(c.diagnostic),
    "Contrast C's diagnostic is not identity fit.",
  );
  check(
    /return/i.test(a.primaryKpi),
    "Contrast A's primary KPI is not first-time participant return.",
  );
  console.log("  Three cases, three primary layers");
  console.log(`      Hero        ${hero.primaryLayer}`);
  console.log(`      Contrast A  ${a.primaryLayer}`);
  console.log(`      Contrast C  ${c.primaryLayer}`);
  console.log("");
}

/* ---------------------------------------------------------------------------
   8. Validation sources
   ------------------------------------------------------------------------ */

check(demo.validationSources.length === 5, `Read ${demo.validationSources.length} validation sources, expected 5.`);
for (const v of demo.validationSources) {
  check(/^DVS-0[1-5]$/.test(v.id), `Validation source id "${v.id}" is outside DVS-01 … DVS-05.`);
  check(
    /not Research Core/i.test(v.label) && /not Research Core/i.test(v.coreStatus),
    `${v.id} does not carry its "not Research Core" label.`,
  );
  check(
    /scenario validation|plausibility/i.test(v.presentationUse),
    `${v.id} does not restrict its presentation use.`,
  );
}

/* ---------------------------------------------------------------------------
   9. No internal identifier reaches a view model
   ------------------------------------------------------------------------ */

const blob = JSON.stringify({ ...demo, state: null });
for (const pattern of [
  { name: "SRC id", re: /\bSRC-\d{6}\b/ },
  { name: "evidence id", re: /\b(?:MKT|EXP|SGE|BRD|AGY)-[A-Z]*-?\d{6}\b/ },
  { name: "private path", re: /[A-Z]:\\\\Users|demonstration-handoff[\\/]/ },
  { name: "node code", re: /(?<![A-Za-z0-9])N(?:[1-9]|1[0-2])(?![A-Za-z0-9])/ },
]) {
  const m = blob.match(pattern.re);
  check(!m, `An internal identifier reached a view model (${pattern.name}): ${m?.[0]}`);
}

/* Claim refs are allowed, but only as refs — never with a source behind them. */
check(
  !blob.includes("access_level") && !blob.includes("family_class"),
  "Internal provenance fields reached a view model.",
);

/* ---------------------------------------------------------------------------
   Report
   ------------------------------------------------------------------------ */

console.log(`  claims ${demo.claims.length} · validation sources ${demo.validationSources.length} · comparison dimensions ${demo.compare.length}`);
console.log(`  assessment answers ${demo.assessment.length} · open owner decisions ${demo.openDecisions.length} · visual inputs ${demo.visualInputs.length}`);
console.log("");

for (const n of notes) console.log(`  note: ${n}`);
if (notes.length) console.log("");

if (failures.length) {
  console.error(`Final Demonstration: ${failures.length} problem(s).`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}

console.log("Final Demonstration: all checks pass.");
