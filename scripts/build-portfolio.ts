/* ===========================================================================
   Turn the Phase 2 v2 handoff package into one committed JSON export.

   WHY THIS EXISTS, IN ONE SENTENCE

   `phase2-handoff/` is a read-only import from another workstream and is
   not committed, so this script reads it once and writes everything the
   site needs into `src/data/portfolio-v2.json`, which is.

   That is the same arrangement the research, framework and demonstration
   packages already use — see `src/data/public-runtime/README.md`. The
   package wins while it is present; the export is what a deployed build
   reads. `npm run validate` fails if the export is older than the package.

   WHAT IT DOES NOT DO

   It does not edit, summarise, improve or reconcile anything. Section text
   is copied verbatim out of the Layer A and Layer B files; spatial values
   are copied out of the JSON. Four v2 workers wrote the spatial files to
   four slightly different shapes, so there is a normaliser — and where a
   shape has no value for a field, the field comes out empty rather than
   filled with a neighbouring one.

   Run: npm run build-portfolio
   =========================================================================== */

import fs from "node:fs";
import path from "node:path";

const PKG = path.join(process.cwd(), "phase2-handoff");
const OUT = path.join(process.cwd(), "src", "data", "portfolio-v2.json");

/* ---- The registry ---------------------------------------------------------
   The one hand-written table in this script: which package stem is which
   website case, and under which model. Everything else is read from the
   package. It is written out rather than inferred because a route id is a
   published URL and inferring one from a filename is how a link breaks. */

interface Entry {
  stem: string;
  /** The website id, and therefore the route /scenarios/<id>. */
  caseId: string;
  model: "model-01" | "model-02" | "model-03";
  modelHref: string;
  series: string;
  code: string;
  modelPattern: string;
  brand: string;
  /** Already built by hand before the package arrived; the export carries
   *  its v2 fields so the existing module can fill its reserved slots,
   *  and the generated case is not used. */
  existing?: boolean;
}

const REGISTRY: Entry[] = [
  { stem: "S01-1", caseId: "s01-1", model: "model-01", modelHref: "/scenarios/model-01", series: "Model 01", code: "S01-1", modelPattern: "One Partnership, Multiple Perspectives", brand: "Nike" },
  { stem: "S01-2", caseId: "s01-2", model: "model-01", modelHref: "/scenarios/model-01", series: "Model 01", code: "S01-2", modelPattern: "One Partnership, Multiple Perspectives", brand: "Nike", existing: true },
  { stem: "S01-3", caseId: "s01-3", model: "model-01", modelHref: "/scenarios/model-01", series: "Model 01", code: "S01-3", modelPattern: "One Partnership, Multiple Perspectives", brand: "Nike" },
  { stem: "S01-4", caseId: "s01-4", model: "model-01", modelHref: "/scenarios/model-01", series: "Model 01", code: "S01-4", modelPattern: "One Partnership, Multiple Perspectives", brand: "Nike" },
  { stem: "S01-5", caseId: "s01-5", model: "model-01", modelHref: "/scenarios/model-01", series: "Model 01", code: "S01-5", modelPattern: "One Partnership, Multiple Perspectives", brand: "Nike" },
  { stem: "M02-ACG", caseId: "s02-1", model: "model-02", modelHref: "/scenarios/model-02", series: "Model 02", code: "S02-1", modelPattern: "One Event, Multiple Brands", brand: "Nike ACG", existing: true },
  { stem: "M02-ARCTERYX", caseId: "s02-2", model: "model-02", modelHref: "/scenarios/model-02", series: "Model 02", code: "S02-2", modelPattern: "One Event, Multiple Brands", brand: "Arc'teryx", existing: true },
  { stem: "M02-HOKA", caseId: "s02-3", model: "model-02", modelHref: "/scenarios/model-02", series: "Model 02", code: "S02-3", modelPattern: "One Event, Multiple Brands", brand: "HOKA", existing: true },
  { stem: "M03-C1", caseId: "m03-c1", model: "model-03", modelHref: "/scenarios/model-03", series: "Model 03", code: "M03-C1", modelPattern: "One Client, Multiple Opportunities", brand: "Arc'teryx" },
  { stem: "M03-C2", caseId: "m03-c2", model: "model-03", modelHref: "/scenarios/model-03", series: "Model 03", code: "M03-C2", modelPattern: "One Client, Multiple Opportunities", brand: "Arc'teryx" },
  { stem: "M03-C3", caseId: "m03-c3", model: "model-03", modelHref: "/scenarios/model-03", series: "Model 03", code: "M03-C3", modelPattern: "One Client, Multiple Opportunities", brand: "Arc'teryx" },
];

