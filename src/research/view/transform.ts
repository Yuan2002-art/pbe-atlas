/* ===========================================================================
   Research Core → view models.

   This is the only place the two vocabularies meet. Above it, components see
   `MetricVM` and know nothing about `value_qualifier`; below it, `schema.ts`
   describes storage and knows nothing about how a card looks.

   Every mapping that involves a judgement is written down here, in one place,
   with the reason — because a mapping is an editorial decision wearing the
   clothes of a utility function. Four of them matter:

     1. WHEN TWO NUMBERS MAY BE PUT IN A SERIES.
     2. WHAT COUNTS AS "STATED" RATHER THAN "ESTIMATED".
     3. WHEN A SOURCE PRODUCED A FIGURE RATHER THAN CARRIED IT.
     4. WHEN A SOURCE URL MAY BE PRINTED AS A LINK.

   Each is implemented as a small named function below, so that changing one is
   a visible diff rather than a tweak inside a loop.

   What this file will not do: invent a comparison. No deltas between records
   the Core has not declared comparable, no growth rates, no totals across
   different segment definitions, no composite scores. Where the data does not
   support a reading, the transformer returns nothing and the page says so.
   =========================================================================== */

import type {
  CoreMarketEvidence,
  CoreSource,
} from "@/research/core/schema";
import type {
  Certainty,
  DomainSupportVM,
  EvidenceVM,
  MetricVM,
  ResearchDomain,
  ResearchStatus,
  SourceVM,
  TrendVM,
} from "@/research/view/types";
import { RESEARCH_DOMAIN_DISPLAY } from "@/research/view/types";

/* ---------------------------------------------------------------------------
   Dates and numbers
   ------------------------------------------------------------------------ */

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** Render a partial date at the precision it was recorded at, and no further.
 *  "2023" stays "2023": printing "1 January 2023" would be a precision the
 *  source never claimed. */
function partialDate(value: string): string {
  const [y, m, d] = value.split("-");
  if (d) return `${Number(d)} ${MONTHS[Number(m) - 1]} ${y}`;
  if (m) return `${MONTHS[Number(m) - 1]} ${y}`;
  return y;
}

/** The period a figure describes, which is routinely not the year on the
 *  report cover. */
function periodLabel(e: CoreMarketEvidence): string {
  const from = partialDate(e.period_start);
  const to = partialDate(e.period_end);
  return from === to ? from : `${from} – ${to}`;
}

/* ---------------------------------------------------------------------------
   DISPLAY NORMALISATION — and the line it must not cross.

   Two different jobs were being done by one string, and they pulled against
   each other. A column of figures wants one convention so the eye can run
   down it; provenance wants the figure exactly as the document printed it.
   Serving provenance alone produced a column reading "183.2 million" next to
   "181.1 million people" next to "$119 billion", which looks like a bug.

   So they are separated. `valueLabel` is the editorial display figure and
   `sourceWording` is the document's own words, and both travel on every
   metric. The rules that keep the first from eating the second:

     - Normalisation is DISPLAY ONLY. It is never written back to Research
       Core, and nothing downstream may treat it as the recorded value.
     - Precision is never changed. Every digit in `value` survives; no
       rounding, no rescaling between magnitudes, no dropped decimals.
     - No unit is invented or made ambiguous. The magnitude word already in
       `unit` becomes its standard abbreviation and nothing else is assumed.
     - A unit this convention does not cover is NOT guessed at. The figure
       falls back to the source's own wording, and failing that to the plain
       number and unit.
   ------------------------------------------------------------------------ */

/** Units this layer is willing to render in house convention, and what each
 *  becomes. Keyed on the exact unit string Research Core records. */
const DISPLAY_UNITS: Record<string, (n: string) => string> = {
  "million people": (n) => `${n}M people`,
  "USD million": (n) => `$${n}M`,
  "USD billion": (n) => `$${n}B`,
  percent: (n) => `${n}%`,
};

/** The number itself, with thousands separators and every digit it carries.
 *  `maximumFractionDigits` is set well above anything in the data so that this
 *  function can never round. */
