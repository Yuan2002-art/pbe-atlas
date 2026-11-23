/* ===========================================================================
   Writes the committed public-runtime export under `src/data/public-runtime/`.

   WHY THIS EXISTS

   The four approved packages — the Core snapshot, the Reading handoff, the
   Framework handoff and the Final Demonstration handoff — are read-only
   imports from separate workstreams and are NOT committed (see `.gitignore`,
   where each one says so and why). Vercel builds from the repository, so a
   deployed build has none of them and every layer renders its absent state.
   That is the fail-soft behaviour working, and it is also an empty site.

   So this script serialises what the adapters already hand to the pages.

   WHAT MAKES THIS SAFE, AND WHY IT IS NOT A SECOND COPY OF THE PACKAGE

   Each adapter's return value is already the public-safe view model: the
   framework reader gates on `layer: primary` so internal traceability records
   cannot reach it, the demonstration reader publishes a PAC-family boolean
   rather than the provenance record it read it from, and the Core reader
   parses through a Zod schema that strips every field this layer does not
   model. Exporting the adapter's own output therefore cannot publish more
   than the pages already render — and because it IS the object the pages
   render, the deployed build cannot drift from the local one.

   On top of that this script does three things the adapters do not:

   1. **Drops what is carried but never rendered.** An objective family's
      `evidenceIds`, a source's unread notes, an evidence record's internal
      bookkeeping. Carried for completeness in memory; no reason to publish.
   2. **Redacts the withheld records to tombstones.** The four evidence ids in
      `NOT_PUBLIC_FACING` keep their id and their research status — which is
      all `publicOnly()` and `furthestStatus()` ever read — and lose every
      field that carries content. The count stays truthful, so the pages still
      say four records are withheld (rule 10: show the gap), and the content
      itself never reaches a deployed asset.
   3. **Scans its own output** against the forbidden-identifier list before
      writing a single byte, and refuses to write if anything matches.

   WHAT THIS SCRIPT MUST NEVER DO

   Re-derive, re-interpret or recompute anything. It serialises; it does not
   decide. If a value is wrong in the export it is wrong in the package, and
   the fix is upstream.

   Run it from the project root with all four packages installed:

       npm run export-public-runtime
   =========================================================================== */

import fs from "node:fs";
import path from "node:path";

import { getFramework } from "../src/strategy/framework/package";
import { getDemonstration } from "../src/strategy/demonstration/package";
import { getSnapshot, knownEvidenceIds } from "../src/research/core/snapshot";
import { getHandoff } from "../src/research/reading/handoff";
import { NOT_PUBLIC_FACING } from "../src/research/view/public-visibility";
import { scanExport } from "./public-runtime-rules";

/* The forbidden-identifier list lives in `public-runtime-rules.ts`, shared
   with the check `npm run validate` runs over the committed files. The scan
   happens here first: a pattern that never reaches the file cannot reach a
   page, a view-source, or a bundle. */

const OUT = path.join(process.cwd(), "src", "data", "public-runtime");

/* ---------------------------------------------------------------------------
   Scrubbing

   `drop` is written as a whitelist of removals rather than a whitelist of
   keeps, because the adapters' shapes are already whitelists and a second
   keep-list would have to be maintained against them on every change. What is
   removed here is removed because nothing renders it.
   ------------------------------------------------------------------------ */

function withoutKeys(obj: Record<string, unknown>, keys: string[]): Record<string, unknown> {
  const copy: Record<string, unknown> = { ...obj };
  for (const k of keys) delete copy[k];
  return copy;
}

/* Evidence-record fields no component and no transformer reads. Checked by
   name across `src/` before being listed here. */
const EVIDENCE_DROP = [
  "claim_type",
  "created_by",
  "created_date",
  "nominal_or_real",
  "period_basis",
  "promoted_from_lead_id",
  "value_high",
];

/* Source fields likewise unread. `rights_notes` is NOT here: the citation
   component prints it for a source a visible record cites. */
const SOURCE_DROP = ["access_notes", "date_notes", "notes"];

