import data from "@/data/portfolio-v2.json";

import { type Adjacency, type AdjacencyRelation, type Relation } from "@/design/adjacency";
import type { MethodId, MethodSelection } from "@/design/translation";
import { CLIENT_OBJECTIVE, clientRead, type Gloss } from "@/scenarios/client-language";
import type {
  Classification,
  DevelopedCase,
  Insight,
  Item,
  LayerBBlock,
  Node,
  StatementKind,
} from "@/scenarios/case-types";
import {
  RETIRED_SENTENCE,
  conditionsV02,
  stripRetired,
} from "@/scenarios/v02-rights";

/* ===========================================================================
   The eleven-case portfolio, from the Phase 2 v2 handoff.

   WHAT THIS FILE IS

   The one place the generated export becomes the shape the rest of the
   site already renders. `src/data/portfolio-v2.json` is written by
   `scripts/build-portfolio.ts` straight out of `phase2-handoff/`, and
   nothing in it is edited on the way; this module reads it, types it, and
   maps the eight approved Layer A sections onto `DevelopedCase`.

   It is imported, not read from disk — the same reason the public-runtime
   export is imported. A `process.cwd()` read does not survive into a
   serverless bundle, and these pages have to render there.

   FOUR CASES ARE NOT BUILT FROM HERE

   S01-2, S02-1, S02-2 and S02-3 were written by hand before the package
   arrived, with Layer B dossiers richer than the package's own. Replacing
   them with generated pages would lose that. So those four keep their
   modules and take only their **v2 fields** from here — brand identity,
   Experience Translation, visitor behaviour, spatial principle, journey
   and adjacency, every one of which used to render as reserved. The other
   seven are generated in full.

   WHAT IS NEVER INVENTED

   Where the package has no value, the field is absent and the page prints
   the reserved state. The mapping below reads text out of the approved
   sections and re-labels nothing: the recommendation is the sentence the
   handoff put in bold, the concept is the one it put in italics, and the
   insights are its own bullets.
   =========================================================================== */

/* ---- The export, typed ----------------------------------------------------- */

export interface PortfolioSection {
  n: number;
  title: string;
  body: string;
}

export interface PortfolioMethod {
  key: "Product" | "Behaviour" | "Brand" | "Context" | "Social";
  role: string;
  why: string;
}

export interface PortfolioNode {
  id: string;
  label: string;
  detail: string;
  status: string;
}

export interface PortfolioSpatial {
  scale: string;
  notDesigned: string[];
  methodsNote: string;
  methods: PortfolioMethod[];
  behaviour: string[];
  principleName: string;
  principleText: string;
  nodes: PortfolioNode[];
  branches: string[];
  adjacency: { a: string; b: string; relation: string }[];
  diagramSpecs: { label: string; spec: string }[];
  diagramFiles: string[];
  conditions: string[];
  unknowns: string[];
  sourceIds: string[];
}

export interface PortfolioPersona {
  proposal_link_id: string;
  fictional_client_name: string;
  role: string;
  short_context: string;
  business_question: string;
  one_sentence_recommendation: string;
  concept_title: string;
  label: string;
}

export interface PortfolioEntry {
  stem: string;
  caseId: string;
  model: "model-01" | "model-02" | "model-03";
  modelHref: string;
  series: string;
  code: string;
  modelPattern: string;
  brand: string;
  existing?: boolean;
  head: string;
  sections: PortfolioSection[];
  layerB: { title: string; prose: string[]; tables: { head: string[]; rows: string[][] }[] }[];
  spatial: PortfolioSpatial;
  persona: PortfolioPersona | null;
  renderedDiagrams: string[];
}

interface Export {
  builtAt: string;
  package: string;
  cases: PortfolioEntry[];
  overviews: Record<string, string>;
}

const EXPORT = data as unknown as Export;

export const PORTFOLIO: PortfolioEntry[] = EXPORT.cases;
export const PORTFOLIO_PACKAGE = EXPORT.package;
export const OVERVIEWS = EXPORT.overviews;

export function entryFor(stem: string): PortfolioEntry | undefined {
  return PORTFOLIO.find((c) => c.stem === stem);
}

export function entryForCase(caseId: string): PortfolioEntry | undefined {
  return PORTFOLIO.find((c) => c.caseId === caseId);
}

/* ---- Markdown, reduced to text --------------------------------------------
   The handoff is markdown and the board takes plain strings. Emphasis is
   removed rather than rendered, and the words are not touched — the bold
   and italic marks are read first, where they mean something, and only
   then stripped. */

