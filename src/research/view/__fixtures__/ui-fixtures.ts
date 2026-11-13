/* ===========================================================================
   SYNTHETIC UI FIXTURES — NOT RESEARCH. NOT DATA. DO NOT CITE.

   These objects exist to drive component development, and specifically to make
   the empty, loading and uncertainty states designable before any real values
   arrive. Once real data exists those states are the easiest thing to skip,
   which is why they are built first.

   Hard rules, agreed before this file was written:

     - every value is obviously invented: "Example Metric A", "$123,456"
     - no real brand is named, no real market figure appears, nothing here
       could be mistaken for a claim about the world
     - this file never enters Research Core, never enters a research snapshot,
       never enters production data
     - production rendering must not import it

   The last rule is enforced by `scripts/check-fixture-isolation.ts`, which
   fails if anything outside `__fixtures__` imports this module. It runs as
   part of `npm run validate`.

   The reason for that much ceremony is written in CLAUDE.md: an invented plate
   is how a placeholder once passed for research in this project, and a
   fabricated case later escaped into a research brief. Fixture data is the
   same hazard wearing different clothes.
   =========================================================================== */

import type {
  DomainSupportVM,
  EvidenceVM,
  MetricVM,
  SourceVM,
  StageVM,
  TimelineItemVM,
  TrendVM,
} from "@/research/view/types";

/* ---------------------------------------------------------------------------
   Sources
   ------------------------------------------------------------------------ */

export const FIXTURE_SOURCE: SourceVM = {
  id: "SYNTHETIC-SOURCE-001",
  title: "Synthetic Source 001 — an invented document used to style a citation",
  publisher: "Example Publisher",
  url: "https://example.invalid/synthetic-source-001",
  sourceType: "example_type",
  sourceTypeLabel: "Example source type",
  accessed: "2026-01-01",
  firstParty: true,
  evidenceCount: 3,
};

export const FIXTURE_SOURCE_SECONDHAND: SourceVM = {
  id: "SYNTHETIC-SOURCE-002",
  title: "Synthetic Source 002 — carried from another document",
  publisher: "Example Aggregator",
  url: "https://example.invalid/synthetic-source-002",
  sourceType: "example_type",
  sourceTypeLabel: "Example source type",
  accessed: null,
  firstParty: false,
  evidenceCount: 1,
};

/** A source record with nothing behind it, so `SourceCitation` can be seen in
 *  the state it must never render blank in. */
export const FIXTURE_SOURCE_BARE: SourceVM = {
  id: "SYNTHETIC-SOURCE-003",
  title: "Synthetic Source 003",
  publisher: "",
  url: "",
  sourceType: "",
  sourceTypeLabel: "",
  accessed: null,
  firstParty: false,
  evidenceCount: 0,
};

/* ---------------------------------------------------------------------------
   Metrics — one per state the card has to survive
   ------------------------------------------------------------------------ */

export const FIXTURE_METRIC_STATED: MetricVM = {
  id: "EXAMPLE-METRIC-A",
  label: "Example Metric A",
  value: 123456,
  unit: "example units",
  valueLabel: "$123,456",
  // The source-wording half of the pair: present on one fixture so the
  // detail state is exercised, null elsewhere so the absent state is too.
  sourceWording: "SYNTHETIC: one hundred and twenty-three thousand",
  absenceReason: null,
  asOf: "2026-01-01",
  geography: "Example Region",
  certainty: "stated",
  comparison: {
    label: "vs. previous example period",
    delta: 0.12,
    deltaLabel: "+12%",
    direction: "up",
  },
  limitations: ["Synthetic value. Not a measurement of anything."],
  evidenceIds: ["EXAMPLE-EVIDENCE-001", "EXAMPLE-EVIDENCE-002"],
  sourceIds: ["SYNTHETIC-SOURCE-001"],
  status: "cross_supported",
};

export const FIXTURE_METRIC_ESTIMATED: MetricVM = {
  id: "EXAMPLE-METRIC-B",
  label: "Example Metric B",
  value: 42,
  unit: "example units",
  valueLabel: "42 example units",
  sourceWording: null,
  absenceReason: null,
  asOf: "2026-01-01",
  geography: null,
  certainty: "estimated",
  comparison: null,
  limitations: ["Synthetic value.", "Estimated for the purpose of styling."],
  evidenceIds: ["EXAMPLE-EVIDENCE-003"],
  sourceIds: ["SYNTHETIC-SOURCE-002"],
  status: "source_supported",
};

/** No value, and the reason is one of the three distinct absences. */
export const FIXTURE_METRIC_NOT_RESEARCHED: MetricVM = {
  id: "EXAMPLE-METRIC-C",
  label: "Example Metric C",
  value: null,
  unit: "example units",
  valueLabel: "—",
  sourceWording: null,
  absenceReason: "not_researched",
  asOf: null,
  geography: null,
  certainty: "unknown",
  comparison: null,
  limitations: [],
  evidenceIds: [],
  sourceIds: [],
  status: "lead",
};

