/* ===========================================================================
   Research Core v1.2 — the storage shape, and the ONLY file allowed to name
   its fields.

   Everything above this file (transformers aside) speaks in view models from
   `src/research/view/types.ts`. No component, no page and no chart may import
   anything from here. The rule is the same one `src/lib/content.ts` keeps for
   the Atlas's Markdown: one boundary, so the thing behind it can be replaced
   without touching anything in front of it.

   Two further rules this file exists to enforce:

   1. **It describes, it does not decide.** Research Core owns this schema and
      exports it as JSON Schema in the bundle's `schema/` directory. What is
      written here is a reader's subset: the fields the Atlas research layer
      actually renders, typed so that a change in the export fails loudly here
      instead of rendering a blank somewhere downstream. When the two disagree,
      the bundle is right and this file is out of date.

   2. **Unknown fields pass through untouched.** Zod strips what it does not
      know, and that is wanted here: a field this layer has no opinion about
      must not reach a page by accident. The bundle's own validator is what
      checks the records in full — see `research-snapshot/tools/validate.py`.

   Scope note: Phase 6 reads Sources and Market evidence. Lead, Signal,
   Handoff, proposal and registry records are deliberately NOT modelled here.
   They are in the bundle, they are not evidence, and leaving them unparsed is
   the cheapest way to guarantee none of them reaches a page as one.
   =========================================================================== */

import { z } from "zod";

/* ---------------------------------------------------------------------------
   Shared primitives
   ------------------------------------------------------------------------ */

/** Research Core writes partial dates: "2023", "2026-04", "2026-08-18". They
 *  are kept as written — widening "2023" to "2023-01-01" would invent a
 *  precision the source never stated, and `date_precision` is the field that
 *  says how much of it is real. */
const PartialDate = z.string().min(4);

/** The research progression. Mirrored in the view layer as `ResearchStatus`;
 *  this is the storage copy. There is deliberately no `verified` — that word
 *  belongs to the Atlas's publication status and to nothing here. */
export const ResearchStatusSchema = z.enum([
  "lead",
  "source_supported",
  "cross_supported",
  "human_reviewed",
]);

export const ResearchDomainSchema = z.enum([
  "market",
  "brand",
  "experience",
  "agency",
  "signal",
]);

/* ---------------------------------------------------------------------------
   Source
   ------------------------------------------------------------------------ */

/** A document the research read.
 *
 *  `title` is nullable and that is not an oversight: 16 of the 137 sources in
 *  the v1.2 export carry `title: null`, and the bundle's own validator raises
 *  it as notice V16 rather than an error. A source with no recorded title is
 *  still a source, and the citation component is built to show the gap rather
 *  than hide it behind the publisher's name. */
export const CoreSourceSchema = z.object({
  source_id: z.string(),
  title: z.string().nullable(),
  publisher: z.string(),
  publisher_key: z.string(),
  source_type: z.string(),
  url: z.string(),
  /** Where the copy that was read actually lives, when that is not the
   *  publisher's own site. */
  host_label: z.string().optional(),
  publication_date: z.string().nullable(),
  report_edition: z.string().optional(),
  date_notes: z.string().optional(),
  access_level: z.string(),
  access_date: z.string(),
  /** `restricted_distribution`, `paywalled_original`, `third_party_hosted`,
   *  `partial_access`. These govern whether this layer is willing to print the
   *  url as a link — see `transform.ts`. */
  access_flags: z.array(z.string()).optional(),
  access_notes: z.string().optional(),
  rights_notes: z.string().optional(),
  notes: z.string().optional(),
});

export type CoreSource = z.infer<typeof CoreSourceSchema>;

/* ---------------------------------------------------------------------------
   Evidence — the fields common to every domain
   ------------------------------------------------------------------------ */

const CoreEvidenceBase = z.object({
  evidence_id: z.string(),
  domain: ResearchDomainSchema,
  kind: z.string(),
  research_status: ResearchStatusSchema,
  claim_type: z.string(),
  label: z.string(),
  /** What the source states, and only that. Schema v1.2 §4.2: no researcher
   *  interpretation is permitted in this field. It is therefore safe to print
   *  as fact-layer text — which is the whole reason the Market page can exist
   *  without a Reading. */
  statement: z.string(),
  /** The source's own words, where they were recorded. */
  quote_excerpt: z.string().optional(),
  source_ids: z.array(z.string()),
  created_by: z.string(),
  created_date: z.string(),
  notes_limitations: z.string().optional(),
  confidence: z.string().optional(),
  confidence_reason: z.string().optional(),
  date_notes: z.string().optional(),
});

/* ---------------------------------------------------------------------------
   Market evidence
   ------------------------------------------------------------------------ */

/** A measured quantity read out of a document.
 *
 *  Three field pairs here carry most of the honesty in the whole record, and
 *  all three survive into the view model:
 *
 *    value / value_as_printed  — the number, and the number as the page set
 *                                it. Their disagreement is how a unit
 *                                conversion gets caught.
 *    period_start / period_end — the period the figure describes, which is
 *                                routinely NOT the year on the report cover.
 *    metric_label              — what is being counted. Two records share a
 *                                series only if they share this string; see
 *                                the comparability rule in `transform.ts`.
 */