/* ---- Reading --------------------------------------------------------------- */

function read(rel: string): string {
  return fs.readFileSync(path.join(PKG, rel), "utf8");
}

function readJson<T>(rel: string): T {
  return JSON.parse(read(rel)) as T;
}

function clean(s: string): string {
  return s.replace(/\r/g, "").trim();
}

/* ---- Layer A --------------------------------------------------------------
   Eight numbered sections. The workers wrote the marker three ways —
   `**1 · Title**`, `**1. Title.**` and `**1. Title.** text on the same
   line` — so one regex finds all three and the body runs to the next
   marker. */

interface Section {
  n: number;
  title: string;
  body: string;
}

const SECTION_RE = /\*\*(\d)\s*[·.]\s*([^*]+?)\*\*\s*(?:\(([^)]*)\))?/g;

function layerASections(md: string): Section[] {
  const text = clean(md);
  const found: { n: number; title: string; start: number; end: number }[] = [];
  let m: RegExpExecArray | null;
  SECTION_RE.lastIndex = 0;
  while ((m = SECTION_RE.exec(text)) !== null) {
    const n = Number(m[1]);
    if (n < 1 || n > 8) continue;
    if (found.length && found[found.length - 1].n >= n) continue;
    found.push({
      n,
      title: m[2].replace(/[.·:]\s*$/, "").trim(),
      start: m.index,
      end: m.index + m[0].length,
    });
  }
  return found.map((f, i) => ({
    n: f.n,
    title: f.title,
    body: dropWordCount(
      clean(text.slice(f.end, i + 1 < found.length ? found[i + 1].start : undefined)),
    ),
  }));
}

/** Three Layer A files end with the author's own word count —
 *  `_Layer A body words (excluding citations): 374._` It is a note the
 *  writer left for the reviewer, not a sentence of the proposal, and it
 *  was printing under the last section on three case pages. */
function dropWordCount(body: string): string {
  return clean(body.replace(/_?Layer A body words[^_\n]*_?\s*$/i, ""));
}

/** The preamble above section 1 — status, scale, disclosures. */
function layerAHead(md: string): string {
  const text = clean(md);
  SECTION_RE.lastIndex = 0;
  const m = SECTION_RE.exec(text);
  return clean(text.slice(0, m ? m.index : 800));
}

/* ---- Layer B ---------------------------------------------------------------
   `## B1. …` or `### B1. …`, with markdown tables inside. A table becomes
   head + rows; everything else stays as prose lines. */

interface Block {
  title: string;
  prose: string[];
  tables: { head: string[]; rows: string[][] }[];
}

function splitBlocks(md: string): Block[] {
  const lines = clean(md).split("\n");
  const blocks: Block[] = [];
  let cur: Block | null = null;

  const push = () => {
    if (cur && (cur.prose.length || cur.tables.length)) blocks.push(cur);
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const h = line.match(/^#{2,4}\s+(.*)$/);
    if (h) {
      push();
      cur = { title: h[1].trim(), prose: [], tables: [] };
      continue;
    }
    if (!cur) continue;

    // A markdown table: header row, separator, then rows.
    if (line.startsWith("|") && lines[i + 1] && /^\|[\s:|-]+\|$/.test(lines[i + 1])) {
      const head = cells(line);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && lines[i].startsWith("|")) {
        rows.push(cells(lines[i]));
        i++;
      }
      i--;
      cur.tables.push({ head, rows });
      continue;
    }

    const t = line.trim();
    if (t && t !== "---") cur.prose.push(t);
  }
  push();
  return blocks;
}

function cells(line: string): string[] {
  return line
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((c) => c.trim());
}

/* ---- Spatial --------------------------------------------------------------
   Four worker shapes, one normaliser. Where a shape carries no value for a
   field the field comes out empty — never borrowed from a neighbour. */

const METHOD_KEYS = ["Product", "Behaviour", "Brand", "Context", "Social"] as const;
type MethodKey = (typeof METHOD_KEYS)[number];

interface NormMethod {
  key: MethodKey;
  role: string;
  why: string;
}

interface NormJourneyNode {
  id: string;
  label: string;
  detail: string;
  status: string;
}