function plainNumber(v: number): string {
  return v.toLocaleString("en-US", { maximumFractionDigits: 6 });
}

/** The editorial display figure. */
function valueLabel(e: CoreMarketEvidence): string {
  if (e.value === null) return e.value_as_printed ?? "—";
  const render = DISPLAY_UNITS[e.unit];
  if (render) return render(plainNumber(e.value));
  /* Unknown unit: do not interpret it. The source's own wording is the better
     answer, and the plain figure the honest last resort. */
  return e.value_as_printed ?? `${plainNumber(e.value)} ${e.unit}`;
}

/* ---------------------------------------------------------------------------
   DECISION 2 — stated, or estimated?
   ------------------------------------------------------------------------ */

/** `value_status` says whether the source printed the figure; it does not say
 *  how the source arrived at it. A modelled market total and a counted survey
 *  response are both "reported", and drawing them identically is how a model
 *  acquires the authority of a census.
 *
 *  So certainty reads `collection_method` as well. Nothing is inferred beyond
 *  those two recorded fields: where either is unfamiliar, the answer is
 *  `unknown`, not a guess. */
function certaintyOf(e: CoreMarketEvidence): Certainty {
  if (e.value === null) return "unknown";
  if (e.collection_method === "model_estimate") return "estimated";
  if (e.value_status === "reported") return "stated";
  if (e.value_status === "derived" || e.value_status === "calculated") return "derived";
  return "unknown";
}

/* ---------------------------------------------------------------------------
   DECISION 4 — may the url be printed as a link?
   ------------------------------------------------------------------------ */

/** THE RULE: **traceable does not mean linkable.**
 *
 *  A citation's job is to let a reader find and check the document. It is not
 *  to hand them a copy of it. Those two come apart whenever a source carries
 *  an explicit redistribution or access restriction, and when they do, this
 *  layer serves the first and declines the second.
 *
 *  What a restricted source keeps — all of it, without exception:
 *    · the full source metadata: id, title, publisher, type, edition,
 *      publication date, host, access level and access date;
 *    · its place in the evidence chain, so every figure resting on it still
 *      names it and is still followable;
 *    · the recorded rights or access limitation, printed where the link would
 *      have been, so the absence reads as a stated restriction rather than a
 *      missing record.
 *
 *  What it loses: the clickable url, and nothing else. The source is never
 *  dropped from the record, never anonymised, and never silently downgraded.
 *
 *  The live case is SRC-000002 (OIA 2025 Outdoor Participation Trends
 *  Report): stamped "Confidential | Do not distribute" on every page, sold to
 *  non-members at $2,000, and read from a copy on a public CDN. Citing it is
 *  research. Publishing a one-click route to the file is redistribution, and
 *  the Atlas is not the right party to decide that on the publisher's behalf.
 *
 *  The flags below are Research Core's own `access_flags` vocabulary, so the
 *  rule is driven by what the record states rather than by a judgement made
 *  here per source. `paywalled_original` and `third_party_hosted` are
 *  deliberately NOT in the set: a paywall is the publisher's business model
 *  and a mirror is a fact about where the copy was read, neither of which is
 *  an instruction not to redistribute. Only an explicit restriction is.
 *
 *  Reversing this is one edit to this set. The page says the decision was
 *  made, rather than leaving a reader to notice a link missing. */
const RESTRICTED_FLAGS = new Set(["restricted_distribution"]);

function linkable(s: CoreSource): boolean {
  return !(s.access_flags ?? []).some((f) => RESTRICTED_FLAGS.has(f));
}

/* ---------------------------------------------------------------------------
   DECISION 3 — produced the figure, or carried it?
   ------------------------------------------------------------------------ */

/** "First party" here means the publisher generated the number it printed,
 *  not that the publisher is a primary institution in general.
 *
 *  The distinction is live in this snapshot: On Holding's IPO prospectus is a
 *  first-party document about On, and the two market figures taken from it are
 *  Euromonitor's, quoted inside it. For those figures the prospectus is a
 *  conduit, and the record's own label says so.
 *
 *  Research Core records no `claim_origin` on market evidence, so this is
 *  computed from two recorded fields and nothing else: the source's type, and
 *  the collection method of the figure being cited. A statistical agency or an
 *  industry association publishing its own survey, national accounts or model
 *  produced the figure. Everything else is treated as carrying it — the
 *  cautious direction, and the one that cannot flatter a source. */
