/* ===========================================================================
   Check the eleven-case portfolio export.

   The site renders from `src/data/portfolio-v2.json`, which is committed;
   `phase2-handoff/` is not. So two things can go wrong silently and this
   catches both:

   1. The export drifts from the package — someone edits a handoff file and
      forgets `npm run build-portfolio`. Checked by comparing modification
      times, the same way the public-runtime check does.
   2. A case loses content. Eleven cases, eight Layer A sections each, a
      journey, five method assignments and a spatial principle: if any of
      those comes out empty, a page that used to say something now says
      nothing, and nothing else would notice.

   Run as part of `npm run validate`.
   =========================================================================== */

import fs from "node:fs";
import path from "node:path";

import { clientRead, glossNeedles } from "../src/scenarios/client-language";
import { DEVELOPED } from "../src/scenarios/developed";
import { plain } from "../src/scenarios/portfolio";
import { RETIRED_SENTENCE, V02_RIGHTS } from "@/scenarios/v02-rights";
import { runs as v02Runs } from "@/strategy/v02/package";

const ROOT = process.cwd();
const PKG = path.join(ROOT, "phase2-handoff");
const EXPORT = path.join(ROOT, "src", "data", "portfolio-v2.json");

const EXPECTED_STEMS = [
  "S01-1",
  "S01-2",
  "S01-3",
  "S01-4",
  "S01-5",
  "M02-ACG",
  "M02-ARCTERYX",
  "M02-HOKA",
  "M03-C1",
  "M03-C2",
  "M03-C3",
];

interface Case {
  stem: string;
  caseId: string;
  sections: { n: number; body: string }[];
  layerB: unknown[];
  spatial: {
    methods: { key: string; role: string }[];
    nodes: unknown[];
    principleName: string;
    principleText: string;
    behaviour: string[];
    scale: string;
  };
  persona: unknown;
  renderedDiagrams: string[];
}

/** Every Markdown and JSON file in the package, as one string. */
function readAll(dir: string): string {
  const out: string[] = [];
  const walk = (d: string) => {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, entry.name);
      if (entry.isDirectory()) walk(p);
      else if (/\.(md|json|jsonl)$/i.test(entry.name)) out.push(fs.readFileSync(p, "utf8"));
    }
  };
  walk(dir);
  return out.join("\n");
}

function newestUnder(dir: string): number {
  let newest = 0;
  const walk = (d: string) => {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, entry.name);
      if (entry.isDirectory()) walk(p);
      else newest = Math.max(newest, fs.statSync(p).mtimeMs);
    }
  };
  walk(dir);
  return newest;
}

