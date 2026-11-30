import data from "@/data/portfolio-v2.json";

import { type Adjacency, type AdjacencyRelation, type Relation } from "@/design/adjacency";
import type { MethodId, MethodSelection } from "@/design/translation";
import type {
  Classification,
  DevelopedCase,
  Insight,
  Item,
  LayerBBlock,
  Node,
  StatementKind,
} from "@/scenarios/case-types";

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
const REQUIRED_ACTIVATION_SENTENCE =
  "Official event activation is not recommended under the currently documented access conditions.";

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
    .filter((l) => /^[-*\d]/.test(l))
    .map((l) => plain(l.replace(/^[-*]\s*/, "").replace(/^\d+\.\s*/, "")))
    .filter(Boolean);
}

function sectionOf(e: PortfolioEntry, n: number): string {
  return e.sections.find((s) => s.n === n)?.body ?? "";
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
    note: `${e.spatial.methodsNote || "A proposed design toolkit, not Engine rules."} ${roles}`.trim(),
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
      `Read from the approved v2 spatial record (${e.stem}). Sequence relations are derived from the journey; the rest are the handoff's own stated relations.` +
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
        value: e.spatial.principleText || plain(sectionOf(e, 7)),
      },
      { label: "Design scale", value: e.spatial.scale },
    ].filter((p) => p.value),
    adjacency: adjacencyFor(e),
    journey: journeyNodes(e),
    behaviour: e.spatial.behaviour.length ? e.spatial.behaviour.join("; ") : null,
    scale: e.spatial.scale,
  };
}

/* ---- A generated case ------------------------------------------------------- */