const PRODUCING_SOURCE_TYPES = new Set(["government", "industry_association"]);
const PRODUCING_METHODS = new Set(["survey", "national_accounts", "model_estimate"]);

function producedFigure(source: CoreSource, citing: CoreMarketEvidence[]): boolean {
  if (!PRODUCING_SOURCE_TYPES.has(source.source_type)) return false;
  return citing.some((e) => PRODUCING_METHODS.has(e.collection_method));
}

/** Research Core's own source vocabulary, shown as words. Unknown values pass
 *  through un-prettified rather than being mapped to a nearest neighbour —
 *  the vocabulary belongs to Research Core and this layer keeps no second
 *  copy of it. */
const SOURCE_TYPE_LABELS: Record<string, string> = {
  government: "Government statistics",
  industry_association: "Industry association",
  company_filing: "Company filing",
  company_ir: "Investor relations",
  brand_official: "Brand, official",
  agency_official: "Agency, official",
  event_organizer: "Event organiser",
  international_organization: "International organisation",
  consultancy: "Consultancy",
  trade_media: "Trade press",
  general_media: "General press",
  first_party_social: "First-party social",
  award_database: "Award database",
  aggregator: "Aggregator",
  other: "Other",
};

function sourceTypeLabel(t: string): string {
  return SOURCE_TYPE_LABELS[t] ?? t.replace(/_/g, " ");
}

/* ---------------------------------------------------------------------------
   Market evidence → MetricVM
   ------------------------------------------------------------------------ */

/** Limitations, in the words they were recorded in.
 *
 *  These are not rewritten or translated. Several were written in Chinese by
 *  the researcher; one records an arithmetic inconsistency inside a published
 *  report. Editing them for tone on the way to the page would make the page
 *  the record, which is the wrong way round. */
function limitationsOf(e: CoreMarketEvidence): string[] {
  return [e.notes_limitations, e.date_notes].filter(
    (s): s is string => typeof s === "string" && s.trim().length > 0,
  );
}

export function toMetric(e: CoreMarketEvidence): MetricVM {
  return {
    id: e.evidence_id,
    label: e.label,
    value: e.value,
    unit: e.unit,
    valueLabel: valueLabel(e),
    /* Carried on every metric, so no view can show a normalised figure
       without the original being one line away. */
    sourceWording: e.value_as_printed ?? null,
    /* A market record in this snapshot always carries a figure. The absence
       states exist for the metrics a page asks for and the research has not
       reached; they are not reachable from a record that exists. */
    absenceReason: e.value === null ? "researched_unresolved" : null,
    asOf: periodLabel(e),
    geography: e.geography_label,
    certainty: certaintyOf(e),
    /* Null, always, from this transformer. A comparison is a claim that two
       figures describe the same thing measured twice, and nothing in a single
       record can establish that. See `toTrends` for where the question is
       actually asked. */
    comparison: null,
    limitations: limitationsOf(e),
    evidenceIds: [e.evidence_id],
    sourceIds: e.source_ids,
    status: e.research_status,
  };
}

/* ---------------------------------------------------------------------------
   DECISION 1 — when two numbers may be put in a series
   ------------------------------------------------------------------------ */

/** A series key is deliberately strict: the same `metric_label`, the same
 *  unit, and the same geography. Not "about the same thing" — the same string.
 *
 *  Loosening it is the single easiest way to fabricate a finding here. Two of
 *  the figures in this snapshot count U.S. sports and fitness participants in
 *  2023 and 2025 and would make a tidy rising line; they carry different
 *  `metric_label`s because they count different populations under different
 *  definitions, and joining them would invent a trend out of a methodology
 *  change. */
function seriesKey(e: CoreMarketEvidence): string {
  return [e.metric_label, e.unit, e.geography_label].join(" · ");
}

