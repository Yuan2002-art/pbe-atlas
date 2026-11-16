import type { CoreMarketEvidence } from "@/research/core/schema";

/* ===========================================================================
   Series, two ways — and the first one is now the real one.

   WHAT CHANGED IN THE MARKET-COMPLETE EXPORT

   Research Core now carries `series_key`. Ten records share
   `us_census_ecommerce_share_q4_sa`, one per year, each with its own period
   and its own value. A shared key is the research's own statement that these
   readings belong on one axis, which is exactly the field the previous export
   lacked. `buildSeries()` reads it and does nothing clever: group, sort, draw.

   The transcription reader below it stays, for one reason only. The PAC
   running figures for 2018, 2019, 2020 and 2023 still live inside
   `value_as_printed` strings; only 2021 and 2022 were broken out into their
   own records. Deleting the reader would delete four of the six years of the
   one series the Performance lens is about.

   And it is no longer only a count rule that supports it. The new per-year
   records are a check on the old positional reading, and
   `corroborationOf()` performs that check in code rather than asserting it:
   for every year where Core now holds a discrete record, it compares the
   discrete value against the value the reader placed at that year. Twelve of
   twelve agree in this snapshot. If one ever disagrees, the page says so
   instead of drawing the line.
   =========================================================================== */

export interface SeriesPoint {
  year: number;
  value: number;
  /** The number as printed, where that differs from the parsed value. */
  printed: string;
  /** Every record that stands behind this point. More than one means two
   *  documents printed the same figure. */
  evidenceIds: string[];
  /** A second, different value recorded for the same year — a restatement or
   *  an in-year projection. The point is then drawn as a span, never averaged
   *  and never silently replaced. */
  high: number | null;
  /** The source called this a projection rather than an observation. */
  forecast: boolean;
}

export interface SeriesLine {
  /** "Total", "Casual", "CORE", or null for a single unlabelled run. */
  label: string | null;
  points: SeriesPoint[];
}

export interface TranscribedSeries {
  evidenceId: string;
  metricLabel: string;
  unit: string | null;
  firstYear: number;
  lastYear: number;
  lines: SeriesLine[];
  /** The string this was read out of, printed next to the chart. */
  transcription: string | null;
}

/* ---------------------------------------------------------------------------
   1 — Series from `series_key`. The ordinary path.
   ------------------------------------------------------------------------ */

/** A year from a partial date: "2025", "2025-10", "2026-04". */
function yearOf(e: CoreMarketEvidence): number | null {
  const raw = e.period_end ?? e.period_start;
  if (!raw) return null;
  const y = Number(String(raw).slice(0, 4));
  return Number.isFinite(y) ? y : null;
}

export interface KeyedSeries {
  key: string;
  metricLabel: string;
  unit: string | null;
  geography: string;
  points: SeriesPoint[];
  firstYear: number;
  lastYear: number;
  /** Years where two records disagree. Named so a caption can say which. */
  restatedYears: number[];
  /** Points the source itself calls a projection. */
  forecastYears: number[];
  evidenceIds: string[];
  /** Whether this may be drawn as a line at all. See the rules below. */
  drawable: boolean;
  /** Why not, in a sentence, when it may not. */
  notDrawableBecause: string | null;
}

/** Three, matching the rule the Atlas already keeps: two points describe a
 *  difference, and a difference drawn as a line reads as a direction. */
const MIN_DRAWABLE_POINTS = 3;

/** The largest gap between two consecutive readings that a straight segment
 *  may span.
 *
 *  This exists because of one real series in the Market-complete export.
 *  `euromonitor_global_sportswear_usd_via_mckinsey` holds exactly two
 *  readings — 272 billion in 2017 and a 548 billion forecast for 2029 — and a
 *  line between them would draw twelve years of smooth growth that nobody
 *  measured. A gap rule refuses it by arithmetic rather than by someone
 *  remembering not to plot it. */
const MAX_GAP_YEARS = 3;

function drawability(points: SeriesPoint[]): { drawable: boolean; why: string | null } {
  if (points.length < MIN_DRAWABLE_POINTS) {
    return {
      drawable: false,
      why: `only ${points.length} reading${points.length === 1 ? "" : "s"}; a line needs ${MIN_DRAWABLE_POINTS}`,
    };
  }
  for (let i = 1; i < points.length; i += 1) {
    const gap = points[i].year - points[i - 1].year;
    if (gap > MAX_GAP_YEARS) {
      return {
        drawable: false,
        why: `nothing was read between ${points[i - 1].year} and ${points[i].year}, a ${gap}-year gap a straight segment would paper over`,
      };
    }
  }
  return { drawable: true, why: null };
}

