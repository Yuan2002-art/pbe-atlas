/* ===========================================================================
   Research view models — the presentation shapes the research UI renders.

   This file describes what the INTERFACE needs. It deliberately does not
   describe Research Core's storage shape, which lives in another workspace and
   is still moving at v1.2. The only file permitted to name a Research Core
   field is `src/research/core/schema.ts`, which does not exist yet; everything
   above it, including every component, sees these types and nothing else.

   The same split already works on the Atlas side: `content.ts` is the single
   boundary that knows the Markdown frontmatter, and `card.ts` turns a `Case`
   into a flat `CaseCard` that the client can receive. These types are the
   research equivalent of `CaseCard`.
   =========================================================================== */

/* ---------------------------------------------------------------------------
   TWO STATUS VOCABULARIES, HELD APART ON PURPOSE.

   They answer different questions and must never be merged into a third,
   frontend-invented vocabulary.
   ------------------------------------------------------------------------ */

/** Research Core's canonical research progression — how far a piece of
 *  evidence has travelled through the research process.
 *
 *  Note what is absent: there is no `verified` here. Verification is an Atlas
 *  publication judgement, not a research stage, and putting the word on both
 *  sides is exactly how the two systems would quietly merge.
 *
 *  Source of truth: Research Core. This union mirrors it for typing; it does
 *  not define it. */
export type ResearchStatus =
  | "lead"
  | "source_supported"
  | "cross_supported"
  | "human_reviewed";

export const RESEARCH_STATUSES: readonly ResearchStatus[] = [
  "lead",
  "source_supported",
  "cross_supported",
  "human_reviewed",
] as const;

/** The Atlas's own publication status, reproduced here **only** so a research
 *  view can render a link to an Atlas case without importing the production
 *  schema. It is never assigned by the research layer.
 *
 *  Kept in sync by hand with `StatusSchema` in `src/lib/schema.ts`. */
export type AtlasPublicationStatus =
  | "placeholder"
  | "ai-reconstructed"
  | "unsourced"
  | "partially-verified"
  | "verified";

/* ---------------------------------------------------------------------------
   Display mapping lives here, in the view layer, and nowhere else.
   ------------------------------------------------------------------------ */

/** What a research status is called on screen, and what it warns about.
 *
 *  `caution` is the part that matters: the Atlas learned that badging the
 *  confident end of a scale invites readers to grade records against each
 *  other, so the badges that earn their place are the ones that say "not yet".
 */
export interface ResearchStatusDisplay {
  label: string;
  /** One line a reader can act on. */
  note: string;
  /** True for stages that should visibly warn rather than reassure. */
  caution: boolean;
}

export const RESEARCH_STATUS_DISPLAY: Record<
  ResearchStatus,
  ResearchStatusDisplay
> = {
  lead: {
    label: "Lead",
    note: "A candidate found but not yet supported by a source. Not evidence.",
    caution: true,
  },
  source_supported: {
    label: "Source supported",
    note: "At least one source states this. Not yet corroborated elsewhere.",
    caution: true,
  },
  cross_supported: {
    label: "Cross supported",
    note: "Supported from more than one independent direction.",
    caution: false,
  },
  human_reviewed: {
    label: "Human reviewed",
    note: "A person has read the sources back and checked the claim against them.",
    caution: false,
  },
};

/** How certain the *value* is, which is a different axis from how far the
 *  research has travelled. A human-reviewed estimate is still an estimate. */
export type Certainty = "stated" | "derived" | "estimated" | "unknown";

export const CERTAINTY_DISPLAY: Record<Certainty, string> = {
  stated: "Stated by the source",
  derived: "Calculated from stated values",
  estimated: "Estimated",
  unknown: "Not known",
};

/** The five research domains. Source of truth is Research Core; this mirrors
 *  it for typing and for display labels only. */
export type ResearchDomain =
  | "market"
  | "brand"
  | "experience"
  | "agency"
  | "signal";

