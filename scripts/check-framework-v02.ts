import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

import { DEVELOPED } from "@/scenarios/developed";
import { V02_RIGHTS } from "@/scenarios/v02-rights";
import { getFramework } from "@/strategy/framework/package";
import { derive } from "@/strategy/engine/derive";
import { EMPTY_INPUT, type StrategyInput } from "@/strategy/engine/input";
import { EMPTY_V02 } from "@/strategy/v02/input";
import { routeV02 } from "@/strategy/v02/route";
import {
  FIT_PLAIN,
  V02,
  isFitReading,
  opportunities,
  outputStates,
  rules,
  runs,
  valueFields,
} from "@/strategy/v02/package";

/* ===========================================================================
   Framework v0.2 — the regression check.

   The owner's instruction asks for "v0.2 implementation regression tests".
   This is them, and they test the three things that would be worth
   catching:

     1. The export still matches the installed package, and every record in
        it is well formed.
     2. The two readings are never merged. DR-3 is the rule the whole layer
        rests on, and the check is structural: the reading the Decision Tool
        returns carries no number and no combined label, so there is nothing
        for a later edit to quietly start averaging.
     3. All three output states are reachable from a real input. A system
        that can only ever say one thing has not implemented three states,
        it has implemented one with three names.
   =========================================================================== */

const problems: string[] = [];
const PKG = join(process.cwd(), "framework-v02-handoff");

function newestMtime(dir: string): number {
  let newest = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    newest = Math.max(newest, s.isDirectory() ? newestMtime(p) : s.mtimeMs);
  }
  return newest;
}

console.log("\n  Framework v0.2\n");

/* ---- 1 · The export ------------------------------------------------------ */

if (existsSync(PKG)) {
  const live = newestMtime(PKG);
  if (live > V02.packageMtime + 1000) {
    problems.push(
      "framework-v02-handoff/ is newer than src/data/framework-v02.json — run `npm run build-framework-v02`",
    );
  } else {
    console.log("      export is not older than the installed package  ok");
  }
} else {
  console.log("      package not installed here; reading the committed export  ok");
}

const STATES = outputStates().map((s) => s.name);
if (STATES.length !== 3) problems.push(`expected three output states, found ${STATES.length}`);
for (const want of ["Experience Recommendation", "Opportunity Exploration", "Further Research"]) {
  if (!STATES.includes(want)) problems.push(`the output state "${want}" is missing from the export`);
}
for (const s of outputStates()) {
  if (!s.says.trim()) problems.push(`${s.name}: no sentence saying what it says`);
  if (!s.conditions.trim()) problems.push(`${s.name}: no conditions`);
}

if (valueFields().length !== 3) {
  problems.push(`expected three public input fields, found ${valueFields().length}`);
}
for (const want of ["Brand Positioning", "Price Point", "Experience Access"]) {
  if (!valueFields().some((f) => f.name === want)) {
    problems.push(`the public field "${want}" is missing from the export`);
  }
}

if (rules().length !== 20) problems.push(`expected DR-1 to DR-20, found ${rules().length}`);
const dr15 = rules().find((r) => r.id === "DR-15");
if (!dr15) problems.push("DR-15 is missing");
else if (dr15.status !== "revised") problems.push(`DR-15 should be revised, it is "${dr15.status}"`);

const ids = new Set(DEVELOPED.map((c) => c.id));
for (const o of opportunities()) {
  if (!ids.has(o.caseId)) problems.push(`${o.id}: maps to "${o.caseId}", which is not a case`);
  if (!isFitReading(o.fitReading)) problems.push(`${o.id}: "${o.fitReading}" is not a Fit Reading`);
  if (!STATES.includes(o.outputState)) {
    problems.push(`${o.id}: "${o.outputState}" is not one of the three output states`);
  }
  if (o.outputState === "Further Research" && !o.alternatives.length) {
    problems.push(`${o.id}: Further Research with no alternatives (DR-17)`);
  }
}
console.log(
  `      ${opportunities().length} opportunities across ${runs().length} runs · ` +
    `${new Set(opportunities().map((o) => o.caseId)).size} cases carry one`,
);

/* ---- 2 · DR-3: the two readings are never merged ------------------------- */

const pkg = getFramework();
const scenario = (over: Partial<StrategyInput>): StrategyInput => ({ ...EMPTY_INPUT, ...over });

function read(over: Partial<StrategyInput>) {
  const input = scenario(over);
  const d = input.objective ? derive(pkg, input) : null;
  return routeV02(input, EMPTY_V02, d);
}

const sample = read({
  brand: "Satisfy",
  activity: "trail running",
  market: "Paris",
  objective: "OBJ-CULTURAL-RELEVANCE",
  commitment: "core",
  culturalRole: "local",
});

for (const [k, v] of Object.entries(sample)) {
  if (typeof v === "number") {
    problems.push(
      `the reading carries a number in "${k}" — DR-3 forbids combining Fit and Readiness into a score`,
    );
  }
}
if (!("fit" in sample) || !("readiness" in sample)) {
  problems.push("the reading no longer carries Fit and Readiness as separate fields");
}
if (Object.keys(FIT_PLAIN).length !== 4) {
  problems.push(`expected four Fit Readings, found ${Object.keys(FIT_PLAIN).length}`);
}
console.log("      Fit and Readiness are separate fields, and neither is a score  ok");

/* ---- 3 · All three states are reachable ---------------------------------- */