export function plain(md: string): string {
  return md
    .replace(/\*\*(.+?)\*\*/gs, "$1")
    .replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/gs, "$1")
    .replace(/_([^_]+)_/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s*\n\s*/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** The first **bold** run, which is where every v2 section 5 puts the
 *  recommendation sentence. */
function firstBold(md: string): string | null {
  const m = md.match(/\*\*(.+?)\*\*/s);
  return m ? plain(m[1]) : null;
}

/** The first *italic* run — the concept title in section 5. */
function firstItalic(md: string): string | null {
  const m = md.match(/(?<!\*)\*(?!\*)([^*]+?)(?<!\*)\*(?!\*)/s);
  return m ? plain(m[1]) : null;
}


/** The required activation sentence, which several cases put first in
 *  section 5. It is a standing condition, not a recommendation, so it is
 *  set aside before the recommendation is read — otherwise every Model 03
 *  case would be headlined with the same caveat. It still appears in full
 *  on the page, in the conditions where it belongs. */
const REQUIRED_ACTIVATION_SENTENCE = RETIRED_SENTENCE;

/** THE HEADLINE IS THE CLAUSE BEFORE THE COLON.

 *  The approved recommendation is one long sentence: the first clause is
 *  the move, the second is how it is done. Set whole at display size it is
 *  five lines of headline, which is what the owner read as a strategy
 *  statement repeating itself down the page. Split at the colon it is a
 *  headline and the opening sentence of the paragraph beneath it, and not
 *  one word is dropped — the second clause simply moves down a size. */
export function splitHeadline(head: string): { head: string; carry: string } {
  const i = head.indexOf(": ");
  if (i === -1 || i > 92) return { head, carry: "" };
  const rest = head.slice(i + 2);
  return {
    head: `${head.slice(0, i)}.`,
    carry: rest.charAt(0).toUpperCase() + rest.slice(1),
  };
}

function recommendationHead(section5: string): string {
  const withoutCaveat = section5.replace(REQUIRED_ACTIVATION_SENTENCE, "").trim();
  const bold = firstBold(withoutCaveat);
  if (bold && bold !== REQUIRED_ACTIVATION_SENTENCE) return bold;
  const first = plain(withoutCaveat).split(/\.\s/)[0];
  return first ? `${first}.` : plain(section5);
}

function bullets(md: string): string[] {
  return md
    .split("\n")
    .map((l) => l.trim())
    /* A real list marker only. `/^[-*\d]/` also matched a line that opens
       with bold — `**Culture is the door...**` — so section 5's headline
       was read as its own first strand and printed again, with its
       asterisks mangled, under the recommendation. */
    .filter((l) => /^(?:[-*+]\s|\d+[.)]\s)/.test(l))
    .map((l) => plain(l.replace(/^[-*]\s*/, "").replace(/^\d+\.\s*/, "")))
    .filter(Boolean);
}

function sectionOf(e: PortfolioEntry, n: number): string {
  return e.sections.find((s) => s.n === n)?.body ?? "";
}

/* ---- The client reading ----------------------------------------------------
   Layer A prints what a brand client can read; Layer B prints the approved
   sentence itself. `client-language.ts` holds every substitution and the
   reason for it, and the block below reproduces the approved wording on
   any case where one fired. Nothing is dropped except a cross-reference to
   a document the client does not have. */

/* The retired standing sentence comes out here, at the single point every
   client-read string passes through. DR-15 retired it; `v02-rights.ts`
   says what replaces it, per case. */
const cr = (s: string): string => stripRetired(clientRead(s).text);

/* ---- The name the case is known by ----------------------------------------
   Three families of file, three places the concept title lives: the M02
   files head the page with `## Built to Drain.`, the M01 files put it in
   quotes on the `#` line and also in the persona card, and the M03 files
   carry it in the case name. Read in that order, so a page is never
   headlined with its own file stem. */

function conceptHeading(e: PortfolioEntry): { title: string; tagline: string } {
  const head = e.head;
  const h2 = head.match(/^##\s+(.+?)\s*$/m);
  const quoted = head.match(/“([^”]+)”|"([^"]+)"/);
  const afterH2 = h2
    ? head.slice(head.indexOf(h2[0]) + h2[0].length).match(/^\s*\*([^*\n]+)\*\s*$/m)
    : null;
  const title =
    e.persona?.concept_title ??
    (h2 ? plain(h2[1]) : null) ??
    (quoted ? plain(quoted[1] ?? quoted[2]) : null) ??
    firstItalic(sectionOf(e, 5)) ??
    e.code;
  return { title, tagline: afterH2 ? plain(afterH2[1]) : "" };
}

export function approvedWordingBlock(e: PortfolioEntry): LayerBBlock | null {
  const objective = CLIENT_OBJECTIVE[e.stem];
  const changed = e.sections
    /* Where the objective is restated wholesale, section 2 is reproduced
       under that heading rather than twice. */
    .filter((s) => !(objective && s.n === 2))
    .map((s) => ({ s, read: clientRead(plain(s.body)) }))
    .filter((x) => x.read.glossed);

  if (!changed.length && !objective) return null;

  const items: Item[] = [];
  const reasons = new Map<string, Gloss>();

  if (objective) {
    items.push(
      item(
        e,
        "approved-A2",
        "hypothetical client input",
        "hypothetical input",
        stripRetired(plain(sectionOf(e, 2))),
        {
          scope: "Section 2 — strategic objective, as approved.",
          note: `Layer A states this as: “${objective.read}” ${objective.source}`,
        },
      ),
    );
  }

  /* The one sentence this block does NOT reproduce, and says so.
     Framework v0.2 (DR-15) retired the standing official-activation line;
     reproducing it here under "as approved" would put the retired wording
     back on the page the removal was for. The approved files keep it —
     they are history, and `src/data/portfolio-v2.json` is unedited. */
  let retiredHere = false;
  for (const { s, read } of changed) {
    for (const g of read.applied) reasons.set(g.find, g);
    const body = plain(s.body);
    if (body.includes(RETIRED_SENTENCE)) retiredHere = true;
    items.push(
      item(e, `approved-A${s.n}`, "research", "sourced observation", stripRetired(body), {
        scope: `Section ${s.n} — ${s.title}, as approved.`,
      }),
    );
  }

  if (retiredHere) {
    reasons.set(RETIRED_SENTENCE, {
      /* Named, not quoted. The point of removing it is that it should not
         read as a restriction on this proposal, and a page that prints it
         in full under "what changed" has put it back. */
      find: "The standing official-activation sentence",
      why:
        "Retired by Framework v0.2. Rights are judged per case: the partnership, the rights scope and the venue conditions are read for this case, and unknown rights are recorded as unknown rather than written as a prohibition. The case's own conditions carry the reading. The sentence stays in the approved files, which are history.",
    } as Gloss);
  }

  return {
    title: "Approved wording, as written",
    intro:
      "Layer A above states this case in the words a brand client can read. Where that differs from the approved handoff, the approved sentence is reproduced here in full, with the reason for each change. Nothing is removed but a reference to a document the client does not hold.",
    items,
    list: [...reasons.values()].map((g) => ({
      label: g.find.trim() || "(removed)",
      value: g.why,
    })),
  };
}

