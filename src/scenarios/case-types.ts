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
  conceptual: "Conceptual image — not a photograph of an existing activation",
  documentary: "Documentary photograph",
};

export interface Slot {
  /** Null until the owner supplies the file. */
  src: string | null;
  /** Required with `src`: what the picture shows, for a screen reader. */
  alt?: string;
  kind?: AssetKind;
  /** Required with a documentary photograph. */
  credit?: string;
  sourceUrl?: string;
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
    /** The one-line provenance and condition tag on the panel. */
    tag: string;
  };
  why: Item;
  condition: Item;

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
}