export interface MetricGroup {
  key: string;
  label: string;
  unit: string;
  geography: string;
  records: CoreMarketEvidence[];
}

/** Group market evidence into candidate series. Used by both `toTrends` and
 *  the page's paired-readings section, so the two can never disagree about
 *  what belongs together. */
export function groupMetrics(records: CoreMarketEvidence[]): MetricGroup[] {
  const by = new Map<string, MetricGroup>();
  for (const e of records) {
    const key = seriesKey(e);
    const g = by.get(key) ?? {
      key,
      label: e.metric_label,
      unit: e.unit,
      geography: e.geography_label,
      records: [],
    };
    g.records.push(e);
    by.set(key, g);
  }
  return [...by.values()].map((g) => ({
    ...g,
    records: [...g.records].sort((a, b) => a.period_start.localeCompare(b.period_start)),
  }));
}

/** The minimum number of comparable readings that may be drawn as a trend.
 *
 *  Three, matching the rule `TrendChart` already enforces when it refuses to
 *  draw a line. Two points describe a difference; a difference drawn as a line
 *  reads as a direction, and a direction is a finding. */
export const MIN_SERIES_POINTS = 3;

/** Only groups that genuinely form a series become trends. With the v1.2
 *  snapshot this returns an empty array, and that is the correct output rather
 *  than a shortfall: the Core's own record on the one repeated metric states
 *  that the two report editions "are not merged into one series here". */
export function toTrends(records: CoreMarketEvidence[]): TrendVM[] {
  return groupMetrics(records)
    .filter((g) => g.records.length >= MIN_SERIES_POINTS)
    .map((g) => ({
      id: g.key,
      label: g.label,
      unit: g.unit,
      points: g.records.map((e) => ({
        t: e.period_start,
        v: e.value,
        estimated: certaintyOf(e) === "estimated",
      })),
      geography: g.geography,
      limitations: g.records.flatMap(limitationsOf),
      evidenceIds: g.records.map((e) => e.evidence_id),
      sourceIds: [...new Set(g.records.flatMap((e) => e.source_ids))],
      status: g.records[0].research_status,
    }));
}

/* ---------------------------------------------------------------------------
   Sources
   ------------------------------------------------------------------------ */

export interface MarketSourceVM extends SourceVM {
  /** Shown instead of a link when the document may not be redistributed. */
  linkable: boolean;
  hostLabel: string | null;
  edition: string | null;
  published: string | null;
  accessLevel: string;
  rightsNotes: string | null;
  accessFlags: string[];
}

export function toSource(
  s: CoreSource,
  citing: CoreMarketEvidence[],
): MarketSourceVM {
  const mine = citing.filter((e) => e.source_ids.includes(s.source_id));
  return {
    id: s.source_id,
    /* Never invented. 16 sources in this export have no recorded title, and
       the citation component prints the gap. */
    title: s.title ?? "",
    publisher: s.publisher,
    url: s.url,
    sourceType: s.source_type,
    sourceTypeLabel: sourceTypeLabel(s.source_type),
    accessed: s.access_date ?? null,
    firstParty: producedFigure(s, mine),
    evidenceCount: mine.length,
    linkable: linkable(s),
    hostLabel: s.host_label ?? null,
    edition: s.report_edition ?? null,
    published: s.publication_date ? partialDate(s.publication_date) : null,
    accessLevel: s.access_level.replace(/_/g, " "),
    rightsNotes: s.rights_notes ?? null,
    accessFlags: s.access_flags ?? [],
  };
}

/* ---------------------------------------------------------------------------
   Market evidence → EvidenceVM

   Used where the page shows the claim rather than the quantity: the statement
   as recorded, and the source's words where they were kept.
   ------------------------------------------------------------------------ */