/* ---- Statements ------------------------------------------------------------
   Every line the board prints carries the stem and the section it came
   from, so a sentence on a page can be traced back into the package. */

function item(
  e: PortfolioEntry,
  suffix: string,
  cls: Classification,
  kind: StatementKind,
  text: string,
  extra: Partial<Item> = {},
): Item {
  return { id: `${e.stem}-${suffix}`, cls, kind, text, ...extra };
}

/* ---- The five methods ------------------------------------------------------
   The package names a role per method — lead, supporting, conditional,
   not selected. A method is selected when its role is not a refusal. */

const METHOD_ID: Record<PortfolioMethod["key"], MethodId> = {
  Product: "product",
  Behaviour: "behaviour",
  Brand: "brand",
  Context: "context",
  Social: "social",
};

function isSelected(role: string, why: string): boolean {
  const r = `${role} ${why}`.toLowerCase();
  if (!role && !why) return false;
  return !/not selected|not needed|not the focus|not used/.test(r);
}

export function methodSelection(e: PortfolioEntry): MethodSelection {
  const ids = e.spatial.methods
    .filter((m) => isSelected(m.role, m.why))
    .map((m) => METHOD_ID[m.key]);

  const roles = e.spatial.methods
    .map((m) => `${m.key}: ${m.role || "—"}${m.why ? ` — ${m.why}` : ""}`)
    .join(" · ");

  return {
    status: "approved",
    ids,
    note: cr(
      `${e.spatial.methodsNote || "A proposed design toolkit, not a rule of the Decision Tool."} ${roles}`.trim(),
    ),
  };
}

/* ---- The journey -----------------------------------------------------------
   Node ids in the package are N1/j1/N01; the board numbers steps 01, 02.
   A node the package marks conditional or optional becomes a branch, and
   rejoins at the step after it, which is what the package's own branch
   records say. */

export function journeyNodes(e: PortfolioEntry): Node[] {
  const nodes = e.spatial.nodes;
  const main = nodes.filter((n) => !isOptional(n));
  return nodes.map((n, i) => {
    const optional = isOptional(n);
    const idx = main.findIndex((m) => m.id === n.id);
    const number = String((optional ? i : idx) + 1).padStart(2, "0");
    const after = main.find((m) => nodes.indexOf(m) > i);
    return {
      n: optional ? `${number}·` : number,
      name: stripLeadingNumber(n.label),
      detail: n.detail || n.status || "",
      id: `${e.stem}-${n.id}`,
      optional: optional || undefined,
      rejoinsAt: optional && after ? String(main.indexOf(after) + 1).padStart(2, "0") : undefined,
    };
  });
}

function isOptional(n: PortfolioNode): boolean {
  return /optional|conditional/i.test(n.status);
}

function stripLeadingNumber(label: string): string {
  return label.replace(/^\d{1,2}[\s.·)]+/, "").trim();
}

/* ---- Adjacency -------------------------------------------------------------
   The package states a relation in prose. It is read into the three the
   matrix draws, and anything it cannot place becomes `near` — the weakest
   of the three, because guessing "kept apart" from an unparsed phrase
   would invent a separation nobody asked for. */

function relationOf(text: string): Relation {
  const t = text.toLowerCase();
  if (/apart|separated|away from|never adjacent|outside/.test(t)) return "apart";
  /* A relation between places that are not in one room at all. Read
     before `direct`, because "adjacent" inside a sentence about a
     different venue is adjacency within that venue and not to here. */
  if (/another (room|venue|site)|separate venue|different venue|distributed|redeploy|off-?site|elsewhere/.test(t))
    return "distributed";
  if (/adjoin|adjacent|touching|next to|beside|first contact|directly/.test(t)) return "direct";
  return "near";
}

export function adjacencyFor(e: PortfolioEntry): Adjacency {
  const byId = new Map(e.spatial.nodes.map((n) => [n.id, n]));
  const nodes = journeyNodes(e);
  const numberOf = (ref: string): string | null => {
    const node = byId.get(ref);
    if (node) {
      const found = nodes.find((x) => x.id === `${e.stem}-${node.id}`);
      return found ? found.n.replace("·", "") : null;
    }
    // Some workers wrote zone names rather than ids.
    const byLabel = e.spatial.nodes.find(
      (n) => stripLeadingNumber(n.label).toLowerCase() === ref.trim().toLowerCase(),
    );
    if (!byLabel) return null;
    const found = nodes.find((x) => x.id === `${e.stem}-${byLabel.id}`);
    return found ? found.n.replace("·", "") : null;
  };

  const relations: AdjacencyRelation[] = [];
  for (const a of e.spatial.adjacency) {
    const x = numberOf(a.a);
    const y = numberOf(a.b);
    if (!x || !y || x === y) continue;
    relations.push({ a: x, b: y, kind: relationOf(a.relation), why: a.relation });
  }

  const unplaced = e.spatial.adjacency.length - relations.length;
  return {
    relations,
    basis:
      `Read from the approved v2 spatial record (${e.stem}). A relation marked "in sequence" is derived from the journey and states only that one step follows another; every physical relation is the handoff's own stated wording.` +
      (unplaced > 0
        ? ` ${unplaced} further relation${unplaced === 1 ? "" : "s"} in the record name zones outside the journey and are listed in Layer B rather than placed on this matrix.`
        : ""),
  };
}