export const FIXTURE_METRIC_UNRESOLVED: MetricVM = {
  id: "EXAMPLE-METRIC-D",
  label: "Example Metric D",
  value: null,
  unit: "example units",
  valueLabel: "—",
  sourceWording: null,
  absenceReason: "researched_unresolved",
  asOf: null,
  geography: "Example Region",
  certainty: "unknown",
  comparison: null,
  limitations: ["Searched in the example sources; no figure found."],
  evidenceIds: ["EXAMPLE-EVIDENCE-004"],
  sourceIds: ["SYNTHETIC-SOURCE-001"],
  status: "source_supported",
};

export const FIXTURE_METRIC_CONTESTED: MetricVM = {
  id: "EXAMPLE-METRIC-E",
  label: "Example Metric E",
  value: null,
  unit: "example units",
  valueLabel: "—",
  sourceWording: null,
  absenceReason: "contested",
  asOf: null,
  geography: null,
  certainty: "unknown",
  comparison: null,
  limitations: ["Two example sources give different example figures."],
  evidenceIds: ["EXAMPLE-EVIDENCE-005", "EXAMPLE-EVIDENCE-006"],
  sourceIds: ["SYNTHETIC-SOURCE-001", "SYNTHETIC-SOURCE-002"],
  status: "cross_supported",
};

/** A value with nothing behind it. Must look visibly different from the rest. */
export const FIXTURE_METRIC_UNSOURCED: MetricVM = {
  id: "EXAMPLE-METRIC-F",
  label: "Example Metric F",
  value: 7,
  unit: "example units",
  valueLabel: "7 example units",
  sourceWording: null,
  absenceReason: null,
  asOf: null,
  geography: null,
  certainty: "derived",
  comparison: null,
  limitations: [],
  evidenceIds: [],
  sourceIds: [],
  status: "lead",
};

export const FIXTURE_METRICS: MetricVM[] = [
  FIXTURE_METRIC_STATED,
  FIXTURE_METRIC_ESTIMATED,
  FIXTURE_METRIC_NOT_RESEARCHED,
  FIXTURE_METRIC_UNRESOLVED,
  FIXTURE_METRIC_CONTESTED,
  FIXTURE_METRIC_UNSOURCED,
];

/* ---------------------------------------------------------------------------
   Trends
   ------------------------------------------------------------------------ */

/** Enough real points to draw a line, with one gap and two estimated points. */
export const FIXTURE_TREND: TrendVM = {
  id: "EXAMPLE-TREND-A",
  label: "Example Trend A",
  unit: "example units",
  points: [
    { t: "2020-01-01", v: 10, estimated: false },
    { t: "2021-01-01", v: 14, estimated: false },
    { t: "2022-01-01", v: null, estimated: false },
    { t: "2023-01-01", v: 19, estimated: true },
    { t: "2024-01-01", v: 23, estimated: false },
    { t: "2025-01-01", v: 21, estimated: false },
    { t: "2026-01-01", v: 28, estimated: true },
  ],
  geography: "Example Region",
  limitations: ["Synthetic series. The shape means nothing."],
  evidenceIds: ["EXAMPLE-EVIDENCE-007"],
  sourceIds: ["SYNTHETIC-SOURCE-001"],
  status: "cross_supported",
};

/** Two points only — must NOT be drawn as a line. */
export const FIXTURE_TREND_TOO_SHORT: TrendVM = {
  id: "EXAMPLE-TREND-B",
  label: "Example Trend B",
  unit: "example units",
  points: [
    { t: "2024-01-01", v: 5, estimated: false },
    { t: "2026-01-01", v: 9, estimated: false },
  ],
  geography: null,
  limitations: ["Two observations. Not enough for a trend."],
  evidenceIds: [],
  sourceIds: [],
  status: "lead",
};

export const FIXTURE_TREND_EMPTY: TrendVM = {
  id: "EXAMPLE-TREND-C",
  label: "Example Trend C",
  unit: "example units",
  points: [],
  geography: null,
  limitations: [],
  evidenceIds: [],
  sourceIds: [],
  status: "lead",
};

/* ---------------------------------------------------------------------------
   Evidence
   ------------------------------------------------------------------------ */

export const FIXTURE_EVIDENCE: EvidenceVM = {
  id: "EXAMPLE-EVIDENCE-001",
  domain: "market",
  claim: "Example claim A — an invented statement used to style a card.",
  verbatim:
    "“An invented quotation standing in for words a source would have said.”",
  observedAt: "2026-01-01",
  geography: "Example Region",
  atlasCase: null,
  supports: ["EXAMPLE-SHIFT-001"],
  contradicts: [],
  evidenceIds: [],
  sourceIds: ["SYNTHETIC-SOURCE-001"],
  status: "human_reviewed",
};

/** Experience-domain evidence that happens to point at an Atlas case. The
 *  pointer is optional and the slug is NOT this record's identity. */