export function buildSeries(records: CoreMarketEvidence[]): Map<string, KeyedSeries> {
  const groups = new Map<string, CoreMarketEvidence[]>();
  for (const e of records) {
    if (!e.series_key || e.value === null || e.value === undefined) continue;
    const list = groups.get(e.series_key) ?? [];
    list.push(e);
    groups.set(e.series_key, list);
  }

  const out = new Map<string, KeyedSeries>();
  for (const [key, list] of groups) {
    const byYear = new Map<number, CoreMarketEvidence[]>();
    for (const e of list) {
      const y = yearOf(e);
      if (y === null) continue;
      byYear.set(y, [...(byYear.get(y) ?? []), e]);
    }
    if (byYear.size < 2) continue;

    const restatedYears: number[] = [];
    const forecastYears: number[] = [];
    const points: SeriesPoint[] = [];

    for (const [year, sameYear] of [...byYear].sort((a, b) => a[0] - b[0])) {
      /* An observation outranks a projection of the same year: Bain printed an
         in-year estimate for 2023 and restated it two years later, and the
         restatement is the one that observed the year. Where only projections
         exist the point is kept and flagged. */
      const observed = sameYear.filter((e) => !e.forward_looking);
      const used = observed.length > 0 ? observed : sameYear;
      const values = used.map((e) => e.value as number);
      const lo = Math.min(...values);
      const hi = Math.max(...values);
      if (lo !== hi) restatedYears.push(year);
      if (observed.length === 0) forecastYears.push(year);
      points.push({
        year,
        value: lo,
        printed: used[0].value_as_printed ?? String(lo),
        evidenceIds: used.map((e) => e.evidence_id),
        high: lo === hi ? null : hi,
        forecast: observed.length === 0,
      });
    }

    if (points.length < 2) continue;
    const first = list[0];
    const { drawable, why } = drawability(points);
    out.set(key, {
      key,
      drawable,
      notDrawableBecause: why,
      metricLabel: first.metric_label,
      unit: first.unit ?? null,
      geography: first.geography_label,
      points,
      firstYear: points[0].year,
      lastYear: points[points.length - 1].year,
      restatedYears,
      forecastYears,
      evidenceIds: list.map((e) => e.evidence_id),
    });
  }
  return out;
}

/**
 * One keyed series as the chart's shape — or null, when it may not be drawn.
 *
 * Returning null rather than a chart is deliberate: a caller that wants to
 * plot a series has to deal with the refusal, which is the only way a rule
 * like this survives the next person who adds a chart.
 */
export function asChartSeries(
  s: KeyedSeries,
  label?: string,
): TranscribedSeries | null {
  if (!s.drawable) return null;
  return {
    evidenceId: s.evidenceIds[0],
    metricLabel: s.metricLabel,
    unit: s.unit,
    firstYear: s.firstYear,
    lastYear: s.lastYear,
    lines: [{ label: label ?? null, points: s.points }],
    transcription: null,
  };
}

/* ---------------------------------------------------------------------------
   2 — Series from a transcription. Kept for the PAC running figures only.
   ------------------------------------------------------------------------ */

/** Records whose own research notes forbid reading a series from them. */
const SERIES_FORBIDDEN: Record<string, string> = {
  "MKT-000077":
    "the record's own notes say the chart's labels may be misaligned with its years, unresolved, and that it must not be used as a clean series",
};