/* ---- The v2 fields, for the four hand-authored cases ----------------------- */

export interface V2Fields {
  brandIdentity: { status: "approved"; item: Item };
  translation: MethodSelection;
  spatialPrinciples: { label: string; value: string }[];
  adjacency: Adjacency;
  journey: Node[];
  behaviour: string | null;
  scale: string;
}

export function v2Fields(stem: string): V2Fields | null {
  const e = entryFor(stem);
  if (!e) return null;

  const identity = plain(sectionOf(e, 3));
  const principleName = e.spatial.principleName || plain(sectionOf(e, 7)).slice(0, 60);

  return {
    brandIdentity: {
      status: "approved",
      item: item(e, "A3", "research", "consultant interpretation", identity),
    },
    translation: methodSelection(e),
    spatialPrinciples: [
      {
        label: principleName,
        value: cr(e.spatial.principleText || plain(sectionOf(e, 7))),
      },
      { label: "Design scale", value: cr(e.spatial.scale) },
    ].filter((p) => p.value),
    adjacency: adjacencyFor(e),
    journey: journeyNodes(e),
    behaviour: e.spatial.behaviour.length ? e.spatial.behaviour.join("; ") : null,
    scale: cr(e.spatial.scale),
  };
}

/* ---- A generated case ------------------------------------------------------- */

function layerBBlocks(e: PortfolioEntry): LayerBBlock[] {
  return e.layerB.map((b) => {
    const block: LayerBBlock = { title: b.title };
    if (b.prose.length) {
      block.items = b.prose.map((p, i) =>
        item(
          e,
          `B${i}-${slug(b.title)}`,
          classOf(b.title),
          kindOf(b.title),
          stripRetired(plain(p)),
        ),
      );
    }
    if (b.tables.length) {
      // One block renders one table; extra tables become a list underneath.
      /* DR-15 reaches the dossier tables too: the retired sentence sat in
         a rights cell on two Model 01 cases, which is exactly the place a
         standing line reads as a finding about that row. */
      const strip = (t: { head: string[]; rows: string[][] }) => ({
        head: t.head,
        rows: t.rows.map((r) => r.map(stripRetired)),
      });
      block.table = strip(b.tables[0]);
      if (b.tables.length > 1) {
        block.list = b.tables.slice(1).map(strip).flatMap((t) =>
          t.rows.map((r) => ({ label: r[0] ?? "", value: r.slice(1).join(" — ") })),
        );
      }
    }
    return block;
  });
}

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 24);
}

function classOf(title: string): Classification {
  if (/^B1|evidence|sources/i.test(title)) return "research";
  if (/assumption|uncertain/i.test(title)) return "consultant proposal";
  return "consultant proposal";
}

function kindOf(title: string): StatementKind {
  if (/^B1|evidence|sources/i.test(title)) return "sourced observation";
  if (/reasoning|interpretation/i.test(title)) return "consultant interpretation";
  return "consultant proposal";
}

/** Split section 1 into the client and the question it asks. */
function clientAndQuestion(e: PortfolioEntry): { client: string; question: string } {
  const body = sectionOf(e, 1);
  const text = plain(body);

  if (e.persona) {
    return {
      client: `${e.persona.fictional_client_name} — ${e.persona.role} (fictional persona)`,
      question: e.persona.business_question,
    };
  }

  // A quoted question, or the last sentence that ends in a question mark.
  const quoted = body.match(/[“"]([^”"]+\?)[”"]/);
  const question = quoted
    ? plain(quoted[1])
    : (text.match(/[^.?!]*\?/g) ?? []).slice(-1)[0]?.trim() ?? text;
  const client = text.split(/\.\s/)[0] + ".";
  return { client, question };
}

/** Every v2 section-4 bullet ends with its own bracketed citation —
 *  `[TLR-SRC-003, TLR-SRC-014; Atlas case]`. Those ids belong beside the
 *  statement as references, not inside the sentence a client reads, and
 *  they belong to *that* bullet: attaching the case's first four source
 *  ids to all three insights, as this did, cites each statement with
 *  sources it does not rest on. */
function splitCitation(bullet: string): { text: string; sources: string[] } {
  const m = bullet.match(/\[([^\]]+)\]\s*$/);
  if (!m) return { text: bullet.trim(), sources: [] };
  const sources = m[1]
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter(Boolean);
  return { text: bullet.slice(0, m.index).trim().replace(/[\s.]+$/, "."), sources };
}