export const CoreMarketEvidenceSchema = CoreEvidenceBase.extend({
  domain: z.literal("market"),
  /** Nullable, and the OTC-01 snapshot is why: MKT-000080 records a published
   *  statement about a change whose level the source never printed. A record
   *  with no figure is still evidence; it is simply not plottable.
   *
   *  Nullable AND optional, because the two exports disagree about how to say
   *  "no figure": OTC-01 wrote `value: null`, and the Market-complete export
   *  leaves the key off its eighteen statement records entirely. Accepting
   *  only one of those spellings rejected 18 of 142 records, which failed the
   *  manifest count check and blanked the page. */
  value: z.number().nullable().optional(),
  /** `exact`, `greater_than`, … — how precisely the record claims to
   *  reproduce the printed figure. Absent where the source stated no figure. */
  value_qualifier: z.string().optional(),
  /** `reported` (the source printed it) vs a derived or modelled value.
   *
   *  Optional since the Market-complete export: eighteen of its records are
   *  `claim_type: statement` — a published sentence with no quantity in it,
   *  such as "aspirational luxury spend is shifting to activewear". There is
   *  no figure, so there is nothing for a value status to describe. */
  value_status: z.string().optional(),
  /** The figure as it appears in the document, as a string, verbatim.
   *
   *  **It is a transcription, not a data structure.** Several OTC-01 records
   *  transcribe a whole chart into it — "49,459 / 50,052 / … (2018-2023)".
   *  That is six numbers and a year range in one string, and nothing in the
   *  schema says which number belongs to which year. See the note on series
   *  reconstruction in `transform.ts`: this layer prints it and does not
   *  parse it. */
  value_as_printed: z.string().optional(),
  /** The top of a stated range: MKT-000177 prints "4-8 percent decline y/y",
   *  which is `value: 4` and `value_high: 8`. A range is not a point, and a
   *  record carrying one must never be drawn as a point. */
  value_high: z.number().optional(),
  /** **New in the Market-complete export, and it changes what can be drawn.**
   *
   *  Research Core now groups records that are successive readings of one
   *  measure: ten records share `us_census_ecommerce_share_q4_sa`, one per
   *  year, each with its own period and value. That is a series expressed as
   *  data — which is exactly the field the previous export lacked, and whose
   *  absence forced `view/series.ts` to read years out of a transcription.
   *
   *  A shared key is the research's own statement that these readings belong
   *  on one axis. This layer still never invents one. */
  series_key: z.string().optional(),
  /** Absent on a record whose source stated no quantity. */
  unit: z.string().optional(),
  currency: z.string().optional(),
  nominal_or_real: z.string().optional(),
  metric_label: z.string(),
  /** Exactly who or what was counted. The field a dashboard throws away and
   *  the field that decides whether two numbers may be set side by side. */
  segment_definition: z.string(),
  population_base: z.number().optional(),
  sample_size: z.number().optional(),
  /** `survey`, `national_accounts`, `model_estimate`, `platform_data`,
   *  `other`. Drives the certainty mapping — a modelled total is not a
   *  counted one, and a platform's own registrations are not a survey. */
  collection_method: z.string(),
  period_basis: z.string(),
  /** Both absent on a record with no stated period — MKT-000086 asks people
   *  what they expect to do, which has no observation period at all. A record
   *  without these never reaches a time axis. */
  period_start: PartialDate.optional(),
  period_end: PartialDate.optional(),
  date_precision: z.string(),
  geography_scope: z.string(),
  geography_label: z.string(),
  country_code: z.string().optional(),
  vintage_label: z.string().optional(),
  promoted_from_lead_id: z.string().optional(),
  /** Research Core's own record of where two pieces of evidence disagree.
   *  Structured, bidirectional-ish, and the only mechanical statement of
   *  conflict in the snapshot — everything the conflict view draws comes from
   *  here rather than from comparing numbers in the frontend. */
  conflicts_with_ids: z.array(z.string()).optional(),
  /** Set when the record is an expectation rather than an observation
   *  (`respondent_expectation`). It must never be drawn on a timeline of what
   *  happened, and the page says why. */
  forward_looking: z.string().optional(),
});

export type CoreMarketEvidence = z.infer<typeof CoreMarketEvidenceSchema>;

/* ---------------------------------------------------------------------------
   Manifest
   ------------------------------------------------------------------------ */

/** The export's own account of itself. Read before anything else, because it
 *  is what the record counts are checked against: a truncated JSONL file is
 *  otherwise a perfectly valid shorter file. */
export const CoreManifestSchema = z.object({
  bundle: z.string(),
  snapshot_timestamp_iso: z.string(),
  schema_version: z.string(),
  files: z.array(
    z.object({
      path: z.string(),
      canonical: z.boolean(),
      count: z.number(),
      unit: z.string(),
    }),
  ),
  research_status_counts: z.record(z.string(), z.number()).optional(),
});

export type CoreManifest = z.infer<typeof CoreManifestSchema>;