function main() {
  console.log("\n  Eleven-case portfolio\n");

  if (!fs.existsSync(EXPORT)) {
    console.error("  ! src/data/portfolio-v2.json is missing. Run: npm run build-portfolio");
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(EXPORT, "utf8")) as {
    builtAt: string;
    package: string;
    cases: Case[];
  };

  const problems: string[] = [];

  const found = data.cases.map((c) => c.stem);
  for (const stem of EXPECTED_STEMS) {
    if (!found.includes(stem)) problems.push(`${stem} is missing from the export`);
  }
  if (data.cases.length !== EXPECTED_STEMS.length) {
    problems.push(`export holds ${data.cases.length} cases, expected ${EXPECTED_STEMS.length}`);
  }

  for (const c of data.cases) {
    const ns = c.sections.map((s) => s.n).sort((a, b) => a - b);
    if (ns.join(",") !== "1,2,3,4,5,6,7,8") {
      problems.push(`${c.stem}: Layer A sections are ${ns.join(",") || "none"}, expected 1–8`);
    }
    for (const s of c.sections) {
      if (!s.body.trim()) problems.push(`${c.stem}: Layer A section ${s.n} is empty`);
    }
    if (!c.layerB.length) problems.push(`${c.stem}: no Layer B blocks`);
    if (!c.spatial.nodes.length) problems.push(`${c.stem}: no journey nodes`);
    if (c.spatial.methods.length !== 5) {
      problems.push(`${c.stem}: ${c.spatial.methods.length} Experience Translation methods, expected 5`);
    }
    if (!c.spatial.principleName && !c.spatial.principleText) {
      problems.push(`${c.stem}: no spatial principle`);
    }
    if (!c.spatial.scale) problems.push(`${c.stem}: no design scale`);
  }

  /* Every client gloss has to still match something in the package. A
     reworded sentence upstream would otherwise go on being glossed under
     its old reading, which is the failure the engine's framework bindings
     guard against too. */
  if (fs.existsSync(PKG)) {
    const corpus = readAll(PKG);
    for (const needle of glossNeedles()) {
      if (!corpus.includes(needle)) {
        problems.push(
          `client-language.ts glosses "${needle.slice(0, 48)}…" but no package file contains it`,
        );
      }
    }
  }

  const personas = data.cases.filter((c) => c.persona).length;
  if (personas !== 5) problems.push(`${personas} persona cards resolved, expected 5`);

  /* Freshness. Only checkable where the package is installed — a deployed
     build has the export and nothing to compare it to, which is the point
     of committing it. */
  if (fs.existsSync(PKG)) {
    const pkgNewest = newestUnder(PKG);
    const exportTime = fs.statSync(EXPORT).mtimeMs;
    if (pkgNewest > exportTime) {
      problems.push(
        "phase2-handoff/ is newer than the export. Run: npm run build-portfolio",
      );
    } else {
      console.log("      export is newer than the installed package  ok");
    }
  } else {
    console.log("      phase2-handoff/ not installed — export used as-is");
  }

  /* ---- NO CONDITION IS INHERITED FROM ANOTHER CASE ---------------------
     Ten of the eleven proposals print "Official event activation is not
     recommended under the currently documented access conditions", which
     is exactly what a condition copied across a portfolio would look
     like. It is not copied: each of the ten states it in its own package
     record, two of them as the opening line of their section 5 and the
     rest under their own access-and-operational constraints. The check
     is the general form of that — every Project note a case prints has
     to be text found in that case's own entry, and nowhere else is
     consulted. */

  /* The case's own record, read the way the page reads it: the rendered
     note is the package's sentence with its internal identifiers glossed
     away, so the record has to be glossed too before the two can be
     compared. */
  const byStem = new Map(
    data.cases.map((c) => [c.stem.toUpperCase(), clientRead(JSON.stringify(c)).text.toLowerCase()]),
  );
  const STEM_OF: Record<string, string> = {
    "s01-1": "S01-1", "s01-2": "S01-2", "s01-3": "S01-3", "s01-4": "S01-4",
    "s01-5": "S01-5", "s02-1": "M02-ACG", "s02-2": "M02-ARCTERYX",
    "s02-3": "M02-HOKA", "m03-c1": "M03-C1", "m03-c2": "M03-C2", "m03-c3": "M03-C3",
  };
  /* One class of note is NOT in the package, and must not be: the
     case-specific rights reading Framework v0.2 put in place of the
     retired standing sentence (DR-15). It traces to a v0.2 run instead,
     so it is checked against that and excused here rather than quietly
     accepted — an unexplained exemption in a provenance guard is
     indistinguishable from the hole it is meant to catch. */
  const v02Notes = new Set(
    Object.values(V02_RIGHTS)
      .map((r) => r.replacement)
      .filter((x): x is string => !!x),
  );
  let notesChecked = 0;
  let v02Checked = 0;
  for (const c of DEVELOPED) {
    const stem = STEM_OF[c.id];
    const own = stem ? byStem.get(stem) : undefined;
    if (!own) {
      problems.push(`${c.id}: no package entry to check its project notes against`);
      continue;
    }
    for (const note of c.conditions ?? []) {
      if (v02Notes.has(note)) {
        const reading = V02_RIGHTS[c.id];
        const run = reading?.run ? v02Runs().find((r) => r.id === reading.run) : undefined;
        if (!run) {
          problems.push(
            `${c.id}: carries a v0.2 rights reading that names no run in the v0.2 export`,
          );
        } else if (!/documented/i.test(run.rights)) {
          problems.push(
            `${c.id}: the v0.2 run ${run.id} states no rights judgement to carry`,
          );
        } else {
          v02Checked += 1;
        }
        continue;
      }
      notesChecked += 1;
      /* Compared on the first clause, because the rendered note is the
         package's sentence with internal ids and source trails stripped
         and its first letter raised. */
      const needle = plain(note).split(/[;:.]/)[0].trim().toLowerCase();
      if (needle.length > 12 && !own.includes(needle)) {
        problems.push(
          `${c.id}: the project note "${note.slice(0, 60)}…" is not in ${stem}'s own record — it may have been inherited from another case`,
        );
      }
    }
  }
  console.log(`      ${notesChecked} project notes, each traced to its own case's record`);
  console.log(
    `      ${v02Checked} case-specific rights readings, each traced to its v0.2 run`,
  );

  /* And the sentence v0.2 retired reaches no rendered case at all. The
     committed package export still holds it — that file is history and is
     not edited — so this checks what the site renders, not what the
     handoff says. */
  let retired = 0;
  for (const c of DEVELOPED) {
    const json = JSON.stringify(c);
    /* The one legitimate appearance is the note that says it was removed,
       which names it rather than quoting it. */
    retired += json.split(RETIRED_SENTENCE).length - 1;
  }
  if (retired) {
    problems.push(
      `the standing official-activation sentence retired by DR-15 still reaches ${retired} rendered place(s)`,
    );
  } else {
    console.log("      the standing official-activation sentence reaches no rendered case");
  }

  /* Each supplied drawing ships as a PNG and an SVG and the page renders
     the SVG, so counting files reported twice as many drawings as exist. */
  const drawings = data.cases.reduce(
    (n, c) => n + c.renderedDiagrams.filter((f) => f.toLowerCase().endsWith(".svg")).length,
    0,
  );
  console.log(`      ${data.cases.length} cases · ${personas} persona cards · ${drawings} supplied drawings`);
  console.log(`      package: ${data.package}`);

  if (problems.length) {
    console.error("\n  Problems:\n");
    for (const p of problems) console.error(`      ! ${p}`);
    console.error("");
    process.exit(1);
  }

  console.log("\n  Eleven-case portfolio: all checks pass.\n");
}

main();