export function toEvidence(e: CoreMarketEvidence): EvidenceVM {
  return {
    id: e.evidence_id,
    domain: "market",
    claim: e.statement,
    verbatim: e.quote_excerpt ?? null,
    observedAt: periodLabel(e),
    geography: e.geography_label,
    /* Market evidence never carries a brand or a case. Schema v1.2 rule V73
       makes attaching one an error, so there is nothing to link to and this is
       null by construction rather than by omission. */
    atlasCase: null,
    /* Both empty, and they stay empty this phase. Market shifts are synthesis
       and synthesis is not in the canonical export; a `supports` list built
       from anything else would be this layer inventing the relationship. */
    supports: [],
    contradicts: [],
    evidenceIds: [e.evidence_id],
    sourceIds: e.source_ids,
    status: e.research_status,
  };
}

/* ===========================================================================
   VISUALISATION VIEW MODELS

   Three shapes, each answering a question the figures alone cannot: what
   exists and what does not, which readings may sit on a time axis together,
   and how many independent readings eleven figures really are.

   They are derived here rather than in the components for the usual reason —
   a chart that computes its own data is a chart that can quietly invent some.
   Every field below traces to a recorded Research Core field, and where the
   record does not say, the model carries null and the component draws the
   absence.
   ========================================================================= */

/** What a measure measures, derived from `unit` alone.
 *
 *  Not hand-assigned per record: assigning families by eye is how two
 *  incompatible measures end up on one scale. If a unit is unfamiliar the
 *  record lands in `other` and is shown as its own row rather than folded in
 *  somewhere plausible. */
export type MetricFamily = "people" | "money" | "share" | "other";

export const METRIC_FAMILY_LABEL: Record<MetricFamily, string> = {
  people: "People counted",
  money: "Money",
  share: "Share",
  other: "Other measures",
};

export const METRIC_FAMILY_ORDER: MetricFamily[] = ["people", "money", "share", "other"];

export function familyOf(e: CoreMarketEvidence): MetricFamily {
  const unit = e.unit.toLowerCase();
  if (unit.includes("people")) return "people";
  if (e.currency || unit.startsWith("usd") || unit.includes("dollar")) return "money";
  if (unit.includes("percent")) return "share";
  return "other";
}

/** Geography as a mark shape rather than a colour.
 *
 *  The Atlas's map is shape-coded so it survives colour-vision deficiency and
 *  a black-and-white thesis printout; these graphics follow it. Two values
 *  exist in this snapshot, which is also why there is no map: two values do
 *  not need a projection. */
export type GeoKind = "us" | "global" | "other";

function geoKind(e: CoreMarketEvidence): GeoKind {
  if (e.geography_scope === "global") return "global";
  if (e.country_code) return "us";
  return "other";
}

/* ---------------------------------------------------------------------------
   1 — Coverage: what exists, and what does not
   ------------------------------------------------------------------------ */

export interface CoverageMarkVM {
  evidenceId: string;
  label: string;
  valueLabel: string;
  periodLabel: string;
  geo: GeoKind;
  geoLabel: string;
  /** `year` or `month`. A month-precision reading is marked, because a
   *  quarter sitting in a column of annual figures is not the same thing. */
  precision: string;
}

export interface CoverageRowVM {
  family: MetricFamily;
  label: string;
  /** One cell per year on the axis, in order. An empty cell is a cell, not a
   *  missing one — the component draws a dot in it. */
  cells: { year: number; marks: CoverageMarkVM[] }[];
  total: number;
}

export interface CoverageVM {
  years: number[];
  rows: CoverageRowVM[];
  /** Years on the axis with no reading at all, counted rather than eyeballed
   *  so the caption cannot go stale. */
  emptyYears: number[];
  total: number;
}

function yearOf(e: CoreMarketEvidence): number {
  return Number(e.period_start.slice(0, 4));
}