function insightsFor(e: PortfolioEntry): Insight[] {
  const raw = bullets(sectionOf(e, 4));
  return raw.slice(0, 4).map((b, i) => {
    const { text: body, sources } = splitCitation(b);
    const m = body.match(/^([^.:—]{2,40})[.:—]\s*(.*)$/);
    const head = m ? m[1].trim() : `Insight ${i + 1}`;
    const rest = m ? m[2].trim() : body;
    return {
      head,
      sub: "",
      item: item(e, `A4-${i + 1}`, "research", "sourced observation", cr(rest || body), {
        sources: sources.length ? sources : undefined,
      }),
    };
  });
}

function offeredEnabled(e: PortfolioEntry): { offered: string; enabled: string; intended: string } {
  /* The three sentences are written under section 8 in the Model 01 and
     Model 03 files and under section 7 in the Model 02 files. Reading only
     section 8 left the Model 02 cases with no Experience Offered, and the
     concept block fell back to repeating the recommendation. */
  const s7 = sectionOf(e, 7);
  const s8 = sectionOf(e, 8);
  const body = /Experience Offered/i.test(s8) ? s8 : `${s8}

${s7}`;
  const grab = (label: string): string => {
    const re = new RegExp(`${label}[:：]\\*{0,2}\\s*([^*]+?)(?=\\s*\\*{0,2}(?:Experience Enabled|Intended [Oo]utcome|Conditions?|$))`, "s");
    const m = body.replace(/\*/g, "").match(new RegExp(`${label}:\\s*([\\s\\S]*?)(?=(?:Experience Enabled|Intended Outcome|Intended outcome|Conditions|Condition)\\b|$)`));
    void re;
    return m ? plain(m[1]).replace(/[.;]\s*$/, ".") : "";
  };
  /* `status` already says the outcome is a designed aim, so the handoff's
     own parenthetical saying the same is dropped rather than printed
     twice. The words are the handoff's; only the repetition goes. */
  const tidy = (s: string) =>
    s
      .replace(/\s*\((?:designed aim|design aim)[^)]*\)\s*\.?/i, "")
      .replace(/\s*This is a design(?:ed)? aim[^.]*\./i, "")
      .replace(/\s*(?:No outcome has been measured|nothing has been measured)\.?/i, "")
      // Section 8 is a bullet list in some cases, so a capture can end on
      // the next bullet's dash.
      .replace(/[\s·—-]+$/, "")
      .replace(/^[\s·—-]+/, "")
      .trim()
      .replace(/([^.!?])$/, "$1.");

  return {
    offered: cr(tidy(grab("Experience Offered"))),
    enabled: cr(tidy(grab("Experience Enabled"))),
    intended: cr(tidy(grab("Intended [Oo]utcome"))),
  };
}

/** The case's own conditions, one per line.
 *
 *  They were a run-on paragraph under the strategy panel and a second
 *  copy inside the spatial section. A client acts on these — a product
 *  approval, a rights check, a safety review — so they are collected into
 *  one list under one heading, in the handoff's own words. */
export function conditionList(e: PortfolioEntry): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  /* DR-15 first: the standing sentence is replaced by this case's own
     reading, or dropped where the conditions beside it already carry one.
     Doing it before the loop keeps the replacement in the slot the retired
     line held. */
  for (const raw of conditionsV02(e.caseId, e.spatial.conditions)) {
    /* Two kinds of entry in this list are not conditions a client acts
       on: a production task for the owner ("Owner supplies hero image"),
       and a bare version reference. Both are internal, and the full list
       stays in Layer B. */
    if (/^owner supplies/i.test(raw.trim())) continue;
    const t = cr(raw)
      /* The register's own furniture, which a client does not read: a
         lettered route prefix, a version reference, an owner-decision
         number, the framework's name for its own version state, and the
         trail of source ids every condition in M03 carries. The full
         entry, ids included, is in Layer B. */
      .replace(/^[a-z]:\s*/i, "")
      .replace(/\s*·\s*src:.*$/i, "")
      .replace(/\s*\(v\d[\w.\s-]*\)/g, "")
      .replace(/\s*\(owner decision[^)]*\)/gi, "")
      .replace(/^Frozen Framework limitation:\s*/i, "")
      .trim()
      .replace(/^./, (ch) => ch.toUpperCase());
    const text = /[.!?]$/.test(t) ? t : `${t}.`;
    if (!text || seen.has(text)) continue;
    seen.add(text);
    out.push(text);
  }
  return out;
}

function conditionsText(e: PortfolioEntry): string {
  const body = plain(sectionOf(e, 8));
  const m = body.match(/Conditions?:\s*([\s\S]*)$/);
  return stripRetired(
    m ? m[1].trim() : conditionsV02(e.caseId, e.spatial.conditions).join(" "),
  );
}


/** The standing disclosure, lifted out of the Layer A preamble.
 *
 *  The preamble also carries the file's own title, its supersedes chain and
 *  its sha256s — provenance, which belongs in Layer B and not under the
 *  headline. So the sentences that are a disclosure are taken and the rest
 *  is left where it is. */