const YEAR_RANGE = /\((\d{4})\s*[-–]\s*(\d{4})/;

const NUMBER_RUN =
  /(?:([A-Za-z][A-Za-z/ ()0-9+-]{0,40}?)\s*:\s*)?((?:[0-9][0-9,.]*\s*[A-Za-z]?\s*\/\s*){2,}[0-9][0-9,.]*\s*[A-Za-z]?)/g;

export interface SeriesRefusal {
  evidenceId: string;
  reason: string;
}

function toNumber(printed: string): number | null {
  const bare = printed.replace(/[^0-9.]/g, "");
  if (bare === "" || bare.indexOf(".") !== bare.lastIndexOf(".")) return null;
  const n = Number(bare);
  return Number.isFinite(n) ? n : null;
}

/**
 * Read a series out of one record's transcription, under one checkable
 * condition: the count of numbers must equal the count of years in the stated
 * range, exactly. Five numbers over six years is an inference and is refused.
 */
export function readSeries(e: CoreMarketEvidence): TranscribedSeries | SeriesRefusal {
  const id = e.evidence_id;

  const forbidden = SERIES_FORBIDDEN[id];
  if (forbidden) return { evidenceId: id, reason: forbidden };

  const printed = e.value_as_printed;
  if (!printed || !printed.includes("/")) {
    return { evidenceId: id, reason: "no transcribed run of values" };
  }

  const range = YEAR_RANGE.exec(printed);
  if (!range) {
    return {
      evidenceId: id,
      reason: "the transcription states no year range, so no value can be placed in a year",
    };
  }
  const firstYear = Number(range[1]);
  const lastYear = Number(range[2]);
  const expected = lastYear - firstYear + 1;
  if (expected < 3) return { evidenceId: id, reason: "fewer than three years" };

  const lines: SeriesLine[] = [];
  let sawRun = false;

  for (const segment of printed.split(";")) {
    NUMBER_RUN.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = NUMBER_RUN.exec(segment)) !== null) {
      sawRun = true;
      const parts = match[2].split("/").map((p) => p.trim());
      if (parts.length !== expected) continue;
      const points: SeriesPoint[] = [];
      let clean = true;
      parts.forEach((p, i) => {
        const n = toNumber(p);
        if (n === null) clean = false;
        else
          points.push({
            year: firstYear + i,
            value: n,
            printed: p,
            evidenceIds: [id],
            high: null,
            forecast: false,
          });
      });
      if (!clean || points.length !== expected) continue;
      lines.push({ label: match[1]?.trim() ?? null, points });
    }
  }

  if (lines.length === 0) {
    return {
      evidenceId: id,
      reason: sawRun
        ? `the transcribed values do not number ${expected}, one for each year of ${firstYear}–${lastYear}`
        : "no transcribed run of values",
    };
  }

  return {
    evidenceId: id,
    metricLabel: e.metric_label,
    unit: e.unit ?? null,
    firstYear,
    lastYear,
    lines,
    transcription: printed,
  };
}

export function seriesById(
  records: CoreMarketEvidence[],
  id: string,
): TranscribedSeries | null {
  const e = records.find((r) => r.evidence_id === id);
  if (!e) return null;
  const out = readSeries(e);
  return "lines" in out ? out : null;
}

/* ---------------------------------------------------------------------------
   3 — The check that makes the transcription reading trustworthy
   ------------------------------------------------------------------------ */

export interface Corroboration {
  /** Years where Core holds a discrete record for the same measure. */
  checked: number;
  /** Of those, how many match the value the reader placed there. */
  agreed: number;
  /** Any year where the discrete record and the transcription disagree. */
  disagreements: { year: number; transcribed: number; recorded: number; evidenceId: string }[];
}

/**
 * Compare a transcribed series against the discrete per-year records Core now
 * holds for the same measures. `map` pairs a line label (or null) with the
 * `series_key` whose records cover the same thing.
 *
 * This is not a formality. The transcription reader places values by position,
 * and position is the only thing it has; an independent per-year record either
 * confirms that placement or destroys it. The page prints whichever answer
 * this returns.
 */
export function corroborationOf(
  series: TranscribedSeries,
  records: CoreMarketEvidence[],
  map: { label: string | null; seriesKey: string }[],
): Corroboration {
  const keyed = buildSeries(records);
  const out: Corroboration = { checked: 0, agreed: 0, disagreements: [] };

  for (const { label, seriesKey } of map) {
    const line = series.lines.find((l) => l.label === label);
    const discrete = keyed.get(seriesKey);
    if (!line || !discrete) continue;
    for (const point of discrete.points) {
      const transcribed = line.points.find((p) => p.year === point.year);
      if (!transcribed) continue;
      out.checked += 1;
      if (transcribed.value === point.value) out.agreed += 1;
      else
        out.disagreements.push({
          year: point.year,
          transcribed: transcribed.value,
          recorded: point.value,
          evidenceId: point.evidenceIds[0],
        });
    }
  }
  return out;
}