export const FIXTURE_EVIDENCE_WITH_ATLAS: EvidenceVM = {
  id: "EXAMPLE-EVIDENCE-002",
  domain: "experience",
  claim: "Example claim B — one fact drawn from an example experience case.",
  verbatim: null,
  observedAt: "2026-01-01",
  geography: "Example City",
  atlasCase: {
    slug: "example-case-slug",
    title: "Example Case Title",
    brandName: "Example Brand",
    publicationStatus: "partially-verified",
    href: "/cases/example-case-slug",
  },
  supports: [],
  contradicts: ["EXAMPLE-SHIFT-001"],
  evidenceIds: [],
  sourceIds: ["SYNTHETIC-SOURCE-002"],
  status: "source_supported",
};

export const FIXTURE_EVIDENCE_LEAD: EvidenceVM = {
  id: "EXAMPLE-EVIDENCE-003",
  domain: "signal",
  claim: "Example claim C — a candidate with no source attached.",
  verbatim: null,
  observedAt: null,
  geography: null,
  atlasCase: null,
  supports: [],
  contradicts: [],
  evidenceIds: [],
  sourceIds: [],
  status: "lead",
};

export const FIXTURE_EVIDENCE_LIST: EvidenceVM[] = [
  FIXTURE_EVIDENCE,
  FIXTURE_EVIDENCE_WITH_ATLAS,
  FIXTURE_EVIDENCE_LEAD,
];

/* ---------------------------------------------------------------------------
   Cross-domain support — including the all-zero case, where the absence is
   the finding.
   ------------------------------------------------------------------------ */

export const FIXTURE_DOMAIN_SUPPORT: DomainSupportVM[] = [
  { domain: "market", label: "Market", evidenceCount: 4, furthestStatus: "cross_supported", href: null },
  { domain: "brand", label: "Brand", evidenceCount: 2, furthestStatus: "source_supported", href: null },
  { domain: "experience", label: "Experience", evidenceCount: 1, furthestStatus: "lead", href: null },
  { domain: "agency", label: "Agency", evidenceCount: 0, furthestStatus: null, href: null },
  { domain: "signal", label: "Signal", evidenceCount: 0, furthestStatus: null, href: null },
];

export const FIXTURE_DOMAIN_SUPPORT_EMPTY: DomainSupportVM[] = [
  { domain: "market", label: "Market", evidenceCount: 0, furthestStatus: null, href: null },
  { domain: "brand", label: "Brand", evidenceCount: 0, furthestStatus: null, href: null },
  { domain: "experience", label: "Experience", evidenceCount: 0, furthestStatus: null, href: null },
  { domain: "agency", label: "Agency", evidenceCount: 0, furthestStatus: null, href: null },
  { domain: "signal", label: "Signal", evidenceCount: 0, furthestStatus: null, href: null },
];

/* ---------------------------------------------------------------------------
   Timeline
   ------------------------------------------------------------------------ */

export const FIXTURE_TIMELINE: TimelineItemVM[] = [
  { id: "EXAMPLE-EVIDENCE-001", t: "2024-03-01", label: "Example observation A", href: null, estimated: false, status: "human_reviewed" },
  { id: "EXAMPLE-EVIDENCE-002", t: "2025-06-01", label: "Example observation B", href: null, estimated: true, status: "source_supported" },
  { id: "EXAMPLE-EVIDENCE-003", t: "2026-01-01", label: "Example observation C", href: null, estimated: false, status: "cross_supported" },
  // Undated: listed beside the axis, never guessed onto it.
  { id: "EXAMPLE-EVIDENCE-004", t: null, label: "Example observation D (undated)", href: null, estimated: false, status: "lead" },
];

/* ---------------------------------------------------------------------------
   Method stages — all empty, which is the honest state today.
   ------------------------------------------------------------------------ */

export const FIXTURE_STAGES_ALL_EMPTY: StageVM[] = [
  { key: "data", label: "Data", state: "empty", counts: { evidence: 0, readings: 0 }, href: null },
  { key: "market-shift", label: "Market Shift", state: "empty", counts: { evidence: 0, readings: 0 }, href: null },
  { key: "opportunity", label: "Opportunity / Tension", state: "empty", counts: { evidence: 0, readings: 0 }, href: null },
  { key: "pattern-synthesis", label: "Pattern Synthesis", state: "empty", counts: { evidence: 0, readings: 0 }, href: null },
  { key: "concept-test", label: "Concept Test", state: "empty", counts: { evidence: 0, readings: 0 }, href: null },
  { key: "landscape", label: "Landscape", state: "empty", counts: { evidence: 0, readings: 0 }, href: null },
  { key: "gap", label: "Gap", state: "empty", counts: { evidence: 0, readings: 0 }, href: null },
  { key: "foresight", label: "Foresight", state: "empty", counts: { evidence: 0, readings: 0 }, href: null },
  { key: "framework", label: "Framework", state: "empty", counts: { evidence: 0, readings: 0 }, href: null },
];