export function toCoverage(records: CoreMarketEvidence[]): CoverageVM {
  if (records.length === 0) {
    return { years: [], rows: [], emptyYears: [], total: 0 };
  }
  const ys = records.map(yearOf);
  const from = Math.min(...ys);
  const to = Math.max(...ys);
  /* Every year between the first and last reading appears, including the ones
     with nothing in them. Showing only the years that have data would hide
     exactly the gap this graphic exists to show. */
  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);

  const rows: CoverageRowVM[] = METRIC_FAMILY_ORDER.map((family) => {
    const mine = records.filter((e) => familyOf(e) === family);
    return {
      family,
      label: METRIC_FAMILY_LABEL[family],
      total: mine.length,
      cells: years.map((year) => ({
        year,
        marks: mine
          .filter((e) => yearOf(e) === year)
          .map((e) => ({
            evidenceId: e.evidence_id,
            label: e.metric_label,
            valueLabel: valueLabel(e),
            periodLabel: periodLabel(e),
            geo: geoKind(e),
            geoLabel: e.geography_label,
            precision: e.date_precision,
          })),
      })),
    };
  }).filter((r) => r.total > 0);

  const covered = new Set(ys);
  return {
    years,
    rows,
    emptyYears: years.filter((y) => !covered.has(y)),
    total: records.length,
  };
}

/* ---------------------------------------------------------------------------
   2 — Readings in time, and the breaks between them

   The rule this model exists to make structural: a line is never drawn. Each
   measure is a row, each reading is a mark at its year, and where the Core
   has cross-referenced one record to another as a different definition, the
   two rows are joined by a BREAK rather than a series.
   ------------------------------------------------------------------------ */

export interface ReadingVM {
  evidenceId: string;
  year: number;
  valueLabel: string;
  /** The edition or publisher the reading came out of — the thing that
   *  usually differs when two readings of "the same" measure disagree. */
  sourceLabel: string;
}

export interface ReadingRowVM {
  key: string;
  label: string;
  readings: ReadingVM[];
  /** The Core's own recorded reason these readings are not one series. Null
   *  when the row holds a single reading and the question does not arise. */
  breakNote: string | null;
  /** Evidence ids this row's records name in their own limitations as a
   *  different definition of the same thing. Detected by matching the id
   *  pattern in recorded text — the cross-reference is Research Core's, not
   *  this layer's inference. */
  relatedIds: string[];
}

const EVIDENCE_ID_IN_TEXT = /\b(MKT|BRD|EXP|AGY|SGE)-[A-Z0-9-]*\d{6}\b/g;

export function toReadingRows(
  records: CoreMarketEvidence[],
  family: MetricFamily = "people",
): ReadingRowVM[] {
  const mine = records.filter((e) => familyOf(e) === family);
  return groupMetrics(mine).map((g) => {
    const notes = g.records
      .map((e) => e.notes_limitations ?? "")
      .filter(Boolean);
    const own = new Set(g.records.map((e) => e.evidence_id));
    const related = new Set<string>();
    for (const n of notes) {
      for (const m of n.match(EVIDENCE_ID_IN_TEXT) ?? []) {
        if (!own.has(m)) related.add(m);
      }
    }
    return {
      key: g.key,
      label: g.label,
      readings: g.records.map((e) => ({
        evidenceId: e.evidence_id,
        year: yearOf(e),
        valueLabel: valueLabel(e),
        sourceLabel: e.vintage_label ?? `${e.period_start} data`,
      })),
      breakNote:
        g.records.length > 1
          ? (g.records[g.records.length - 1].notes_limitations ?? null)
          : null,
      relatedIds: [...related],
    };
  });
}

/* ---------------------------------------------------------------------------
   3 — Provenance: how many independent readings eleven figures are

   The narrowing is the finding. Figures do not divide evenly into documents,
   and documents do not divide evenly into publishers, so a reader counting
   figures is over-counting corroboration.
   ------------------------------------------------------------------------ */

export interface PublisherVM {
  key: string;
  label: string;
  documents: number;
  figures: number;
  /** Recorded `collection_method` values across this publisher's figures. */
  methods: string[];
  /** False when the publisher printed a figure it did not produce — the On
   *  prospectus carrying Euromonitor's market sizes is the live case. */
  produced: boolean;
}

export interface ProvenanceVM {
  figures: number;
  documents: number;
  publishers: PublisherVM[];
  /** Figures whose publisher carried rather than produced them. */
  carried: number;
}

