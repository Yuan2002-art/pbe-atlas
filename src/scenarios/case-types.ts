import type { Adjacency } from "@/design/adjacency";
import type { VisualReference } from "@/design/references";
import type { MethodSelection } from "@/design/translation";

/* ===========================================================================
   The developed-case shape, shared by every scenario on the Strategy Board.

   S01-2 was built first and the board was written around it. Model 02 adds
   three more cases, and three copies of one renderer is how four pages stop
   agreeing with each other. So the board became a component and this file
   is the shape it takes.

   WHAT IS DATA AND WHAT IS NOT

   Everything here is data. No JSX, no React — a case file holds the
   approved wording and nothing else, so a copy change stays a copy change.
   Layer B's tables and lists are described rather than rendered, for the
   same reason.

   TWO AXES, AND THEY ARE THE RESEARCH TEAM'S

   `cls` says whose statement it is; `kind` says what kind of statement it
   is. They are different cuts and both are kept. Layer A shows neither as
   a chip — a client-facing page must not read as an evidence register —
   and Layer B shows both, on every item.
   =========================================================================== */

export type Classification =
  | "research"
  | "hypothetical client input"
  | "consultant proposal";

export type StatementKind =
  | "sourced observation"
  | "consultant interpretation"
  | "consultant proposal"
  | "hypothetical input";

export const KIND_MEANING: Record<StatementKind, string> = {
  "sourced observation":
    "What a listed source states. The sources are named with it.",
  "consultant interpretation":
    "A reading of the reviewed material by the research team. Not a finding, and not the framework's output.",
  "consultant proposal":
    "A proposal authored by the research team. It was not derived by the decision engine and is never labelled as though it had been.",
  "hypothetical input":
    "Supplied as a scenario input for this demonstration. Invented, and labelled wherever it appears.",
};

export interface Item {
  /** The handoff's own id, so a line on the page can be traced to the file. */
  id: string;
  cls: Classification;
  kind: StatementKind;
  text: string;
  /** Sources that state it. */
  sources?: string[];
  /** Sources an interpretation was formed from. */
  basis?: string[];
  /** Sources that supply context for a claim without supporting it. Named,
   *  never cited: a context source listed as a citation is a claim that it
   *  states something it does not. */
  context?: string[];
  /** What each cited source does and does not carry. */
  scope?: string;
  /** The qualification that travels with the statement. */
  note?: string;
  /** The base item this one replaces, where a delta was applied. */
  replaces?: string;
}

export interface SourceRecord {
  id: string;
  title: string;
  publisher: string;
  /** Null for Atlas case intelligence, which has no single url. */
  url: string | null;
  pageDate: string;
  fetched?: string;
  publicClass: string;
  official: string;
  note?: string;
}

/* ---- Asset slots ----------------------------------------------------------
   THE SLOT IS BUILT; ONLY THE FILE IS MISSING.

   Each slot has its final box — the aspect ratio belongs to the frame, not
   to the image — so dropping a file in changes what is inside the frame and
   nothing about the layout around it.

   `kind` is not decoration. A conceptual image must be labelled conceptual
   wherever it appears, and the caption is assembled from this field rather
   than written per slot, so an unlabelled conceptual image is not something
   a later edit can produce by forgetting.
   ------------------------------------------------------------------------ */

export type AssetKind = "conceptual" | "documentary";

export const ASSET_KIND_LABEL: Record<AssetKind, string> = {
  /* The same sentence the drawn stand-in already carries, so a case that
     gains a supplied visualisation does not change what its caption says
     — only what is inside the frame. The longer form this replaced
     ("Conceptual image — not a photograph of an existing activation")
     said the same thing at three times the length, on a line that sits
     under every picture on the site. */
  conceptual: "Concept visualisation by TLR.",
  documentary: "Documentary photograph",
};

/* A CONCEPTUAL IMAGE THAT DOES NOT DEPICT THE PROPOSAL IT STANDS ON.

   Wall to Rock and Field Notes were supplied as thematic editorial
   pictures rather than as visualisations of the installations those two
   cases propose — a climber on a crag, a walker writing in a notebook.
   They are honest pictures of a subject and dishonest pictures of a
   proposal, and the difference is invisible to a reader unless the
   caption draws it.

   So it is a field, not a hand-typed caption. The caption is still
   assembled, which is the guarantee `kind` exists for: a temporary cover
   cannot lose its warning because somebody edited a string. */