export const RESEARCH_DOMAINS: readonly ResearchDomain[] = [
  "market",
  "brand",
  "experience",
  "agency",
  "signal",
] as const;

export const RESEARCH_DOMAIN_DISPLAY: Record<ResearchDomain, string> = {
  market: "Market",
  brand: "Brand",
  experience: "Experience",
  agency: "Agency",
  signal: "Signal",
};

/* ---------------------------------------------------------------------------
   Traceability. Every view model that carries a claim carries this.
   ------------------------------------------------------------------------ */

/** A claim the reader must be able to follow back to something.
 *
 *  `evidenceIds` empty is a renderable state, not an error — but it must look
 *  different from a sourced one. A number with nothing behind it should never
 *  look like a number with three sources behind it. */
export interface Traceable {
  evidenceIds: string[];
  sourceIds: string[];
  status: ResearchStatus;
}

/* ---------------------------------------------------------------------------
   An optional pointer at the production Atlas.

   Research Experience evidence MAY reference an Atlas case. The two are not
   the same record type and not one-to-one: one Atlas case can be the subject
   of many Experience evidence facts, and plenty of Experience evidence has no
   Atlas case at all. So this is a hyperlink, never an identity — nothing in
   the research layer is keyed on `slug`.
   ------------------------------------------------------------------------ */
export interface AtlasCaseRef {
  slug: string;
  title: string;
  brandName: string;
  /** The Atlas's own judgement, shown as the Atlas's, not restated as research
   *  status. */
  publicationStatus: AtlasPublicationStatus;
  href: string;
}

/* ---------------------------------------------------------------------------
   Values
   ------------------------------------------------------------------------ */

/** One measured quantity.
 *
 *  `value: number | null` throughout. A missing figure must never arrive as
 *  zero: zero is a measurement and null is the absence of one, and a chart
 *  cannot tell them apart once they are the same type. */
export interface MetricVM extends Traceable {
  id: string;
  label: string;
  value: number | null;
  unit: string;
  /** The editorial display figure: `value` and `unit` rendered to one house
   *  convention, formatted once on the server so the client never reformats a
   *  number.
   *
   *  It is a display string and nothing else. It is derived mechanically, it
   *  never changes precision, and it is never written back to Research Core.
   *  Where the convention cannot be applied without interpreting the unit,
   *  this falls back to `sourceWording`, and failing that to the plain figure.
   */
  valueLabel: string;
  /** The figure exactly as the document printed it, where Research Core kept
   *  it. Null when the record has none.
   *
   *  This is the provenance half of the pair above: `valueLabel` makes a
   *  column of figures readable, `sourceWording` is what can be checked
   *  against the page it was read from. The detail layer shows it whenever it
   *  exists, so normalising the display never costs the reader the original. */
  sourceWording: string | null;
  /** Why the value is absent, when it is. Null when a value exists. */
  absenceReason: AbsenceReason | null;
  asOf: string | null;
  geography: string | null;
  certainty: Certainty;
  comparison: MetricComparisonVM | null;
  limitations: string[];
}

/** The three different kinds of "we don't have it", kept apart because
 *  collapsing them into one grey dash hides which problem the reader is
 *  looking at. */
export type AbsenceReason =
  | "not_researched"
  | "researched_unresolved"
  | "contested";

export const ABSENCE_DISPLAY: Record<AbsenceReason, string> = {
  not_researched: "Not researched yet",
  researched_unresolved: "Looked for, not found",
  contested: "Sources disagree",
};

export interface MetricComparisonVM {
  label: string;
  delta: number | null;
  deltaLabel: string;
  direction: "up" | "down" | "flat" | "unknown";
}

/* ---------------------------------------------------------------------------
   Series
   ------------------------------------------------------------------------ */

/** One point. `v: null` is a gap in the data and is drawn as a gap — the line
 *  breaks rather than interpolating across it. */