export function toProvenance(
  records: CoreMarketEvidence[],
  sources: CoreSource[],
): ProvenanceVM {
  const byId = new Map(sources.map((s) => [s.source_id, s]));
  const cited = [...new Set(records.flatMap((e) => e.source_ids))];

  const groups = new Map<string, { label: string; docs: Set<string>; figs: CoreMarketEvidence[] }>();
  for (const id of cited) {
    const s = byId.get(id);
    if (!s) continue;
    const g = groups.get(s.publisher_key) ?? {
      label: s.publisher,
      docs: new Set<string>(),
      figs: [] as CoreMarketEvidence[],
    };
    g.docs.add(id);
    for (const e of records) {
      if (e.source_ids.includes(id) && !g.figs.includes(e)) g.figs.push(e);
    }
    groups.set(s.publisher_key, g);
  }

  const publishers: PublisherVM[] = [...groups.entries()]
    .map(([key, g]) => {
      const anySource = [...g.docs].map((id) => byId.get(id)!).filter(Boolean);
      return {
        key,
        label: g.label,
        documents: g.docs.size,
        figures: g.figs.length,
        methods: [...new Set(g.figs.map((e) => e.collection_method.replace(/_/g, " ")))],
        produced: anySource.some((s) => producedFigure(s, g.figs)),
      };
    })
    .sort((a, b) => b.figures - a.figures || a.label.localeCompare(b.label));

  return {
    figures: records.length,
    documents: cited.length,
    publishers,
    carried: publishers.filter((p) => !p.produced).reduce((a, p) => a + p.figures, 0),
  };
}

/* ---------------------------------------------------------------------------
   4 — Headline and its own counter-direction

   Not a chart. A pairing: the claim the record makes, and the qualification
   the same record carries. Both come from one evidence id, which is the whole
   reason this is reporting rather than argument — nothing is being set
   against anything the research did not already set against itself.
   ------------------------------------------------------------------------ */

export interface CounterPairVM {
  evidenceId: string;
  label: string;
  valueLabel: string;
  headline: string;
  counter: string;
  periodLabel: string;
}

export function toCounterPairs(records: CoreMarketEvidence[]): CounterPairVM[] {
  return records
    .filter((e) => (e.notes_limitations ?? "").trim().length > 0)
    .map((e) => ({
      evidenceId: e.evidence_id,
      label: e.metric_label,
      valueLabel: valueLabel(e),
      headline: e.statement,
      counter: e.notes_limitations as string,
      periodLabel: periodLabel(e),
    }));
}

/* ---------------------------------------------------------------------------
   Domain aggregation — counts, never a score
   ------------------------------------------------------------------------ */

/** Five counts side by side, for the overview. No weighting and no composite:
 *  a domain with 217 records and a domain with 11 are shown as 217 and 11,
 *  and what that says about coverage is left to the reader. */
export function toDomainSupport(
  counts: Record<ResearchDomain, number>,
  hrefs: Partial<Record<ResearchDomain, string>> = {},
  /** Only for domains whose records this layer has actually parsed. A domain
   *  left out reports `null`, which the overview renders as "not read by this
   *  site yet" — not as "no progress". */
  furthest: Partial<Record<ResearchDomain, ResearchStatus>> = {},
): DomainSupportVM[] {
  return (Object.keys(counts) as ResearchDomain[]).map((domain) => ({
    domain,
    label: RESEARCH_DOMAIN_DISPLAY[domain],
    evidenceCount: counts[domain],
    furthestStatus: furthest[domain] ?? null,
    href: hrefs[domain] ?? null,
  }));
}

/** The furthest research status present in a set of records.
 *
 *  Ordered by the progression, so "furthest" is the most-travelled record in
 *  the set, not the most common. It describes the ceiling the research has
 *  reached, which is what a reader wants to know before trusting a page; the
 *  floor is visible on each record's own badge. */
const STATUS_ORDER: ResearchStatus[] = [
  "lead",
  "source_supported",
  "cross_supported",
  "human_reviewed",
];

export function furthestStatus(
  records: { research_status: ResearchStatus }[],
): ResearchStatus | null {
  let best = -1;
  for (const r of records) {
    const i = STATUS_ORDER.indexOf(r.research_status);
    if (i > best) best = i;
  }
  return best === -1 ? null : STATUS_ORDER[best];
}