/* A source only renders when a visible market record cites it — every lookup
   in the research pages starts from `record.source_ids`. The snapshot carries
   325 of them because it carries five domains and this layer parses one, so
   most are never reached by any component.

   They still have to be counted: `/research` prints the number of sources,
   and publishing 50 where the research read 325 would misstate the dataset.
   So an uncited source keeps its bibliographic identity and loses its free
   text. This is not housekeeping — one uncited source's `rights_notes`
   transcribes the Confidential marking of a restricted-distribution report,
   which is exactly the material the four withheld records are withheld for.  */
const UNCITED_SOURCE_KEEP = [
  "source_id",
  "title",
  "publisher",
  "publisher_key",
  "source_type",
  "url",
  "publication_date",
  "access_level",
  "access_date",
];

function onlyKeys(obj: Record<string, unknown>, keys: string[]): Record<string, unknown> {
  const copy: Record<string, unknown> = {};
  for (const k of keys) if (k in obj) copy[k] = obj[k];
  return copy;
}

/* ---------------------------------------------------------------------------
   Owner turn ids inside `notes_limitations`

   131 market records carry one, and that field only — never `statement`,
   never `quote_excerpt`. The view layer already removes them before display:
   `stripSynthesis()` in `transform.ts` deletes the whole bracketed aside
   around one, which is why no research page prints an id today.

   So why touch them here at all? Because a deployed JSON asset is downloaded,
   not rendered. The display filter protects the page; nothing protects the
   file.

   And why redact the token rather than remove the aside? Because the filter
   reports what it removed — the page states how many records were affected —
   and a note that arrives already clean would be counted as untouched,
   quietly dropping a published number. The filter has to find something to
   remove, so the shape `t<digits>u` survives and the session it names does
   not. `t00u` is not a session number; it is the hole one left.

   The replacement is deliberately inside the same bracket, so every pattern
   in `SYNTHESIS_PATTERNS` matches exactly what it matched before and the
   rendered text is unchanged. The route diff is what proves that.
   ------------------------------------------------------------------------ */

const TURN_ID = /\bt\d{2}u\b/gi;

function redactTurnIds(value: unknown): unknown {
  return typeof value === "string" ? value.replace(TURN_ID, "t00u") : value;
}

/** A withheld record, reduced to the two fields that are read before it is
 *  filtered out. Not a record any more; a receipt that one was removed. */
function tombstone(e: Record<string, unknown>): Record<string, unknown> {
  return {
    evidence_id: e.evidence_id,
    domain: e.domain,
    kind: "withheld",
    research_status: e.research_status,
    label: "",
    statement: "",
    source_ids: [],
    metric_label: "",
    segment_definition: "",
    collection_method: "",
    date_precision: "",
    geography_scope: "",
    geography_label: "",
    value: null,
  };
}

/* ---------------------------------------------------------------------------
   Build
   ------------------------------------------------------------------------ */

function fail(message: string): never {
  console.error(`\n  ${message}\n`);
  process.exit(1);
}

const files: { name: string; payload: unknown; describe: string }[] = [];

/* ---- Strategy / Framework ------------------------------------------------ */

const framework = getFramework();
if (framework.state.kind !== "ok") {
  fail(
    "The Framework package is not installed or not readable, so there is " +
      "nothing to export. Install `framework-handoff/` and run this again.",
  );
}
files.push({
  name: "strategy.json",
  describe: "Framework · Decision rules, measurement architecture, Brief system",
  payload: {
    ...framework,
    /* Carried from the appendix so a thin-evidence caution can sit beside an
       objective. The caution renders; the ids behind it never do. */
    objectives: framework.objectives.map((o) => ({ ...o, evidenceIds: [] })),
  },
});

/* ---- Final Demonstration ------------------------------------------------- */

const demonstration = getDemonstration();
if (demonstration.state.kind !== "ok") {
  fail(
    "The Final Demonstration package is not installed or not readable, so " +
      "there is nothing to export. Install `demonstration-handoff/` and run " +
      "this again.",
  );
}
files.push({
  name: "demonstration.json",
  describe: "Final Demonstration v0.1 · Hero, contrasts, sensitivity, comparison",
  payload: demonstration,
});

/* ---- Research Core ------------------------------------------------------- */

