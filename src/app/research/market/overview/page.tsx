import type { Metadata } from "next";

import { PageHeader } from "@/components/ui/Primitives";
import { getSnapshot } from "@/research/core/snapshot";
import { publicOnly } from "@/research/view/public-visibility";
import { SnapshotBanner } from "@/research/components/ResearchEmpty";
import { LensStrip } from "@/research/components/LensStrip";
import { LensPanel } from "@/research/components/LensPanel";
import { SeriesChart } from "@/research/components/SeriesChart";
import { DeltaBars } from "@/research/components/DeltaBars";
import { StatRow } from "@/research/components/StatRow";
import {
  toLenses,
  unlensed,
  marketContext,
  lensAgreement,
} from "@/research/view/lenses";
import {
  asChartSeries,
  buildSeries,
  corroborationOf,
  seriesById,
} from "@/research/view/series";
import { valueLabel } from "@/research/view/transform";
import type { CoreMarketEvidence } from "@/research/core/schema";

/* ===========================================================================
   PHASE 7.1 PROTOTYPE — Market Overview, on the Market-complete Core.

   Parked at /research/market/overview so the evidence page it is meant to sit
   in front of stays untouched at /research/market and the two open side by
   side. If the architecture is accepted this file becomes /research/market and
   the current market page becomes /research/market/evidence.

   WHAT THE NEW EXPORT CHANGED

   Twenty-five market figures became 142, and more importantly Research Core
   now carries `series_key`: ten records share
   `us_census_ecommerce_share_q4_sa`, one per year, each with its own period
   and value. That is a series expressed as data rather than transcribed into a
   sentence, so four of the five charts here are built from records and not
   from parsing. The fifth — the PAC running figures — still has four of its
   six years only inside a transcription, and `corroborationOf()` checks that
   reading against the per-year records Core gained, in code, and the page
   prints whichever answer comes back.

   WHAT IT REFUSES TO DO

   - It does not average, score or combine anything. The strip is a count.
   - It does not connect readings the research says are not one series. The
     2024 and 2025 running figures sit beside the line, unjoined.
   - It does not put two official series on one axis. Three measures, three
     definitions, three charts.
   - It does not let a lens's title become a claim. Where the question a lens
     asks is not answered by the evidence — convergence, willingness to pay a
     premium, experiential retail — the page says so under "Not evidenced
     here" rather than leaving the title to imply an answer.
   - It does not print a figure where the source printed words.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Market overview",
  description:
    "What is changing in the market, read through four lenses, with the strength of the evidence for each one shown rather than asserted.",
};

/**
 * The figure alone, for the slots that print a figure large. Two market units
 * carry their own population inside the unit string — "% of GB adults" — which
 * is right in a dense evidence list and wrong in display type, where the
 * sentence beside the figure already names the population. Nothing is dropped:
 * the base moves into the sentence. Precision is never altered.
 */
const PERCENT_OF = /^(?:percent|%) of /i;

function bigFigure(e: CoreMarketEvidence): string {
  const n = e.value;
  if (n === null || n === undefined || !e.unit) return valueLabel(e);
  /* "% of GB adults", "percent of claims", "percent of respondents": the unit
     carries its own base. That is right in a dense evidence list and wrong in
     display type, where the line under the figure names the base anyway.
     Nothing is dropped — the base moves, it does not disappear — and the
     match is deliberately narrow so that "percent y/y" and "percent CAGR",
     which mean more than a percentage, are left alone. */
  if (e.unit.startsWith("%") || PERCENT_OF.test(e.unit)) {
    return `${n.toLocaleString("en-US", { maximumFractionDigits: 6 })}%`;
  }
  return valueLabel(e);
}

function periodOf(e: CoreMarketEvidence | undefined): string | null {
  if (!e) return null;
  const a = e.period_start ? String(e.period_start) : null;
  const b = e.period_end ? String(e.period_end) : null;
  if (a && b && a !== b) return `${a}–${b}`;
  return a ?? b;
}

