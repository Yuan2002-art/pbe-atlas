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
import {
  redactIds,
  redactWithheldSentences,
} from "@/research/view/public-visibility";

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
 *  report cover. Null when the record states none — MKT-000086 asks what
 *  people expect to do next year, which has no observation period. */
function periodLabel(e: CoreMarketEvidence): string | null {
  if (!e.period_start || !e.period_end) return null;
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

/** The editorial display figure.
 *
 *  A qualified figure keeps its qualifier: "surpassed 50 million" is recorded
 *  as `value: 50` with `value_qualifier: greater_than`, and rendering that as
 *  a bare "50M people" would turn a floor into a measurement. */
const QUALIFIER_PREFIX: Record<string, string> = {
  greater_than: "more than ",
  less_than: "fewer than ",
  approximate: "about ",
};

export function valueLabel(e: CoreMarketEvidence): string {
  /* Both spellings of "no figure": OTC-01 wrote `value: null`, the
     Market-complete export omits the key. They mean the same thing here. */
  if (e.value === null || e.value === undefined) {
    /* No figure at all. The source's own wording, where it printed words
       instead of a number, and otherwise an explicit absence. */
    return e.value_as_printed && e.value_as_printed.length <= 40
      ? e.value_as_printed
      : "no figure stated";
  }
  const prefix = e.value_qualifier ? (QUALIFIER_PREFIX[e.value_qualifier] ?? "") : "";
  const render = e.unit ? DISPLAY_UNITS[e.unit] : undefined;
  if (render) return prefix + render(plainNumber(e.value));
  /* Unknown unit: do not interpret it. The plain figure with the unit as
     recorded, which is honest if less tidy.

     Note what this no longer does: fall back to `value_as_printed`. In the
     OTC-01 snapshot that field often holds a whole transcribed chart — six
     numbers and a year range — and putting it where a headline figure goes
     would print a paragraph in display type. */
  return prefix + `${plainNumber(e.value)}${e.unit ? ` ${e.unit}` : ""}`;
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

/** THE RULE: say the publisher produced a figure only where the record does
 *  not say otherwise — and never assert it from the publisher's type.
 *
 *  The first version of this inferred origin from `source_type` plus
 *  `collection_method`: government and industry associations produced their
 *  figures, everything else carried them. On the v1.2/G4 snapshot that
 *  happened to be right nine times out of nine. On OTC-01 it immediately
 *  libelled three publishers — RunSignup's figures come from RunSignup's own
 *  platform, Salesforce ran its own survey, YouGov ran its own poll, and all
 *  three were typed `other` and so marked as carrying someone else's numbers.
 *
 *  An inference that calls a publisher a conduit is an accusation, and this
 *  layer does not make one from a type code. What it reads instead is what
 *  the record states: Research Core writes `claim_origin=<party>` into the
 *  record's own text when the figure originated somewhere other than the
 *  publisher. Twelve of the twenty-five market records do; the rest say
 *  nothing, and "nothing recorded" is reported as nothing recorded.
 *
 *  This is also what makes the shared-survey finding mechanical rather than
 *  inferred: ten figures across two different publishers carry the same
 *  recorded origin.
 */
const CLAIM_ORIGIN = /claim[_ ]origin[=:\s]+([A-Za-z_]+)/i;

export function claimOriginOf(e: CoreMarketEvidence): string | null {
  const text = [
    e.notes_limitations,
    e.confidence_reason,
    e.segment_definition,
    e.label,
  ]
    .filter(Boolean)
    .join(" ");
  return CLAIM_ORIGIN.exec(text)?.[1]?.toLowerCase() ?? null;
}

/** A recorded origin, as words. Research Core writes these as keys. */
export function originLabel(key: string): string {
  return key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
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

/* ---------------------------------------------------------------------------
   THE SYNTHESIS FILTER — and why a fact-layer field now needs one.

   `notes_limitations` is the evidence layer's field for what could not be
   verified. In the OTC-01 snapshot it also carries workflow and synthesis
   annotations: 12 of the 25 market records contain a market-shift role
   assignment ("Role for MSC-01: counter."), a staging tag
   ("[PROPOSED/NEW - not in research-staging; MSC-01 strengthening …]") and an
   integration note ("[G5 … integrated by captain; ID confirmed.]").
   Two mention OTC.

   Those are statements about the synthesis, not about the measurement, and
   this page is the factual layer. Printing them verbatim would put market
   shift roles on a page whose whole premise is that no shift has been drawn.

   It also carries two things that are not synthesis and must not be public at
   all: owner/task run identifiers ("[Owner t71u item 3 …]") and paths into the
   research workstream's own tree ("observations/mp01-gapfill-t71u-….md").
   Those are stripped by the same mechanism, for a different reason — not
   because they are interpretation, but because they are internal.

   So they are removed before display, and three rules keep that from becoming
   quiet editing of the record:

     1. Only these specific annotation shapes are removed. Anything else in
        the field — including sentences this layer finds inconvenient — is
        printed exactly as written, in whatever language it was written in.
     2. The page states that synthesis annotations are withheld and where the
        unedited text lives.
     3. What was removed is counted, not merely dropped, so the page can say
        how many records were affected.

   This is a display filter at the boundary. Nothing is written back, and
   the snapshot on disk is untouched.
   ------------------------------------------------------------------------ */

/** Matched on CONTENT, not on shape.
 *
 *  The first pattern removes a bracketed aside only when the bracket contains
 *  a workflow or synthesis marker — a shift id, a staging note, an
 *  integration record. Shape-matching was tried first and was wrong within a
 *  day: it handled `[PROPOSED/NEW …]` and `[G5 …]` and then the next export
 *  arrived with `[OTC-01 integration … integrated into research-staging by
 *  captain.]`, which sailed through. Matching what the bracket says rather
 *  than how it is punctuated survives the next variant too.
 *
 *  A bracket containing none of these markers is left alone, so a genuine
 *  parenthetical limitation is never removed. */
const SYNTHESIS_PATTERNS: RegExp[] = [
  /\[[^\]]*(?:MSC-\d|MP-\d|OTC-\d|PROPOSED\/NEW|research-staging|integrated into|by captain)[^\]]*\]/gi,
  /Role for (MSC|MP|OTC)-\d+\s*:\s*[^.]*\.?/gi,
  /* Owner and task run identifiers inside a bracketed aside. "[Owner t69u
     items 2/3: …]" carries no marker from the list above and went straight to
     the page, printing internal run ids in visible text. They name people's
     working sessions and nothing public needs them. */
  /\[[^\]]*\bt\d{2}u\b[^\]]*\]/gi,
  /\((?:owner\s+)?t\d{2}u[^)]*\)/gi,
  /* Paths into the research workstream's own tree. One note cited
     "observations/mp01-gapfill-t71u-2026-11-15.md": the file is not in the
     bundle, is not public, and a reader cannot open it. The sentence around
     it survives; the path does not. */
  /\b(?:observations|research-staging|archive|retired)\/[^\s,;)\]]+/gi,
];