function disclosureOf(e: PortfolioEntry): string {
  /* The Model 02 files write the disclosure as an underscore-italic run
     under the title; the others write it as prose ending on "not
     published" or "not an Engine output". Reading only the second shape
     put the file's own "Complete current Layer A (full text, not a diff)"
     under three headlines — provenance, printed as a disclosure. */
  const raw = e.head.replace(/^#.*$/m, "");
  const italic = raw.match(/_\s*(Hypothetical project\.[^_]*)_/i);
  if (italic) return plain(italic[1]).trim();

  const head = plain(raw);
  const m = head.match(/Hypothetical project\.[\s\S]*?(?:Engine output|not published|Not published)\.?/i);
  if (m) return m[0].trim();
  return e.persona?.label ?? head.split(" Supersedes")[0].trim();
}

export function buildCase(e: PortfolioEntry): DevelopedCase {
  const { client, question } = clientAndQuestion(e);
  /* The objective a client reads. Two cases state their objective with
     their own methodology inside it; `client-language.ts` holds the
     restatement and the approved text is reproduced in Layer B. */
  /* `(held constant)` is a note to a reader of the model, not part of the
     objective: it says this objective is the same on the other two
     opportunities. Printed on a case page it is a parenthesis about an
     experiment the page is not running. The approved text in the handoff
     is untouched; it is stripped on the way to the page. */
  const objective = (CLIENT_OBJECTIVE[e.stem]?.read ?? cr(plain(sectionOf(e, 2))))
    .replace(/\s*\(held constant\)/gi, "");
  const rec = sectionOf(e, 5);
  const split = splitHeadline(cr(recommendationHead(rec)));
  const recHead = split.head;
  const heading = conceptHeading(e);
  const conceptTitle = heading.title;
  /* The rest of section 5 after the recommendation sentence: the concept
     and why it follows. Kept whole for Layer B; the ladder uses the
     handoff's own Experience Enabled sentence instead. */
  /* Section 5's bullet strands stay a list. `plain()` folds every newline
     away, so the bullets are taken out of the markdown first and the
     paragraph is what is left. */
  const recBullets = bullets(rec).map(cr);
  const recLines = rec.split(/\n/);
  const isBullet = (l: string) => /^\s*(?:[-*+]\s|\d+[.)]\s)/.test(l);
  const firstBullet = recLines.findIndex(isBullet);
  const lastBullet = recLines.map(isBullet).lastIndexOf(true);
  /* The strands sit between a lead-in that ends on a colon and a closing
     paragraph. Joining everything that is not a bullet left the colon
     dangling straight into the closing sentence. */
  const recBody =
    firstBullet === -1 ? recLines.join(" ") : recLines.slice(0, firstBullet).join(" ");
  const recAfter =
    lastBullet === -1 ? "" : cr(plain(recLines.slice(lastBullet + 1).join(" ")));
  const recRestBody = cr(
    plain(recBody)
      .replace(recommendationHead(rec), "")
      /* Section 5 closes with the concept title in italics, which is also
         the page's headline two lines above. */
      .replace(heading.title, "")
      .replace(/^[\s.·—-]+/, "")
      .replace(/\s{2,}/g, " ")
      .trim(),
  );
  /* The clause the headline gave up opens the paragraph under it. */
  const recRest = [split.carry, recRestBody].filter(Boolean).join(" ");
  const oe = offeredEnabled(e);

  const clientItem = item(e, "A1-client", "hypothetical client input", "hypothetical input", client);
  const questionItem = item(e, "A1-question", "hypothetical client input", "hypothetical input", question);
  const objectiveItem = item(e, "A2", "hypothetical client input", "hypothetical input", objective);
  /* `rec` is section 5 as written, and on two Model 03 cases the retired
     standing sentence is its FIRST sentence — so the recommendation item
     opened with a restriction that v0.2 no longer requires. The head and
     the strands already set it aside; this is the third place it reached. */
  const recItem = item(e, "A5", "consultant proposal", "consultant proposal", stripRetired(plain(rec)));

  return {
    id: e.caseId,
    code: e.code,
    series: e.series,
    model: e.modelPattern,
    modelHref: e.modelHref,

    hero: {
      slot: { src: null },
      waiting: "Hero image to come",
      note: "conceptual (labelled) or documentary (licensed) · no event marks",
    },
    kicker: item(e, "kicker", "consultant proposal", "consultant proposal", `${e.brand} · ${e.series}`, {}),
    title: item(e, "title", "consultant proposal", "consultant proposal", conceptTitle || e.code),
    subtitle: item(
      e,
      "subtitle",
      "consultant proposal",
      "consultant proposal",
      heading.tagline || recHead,
    ),
    disclosure: item(
      e,
      "disclosure",
      "hypothetical client input",
      "hypothetical input",
      cr(disclosureOf(e)),
    ),

    opportunity: {
      label: "Three key research insights",
      /* This was the objective, which the commission states three lines
         above. The section's own lead is its bullets. */
      lead: "",
      insights: insightsFor(e),
    },

    recommendation: {
      item: recItem,
      head: recHead,
      rest: recRest,
      points: recBullets.length ? recBullets : undefined,
      after: recAfter || undefined,
      tag: "A proposal from the practice · developed by hand, not produced by the Decision Tool",
    },
    why: item(e, "A5-why", "consultant proposal", "consultant proposal", recRest || recHead),
    conditions: conditionList(e),
    condition: item(
      e,
      "A8-cond",
      "consultant proposal",
      "consultant proposal",
      cr(conditionsText(e)).replace(/^./, (ch) => ch.toUpperCase()),
    ),

    concept: {
      label: "The experience concept",
      item: item(e, "A5-concept", "consultant proposal", "consultant proposal", oe.offered || recRest || recHead),
      slots: [],
    },

    journey: {
      label: "The experience",
      nodes: journeyNodes(e),
      note: item(
        e,
        "journey-note",
        "consultant proposal",
        "consultant proposal",
        "Conceptual sequence, not a plan · no dimensions · branches are the handoff's own conditions",
      ),
    },

    outcome: {
      label: "Intended outcome",
      name: oe.intended || "Stated in section 8 of the approved Layer A.",
      status: "Designed aim — nothing has been measured",
      supporting: item(
        e,
        "A8-enabled",
        "consultant proposal",
        "consultant proposal",
        oe.enabled || "",
      ),
    },

    layerB: {
      title: "Explore research, programme & methodology",
      intro:
        "The approved Layer B dossier for this case, as supplied in the Phase 2 v2 handoff: evidence and sources, assumptions and uncertainties, strategic reasoning, alternatives, access and operational constraints, and the optional evaluation plan.",
      blocks: [...layerBBlocks(e), approvedWordingBlock(e)].filter(
        (b): b is LayerBBlock => b !== null,
      ),
      sourcesTitle: "Source identifiers",
      sourcesIntro:
        "The source ids this case's spatial record cites. The full registers are in the handoff package's own source index; they are listed here so a statement can be traced.",
      sources: [],
      provenance: [
        { label: "Package", value: PORTFOLIO_PACKAGE },
        { label: "Layer A", value: `${e.stem}-layer-a-v2.md` },
        { label: "Layer B", value: `${e.stem}-layer-b-v2.md` },
        { label: "Spatial record", value: `${e.stem}-spatial-v2.json` },
        { label: "Source ids", value: e.spatial.sourceIds.join(", ") || "—" },
      ],
      provenanceNote:
        "Generated from the owner-approved v2 handoff. Section text is reproduced; nothing on this page is summarised or rewritten.",
      closing: e.spatial.unknowns.map((u) => `Unknown: ${u}`),
    },

    frame: { client: clientItem, question: questionItem, objective: objectiveItem },

    /* The third input of the Strategy-to-Space chain: the situation this
       commission sits in. For these cases the handoff states it as the
       design scale — what kind of space, inside what that already exists. */
    situation: e.spatial.scale
      ? item(e, "scale", "consultant proposal", "consultant proposal", cr(e.spatial.scale))
      : undefined,

    brandIdentity: {
      status: "approved",
      item: item(e, "A3", "research", "consultant interpretation", cr(plain(sectionOf(e, 3)))),
    },

    translation: methodSelection(e),

    spatialPrinciples: [
      {
        label: e.spatial.principleName || "Spatial principle",
        value: cr(e.spatial.principleText || plain(sectionOf(e, 7))),
      },
      { label: "Design scale", value: cr(e.spatial.scale) },
    ].filter((p) => p.value),

    adjacency: adjacencyFor(e),

    offered: oe.offered
      ? item(e, "A8-offered", "consultant proposal", "consultant proposal", oe.offered)
      : undefined,

    behaviour: e.spatial.behaviour.length
      ? item(
          e,
          "behaviour",
          "consultant proposal",
          "consultant proposal",
          sentenceList(e.spatial.behaviour),
        )
      : undefined,

    spatial: spatialSection(e),

    /* The chain's last link used to point at a disclosure further down
       this page. The specifications are no longer on the page at all, so
       it points at the archive entry for this case instead. */
    exploration: e.spatial.diagramSpecs.length
      ? {
          href: `/methodology/drawings#${e.caseId}`,
          label: "The drawing record for this case",
        }
      : undefined,
  };
}