const snapshot = getSnapshot();
if (snapshot.state.kind === "absent") {
  fail("The Core snapshot is not installed, so there is nothing to export.");
}

const market = snapshot.market.map((e) => {
  const raw = e as unknown as Record<string, unknown>;
  const id = String(raw.evidence_id);
  if (id in NOT_PUBLIC_FACING) return tombstone(raw);
  const kept = withoutKeys(raw, EVIDENCE_DROP);
  kept.notes_limitations = redactTurnIds(kept.notes_limitations);
  return kept;
});

/* Cited by a record that is actually rendered — so the withheld four do not
   drag their sources back in behind them. */
const cited = new Set<string>();
for (const e of snapshot.market) {
  if (e.evidence_id in NOT_PUBLIC_FACING) continue;
  for (const id of e.source_ids) cited.add(id);
}

let stubbed = 0;
const sources = snapshot.sources.map((s) => {
  const raw = s as unknown as Record<string, unknown>;
  if (cited.has(String(raw.source_id))) return withoutKeys(raw, SOURCE_DROP);
  stubbed += 1;
  return onlyKeys(raw, UNCITED_SOURCE_KEEP);
});

files.push({
  name: "research-core.json",
  describe: "Research Core snapshot · the subset this layer renders",
  payload: {
    ...snapshot,
    /* The manifest's file inventory describes a package that is not
       deployed, nothing above this layer reads it, and one of its paths
       carries an owner turn id. The counts it was checked against are
       already in `state` and `domainCounts`. */
    manifest: snapshot.manifest ? { ...snapshot.manifest, files: [] } : null,
    sources,
    market,
    /* `knownEvidenceIds()` reads all five domain files to answer one
       question: does a cited id exist in Core. The ids alone answer it. */
    evidenceIds: [...knownEvidenceIds()].sort(),
  },
});

/* ---- Research Reading ---------------------------------------------------- */

const handoff = getHandoff();
if (handoff.state.kind === "absent") {
  fail("The Reading handoff is not installed, so there is nothing to export.");
}

files.push({
  name: "research-reading.json",
  describe: "Reading / Synthesis handoff · the research's own conclusions",
  payload: {
    ...handoff,
    landscape: handoff.landscape
      ? {
          ...handoff.landscape,
          /* The one value in any of the four packages that JSON cannot hold.
             Written as entries and rebuilt as a Map on the way back in. */
          unitsByBrand: [...handoff.landscape.unitsByBrand.entries()],
        }
      : null,
  },
});

/* ---------------------------------------------------------------------------
   Scan, then write
   ------------------------------------------------------------------------ */

const generated = new Date().toISOString();
const written: { name: string; bytes: number; describe: string }[] = [];
let leaked = 0;

for (const f of files) {
  const json = JSON.stringify({ generated, ...(f.payload as object) }, null, 1);
  const hits = scanExport(f.name, json);
  if (hits.length) {
    leaked += hits.length;
    console.error(`\n  ${f.name}`);
    for (const h of hits) console.error(`      ${h.rule}: "${h.match}" … ${h.context}`);
  }
  written.push({ name: f.name, bytes: json.length, describe: f.describe });
  if (!leaked) fs.writeFileSync(path.join(OUT, f.name), json + "\n", "utf8");
}

if (leaked) {
  fail(
    `${leaked} forbidden identifier(s) reached the export. Nothing was ` +
      `written. Fix the adapter or add the field to a drop list — never ` +
      `relax the scanner.`,
  );
}

console.log("");
console.log("  Public-runtime export written");
console.log("");
for (const w of written) {
  console.log(`      ${w.name.padEnd(24)} ${String(Math.round(w.bytes / 1024)).padStart(5)} KB   ${w.describe}`);
}
console.log("");
console.log(`      market records        ${market.length} (${Object.keys(NOT_PUBLIC_FACING).length} withheld, reduced to tombstones)`);
console.log(`      sources               ${sources.length} (${stubbed} uncited, reduced to a citation)`);
console.log(`      known evidence ids    ${knownEvidenceIds().size}`);
console.log("");
console.log("  No forbidden identifier reached the export.");
console.log("");