interface NormSpatial {
  scale: string;
  /** What the case explicitly does not design, where the record lists it. */
  notDesigned: string[];
  methodsNote: string;
  methods: NormMethod[];
  behaviour: string[];
  principleName: string;
  principleText: string;
  nodes: NormJourneyNode[];
  branches: string[];
  adjacency: { a: string; b: string; relation: string }[];
  diagramSpecs: { label: string; spec: string }[];
  diagramFiles: string[];
  conditions: string[];
  unknowns: string[];
  sourceIds: string[];
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function str(v: any): string {
  if (v === null || v === undefined) return "";
  if (typeof v === "string") return v.trim();
  if (Array.isArray(v)) return v.map(str).filter(Boolean).join(" · ");
  if (typeof v === "object") {
    return Object.entries(v)
      .filter(([k]) => k !== "source_ids")
      .map(([k, vv]) => `${k}: ${str(vv)}`)
      .join(" · ");
  }
  return String(v);
}

function list(v: any): string[] {
  if (!v) return [];
  if (Array.isArray(v)) return v.map((x) => (typeof x === "string" ? x.trim() : str(x))).filter(Boolean);
  if (typeof v === "string") return [v.trim()];
  return [];
}

function normalise(d: any): NormSpatial {
  // Methods: either `{note, methods:{...}}` or the five keys at top level.
  const taRaw = d.translation_assignments ?? {};
  const bag = taRaw.methods ?? taRaw;
  const methods: NormMethod[] = [];
  for (const key of METHOD_KEYS) {
    const v = bag[key];
    if (v === undefined) continue;
    if (typeof v === "string") {
      methods.push({ key, role: "", why: v.trim() });
    } else {
      methods.push({
        key,
        role: str(v.role),
        why: str(v.why ?? v.decision ?? v.assignment ?? v.applied_as ?? ""),
      });
    }
  }
  const methodsNote = str(taRaw.note ?? taRaw.proposed_toolkit_note ?? bag.note ?? "");

  // Principle: a string, or `{name, description|statement, …}`.
  const sp = d.spatial_principle;
  let principleName = "";
  let principleText = "";
  if (typeof sp === "string") {
    principleText = sp.trim();
  } else if (sp) {
    principleName = str(sp.name);
    /* `scale` is lifted out rather than folded in: M03-C1 and C2 state the
       design scale only inside the principle object, and the site shows
       scale and principle as two different things. */
    principleText = [sp.statement, sp.description, sp.materiality_atmosphere, sp.adaptability]
      .map(str)
      .filter(Boolean)
      .join(" ");
  }

  // Journey nodes: `{id,label,...}` with the detail under several names.
  const j = d.journey ?? {};
  const nodes: NormJourneyNode[] = list(j.nodes).length
    ? (j.nodes as any[]).map((n: any) => ({
        id: str(n.id),
        label: str(n.label ?? n.name),
        detail: str(n.detail ?? n.what ?? n.offered_enabled ?? ""),
        status: str(n.status ?? n.kind ?? ""),
      }))
    : [];

  const branches = (j.branches ?? []).map((b: any) =>
    [str(b.at ?? b.from), "→", str(b.to ?? b.outcome ?? ""), b.condition ? `(${str(b.condition)})` : ""]
      .filter(Boolean)
      .join(" "),
  );

  const adjacency = (j.adjacency ?? []).map((a: any) =>
    Array.isArray(a)
      ? { a: str(a[0]), b: str(a[1]), relation: str(a[2]) }
      : { a: str(a.a), b: str(a.b), relation: str(a.relation) },
  );

  // Diagram specs: capitalised, snake_case or day keys; files under two names.
  const ds = d.diagram_specs ?? {};
  const diagramSpecs: { label: string; spec: string }[] = [];
  for (const [k, v] of Object.entries(ds)) {
    if (["rendered_files", "files", "rule", "rules", "note"].includes(k)) continue;
    diagramSpecs.push({ label: prettyKey(k), spec: str(v) });
  }

  const diagramFiles = [...list(ds.rendered_files), ...list(ds.files), ...list(d.diagram_files)];

  /* `scale` is a string in most records and an object in M03-C3, where the
     readable part is `terms` and the rest is a list of what is not
     designed. Flattening the whole object into one line printed a key dump
     under a headline, so the two are separated here. */
  const scaleRaw = d.design_scale ?? d.scale ?? "";
  const scale =
    typeof scaleRaw === "string" && scaleRaw.trim()
      ? scaleRaw.trim()
      : typeof scaleRaw === "object" && scaleRaw
        ? str(scaleRaw.terms ?? scaleRaw)
        : // M03-C1 and C2 put it inside the principle object instead.
          str(d.spatial_principle?.scale ?? "");
  const notDesigned =
    typeof scaleRaw === "object" && scaleRaw ? list(scaleRaw.not_designed) : [];

  return {
    scale,
    notDesigned,
    methodsNote,
    methods,
    behaviour: list(d.visitor_behaviour),
    principleName,
    principleText,
    nodes,
    branches,
    adjacency,
    diagramSpecs,
    diagramFiles,
    conditions: list(d.conditions),
    unknowns: list(d.unknowns),
    sourceIds: list(d.source_ids),
  };
}

function prettyKey(k: string): string {
  const map: Record<string, string> = {
    strategy_to_space: "Strategy-to-Space",
    programme_adjacency: "Programme / Adjacency",
    spatial_principle: "Spatial Principle",
    journey: "Journey",
    day1: "Day 1",
    day2: "Day 2",
    day3: "Day 3",
  };
  return map[k] ?? k.replace(/_/g, " ");
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/* ---- Build ----------------------------------------------------------------- */

interface PersonaCard {
  proposal_link_id: string;
  fictional_client_name: string;
  role: string;
  short_context: string;
  business_question: string;
  one_sentence_recommendation: string;
  concept_title: string;
  label: string;
}

function main() {
  if (!fs.existsSync(PKG)) {
    console.error(
      "phase2-handoff/ is not installed. The export in src/data/portfolio-v2.json\n" +
        "is what the site reads; this script only refreshes it from the package.",
    );
    process.exit(1);
  }

  const personas = readJson<{ meta: unknown; cards: PersonaCard[] }>(
    "03-personas/model01-persona-cards-v2.json",
  );

  const cases = REGISTRY.map((e) => {
    const layerA = read(`01-layer-a/${e.stem}-layer-a-v2.md`);
    const layerB = read(`02-layer-b/${e.stem}-layer-b-v2.md`);
    const spatialRaw = readJson<Record<string, unknown>>(
      `06-spatial-data/${e.stem}-spatial-v2.json`,
    );
    const spatial = normalise(spatialRaw);

    const sections = layerASections(layerA);
    if (sections.length !== 8) {
      console.warn(`  ! ${e.stem}: found ${sections.length} Layer A sections, expected 8`);
    }

    const persona = personas.cards.find((c) => c.proposal_link_id === e.stem) ?? null;

    const dir = path.join(PKG, "07-diagrams", e.stem);
    const rendered = fs.existsSync(dir)
      ? fs.readdirSync(dir).filter((f) => /\.(svg|png)$/i.test(f)).sort()
      : [];

    return {
      ...e,
      head: layerAHead(layerA),
      sections,
      layerB: splitBlocks(layerB),
      spatial,
      persona,
      renderedDiagrams: rendered,
    };
  });

  const overviews = {
    "model-01": read("05-overviews/model01-comparative-overview-v2.md"),
    "model-02": read("05-overviews/M02-comparative-overview-v2.md"),
    "model-03": read("05-overviews/M03-overview-v2.md"),
  };

  const out = {
    builtAt: new Date().toISOString(),
    package: "tlr-phase2-v2-claude-handoff (2026-11-30)",
    note:
      "Generated by scripts/build-portfolio.ts from phase2-handoff/. Section text is copied verbatim; nothing here is summarised or reconciled.",
    personaMeta: personas.meta,
    cases,
    overviews,
  };

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n", "utf8");

  console.log(`Portfolio export written: ${path.relative(process.cwd(), OUT)}`);
  for (const c of cases) {
    console.log(
      `  ${c.stem.padEnd(13)} → /scenarios/${c.caseId.padEnd(7)} ` +
        `${String(c.sections.length).padStart(2)} sections · ` +
        `${String(c.layerB.length).padStart(2)} Layer B blocks · ` +
        `${String(c.spatial.nodes.length).padStart(2)} nodes · ` +
        `${String(c.spatial.methods.length)} methods · ` +
        `${c.renderedDiagrams.length} rendered` +
        (c.existing ? "  (hand-authored page; v2 fields only)" : ""),
    );
  }
}

main();