export const PROVISIONAL_LABEL =
  "Concept imagery by TLR — a temporary cover, not the proposed installation.";

export interface Slot {
  /** Null until the owner supplies the file. */
  src: string | null;
  /** Required with `src`: what the picture shows, for a screen reader. */
  alt?: string;
  kind?: AssetKind;
  /** A conceptual image standing in for a proposal it does not show.
   *  Only meaningful with `kind: "conceptual"`; `npm run validate`
   *  refuses it anywhere else. */
  provisional?: boolean;
  /** Required with a documentary photograph. */
  credit?: string;
  sourceUrl?: string;
}

/** The label printed under a supplied picture. One function, so the case
 *  board and the model pages cannot caption the same picture two ways. */
export function assetLabel(slot: Slot): string | null {
  if (!slot.src || !slot.kind) return null;
  if (slot.kind === "conceptual" && slot.provisional) return PROVISIONAL_LABEL;
  return ASSET_KIND_LABEL[slot.kind];
}

/** A reserved slot with the note that belongs under it. */
export interface NamedSlot {
  id: string;
  name: string;
  note?: string;
  slot: Slot;
}

/* ---- Layer A -------------------------------------------------------------- */

export interface Insight {
  /** The short label the board leads with. */
  head: string;
  sub: string;
  item: Item;
  /** A second item where one insight carries two statements of different
   *  kinds, which must not be recombined into one. */
  also?: Item;
}

export interface Node {
  n: string;
  name: string;
  detail: string;
  id: string;
  /** Drawn as a branch off the main path rather than a step on it. */
  optional?: boolean;
  accent?: boolean;
  /** Used in the detailed programme only, never on the public face. */
  programmeName?: string;
  /** The node the optional branch rejoins at. */
  rejoinsAt?: string;
}

/* ---- Layer B --------------------------------------------------------------
   Described rather than rendered. A block is a group of statements, a table,
   a short list, or any combination — which covers the programme, the
   alternatives, the framework assessment and the rights register without a
   bespoke component for each. */

export interface LayerBBlock {
  title: string;
  intro?: string;
  items?: Item[];
  table?: { head: string[]; rows: string[][] };
  list?: { label: string; value: string }[];
  note?: string;
}

/* ---- Phase 2 additions ----------------------------------------------------
   The owner's Phase 2 brief extends the board to eight parts: the client
   and the question, the objective, brand identity and expression, the
   research insights, the recommendation and concept, the Experience
   Translation methods, the visitor experience and spatial principles, and
   the intended outcome with its conditions.

   FIVE OF THE EIGHT WERE ALREADY HERE. The three that were not are below,
   and every one of them is optional — a case renders what it has. That is
   not laziness about types: three of these three are awaiting approved
   content on every case today, and a required field would have to be
   filled with something.
   ------------------------------------------------------------------------ */

/** Parts 1 and 2: who is asking, what they asked, and what it has to
 *  achieve. Every one of these statements already exists in the case's
 *  Layer B — the board quotes them rather than restating them, so there is
 *  no second copy to keep in step. */
export interface CaseFrame {
  client: Item;
  question: Item;
  objective: Item;
}

/** Part 3. Awaiting on every case: the brand-identity handoff has not
 *  arrived, and a brand's own expression is exactly the thing that cannot
 *  be inferred from a research record about somebody else's activation. */
export interface BrandIdentity {
  status: "approved" | "awaiting";
  item?: Item;
  needs?: string;
}

/* ---- The whole case -------------------------------------------------------- */

export interface DevelopedCase {
  id: string;
  code: string;
  series: string;
  model: string;
  /** The model's landing page, where one exists. */
  modelHref?: string;

  hero: { slot: Slot; waiting: string; note: string };
  kicker: Item;
  title: Item;
  subtitle: Item;
  disclosure: Item;