function layerBBlocks(e: PortfolioEntry): LayerBBlock[] {
  return e.layerB.map((b) => {
    const block: LayerBBlock = { title: b.title };
    if (b.prose.length) {
      block.items = b.prose.map((p, i) =>
        item(e, `B${i}-${slug(b.title)}`, classOf(b.title), kindOf(b.title), plain(p)),
      );
    }
    if (b.tables.length) {
      // One block renders one table; extra tables become a list underneath.
      block.table = b.tables[0];
      if (b.tables.length > 1) {
        block.list = b.tables.slice(1).flatMap((t) =>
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

function insightsFor(e: PortfolioEntry): Insight[] {
  const raw = bullets(sectionOf(e, 4));
  return raw.slice(0, 4).map((b, i) => {
    const m = b.match(/^([^.:—]{2,40})[.:—]\s*(.*)$/);
    const head = m ? m[1].trim() : `Insight ${i + 1}`;
    const rest = m ? m[2].trim() : b;
    return {
      head,
      sub: "",
      item: item(e, `A4-${i + 1}`, "research", "sourced observation", rest || b, {
        sources: e.spatial.sourceIds.slice(0, 4),
      }),
    };
  });
}

function offeredEnabled(e: PortfolioEntry): { offered: string; enabled: string; intended: string } {
  const body = sectionOf(e, 8);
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
    offered: tidy(grab("Experience Offered")),
    enabled: tidy(grab("Experience Enabled")),
    intended: tidy(grab("Intended [Oo]utcome")),
  };
}

function conditionsText(e: PortfolioEntry): string {
  const body = plain(sectionOf(e, 8));
  const m = body.match(/Conditions?:\s*([\s\S]*)$/);
  return m ? m[1].trim() : e.spatial.conditions.join(" ");
}


/** The standing disclosure, lifted out of the Layer A preamble.
 *
 *  The preamble also carries the file's own title, its supersedes chain and
 *  its sha256s — provenance, which belongs in Layer B and not under the
 *  headline. So the sentences that are a disclosure are taken and the rest
 *  is left where it is. */
function disclosureOf(e: PortfolioEntry): string {
  const head = plain(e.head.replace(/^#.*$/m, ""));
  const m = head.match(/Hypothetical project\.[\s\S]*?(?:Engine output|not published|Not published)\.?/i);
  if (m) return m[0].trim();
  return e.persona?.label ?? head.split(" Supersedes")[0].trim();
}

export function buildCase(e: PortfolioEntry): DevelopedCase {
  const { client, question } = clientAndQuestion(e);
  const objective = plain(sectionOf(e, 2));
  const rec = sectionOf(e, 5);
  const recHead = recommendationHead(rec);
  const conceptTitle = e.persona?.concept_title ?? firstItalic(rec) ?? "";
  /* The rest of section 5 after the recommendation sentence: the concept
     and why it follows. Kept whole for Layer B; the ladder uses the
     handoff's own Experience Enabled sentence instead. */
  const recRest = plain(rec).replace(recHead, "").replace(/^[\s.·—-]+/, "").trim();
  const oe = offeredEnabled(e);

  const clientItem = item(e, "A1-client", "hypothetical client input", "hypothetical input", client);
  const questionItem = item(e, "A1-question", "hypothetical client input", "hypothetical input", question);
  const objectiveItem = item(e, "A2", "hypothetical client input", "hypothetical input", objective);
  const recItem = item(e, "A5", "consultant proposal", "consultant proposal", plain(rec));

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
    subtitle: item(e, "subtitle", "consultant proposal", "consultant proposal", recHead),
    disclosure: item(
      e,
      "disclosure",
      "hypothetical client input",
      "hypothetical input",
      disclosureOf(e),
    ),

    opportunity: {
      label: "Three key research insights",
      lead: objective,
      insights: insightsFor(e),
    },

    recommendation: {
      item: recItem,
      head: recHead,
      rest: recRest,
      tag: "Consultant-led proposal · not an Engine output",
    },
    why: item(e, "A5-why", "consultant proposal", "consultant proposal", recRest || recHead),
    condition: item(e, "A8-cond", "consultant proposal", "consultant proposal", conditionsText(e)),

    concept: {
      label: "The experience concept",
      item: item(e, "A5-concept", "consultant proposal", "consultant proposal", oe.offered || recRest || recHead),
      caption:
        "Conceptual only. No venue, footprint or dimension is proposed; the design scale is stated with the spatial principle.",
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
      blocks: layerBBlocks(e),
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
      ? item(e, "scale", "consultant proposal", "consultant proposal", e.spatial.scale)
      : undefined,

    brandIdentity: {
      status: "approved",
      item: item(e, "A3", "research", "consultant interpretation", plain(sectionOf(e, 3))),
    },

    translation: methodSelection(e),

    spatialPrinciples: [
      {
        label: e.spatial.principleName || "Spatial principle",
        value: e.spatial.principleText || plain(sectionOf(e, 7)),
      },
      { label: "Design scale", value: e.spatial.scale },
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

    exploration: e.spatial.diagramSpecs.length
      ? { href: "#spatial-exploration", label: "The approved diagram specifications" }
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
    scale: e.spatial.scale,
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

export function applyV2(c: DevelopedCase, stem: string): DevelopedCase {
  const e = entryFor(stem);
  const v = v2Fields(stem);
  if (!e || !v) return c;

  const hasOwnAdjacency = (c.adjacency?.relations.length ?? 0) > 0;

  return {
    ...c,
    brandIdentity: v.brandIdentity,
    translation: v.translation,
    spatialPrinciples: v.spatialPrinciples,
    adjacency: hasOwnAdjacency ? c.adjacency : v.adjacency,
    behaviour: v.behaviour
      ? item(e, "behaviour", "consultant proposal", "consultant proposal", sentenceList(e.spatial.behaviour))
      : c.behaviour,
    spatial: c.spatial ?? spatialSection(e),
    exploration:
      c.exploration ??
      (e.spatial.diagramSpecs.length
        ? { href: "#spatial-exploration", label: "The approved diagram specifications" }
        : undefined),
  };
}
