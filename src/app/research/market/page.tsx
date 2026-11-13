import type { Metadata } from "next";

import { PageHeader, MetaItem, SectionHeading } from "@/components/ui/Primitives";
import { getSnapshot } from "@/research/core/snapshot";
import {
  SnapshotBanner,
  ResearchSectionEmpty,
} from "@/research/components/ResearchEmpty";
import { SourceCitation } from "@/research/components/SourceCitation";
import { ResearchStatusBadge } from "@/research/components/ResearchStatusBadge";
import { TrendChart } from "@/research/components/TrendChart";
import { CoverageGrid } from "@/research/components/CoverageGrid";
import { ReadingsInTime } from "@/research/components/ReadingsInTime";
import { ProvenanceLadder } from "@/research/components/ProvenanceLadder";
import {
  familyOf,
  groupMetrics,
  toCounterPairs,
  toCoverage,
  toEvidence,
  toMetric,
  toProvenance,
  toReadingRows,
  toSource,
  toTrends,
  METRIC_FAMILY_LABEL,
  METRIC_FAMILY_ORDER,
  MIN_SERIES_POINTS,
  type MarketSourceVM,
  type MetricFamily,
} from "@/research/view/transform";
import { CERTAINTY_DISPLAY } from "@/research/view/types";
import type { CoreMarketEvidence } from "@/research/core/schema";

/* ===========================================================================
   Market data — the first page built on real Research Core evidence.

   WHAT THIS PAGE IS

   Eleven measured figures, read out of nine documents, shown with what each
   one counts and where it came from. That is the whole of it. There is no
   market shift, no reading, no opportunity and no synthesis on this page,
   because none of those is in the canonical snapshot — they live in the
   research workstream and have not been frozen.

   WHY IT IS NOT A DASHBOARD

   Eleven metric tiles in a grid would be the obvious build and it would be
   wrong twice over. It would imply the figures are comparable — they count
   different populations, in different years, under definitions that disagree
   — and it would make eleven numbers look like a market picture when they are
   eleven readings with gaps between them.

   So the page is a reading sequence. Each figure gets one entry with the
   annotation that makes it usable sitting next to it: what exactly was
   counted, over what period, by what method, from which document, and what the
   research recorded as the limits of it. The figures are grouped by what they
   measure — people, money, share — because that is the only grouping the data
   itself supports.

   WHAT IS DELIBERATELY ABSENT, AND WHY IT IS SAID OUT LOUD

   No chart. `toTrends()` found no series: a trend needs three comparable
   readings and the only metric read twice is recorded by Research Core with
   the note that the two report editions "are not merged into one series here".
   §3 prints that rather than drawing two dots and calling it a trend.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Market data",
  description:
    "Every market figure in the research snapshot, with what it counts, the period it covers and the document it was read from.",
};

/* ---------------------------------------------------------------------------
   Grouping — derived from the unit, not assigned by hand.
   ------------------------------------------------------------------------ */

const FAMILY_TITLE: Record<MetricFamily, string> = {
  people: "How many people",
  money: "How much money",
  share: "What share",
  other: "Other measures",
};

const FAMILY_NOTE: Record<MetricFamily, string> = {
  people:
    "Participation counts. Every one of these rests on a survey, and the definition of a participant differs between them — which is why the definition is printed under each figure rather than in a footnote.",
  money:
    "Market and economic size. Three different things are being sized here — a national accounts measure, a modelled global total and two retail market estimates — and they are not parts of one number.",
  share: "A proportion rather than a total.",
  other: "Measures that do not fall into the groups above.",
};