export default function MarketOverviewPage() {
  const snap = getSnapshot();
  /* Owner decision, applied here as a rendering filter: four records are not
     public-facing. They stay in canonical Core and in the snapshot on disk;
     they simply do not reach a public page — not their content, not their
     excerpts, not their source links, and not the Confidential marking one of
     them describes. The count is published rather than hidden, because a page
     that quietly renders 138 of 142 has silently edited the dataset. */
  const visible = publicOnly(snap.market);
  const records = visible.records;
  const lenses = toLenses(records);
  const context = marketContext(records);
  const outside = unlensed(records);
  const byId = new Map(records.map((r) => [r.evidence_id, r]));
  const get = (id: string) => byId.get(id);

  const [performance, category, credibility, retail] = lenses;
  const keyed = buildSeries(records);
  const agreement = lensAgreement(records);

  /* ---- 01 ------------------------------------------------------------- */

  const road = seriesById(records, "MKT-000071");
  const roadSplit = seriesById(records, "MKT-000072");
  const trail = seriesById(records, "MKT-000075");

  /* The check that makes the transcribed reading usable: Core now holds
     per-year records for 2021 and 2022, and they either confirm the positions
     the reader assigned or they destroy them. */
  const checks = [
    road &&
      corroborationOf(road, records, [
        { label: null, seriesKey: "pac_running_jogging_total" },
      ]),
    roadSplit &&
      corroborationOf(roadSplit, records, [
        { label: "Casual", seriesKey: "pac_running_jogging_casual" },
        { label: "CORE", seriesKey: "pac_running_jogging_core" },
      ]),
    trail &&
      corroborationOf(trail, records, [
        { label: "Total", seriesKey: "pac_trail_running_total" },
        { label: "Casual", seriesKey: "pac_trail_running_casual" },
        { label: "CORE", seriesKey: "pac_trail_running_core" },
      ]),
  ].filter(Boolean) as NonNullable<ReturnType<typeof corroborationOf>>[];

  const checked = checks.reduce((n, c) => n + c.checked, 0);
  const agreed = checks.reduce((n, c) => n + c.agreed, 0);
  const seriesDisagreements = checks.flatMap((c) => c.disagreements);

  /* The casual-versus-core half of the participation finding, as arithmetic
     on two stated years of one record. Not a model and not an estimate: a
     subtraction, with both levels printed in the row label and the record
     named underneath. */
  const deltaOf = (label: string) => {
    const pts = roadSplit?.lines.find((l) => l.label === label)?.points ?? [];
    const a = pts.find((p) => p.year === 2022);
    const b = pts.find((p) => p.year === 2023);
    return a && b ? { from: a.value, to: b.value, delta: b.value - a.value } : null;
  };
  const casual = deltaOf("Casual");
  const core = deltaOf("CORE");

  const unjoined: { id: string; why: string }[] = [
    {
      id: "MKT-000076",
      why: "a statement, not a count — “surpassed 50 million” gives a floor, not a level",
    },
    {
      id: "MKT-000077",
      why: "the record’s own notes say its chart labels may be misaligned with its years, unresolved",
    },
    { id: "MKT-000080", why: "the source prints wording where a number would go" },
  ];

  /* ---- 02 ------------------------------------------------------------- */

  /* Withheld records drop out here rather than rendering as a blank row: the
     list is what remains after the public-visibility filter, and the heading
     counts what is actually shown. */
  const shownUnjoined = unjoined.filter((u) => byId.has(u.id));

  const circana = ["MKT-000121", "MKT-000120", "MKT-000122", "MKT-000123"]
    .map(get)
    .filter((e): e is CoreMarketEvidence => Boolean(e));
  /* `asChartSeries` refuses a series that may not be drawn — fewer than
     three readings, or a gap a straight segment would paper over — and the
     refusal has to be handled here rather than remembered. */
  const luxuryChart = (() => {
    const s = keyed.get("bain_personal_luxury_goods_eur");
    return s ? asChartSeries(s) : null;
  })();

  /* ---- 03 ------------------------------------------------------------- */

  const reliableChart = (() => {
    const s = keyed.get("eu_ccs_env_claims_reliable");
    return s ? asChartSeries(s) : null;
  })();
  const audit = ["MKT-000125", "MKT-000126", "MKT-000135"]
    .map(get)
    .filter((e): e is CoreMarketEvidence => Boolean(e));

  /* ---- 04 ------------------------------------------------------------- */

  const chartFor = (key: string) => {
    const s = keyed.get(key);
    return s ? asChartSeries(s) : null;
  };
  const onlineSeries = [
    {
      s: chartFor("us_census_ecommerce_share_q4_sa"),
      title: "United States · e-commerce share of retail sales",
      caption:
        "Fourth quarter each year, seasonally adjusted. U.S. Census Bureau.",
      annotations: [
        { year: 2020, text: "step up" },
        { year: 2021, text: "gives some back", below: true },
      ],
    },
    {
      s: chartFor("ons_j4mc_internet_sales_share"),
      title: "ONS series J4MC · internet sales share",
      caption:
        "Annual. The source states no geography for this series, and the record says so rather than calling it the UK.",
      annotations: [
        { year: 2021, text: "peak" },
        { year: 2022, text: "gives some back", below: true },
      ],
    },
    {
      s: chartFor("eurostat_i_blt12_eu27"),
      title: "European Union · people who bought online",
      caption:
        "Share of individuals buying online in the last 12 months, EU27. A count of people, not of sales.",
      annotations: [],
    },
  ].filter((x) => Boolean(x.s));

  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Market"
        lede="What is changing, and how much of it the evidence will carry."
        back={{ href: "/research", label: "Research" }}
      />

      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-16 px-4 py-8 sm:px-6 sm:py-10">
        <div className="flex flex-col gap-16">
          {/* ---- What is changing ---------------------------------- */}
          <div className="overview-open">
            <section className="overview-lede">
              <p className="overview-lede__text">
                Four questions, asked of {records.length} market figures.
                Running participation fell after 2020 and trail running did
                not. Luxury has stopped growing while sportswear has not.
                Belief in what brands claim about themselves is falling. And
                the online share of retail is higher, in every official series
                that measures it, than it was a decade ago.
              </p>
              <p className="overview-lede__text">
                How much weight each of those will carry is the chip beside it
                &mdash; the research workstream&rsquo;s own rating, not
                anything the Atlas has worked out.
              </p>
            </section>

            <LensStrip lenses={lenses} totalFigures={records.length} />
          </div>

          {/* ---- The method, folded away --------------------------- */}
          <details className="methodnote">
            <summary className="methodnote__summary">
              <span className="label">How to read this page</span>
              <span className="methodnote__hint">
                sources, the two statuses, and what is deliberately not shown
              </span>
            </summary>
            <div className="methodnote__body">
              <SnapshotBanner state={snap.state} />
              <p>
                <strong>Two statuses, never merged.</strong> Every one of the{" "}
                {records.length} records is{" "}
                <span className="data">source_supported</span>: someone read
                the figure in the document. That is a property of a record. The
                chip beside each lens rates a <em>proposition</em> built on many
                records, and it comes from the research workstream&rsquo;s own
                reading, which the snapshot&rsquo;s README excludes from the
                bundle and forbids being shown as evidence. They are printed
                separately for that reason.
              </p>
              <p>
                <strong>The lenses are a frame, not a field.</strong> Research
                Core records no lens; the assignment is written out by evidence
                id in{" "}
                <span className="data">src/research/view/lenses.ts</span> and is
                auditable there. Where a record names a lens of its own, the two
                are compared in code: {agreement.agreed} of {agreement.stated}{" "}
                records that state a lens are filed under the same one
                {agreement.disagreements.length > 0 && (
                  <>
                    {" "}
                    &mdash; the exceptions being{" "}
                    {agreement.disagreements.map((d) => d.evidenceId).join(", ")}
                  </>
                )}
                . The remaining {records.length - agreement.stated} predate the
                research&rsquo;s own lettering.
              </p>
              <p>
                <strong>Nothing here is scored.</strong> No index, no weighting,
                no ranking, no composite. Counts are counts. Where two figures
                disagree they are shown disagreeing and left unreconciled,
                because reconciling them would be a research decision and none
                has been made.
              </p>
              {visible.withheld > 0 && (
                <p>
                  <strong>Records withheld.</strong> {visible.withheld} market
                  records are not shown anywhere in the public Atlas by owner
                  decision &mdash; each is excluded from the thesis, and in
                  some cases its only source is a restricted-distribution
                  publication. They remain in the research data and nothing on
                  this page is built on them. Every count here is a count of
                  what is shown.
                </p>
              )}
              <p>
                <strong>What this page leaves out</strong> is every
                figure&rsquo;s exact wording, the population each one counts,
                the method it was collected by, every limitation the research
                recorded, and which publishers share a survey. None of it is
                summarised away; it is in the Evidence Explorer at full length.
              </p>
            </div>
          </details>

          {/* ---- 01 Performance ------------------------------------ */}
          <LensPanel lens={performance} evidenceHref="/research/market#what-exists">
            {road && trail && (
              <div className="smallmult">
                <div className="smallmult__panel">
                  <p className="label smallmult__title">
                    Running / jogging, all participants
                  </p>
                  <SeriesChart
                    series={road}
                    annotations={[
                      { year: 2020, text: "peak" },
                      { year: 2022, text: "low", below: true },
                    ]}
                    caption="Thousands of U.S. participants age 6+, one reading a year."
                  />
                </div>
                <div className="smallmult__panel">
                  <p className="label smallmult__title">
                    Trail running, total and by frequency
                  </p>
                  <SeriesChart
                    series={trail}
                    caption="Thousands of U.S. participants age 6+. Solid total, dashed casual, dotted core."
                  />
                </div>
              </div>
            )}

            {checked > 0 && (
              <p className="corrob">
                <span className="label corrob__head">
                  {agreed === checked ? "Reading confirmed" : "Reading contested"}
                </span>
                Four of these six years exist only inside a transcribed string,
                placed by position. The Market-complete export broke 2021 and
                2022 out into records of their own, so the placement can be
                checked rather than trusted:{" "}
                <strong>
                  {agreed} of {checked}
                </strong>{" "}
                years where Core now holds a discrete figure match the value
                read out of the transcription
                {seriesDisagreements.length > 0 && (
                  <>
                    {" "}
                    &mdash; and {seriesDisagreements.length} do not:{" "}
                    {seriesDisagreements
                      .map(
                        (d) =>
                          `${d.year} transcribed ${d.transcribed}, recorded ${d.recorded} (${d.evidenceId})`,
                      )
                      .join("; ")}
                  </>
                )}
                .
              </p>
            )}

            {casual && core && (
              <div className="subviz">
                <p className="label subviz__title">
                  Where the 2022&ndash;23 recovery sat
                </p>
                <DeltaBars
                  unit="thousands of participants"
                  caption="Casual is 1&ndash;49 times a year, core is 50 or more. Each bar is the difference between two years stated in MKT-000072; both levels are printed in the row."
                  bars={[
                    {
                      evidenceId: "MKT-000072-casual",
                      label: `Casual  ${casual.from.toLocaleString("en-US")} → ${casual.to.toLocaleString("en-US")}`,
                      value: casual.delta,
                      printed: `${casual.delta > 0 ? "+" : ""}${casual.delta.toLocaleString("en-US")}`,
                      emphasis: true,
                    },
                    {
                      evidenceId: "MKT-000072-core",
                      label: `Core  ${core.from.toLocaleString("en-US")} → ${core.to.toLocaleString("en-US")}`,
                      value: core.delta,
                      printed: `${core.delta > 0 ? "+" : ""}${core.delta.toLocaleString("en-US")}`,
                    },
                  ]}
                />
              </div>
            )}

            <div className="unjoined">
              <p className="label unjoined__head">
                {shownUnjoined.length === 1
                  ? "One reading that does not extend these lines"
                  : `${shownUnjoined.length} readings that do not extend these lines`}
              </p>
              <p className="unjoined__intro">
                Each is about the same thing in 2024 or 2025. None is plotted
                above, and none is joined to the series, because each fails a
                different condition for being the next point in it.
              </p>
              <ul className="unjoined__list">
                {shownUnjoined.map((u) => {
                  const e = get(u.id);
                  if (!e) return null;
                  const hasNumber = e.value !== null && e.value !== undefined;
                  return (
                    <li key={u.id} className="unjoined__item" data-evidence={u.id}>
                      <p className="unjoined__value">
                        {hasNumber ? (
                          valueLabel(e)
                        ) : (
                          <span className="unjoined__wording">
                            &ldquo;{e.value_as_printed}&rdquo;
                            <span className="label unjoined__wording-flag">
                              the source&rsquo;s wording, not a measured value
                            </span>
                          </span>
                        )}
                      </p>
                      <p className="unjoined__what">
                        {e.metric_label}
                        <span className="data unjoined__meta">
                          {periodOf(e)} &middot; {u.id}
                        </span>
                      </p>
                      <p className="unjoined__why">{u.why}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </LensPanel>

          {/* ---- 02 Fashion, luxury, premium ----------------------- */}
          <LensPanel lens={category} evidenceHref="/research/market#what-was-read">
            {circana.length === 4 && (
              <DeltaBars
                unit="percent change in dollar sales on the year before"
                caption="U.S. footwear, 2025: one source, one measure, four categories. The two drawn solid are the comparison the finding rests on."
                bars={circana.map((e) => ({
                  evidenceId: e.evidence_id,
                  label: e.metric_label.replace(/ dollar sales change y\/y$/, ""),
                  value: e.value ?? 0,
                  printed: `${(e.value ?? 0) > 0 ? "+" : ""}${e.value}%`,
                  emphasis:
                    e.evidence_id === "MKT-000121" ||
                    e.evidence_id === "MKT-000123",
                }))}
              />
            )}

            {luxuryChart && (
              <div className="subviz">
                <p className="label subviz__title">
                  Personal luxury goods, market value
                </p>
                <SeriesChart
                  series={luxuryChart}
                  annotations={[{ year: 2023, text: "peak" }]}
                  caption="Billions of euro, global, Bain&ndash;Altagamma. A modelled market estimate, not a count."
                />
              </div>
            )}
          </LensPanel>

          {/* ---- 03 Consumer value and credibility ----------------- */}
          <LensPanel lens={credibility} evidenceHref="/research/market#what-was-read">
            {reliableChart && (
              <SeriesChart
                series={reliableChart}
                annotations={[
                  { year: 2020, text: "high" },
                  { year: 2024, text: "lowest of the four", below: true },
                ]}
                caption="Share of EU27 adults agreeing that most environmental claims are reliable. European Commission Consumer Conditions Survey, four waves."
              />
            )}

            {audit.length === 3 && (
              <div className="subviz">
                <p className="label subviz__title">
                  What the Commission found when it looked at the claims
                </p>
                <StatRow
                  caption="The first two are the Commission&rsquo;s 2020 audit of green claims; the third is what consumers said in 2024."
                  stats={audit.map((e) => ({
                    evidenceId: e.evidence_id,
                    value: bigFigure(e),
                    what: e.metric_label,
                    base: `${e.unit ?? "no unit stated"} · ${periodOf(e)}`,
                  }))}
                />
              </div>
            )}
          </LensPanel>

          {/* ---- 04 Retail and digital ----------------------------- */}
          <LensPanel lens={retail} evidenceHref="/research/market#what-was-read">
            <div className="smallmult smallmult--three">
              {onlineSeries.map((o) => (
                <div key={o.title} className="smallmult__panel">
                  <p className="label smallmult__title">{o.title}</p>
                  <SeriesChart
                    series={o.s!}
                    annotations={o.annotations}
                    caption={o.caption}
                  />
                </div>
              ))}
            </div>
            <p className="smallmult__note">
              Three charts, three vertical scales, no shared axis. Two measure a
              share of sales and the third a share of people, in three different
              places; drawing them on one axis would be a claim that they
              measure the same thing.
            </p>
          </LensPanel>

          {/* ---- Market context ------------------------------------ */}
          {context.length > 0 && (
            <section className="outside">
              <p className="label outside__head">Market context</p>
              <p className="outside__intro">
                Two figures that size the economy around the subject rather than
                answering any of the four questions. They are printed because
                the scale is worth knowing, and left out of the lenses because
                no lens asked for them. This is not a fifth lens: there is no
                question here, no finding and no status.
              </p>
              <ul className="outside__list">
                {context.map((e) => (
                  <li
                    key={e.evidence_id}
                    className="outside__item"
                    data-evidence={e.evidence_id}
                  >
                    <span className="outside__value">{valueLabel(e)}</span>
                    <span className="outside__label">{e.metric_label}</span>
                    <span className="data outside__meta">
                      {periodOf(e)} &middot; {e.geography_label} &middot;{" "}
                      {e.evidence_id}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {outside.length > 0 && (
            <section className="outside">
              <p className="label outside__head">
                {outside.length}{" "}
                {outside.length === 1 ? "figure is" : "figures are"} filed
                nowhere
              </p>
              <p className="outside__intro">
                Neither a lens nor market context claims{" "}
                {outside.length === 1 ? "it" : "them"}. That is a fact about the
                frame rather than about the{" "}
                {outside.length === 1 ? "record" : "records"}, and it is printed
                rather than quietly absorbed:{" "}
                {outside.map((e) => e.evidence_id).join(", ")}.
              </p>
            </section>
          )}

          {/* ---- The door ------------------------------------------ */}
          <section className="handoff">
            <p className="label handoff__head">Go deeper</p>
            <p className="handoff__text">
              The Evidence Explorer holds all {records.length} market records at
              full length: the exact wording of each figure, what population it
              counts, the method it was collected by, every limitation the
              research recorded, and which publishers stand behind which
              documents.
            </p>
            <p className="handoff__link">
              <a href="/research/market">
                Open the Evidence Explorer &mdash; {records.length} market
                records &rarr;
              </a>
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