/** A list of behaviours, joined into one readable sentence without
 *  rewording any of them. */
function sentenceList(items: string[]): string {
  const cleaned = items.map((i) => i.replace(/[.;]\s*$/, "").trim()).filter(Boolean);
  if (cleaned.length <= 1) return cleaned[0] ? `${cleaned[0]}.` : "";
  return `${cleaned.slice(0, -1).join("; ")}; and ${cleaned[cleaned.length - 1]}.`;
}

/** The spatial exploration: the handoff's diagram specifications, and the
 *  drawings it supplied where it supplied any. */
export function spatialSection(e: PortfolioEntry): DevelopedCase["spatial"] {
  const drawings = e.renderedDiagrams
    .filter((f) => f.toLowerCase().endsWith(".svg"))
    .map((f) => ({
      src: `/images/portfolio/${e.stem}/${f}`,
      label: prettyDiagram(f, e.stem),
    }));

  if (!e.spatial.diagramSpecs.length && !drawings.length) return undefined;

  return {
    label: "Spatial exploration",
    scale: cr(e.spatial.scale),
    note:
      (drawings.length > 0
        ? "Drawings supplied with the approved handoff. They were drawn by script rather than by a renderer, so box positions are drawing layout only — never site positions, and never dimensions."
        : "No drawing was supplied for this case. The specifications below are the handoff's own, and the journey and adjacency above are drawn from the same record.") +
      (e.spatial.notDesigned.length
        ? ` Not designed: ${e.spatial.notDesigned.join("; ")}.`
        : ""),
    specs: e.spatial.diagramSpecs,
    drawings,
  };
}

/** The handoff names its drawing files; this names them for a reader. */
const DIAGRAM_LABEL: Record<string, string> = {
  adjacency: "Programme and adjacency",
  journey: "Experience journey",
  principle: "Spatial principle",
  strategy: "Strategy to space",
  day1: "Day 1",
  day2: "Day 2",
  day3: "Day 3",
  "compact-arrangement-schematic": "Compact arrangement",
  "expanded-arrangement-schematic": "Expanded arrangement",
  "spatial-principle": "Spatial principle",
};

/** Strip the case stem the handoff prefixes every file with, so the
 *  caption is the drawing's name and not its filename. The stem is passed
 *  in rather than guessed: "M03-C1-diagram-adjacency" has two hyphenated
 *  parts before the name, and a pattern that guesses gets one of them. */