export default function MarketDataPage() {
  const snap = getSnapshot();
  const records = snap.market;

  /* Sources, in the order they are first cited, each knowing how many of the
     figures on this page rest on it. */
  const citedIds = [...new Set(records.flatMap((e) => e.source_ids))];
  const sources: MarketSourceVM[] = citedIds
    .map((id) => snap.sources.find((s) => s.source_id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
    .map((s) => toSource(s, records));
  const sourceById = new Map(sources.map((s) => [s.id, s]));

  const trends = toTrends(records);
  /* Groups with more than one reading but fewer than a series. These are the
     interesting ones: close enough to tempt a line, not enough to draw one. */
  const paired = groupMetrics(records).filter(
    (g) => g.records.length > 1 && g.records.length < MIN_SERIES_POINTS,
  );

  const periods = records.map((e) => e.period_start).sort();
  const periodRange =
    periods.length > 0
      ? `${periods[0].slice(0, 4)}–${periods[periods.length - 1].slice(0, 4)}`
      : "—";
  const places = [...new Set(records.map((e) => e.geography_label))];

  /* The three derived views. All three are computed in `transform.ts`, so a
     component can never quietly compute data of its own. */
  const coverage = toCoverage(records);
  const readingRows = toReadingRows(records, "people");
  const provenance = toProvenance(records, snap.sources);
  const counterPairs = toCounterPairs(records);

  const byFamily = METRIC_FAMILY_ORDER.map((family) => ({
    family,
    records: records
      .filter((e) => familyOf(e) === family)
      .sort((a, b) => b.period_start.localeCompare(a.period_start)),
  })).filter((g) => g.records.length > 0);

  return (
    <div>
      <PageHeader
        eyebrow="Research · market evidence"
        title="Market data"
        lede="Every market figure the research has read, with what it counts and where it came from. Nothing here is a conclusion."
        ledeMax="62ch"
        back={{ href: "/research", label: "Research" }}
        meta={
          <>
            <MetaItem label="Figures" value={records.length} />
            <MetaItem label="Documents" value={sources.length} />
            <MetaItem label="Periods" value={periodRange} />
            <MetaItem label="Series" value={trends.length} />
          </>
        }
      />

      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-14 px-4 py-10 sm:px-6 sm:py-14">
        <SnapshotBanner state={snap.state} />

        {records.length === 0 ? (
          <ResearchSectionEmpty
            title="Market evidence"
            reason="No market evidence is present in the connected snapshot."
          />
        ) : (
          <>
            {/* ---- the one strong opening ---- */}
            <section className="research-lede">
              <p className="research-lede__text">
                The market layer of this research is{" "}
                <strong>{records.length} figures</strong> read out of{" "}
                <strong>{sources.length} documents</strong>, covering{" "}
                {periodRange} and {places.length === 1 ? "one geography" : `${places.length} geographies`}.
                They are not a market picture. They were gathered one at a time
                and they count different populations over different periods.
                {/* The series claim used to end this paragraph and now belongs
                    to the findings below, which state it with the number
                    attached. Saying it twice weakened both. */}
              </p>
              <dl className="research-lede__facts">
                <div>
                  <dt className="label">Geographies</dt>
                  <dd>{places.join(" · ")}</dd>
                </div>
                <div>
                  <dt className="label">Research status</dt>
                  <dd>
                    <ResearchStatusBadge status="source_supported" />
                    <span className="research-lede__note">
                      all {records.length}, none corroborated from a second
                      direction yet
                    </span>
                  </dd>
                </div>
                {/* The recorded-qualification count sat here too; it is one of
                    the findings below now, where it has a number beside it. */}
              </dl>
            </section>

            {/* ---- the findings, at the top ----

                These used to be spread through the page: the sparsity was
                visible only once you reached the grid, and the provenance
                narrowing only if you read as far as the source list. They are
                what this page establishes, so they go first, each one pointing
                at the section that shows its working.

                Every line below is a statement about the EVIDENCE — how much
                there is, how it is distributed, how independent it is. None is
                a statement about the market. That boundary is what keeps this
                a findings summary rather than a Reading, and it is printed on
                the page as well as written here. */}
            <section className="findings">
              <h2 className="findings__head">What this evidence amounts to</h2>
              <ol className="findings__list">
                <li className="findings__item">
                  <span className="findings__n">{provenance.publishers.length}</span>
                  <span className="findings__say">
                    publishers behind {records.length} figures, and{" "}
                    {provenance.carried > 0
                      ? `${provenance.carried} of those figures were published by an organisation that did not produce them`
                      : "every figure was published by the organisation that produced it"}
                    . Counting citations over-counts corroboration.{" "}
                    <a href="#what-was-read">See the ladder</a>
                  </span>
                </li>
                <li className="findings__item">
                  <span className="findings__n">{trends.length}</span>
                  <span className="findings__say">
                    series. The one measure read twice is recorded by the
                    research as two report editions that are not merged, so no
                    line is drawn anywhere on this page.{" "}
                    <a href="#change-over-time">See the readings</a>
                  </span>
                </li>
                <li className="findings__item">
                  <span className="findings__n">{coverage.emptyYears.length}</span>
                  <span className="findings__say">
                    years inside the covered period with no market evidence at
                    all{coverage.emptyYears.length > 0 ? ` (${coverage.emptyYears.join(", ")})` : ""}
                    , against {coverage.years.length} years on the axis.{" "}
                    <a href="#what-exists">See the coverage</a>
                  </span>
                </li>
                <li className="findings__item">
                  <span className="findings__n">
                    {counterPairs.length === records.length
                      ? "all"
                      : counterPairs.length}
                  </span>
                  <span className="findings__say">
                    {counterPairs.length === records.length
                      ? "figures carry a qualification the research recorded against them"
                      : `of ${records.length} figures carry a recorded qualification`}{" "}
                    — a restatement, a definition change, or an inconsistency
                    inside the source itself. Each is printed beside its figure.
                  </span>
                </li>
              </ol>
              <p className="findings__bound">
                All four are statements about the evidence: how much of it there
                is, how it is spread, how independent it is. None is a statement
                about the market. Nothing on this page says what the market is
                doing, because that is a reading and no reading has been
                written.
              </p>
            </section>

            {/* ---- what exists, and what does not ---- */}
            <section id="what-exists" className="scroll-mt-28">
              <SectionHeading index="§1" note="each mark is one record">
                What exists
              </SectionHeading>
              <p className="research-section-note">
                Measure families down, years across. The empty cells are the
                point: this is what{" "}
                {records.length} readings look like spread over{" "}
                {coverage.years.length} years, and a line chart would have hidden
                the shape by drawing through it. Hover a mark for the record
                behind it.
              </p>
              <CoverageGrid coverage={coverage} />
            </section>

            {/* ---- the figures ---- */}
            {byFamily.map(({ family, records: group }, i) => (
              <section key={family}>
                <SectionHeading
                  index={`§${i + 2}`}
                  note={`${group.length} figure${group.length === 1 ? "" : "s"}`}
                >
                  {FAMILY_TITLE[family]}
                </SectionHeading>
                <p className="research-section-note">{FAMILY_NOTE[family]}</p>
                <div className="research-figures">
                  {group.map((e) => (
                    <Figure key={e.evidence_id} record={e} sourceById={sourceById} />
                  ))}
                </div>
              </section>
            ))}

            {/* ---- series, or the reason there is none ---- */}
            <section id="change-over-time" className="scroll-mt-28">
              <SectionHeading
                index={`§${byFamily.length + 2}`}
                note="positions, never a line"
              >
                Change over time
              </SectionHeading>
              <p className="research-section-note">
                Every participation reading on one time axis. Position says
                when; nothing says direction, because no two of these readings
                have been shown to measure the same population the same way.
                Where the research recorded why two cannot be joined, its own
                sentence sits under the row.
              </p>
              <ReadingsInTime rows={readingRows} years={coverage.years} />

              {trends.length > 0 ? (
                <div className="mt-5 flex flex-col gap-8">
                  {trends.map((t) => (
                    <TrendChart key={t.id} trend={t} />
                  ))}
                </div>
              ) : (
                <div className="research-absent-chart">
                  <p className="research-absent-chart__head">
                    No chart is drawn, because no series exists.
                  </p>
                  <p>
                    A line needs {MIN_SERIES_POINTS} readings of the same measure
                    on the same basis. {paired.length === 0
                      ? "No measure here was read more than once."
                      : paired.length === 1
                        ? "One measure was read twice, and twice is a difference rather than a direction."
                        : `${paired.length} measures were read twice, and twice is a difference rather than a direction.`}
                  </p>
                  {paired.map((g) => (
                    <div key={g.key} className="research-pair">
                      <p className="research-pair__label">{g.label}</p>
                      <ol className="research-pair__readings">
                        {g.records.map((e) => (
                          <li key={e.evidence_id}>
                            <span className="research-pair__value">
                              {toMetric(e).valueLabel}
                            </span>
                            <span className="data">{e.period_start}</span>
                            <span className="research-pair__src">
                              {sourceById.get(e.source_ids[0])?.edition
                                ? `${sourceById.get(e.source_ids[0])?.edition} edition`
                                : sourceById.get(e.source_ids[0])?.publisher}
                            </span>
                          </li>
                        ))}
                      </ol>
                      {/* The research's own reason, not this page's. */}
                      {g.records
                        .map((e) => e.notes_limitations)
                        .filter((n): n is string => Boolean(n))
                        .slice(-1)
                        .map((n) => (
                          <p key={n} className="research-pair__why">
                            <span className="label">Recorded with the data</span>
                            {n}
                          </p>
                        ))}
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* ---- sources ---- */}
            <section id="what-was-read" className="scroll-mt-28">
              <SectionHeading
                index={`§${byFamily.length + 3}`}
                note={`${sources.length} documents`}
              >
                What was read
              </SectionHeading>
              <p className="research-section-note">
                Eleven sourced figures can look eleven times checked. They are
                not. Before the list, the same evidence counted the other way:
              </p>
              <ProvenanceLadder provenance={provenance} />
              <p className="research-section-note">
                One thing this cannot tell you: whether two publishers share a
                survey instrument. The SFIA records name the Physical Activity
                Council survey (MKT-000020, MKT-000070); no OIA record names
                its instrument at all. That is an absence in the snapshot, not
                evidence of independence, and no shared-lineage line is drawn
                from it.
              </p>
              <p className="research-section-note">
                Every figure above traces to one of the documents below. Where a
                document restricts redistribution, it is cited in full and not
                linked — the restriction is printed instead.
              </p>
              <ol className="research-sources">
                {sources.map((s) => (
                  <li key={s.id} className="research-sources__item">
                    <div className="research-sources__head">
                      <span className="data research-sources__id">{s.id}</span>
                      <span className="data research-sources__count">
                        {s.evidenceCount} figure{s.evidenceCount === 1 ? "" : "s"}
                      </span>
                    </div>
                    <SourceCitation source={s} restricted={!s.linkable} />
                    <ul className="research-sources__meta">
                      {s.edition && <li>Edition {s.edition}</li>}
                      <li>
                        {s.published
                          ? `Published ${s.published}`
                          : "No publication date recorded"}
                      </li>
                      <li>Read as: {s.accessLevel}</li>
                      {s.hostLabel && <li>Host: {s.hostLabel}</li>}
                    </ul>
                    {s.rightsNotes && (
                      <p className="research-sources__rights">
                        <span className="label">Rights</span>
                        {s.rightsNotes}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </section>

            {/* ---- limits ---- */}
            <section>
              <SectionHeading index={`§${byFamily.length + 4}`}>
                What this page does not show
              </SectionHeading>
              <ul className="research-limits">
                <li>
                  <strong>No reading and no market shift.</strong> Synthesis is
                  not part of the canonical export. Any statement on this page
                  about what the figures mean together would be written here
                  rather than researched, so none is made.
                </li>
                <li>
                  <strong>The figures are not comparable with each other.</strong>{" "}
                  Different populations, periods, definitions and methods. They
                  are printed one at a time for that reason.
                </li>
                {snap.notRendered.length > 0 && (
                  <li>
                    <strong>Records in the snapshot that are not evidence.</strong>{" "}
                    {snap.notRendered
                      .map((n) => `${n.count} ${n.label.toLowerCase()}`)
                      .join(", ")}
                    . A lead is a candidate, not a finding, and proposal rows
                    record how the research reached a value. None of them is
                    loaded by this site.
                  </li>
                )}
                <li>
                  <strong>Four other evidence domains.</strong>{" "}
                  {(["brand", "experience", "agency", "signal"] as const)
                    .map((d) => `${snap.domainCounts[d]} ${d}`)
                    .join(", ")}{" "}
                  records exist in the snapshot and have no page yet.
                </li>
              </ul>
            </section>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   One figure, as an editorial entry rather than a tile.

   The order is the argument: the number, then immediately what was counted,
   then the period and method, then the document. A reader who stops after two
   lines has still been told the thing that makes the number usable.
   ------------------------------------------------------------------------ */

function Figure({
  record,
  sourceById,
}: {
  record: CoreMarketEvidence;
  sourceById: Map<string, MarketSourceVM>;
}) {
  const m = toMetric(record);
  const ev = toEvidence(record);
  const estimated = m.certainty === "estimated";

  return (
    <article className="research-figure" id={record.evidence_id}>
      <div className="research-figure__value">
        <span
          className={`research-figure__number${estimated ? " research-figure__number--estimated" : ""}`}
        >
          {m.valueLabel}
        </span>
        <span className="data research-figure__period">{m.asOf}</span>
      </div>

      <div className="research-figure__body">
        <h3 className="research-figure__label">{record.metric_label}</h3>
        <p className="research-figure__statement">{ev.claim}</p>

        {ev.verbatim && (
          <blockquote className="research-figure__quote">{ev.verbatim}</blockquote>
        )}

        {/* The annotation that makes the number mean something, next to it. */}
        <dl className="research-figure__facts">
          {/* The figure above is normalised for the column; this is the
              document's own wording. It prints whenever the record kept it,
              not only when a quote was also recorded, so normalising the
              display never costs the reader the original. */}
          {m.sourceWording && (
            <div>
              <dt className="label">As printed in the source</dt>
              <dd className="research-figure__printed">{m.sourceWording}</dd>
            </div>
          )}
          <div>
            <dt className="label">What was counted</dt>
            <dd>{record.segment_definition}</dd>
          </div>
          <div>
            <dt className="label">Basis</dt>
            <dd>
              {record.collection_method.replace(/_/g, " ")}
              {record.sample_size
                ? `, n=${record.sample_size.toLocaleString("en-US")}`
                : ""}
              {record.population_base
                ? ` · against a population base of ${record.population_base.toLocaleString("en-US")}`
                : ""}
              {" · "}
              {CERTAINTY_DISPLAY[m.certainty]}
            </dd>
          </div>
          <div>
            <dt className="label">Geography</dt>
            <dd>{m.geography}</dd>
          </div>
        </dl>

        {m.limitations.length > 0 && (
          <div className="research-figure__limits">
            <p className="label">Recorded limitations</p>
            {m.limitations.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </div>
        )}

        <div className="research-figure__trace">
          <ResearchStatusBadge status={m.status} size="sm" />
          {m.sourceIds.map((id) => (
            <SourceCitation
              key={id}
              source={sourceById.get(id) ?? null}
              restricted={!(sourceById.get(id)?.linkable ?? true)}
              compact
            />
          ))}
        </div>
      </div>
    </article>
  );
}