const reached = new Map<string, string>();
const probes: { label: string; over: Partial<StrategyInput> }[] = [
  {
    label: "a complete cultural brief",
    over: {
      brand: "Satisfy",
      activity: "trail running",
      market: "Paris",
      objective: "OBJ-CULTURAL-RELEVANCE",
      commitment: "core",
      culturalRole: "local",
    },
  },
  {
    label: "a product brief whose technical substance is unknown",
    over: {
      brand: "Satisfy",
      activity: "trail running",
      market: "Paris",
      objective: "OBJ-PRODUCT-UNDERSTANDING",
      commitment: "core",
    },
  },
  {
    label: "a cultural brief whose market has not been named",
    over: {
      brand: "Satisfy",
      activity: "trail running",
      objective: "OBJ-CULTURAL-RELEVANCE",
      commitment: "core",
      culturalRole: "local",
    },
  },
  {
    label: "a product brief the matching rule can only half test",
    over: {
      brand: "HOKA",
      activity: "trail running",
      market: "Chamonix",
      objective: "OBJ-PRODUCT-UNDERSTANDING",
      commitment: "core",
      proofCapability: "yes",
    },
  },
  {
    label: "Commercial Support with no experience objective",
    over: {
      brand: "Satisfy",
      activity: "trail running",
      market: "Paris",
      objective: "OBJ-COMMERCIAL-SUPPORT",
      commitment: "core",
    },
  },
  { label: "an empty consultation", over: {} },
];

for (const p of probes) {
  const r = read(p.over);
  if (!reached.has(r.state)) reached.set(r.state, p.label);
  if (r.state === "Further Research" && !r.alternatives.length) {
    problems.push(`${p.label}: Further Research with nothing developable (DR-17, OD-07)`);
  }
}

for (const want of STATES) {
  if (!reached.has(want)) {
    problems.push(`no probe reaches "${want}" — the state is implemented but not demonstrable`);
  } else {
    console.log(`      ${want} — ${reached.get(want)}`);
  }
}

/* ---- 4 · DR-15 ----------------------------------------------------------- */

const covered = Object.keys(V02_RIGHTS);
for (const id of covered) {
  if (!ids.has(id)) problems.push(`v02-rights names "${id}", which is not a case`);
}
console.log(`      ${covered.length} cases carry a per-case rights reading  ok`);

/* ---- 5 · No internal identifiers in anything a client reads --------------
   The brief forbids rule codes, evidence classes and agent procedure on the
   client-facing interface by name. The run's own prose cites claim ids in
   brackets, and an opportunity's description is sometimes nothing but an
   id, because the opportunity map points at the claim register rather than
   copying it. The export resolves the one and strips the other.

   This is a check and not a comment because the stripping is a regex, and a
   regex that silently stops matching is the failure this file exists to
   catch. It did exactly that once: a word-boundary escape written through a
   patch script arrived as a literal control character, the pattern matched
   nothing, and the export looked fine. */

const INTERNAL_ID = /[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-[0-9]+/;
let scanned = 0;
for (const o of opportunities()) {
  const rendered: [string, string][] = [
    ["description", o.description],
    ["title", o.title],
    ...o.alternatives.map((a, i) => [`alternative ${i + 1}`, a] as [string, string]),
    ...o.conditions.map((c, i) => [`condition ${i + 1}`, c] as [string, string]),
    ...o.readiness.map((r) => ["requirement", r.requirement] as [string, string]),
  ];
  for (const [field, text] of rendered) {
    scanned += 1;
    const hit = INTERNAL_ID.exec(text);
    if (hit) problems.push(`${o.id} ${field} still carries the internal id ${hit[0]}`);
  }
}
console.log(`      ${scanned} client-facing strings carry no internal identifier  ok`);

/* ---- 6 · No in-house shorthand either -----------------------------------
   An internal code is one failure; internal WORDING is the other, and the
   regex above does not catch it. "C2 alternative:" in front of a sentence,
   "the v2 C2 direction", a condition written in the framework's own
   vocabulary — none of those contains an id, and all three were on the
   site. The export now takes them out; this is what keeps them out. */

const SHORTHAND: [RegExp, string][] = [
  [/^(?:C[0-9]|M0[0-9])\s+(?:alternative|conditional|adjacent)/i, "a case code leading the sentence"],
  [/\bthe v2 \b/i, "a reference to the package version"],
  [/\bfit-(?:reasoned|conditional|undetermined|contradicted)\b/i, "an internal fit value"],
  [/\bFit Reading\b/, "the framework's own term for the reading"],
  [/\bReadiness is\b/, "a readiness row written out as prose"],
];

let shorthandScanned = 0;
for (const o of opportunities()) {
  const rendered: [string, string][] = [
    ["title", o.title],
    ["description", o.description],
    ...o.alternatives.map((a, i) => [`alternative ${i + 1}`, a] as [string, string]),
    ...o.conditions.map((c, i) => [`condition ${i + 1}`, c] as [string, string]),
  ];
  for (const [field, text] of rendered) {
    shorthandScanned += 1;
    for (const [re, what] of SHORTHAND) {
      if (re.test(text)) problems.push(`${o.id} ${field} still carries ${what}: "${text.slice(0, 70)}…"`);
    }
  }
}
console.log(`      ${shorthandScanned} of them carry no in-house shorthand  ok`);

/* ------------------------------------------------------------------------ */

if (problems.length) {
  console.log("\n  Problems:\n");
  for (const p of problems) console.log(`      ! ${p}`);
  console.log("");
  process.exit(1);
}
console.log("\n  Framework v0.2: all checks pass.\n");