/**
 * The mop-up, and why a second pass is needed at all.
 *
 * The patterns above remove a whole bracketed aside, which reads best: the
 * sentence closes up cleanly around the hole. But many notes open a bracket
 * and never close it, and `[^\]]*\]` cannot match that. Fourteen records
 * carried "[Owner t69u items 2/3: …" past the filter that way, and four
 * distinct run ids reached the rendered page.
 *
 * So this runs afterwards on whatever is left and removes the tokens
 * themselves, wherever they sit. The prose it leaves is slightly worse —
 * "[Owner items 2/3: …" — and that is the right trade. A public page may read
 * a little awkwardly; it may not print the name of someone's working session.
 * Guarantee beats elegance for a rule about what must never be published.
 */
const INTERNAL_TOKENS: RegExp[] = [
  /\bOwner\s+t\d{2}u\b/gi,
  /\bby\s+t\d{2}u\b/gi,
  /\bt\d{2}u\b/gi,
];

export interface FilteredNote {
  text: string;
  /** True when a synthesis annotation was taken out of this note. */
  filtered: boolean;
}

function stripSynthesis(raw: string): FilteredNote {
  /* Withheld records first. A sentence pointing at one reproduces that
     record's figure and names its source, and one of the four is withheld
     precisely because its only source is a restricted-distribution report.
     See `public-visibility.ts` for why the unit of removal is the sentence. */
  let out = redactWithheldSentences(raw);
  for (const p of SYNTHESIS_PATTERNS) out = out.replace(p, " ");
  for (const p of INTERNAL_TOKENS) out = out.replace(p, "");
  out = out
    /* An aside emptied of its id can leave "[: …" or "[ ]" standing; tidy the
       punctuation rather than leaving a hole where a token used to be. */
    .replace(/\[\s*[:;,]\s*/g, "[")
    .replace(/\[\s*\]/g, "")
    .replace(/\s+([.,;:])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
  return { text: out, filtered: out !== raw.trim() };
}

/** Limitations, in the words they were recorded in, minus synthesis
 *  annotations.
 *
 *  Nothing here is rewritten or translated. Several notes were written in
 *  Chinese by the researcher; one records an arithmetic inconsistency inside a
 *  published report; one says plainly "do not use as a clean series". Editing
 *  those for tone would make the page the record, which is the wrong way
 *  round. */
function limitationNotes(e: CoreMarketEvidence): FilteredNote[] {
  return [e.notes_limitations, e.date_notes]
    .filter((s): s is string => typeof s === "string" && s.trim().length > 0)
    .map(stripSynthesis)
    .filter((n) => n.text.length > 0);
}

function limitationsOf(e: CoreMarketEvidence): string[] {
  return limitationNotes(e).map((n) => n.text);
}

/** How many records had a synthesis annotation taken out of them. Counted so
 *  the page can say so rather than asserting a number that could go stale. */
export function synthesisFilteredCount(records: CoreMarketEvidence[]): number {
  return records.filter((e) => limitationNotes(e).some((n) => n.filtered)).length;
}

export function toMetric(e: CoreMarketEvidence): MetricVM {
  return {
    id: e.evidence_id,
    label: e.label,
    value: e.value ?? null,
    unit: e.unit ?? "",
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
  return [e.metric_label, e.unit ?? "(no unit)", e.geography_label].join(" · ");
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
      unit: e.unit ?? "",
      geography: e.geography_label,
      records: [],
    };
    g.records.push(e);
    by.set(key, g);
  }
  return [...by.values()].map((g) => ({
    ...g,
    records: [...g.records].sort((a, b) =>
      (a.period_start ?? "").localeCompare(b.period_start ?? ""),
    ),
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
      points: g.records
        .filter((e) => Boolean(e.period_start))
        .map((e) => ({
          t: e.period_start as string,
          v: e.value ?? null,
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
    /* "First party" now means only this: no figure cited to this document
       records an originator other than its publisher. It is never asserted
       from the document's type. */
    firstParty: mine.every((e) => claimOriginOf(e) === null),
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
export type MetricFamily = "people" | "frequency" | "money" | "share" | "other";

export const METRIC_FAMILY_LABEL: Record<MetricFamily, string> = {
  people: "People counted",
  frequency: "How often",
  money: "Money",
  share: "Share",
  other: "Other measures",
};

export const METRIC_FAMILY_ORDER: MetricFamily[] = [
  "people",
  "frequency",
  "money",
  "share",
  "other",
];

export function familyOf(e: CoreMarketEvidence): MetricFamily {
  const unit = (e.unit ?? "").toLowerCase();
  /* `thousand people` and `million people` are the same dimension at
     different magnitudes, so they share a family — but they are never put on
     one scale, because that would need rescaling one of them. The family is
     what is being counted; the unit stays on each figure. */
  if (unit.includes("people")) return "people";
  /* Behavioural measures: how often, not how many. The OTC-01 snapshot added
     "times per participant per year" and "billion occasions", and folding
     either into the headcounts would put a rate on a scale of totals. */
  if (unit.includes("times per") || unit.includes("occasions")) return "frequency";
  if (e.currency || unit.startsWith("usd") || unit.includes("dollar")) return "money";
  /* "percent", "% of retailers surveyed", "% of GB adults" — all proportions,
     and all of different bases, which is exactly why they share a family and
     never a scale. */
  if (unit.includes("percent") || unit.includes("%")) return "share";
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
  periodLabel: string | null;
  geo: GeoKind;
  geoLabel: string;
  /** `year`, `month`, `day`, `unknown`. A quarter sitting in a column of
   *  annual figures is not the same thing, and the mark says so. */
  precision: string;
  /** The record covers more than one year, with the earlier years transcribed
   *  rather than recorded as separate readings. Drawn as a span behind the
   *  mark, so a reader can see how far back the source looked. */
  spanFrom: number | null;
  spanTo: number | null;
  /** An expectation rather than an observation. Never placed on the axis. */
  forwardLooking: boolean;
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
  /** Records that state no period, or state only an expectation. They are
   *  listed beside the grid rather than placed on it — the same rule the
   *  edition timeline already follows for undated cases. */
  offAxis: CoverageMarkVM[];
  total: number;
}

/** The year a record is placed at: the END of its period.
 *
 *  A record covering 2012-2024 is one reading of 2024 with earlier years
 *  transcribed alongside it; placing it at 2012 would put the newest figure
 *  at the left edge. The span is drawn separately.
 *
 *  Null when the record states no period at all, which keeps it off every
 *  time axis rather than at year zero. */
function yearOf(e: CoreMarketEvidence): number | null {
  const at = e.period_end ?? e.period_start;
  return at ? Number(at.slice(0, 4)) : null;
}

function startYearOf(e: CoreMarketEvidence): number | null {
  return e.period_start ? Number(e.period_start.slice(0, 4)) : null;
}

function toMark(e: CoreMarketEvidence): CoverageMarkVM {
  const from = startYearOf(e);
  const to = yearOf(e);
  const spans = from !== null && to !== null && to > from;
  return {
    evidenceId: e.evidence_id,
    label: e.metric_label,
    valueLabel: valueLabel(e),
    periodLabel: periodLabel(e),
    geo: geoKind(e),
    geoLabel: e.geography_label,
    precision: e.date_precision,
    spanFrom: spans ? from : null,
    spanTo: spans ? to : null,
    forwardLooking: Boolean(e.forward_looking),
  };
}

export function toCoverage(records: CoreMarketEvidence[]): CoverageVM {
  /* Two records never reach the axis: one with no stated period, and any
     that asks what people expect to do. An expectation on a timeline of what
     happened is a forecast, and this layer does not draw forecasts. */
  const onAxis = records.filter(
    (e) => yearOf(e) !== null && !e.forward_looking,
  );
  const offAxis = records
    .filter((e) => yearOf(e) === null || e.forward_looking)
    .map(toMark);

  if (onAxis.length === 0) {
    return { years: [], rows: [], emptyYears: [], offAxis, total: records.length };
  }

  /* The axis runs from the earliest year any record LOOKS AT to the latest
     year any record reports. A record transcribing 2012-2024 pulls the left
     edge back to 2012, because that is genuinely how far the evidence
     reaches. */
  const ends = onAxis.map((e) => yearOf(e) as number);
  const starts = onAxis.map((e) => startYearOf(e) ?? (yearOf(e) as number));
  const from = Math.min(...starts);
  const to = Math.max(...ends);
  const years = Array.from({ length: to - from + 1 }, (_, i) => from + i);

  const rows: CoverageRowVM[] = METRIC_FAMILY_ORDER.map((family) => {
    const mine = onAxis.filter((e) => familyOf(e) === family);
    return {
      family,
      label: METRIC_FAMILY_LABEL[family],
      total: mine.length,
      cells: years.map((year) => ({
        year,
        marks: mine.filter((e) => yearOf(e) === year).map(toMark),
      })),
    };
  }).filter((r) => r.total > 0);

  /* A year is covered if any record REPORTS it. A span passing through a year
     is context the source printed, not a reading the research took, so it
     does not fill the gap. */
  const covered = new Set(ends);
  return {
    years,
    rows,
    emptyYears: years.filter((y) => !covered.has(y)),
    offAxis,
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
      readings: g.records
        .filter((e) => yearOf(e) !== null && !e.forward_looking)
        .map((e) => ({
          evidenceId: e.evidence_id,
          year: yearOf(e) as number,
          valueLabel: valueLabel(e),
          sourceLabel: e.vintage_label ?? `${e.period_start ?? "undated"} data`,
        })),
      /* Through the filter, like every other printed note. Three call sites
         printed `notes_limitations` raw and that is how four owner task ids
         and a private observation path reached the page: the filter was
         correct and simply was not reached. */
      breakNote:
        g.records.length > 1
          ? (stripSynthesis(
              g.records[g.records.length - 1].notes_limitations ?? "",
            ).text || null)
          : null,
      /* Cross-references are collected from the records' own fields rather
         than from prose, so they bypass the note filter entirely and were the
         last route by which a withheld record's id reached a page. */
      relatedIds: redactIds([...related]),
    };
  })
  /* A group whose every record is undated or forward-looking has nothing to
     place, so it is not drawn as an empty row. */
  .filter((row) => row.readings.length > 0);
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
  /** Origins this publisher's figures record as other than itself. Empty
   *  means no record said anything — which is reported as silence, not as
   *  proof the publisher produced them. */
  claimOrigins: string[];
  /** How many of this publisher's figures record an origin elsewhere. */
  carriedFigures: number;
}

export interface ProvenanceVM {
  figures: number;
  documents: number;
  publishers: PublisherVM[];
  /** Figures whose record names an originator other than the publisher. */
  carried: number;
  /** Origins shared by more than one publisher — the mechanical form of
   *  "these two citations are one reading". */
  sharedOrigins: { origin: string; publishers: string[]; figures: number }[];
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
      const origins = g.figs
        .map(claimOriginOf)
        .filter((o): o is string => o !== null);
      return {
        key,
        label: g.label,
        documents: g.docs.size,
        figures: g.figs.length,
        methods: [...new Set(g.figs.map((e) => e.collection_method.replace(/_/g, " ")))],
        claimOrigins: [...new Set(origins)],
        carriedFigures: origins.length,
      };
    })
    .sort((a, b) => b.figures - a.figures || a.label.localeCompare(b.label));

  /* An origin recorded under more than one publisher is the finding: two
     names on a citation list, one body of data underneath. */
  const originMap = new Map<string, { publishers: Set<string>; figures: number }>();
  for (const p of publishers) {
    for (const o of p.claimOrigins) {
      const slot = originMap.get(o) ?? { publishers: new Set<string>(), figures: 0 };
      slot.publishers.add(p.label);
      slot.figures += records.filter(
        (e) =>
          claimOriginOf(e) === o &&
          e.source_ids.some((id) => byId.get(id)?.publisher_key === p.key),
      ).length;
      originMap.set(o, slot);
    }
  }
  const sharedOrigins = [...originMap.entries()]
    .filter(([, v]) => v.publishers.size > 1)
    .map(([origin, v]) => ({
      origin,
      publishers: [...v.publishers],
      figures: v.figures,
    }))
    .sort((a, b) => b.figures - a.figures);

  return {
    figures: records.length,
    documents: cited.length,
    publishers,
    carried: publishers.reduce((a, p) => a + p.carriedFigures, 0),
    sharedOrigins,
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
  periodLabel: string | null;
}

export function toCounterPairs(records: CoreMarketEvidence[]): CounterPairVM[] {
  return records
    .filter((e) => stripSynthesis(e.notes_limitations ?? "").text.length > 0)
    .map((e) => ({
      evidenceId: e.evidence_id,
      label: e.metric_label,
      valueLabel: valueLabel(e),
      headline: e.statement,
      counter: stripSynthesis(e.notes_limitations as string).text,
      periodLabel: periodLabel(e),
    }));
}

/* ---------------------------------------------------------------------------
   5 — Where the evidence disagrees with itself

   New in OTC-01, and the most useful thing in it: `conflicts_with_ids` is a
   recorded, structured statement that two records do not agree. Everything
   below comes from that field. Nothing here compares two numbers and decides
   they conflict — a frontend that did that would be doing research.

   Pairs are de-duplicated: a conflict recorded on both sides is one
   disagreement, not two.
   ------------------------------------------------------------------------ */

export interface ConflictSideVM {
  evidenceId: string;
  valueLabel: string;
  label: string;
  periodLabel: string | null;
  publisher: string;
  /** The record's own account of the disagreement, synthesis annotations
   *  removed. */
  note: string | null;
}

export interface ConflictVM {
  key: string;
  sides: ConflictSideVM[];
  /** True when only one side records the conflict. Worth showing: a one-sided
   *  conflict is a claim the other record has not answered. */
  oneSided: boolean;
}

export function toConflicts(
  records: CoreMarketEvidence[],
  sources: CoreSource[],
): ConflictVM[] {
  const byId = new Map(records.map((e) => [e.evidence_id, e]));
  const srcById = new Map(sources.map((s) => [s.source_id, s]));
  const seen = new Set<string>();
  const out: ConflictVM[] = [];

  const side = (e: CoreMarketEvidence): ConflictSideVM => ({
    evidenceId: e.evidence_id,
    valueLabel: valueLabel(e),
    label: e.metric_label,
    periodLabel: periodLabel(e),
    publisher: srcById.get(e.source_ids[0])?.publisher ?? "Publisher not recorded",
    note: limitationNotes(e)[0]?.text ?? null,
  });

  for (const e of records) {
    for (const otherId of e.conflicts_with_ids ?? []) {
      const other = byId.get(otherId);
      /* A conflict pointing outside the market domain is recorded but not
         resolvable here. It is skipped rather than drawn half-empty, and the
         page reports how many were skipped. */
      if (!other) continue;
      const key = [e.evidence_id, otherId].sort().join("↔");
      if (seen.has(key)) continue;
      seen.add(key);
      const mutual = (other.conflicts_with_ids ?? []).includes(e.evidence_id);
      out.push({ key, sides: [side(e), side(other)], oneSided: !mutual });
    }
  }
  return out;
}

/** Conflicts recorded against a record this layer cannot resolve — the target
 *  is not a market record, so there is nothing to put beside it. Counted so
 *  the page can say so. */
export function unresolvedConflictCount(records: CoreMarketEvidence[]): number {
  const ids = new Set(records.map((e) => e.evidence_id));
  return records.reduce(
    (n, e) => n + (e.conflicts_with_ids ?? []).filter((id) => !ids.has(id)).length,
    0,
  );
}

/* ---------------------------------------------------------------------------
   6 — Different publishers, same underlying survey

   The question direction 4 of the brief asks: does publisher count mean
   independent corroboration? In this snapshot it does not, and — unlike the
   previous one — the records now say so themselves, in their own text:
   "Same PAC survey underlies OIA figures, so not independent of OIA", and on
   the other side, "Not independent of SFIA".

   So this does not infer a shared instrument from a keyword. It finds the
   records that state non-independence, quotes them, and counts how many
   figures sit behind publishers that say it about each other.
   ------------------------------------------------------------------------ */

/** Matches a record's own statement that it is not independent of another
 *  party. Deliberately narrow: it looks for the phrase, not for a publisher
 *  name, so a record that does not say it is never counted as saying it. */
const NOT_INDEPENDENT = /\bnot independent of\b[^.;]*/i;

export interface SharedInstrumentVM {
  /** Figures whose record states non-independence from another publisher. */
  figures: number;
  /** The publishers those figures come from. */
  publishers: string[];
  /** The records' own words, verbatim, with the evidence id they came from. */
  statements: { evidenceId: string; publisher: string; quote: string }[];
}

export function toSharedInstrument(
  records: CoreMarketEvidence[],
  sources: CoreSource[],
): SharedInstrumentVM | null {
  const srcById = new Map(sources.map((s) => [s.source_id, s]));
  const statements: SharedInstrumentVM["statements"] = [];
  const publishers = new Set<string>();

  for (const e of records) {
    const note = limitationNotes(e)
      .map((n) => n.text)
      .find((t) => NOT_INDEPENDENT.test(t));
    if (!note) continue;
    const quote = note.match(NOT_INDEPENDENT)?.[0]?.trim();
    if (!quote) continue;
    const s = srcById.get(e.source_ids[0]);
    const publisher = s?.publisher ?? "Publisher not recorded";
    publishers.add(publisher);
    statements.push({ evidenceId: e.evidence_id, publisher, quote });
  }

  if (statements.length === 0) return null;

  /* How many figures rest on the publishers named in those statements —
     which is the number that matters, because it is the number a reader
     would otherwise count as independently corroborated. */
  const keys = new Set(
    records
      .filter((e) => statements.some((st) => st.evidenceId === e.evidence_id))
      .map((e) => srcById.get(e.source_ids[0])?.publisher_key)
      .filter(Boolean) as string[],
  );
  const figures = records.filter((e) =>
    keys.has(srcById.get(e.source_ids[0])?.publisher_key ?? ""),
  ).length;

  return { figures, publishers: [...publishers], statements };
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
