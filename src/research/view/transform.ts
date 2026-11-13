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

/** 1 — how a number is printed.
 *
 *  Where the record kept the figure as the document set it, that string wins.
 *  It is the source's own rendering, it cannot have been converted on the way
 *  in, and reformatting it would quietly undo the point of recording it. Only
 *  where it is missing does this layer format the number itself. */
function valueLabel(e: CoreMarketEvidence): string {
  if (e.value_as_printed) return e.value_as_printed;
  if (e.value === null) return "—";
  const n = e.value.toLocaleString("en-US", { maximumFractionDigits: 1 });
  return `${n} ${e.unit}`;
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

/** Some of the documents this research read carry distribution restrictions —
 *  one is stamped "Confidential | Do not distribute" on every page and sells
 *  to non-members for $2,000; it was read from a copy someone had put on a
 *  public CDN.
 *
 *  Recording where a figure came from is the research. Turning that into a
 *  one-click redistribution of the document is not, and it is not necessary
 *  for traceability: a reader can still see the publisher, the title, the
 *  edition and the host. So a restricted source is cited in full and not
 *  linked, with the restriction shown rather than hidden.
 *
 *  This is an editorial call, it is reversible in one place, and the page
 *  states that it was made. */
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