  /** The section above the recommendation. */
  opportunity: { label: string; lead: string; insights: Insight[]; note?: Item };

  recommendation: {
    /** The whole sentence, kept for Layer B. */
    item: Item;
    /** The headline and the rest of the same sentence — nothing is dropped
     *  to make a title. */
    head: string;
    rest: string;
    /** Where the approved section writes the strands as a bullet list, they
     *  stay a list. Flattening them into the paragraph produced a run-on
     *  sentence with dashes in it on the three cases that use them. */
    points?: string[];
    /** The paragraph that follows the strands, where there is one. */
    after?: string;
    /** The one-line provenance and condition tag on the panel. */
    tag: string;
  };
  why: Item;
  condition: Item;

  /** Project notes: the material, product-approval, rights and safety
   *  conditions a client would act on, in the handoff's own words.
   *
   *  They used to run as a paragraph under the strategy panel and again
   *  inside the spatial section. Consolidating them is the owner's
   *  instruction and it is also the honest shape: a condition is not a
   *  footnote to a recommendation, it is a requirement of it. */
  conditions?: string[];

  /** A short concept statement with its own illustration slots. */
  concept?: { label: string; item: Item; caption?: string; slots: NamedSlot[] };

  /** S01-2's three design hypotheses. Optional, because only that case has
   *  a client product brief behind it. */
  hypotheses?: {
    label: string;
    item: Item;
    caption: string;
    items: { n: string; name: string; text: string; slot: Slot }[];
  };

  journey: { label: string; nodes: Node[]; note: Item; slots?: NamedSlot[] };

  outcome: {
    label: string;
    name: string;
    status: string;
    side?: { value: string; unit: string };
    supporting: Item;
  };

  layerB: {
    title: string;
    intro: string;
    blocks: LayerBBlock[];
    sourcesTitle: string;
    sourcesIntro?: string;
    sources: SourceRecord[];
    /** Where the content came from, stated at the foot. */
    provenance: { label: string; value: string }[];
    provenanceNote: string;
    closing: string[];
  };

  /** The Studio brief this case was framed with, if one is registered. */
  demoId?: string;

  /* ---- Phase 2 ---------------------------------------------------------- */

  /** Parts 1–2: the client, the question and the objective, quoted. */
  frame?: CaseFrame;

  /** The situation the commission sits in — the event, the access position,
   *  the moment. Quoted from Layer B rather than retyped; used as the third
   *  input of the Strategy-to-Space chain. */
  situation?: Item;

  /** A conceptual design exploration that answers this case. Design work,
   *  never framework output, and always on its own page. */
  exploration?: { href: string; label: string };

  /** Pictures of things that exist, each with what it has to do with the
   *  recommendation. Inspiration and evidence are classed apart on every
   *  card; see `design/references.ts`. */
  references?: { intro: string; items: VisualReference[] };
  /** Part 3. */
  brandIdentity?: BrandIdentity;
  /** Part 6: which of the five design methods this case uses. */
  translation?: MethodSelection;
  /** Part 7: the rules the space has to obey. Null where none is approved —
   *  and null is not the same as an empty list, which would say a decision
   *  had been made and come out empty. */
  spatialPrinciples?: { label: string; value: string }[] | null;
  /** Part 7: which zones belong together and which are kept apart. */
  adjacency?: Adjacency;
  /** Part 7, and the link the Strategy-to-Space chain used to print as
   *  reserved: what the visitor is meant to do. The handoff states it as
   *  its own list; it is never read off the journey. */
  behaviour?: Item;

  /** The approved spatial exploration for this case: the diagram
   *  specifications the handoff wrote, and the drawings it supplied where
   *  it supplied any. Conceptual — box positions are drawing layout and
   *  never site positions, which the section says on its face. */
  spatial?: {
    label: string;
    note: string;
    scale: string;
    specs: { label: string; spec: string }[];
    drawings: { src: string; label: string }[];
  };

  /** Part 8, first rung: what the brand puts in the room, where the case
   *  states it as its own sentence rather than inside a concept section.
   *  Always an existing approved statement — the ladder regroups wording,
   *  it never adds any. */
  offered?: Item;
}