export interface SeriesPointVM {
  /** ISO date. */
  t: string;
  v: number | null;
  /** Drawn hollow, so a modelled point never reads as an observed one. */
  estimated: boolean;
}

export interface TrendVM extends Traceable {
  id: string;
  label: string;
  unit: string;
  points: SeriesPointVM[];
  geography: string | null;
  limitations: string[];
}

/* ---------------------------------------------------------------------------
   Evidence and sources
   ------------------------------------------------------------------------ */

export interface EvidenceVM extends Traceable {
  id: string;
  domain: ResearchDomain;
  /** The claim as recorded, one sentence. */
  claim: string;
  /** The source's own words, where the record holds them. */
  verbatim: string | null;
  observedAt: string | null;
  geography: string | null;
  /** Optional, and optional is the whole point — see AtlasCaseRef. */
  atlasCase: AtlasCaseRef | null;
  /** Market Shift ids this supports and contradicts. Both directions, because
   *  a shift page has to be able to show what argues against it. */
  supports: string[];
  contradicts: string[];
}

export interface SourceVM {
  id: string;
  title: string;
  publisher: string;
  url: string;
  /** Research Core's own source typing, passed through as a string rather
   *  than re-enumerated here, because the vocabulary belongs to Research Core
   *  and this layer must not maintain a second copy of it. */
  sourceType: string;
  sourceTypeLabel: string;
  accessed: string | null;
  /** Several outlets carrying one press release is one source, not four. */
  firstParty: boolean;
  evidenceCount: number;
}

/* ---------------------------------------------------------------------------
   Market shift
   ------------------------------------------------------------------------ */

export interface ShiftVM extends Traceable {
  id: string;
  title: string;
  /** One sentence. The definition is a statement of what changed, not a
   *  conclusion about why it matters. */
  definition: string;
  /** The author's reading. **Null until one has been written**, and the UI
   *  renders the absence rather than implying a conclusion exists. */
  reading: string | null;
  metrics: MetricVM[];
  trends: TrendVM[];
  geography: string[];
  timeRange: { from: string; to: string } | null;
  supportingDomains: ResearchDomain[];
  supporting: EvidenceVM[];
  /** Same level as `supporting`, never optional, so a shift cannot be modelled
   *  without somewhere to put the evidence against it. */
  counter: EvidenceVM[];
  limitations: string[];
}

/* ---------------------------------------------------------------------------
   Cross-domain support — counts, never a score
   ------------------------------------------------------------------------ */

/** Five counts side by side. No composite index, no weighting, no confidence
 *  number. A claim resting on one domain should look narrow because it is
 *  narrow, not because an algorithm said 0.3. */
export interface DomainSupportVM {
  domain: ResearchDomain;
  label: string;
  evidenceCount: number;
  /** Highest research status reached in this domain for this claim, or null
   *  when the domain has nothing. */
  furthestStatus: ResearchStatus | null;
  href: string | null;
}

/* ---------------------------------------------------------------------------
   Method progression
   ------------------------------------------------------------------------ */

export type StageKey =
  | "data"
  | "market-shift"
  | "opportunity"
  | "pattern-synthesis"
  | "concept-test"
  | "landscape"
  | "gap"
  | "foresight"
  | "framework";

/** A stage's state comes from the snapshot. It is never inferred from the
 *  presence of records: evidence existing in the Market domain does not make
 *  "Market Shift" complete. */
export interface StageVM {
  key: StageKey;
  label: string;
  state: "empty" | "in-progress" | "complete";
  counts: { evidence: number; readings: number };
  href: string | null;
}

/* ---------------------------------------------------------------------------
   Timeline
   ------------------------------------------------------------------------ */

export interface TimelineItemVM {
  id: string;
  /** ISO date. Items with no date are listed beside the axis rather than
   *  guessed onto it. */
  t: string | null;
  label: string;
  href: string | null;
  estimated: boolean;
  status: ResearchStatus | null;
}