function prettyDiagram(file: string, stem: string): string {
  const base = file.replace(/\.(svg|png)$/i, "").replace(/-v2$/, "");
  const tail = base
    .replace(new RegExp(`^${stem}-`, "i"), "")
    .replace(/^diagram-/, "");
  return DIAGRAM_LABEL[tail] ?? tail.replace(/-/g, " ");
}

/** The seven cases that did not exist before the package. */
export const GENERATED_CASES: DevelopedCase[] = PORTFOLIO.filter((e) => !e.existing).map(buildCase);

/* ---- The listing entry -----------------------------------------------------
   What the portfolio register and the model landing pages show before a
   reader opens a case. The persona comes from the approved card where one
   exists (Model 01 has five); Model 03's three share one director, named
   in their own section 1. */

export interface PortfolioPersona5 {
  name: string;
  role: string;
  brand: string;
  market: string | null;
  focus: string;
}

/** The market each case is set in, where the approved files state one.
 *  Written out rather than parsed: a market is a published fact about a
 *  case and a regex over prose is not how to decide one. */
const MARKET: Record<string, string | null> = {
  "S01-1": null,
  "S01-2": "Las Vegas",
  "S01-3": "Las Vegas",
  "S01-4": null,
  "S01-5": "Austin",
  "M02-ACG": "Chamonix",
  "M02-ARCTERYX": "Chamonix",
  "M02-HOKA": "Chamonix",
  "M03-C1": "Los Angeles",
  "M03-C2": "Innsbruck",
  "M03-C3": "Squamish",
};

export function personaFor(e: PortfolioEntry): PortfolioPersona5 {
  if (e.persona) {
    const role = e.persona.role.replace(/,\s*Nike$/, "");
    return {
      name: e.persona.fictional_client_name,
      role,
      brand: e.brand,
      market: MARKET[e.stem] ?? null,
      focus: plain(e.persona.short_context),
    };
  }
  const first = plain(sectionOf(e, 1)).split(/\.\s/)[0];
  const m = first.match(/^([^,—]+)[,—]\s*([^,(]+)/);
  return {
    name: (m ? m[1] : e.brand).trim(),
    role: (m ? m[2] : "Brand Experience Director").replace(/\(fictional[^)]*\)/i, "").trim(),
    brand: e.brand,
    market: MARKET[e.stem] ?? null,
    focus: plain(sectionOf(e, 2)),
  };
}

/** The question a case asks, for the register. */
export function questionFor(e: PortfolioEntry): string {
  return clientAndQuestion(e).question;
}

/** The title the register shows: the concept, with its subject. */
export function listingTitle(e: PortfolioEntry): string {
  const concept = e.persona?.concept_title ?? firstItalic(sectionOf(e, 5)) ?? e.code;
  const market = MARKET[e.stem];
  return market ? `${concept} — ${e.brand}, ${market}` : `${concept} — ${e.brand}`;
}


/* ---- The four hand-authored cases take their v2 fields --------------------
   S01-2, S02-1, S02-2 and S02-3 were written before the package arrived,
   and four of their blocks rendered as reserved because the content did
   not exist yet: brand identity, Experience Translation, the spatial
   principle, and the desired visitor behaviour. The package supplies all
   four. This fills them and touches nothing else.

   Adjacency is the one field that is NOT overwritten where the case
   already states relations of its own: S01-2's six were read from its
   approved programme wording, which is a better source than a generic
   sequence. A case with no relations takes the package's. */

export function reconcileV2(c: DevelopedCase, stem: string): DevelopedCase {
  const e = entryFor(stem);
  if (!e) return c;
  const v2 = buildCase(e);

  /* The hand-authored module keeps its own adjacency where it states real
     relations; the package's is derived from the journey alone. */
  const hasOwnAdjacency = (c.adjacency?.relations.length ?? 0) > 0;

  /* The approved wording reproduced beside the richer dossier, and the
     stale provenance replaced: these four were written before the package
     and their footers still said a delta was expected. */
  const approved = approvedWordingBlock(e);

  return {
    ...v2,

    /* Identity and routing are the site's, not the package's. */
    id: c.id,
    code: c.code,
    series: c.series,
    model: c.model,
    modelHref: c.modelHref,
    demoId: c.demoId,

    /* Pictures, reference sets and the link out to a spatial exploration
       are site work. The package names no image files for these four. */
    hero: c.hero,
    references: c.references,
    exploration: c.exploration ?? v2.exploration,
    hypotheses: c.hypotheses,
    concept:
      v2.concept && c.concept ? { ...v2.concept, slots: c.concept.slots } : v2.concept,
    journey: { ...v2.journey, slots: c.journey.slots },
    outcome: { ...v2.outcome, side: c.outcome.side },
    adjacency: hasOwnAdjacency ? c.adjacency : v2.adjacency,

    /* The dossier these four exist for, kept whole, with the approved
       Layer A wording added where the client reading differs. */
    layerB: {
      ...c.layerB,
      blocks: approved ? [...c.layerB.blocks, approved] : c.layerB.blocks,
      provenance: v2.layerB.provenance,
      provenanceNote:
        "Layer A above is reconciled against the approved Phase 2 v2 handoff: the recommendation, concept, journey, principle and conditions are the package's current wording. The dossier below is this case's own, kept because it is fuller than the package's, and checked against v2 for conflicts.",
    },
  };
}
