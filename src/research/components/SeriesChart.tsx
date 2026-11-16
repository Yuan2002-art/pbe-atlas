import type { TranscribedSeries } from "@/research/view/series";

/* ===========================================================================
   One series, drawn small, labelled directly, annotated where the shape turns.

   The rules it keeps, and why each one is here:

   - **Labels live in gutters, so they cannot collide.** Each line's first and
     last values are written in a column beside the plot, sorted by height and
     spaced to a minimum gap. Two lines that end at nearly the same value get
     pushed apart in the gutter; the marks themselves stay exactly where the
     numbers put them. Nothing is solved by shrinking the type.
   - **Lines are told apart by stroke, not by hue.** Solid, dashed, dotted —
     the same reason the map is shape-coded. It survives a greyscale thesis
     printout and colour-vision deficiency.
   - **The vertical range is printed.** These axes do not start at zero,
     because a zero baseline turns a 5% fall across six years into a flat
     line. A non-zero baseline is the opposite lie if the reader cannot see
     it, so the range is written out as a number.
   - **Annotations name turning points; they do not explain them.** A note
     reads "2020 peak" or "step", never "because of the pandemic". The first
     is a description of the line, the second is a finding nobody has
     evidenced.
   - **A projection is drawn hollow, on a dashed approach.** The source called
     it a forecast and the mark says so without a legend.
   - **A restated year is drawn as a span.** Where two records give different
     values for one year, both are kept: the mark becomes a short vertical
     bar between them. Nothing is averaged and nothing is silently dropped.
   - **Only years the record states get a mark.** No interpolation, no
     smoothing, no trend line through the points.
   =========================================================================== */

const W = 560;
const H = 208;
const PLOT_L = 102;
const PLOT_R = 428;
const PLOT_T = 30;
const PLOT_B = 152;
const LABEL_GAP = 15;

const DASH = ["none", "7 4", "2 4"];

export interface SeriesAnnotation {
  year: number;
  /** Two or three words. A description of the line, not a cause. */
  text: string;
  /** Which line it belongs to, when the chart has more than one. */
  lineLabel?: string | null;
  below?: boolean;
}

interface GutterLabel {
  text: string;
  sub: string;
  y: number;
}

/** Push labels apart until none is closer than LABEL_GAP, keeping their order. */
function destack(labels: GutterLabel[]): GutterLabel[] {
  const sorted = [...labels].sort((a, b) => a.y - b.y);
  for (let i = 1; i < sorted.length; i += 1) {
    const gap = sorted[i].y - sorted[i - 1].y;
    if (gap < LABEL_GAP) sorted[i].y = sorted[i - 1].y + LABEL_GAP;
  }
  const overflow =
    sorted.length > 0 ? sorted[sorted.length - 1].y - (PLOT_B + 14) : 0;
  if (overflow > 0) for (const l of sorted) l.y -= overflow;
  return sorted;
}

function fmt(n: number): string {
  if (n >= 1000) return n.toLocaleString("en-US");
  return String(Math.round(n * 1000) / 1000);
}

export function SeriesChart({
  series,
  caption,
  annotations = [],
}: {
  series: TranscribedSeries;
  caption?: string;
  annotations?: SeriesAnnotation[];
}) {
  const all = series.lines.flatMap((l) =>
    l.points.flatMap((p) => (p.high !== null ? [p.value, p.high] : [p.value])),
  );
  if (all.length === 0) return null;

  const lo = Math.min(...all);
  const hi = Math.max(...all);
  const pad = (hi - lo) * 0.2 || hi * 0.05 || 1;
  const yMin = lo - pad;
  const yMax = hi + pad;

  const years = Array.from(
    new Set(series.lines.flatMap((l) => l.points.map((p) => p.year))),
  ).sort((a, b) => a - b);

  const x = (year: number) =>
    PLOT_L +
    ((year - series.firstYear) / Math.max(series.lastYear - series.firstYear, 1)) *
      (PLOT_R - PLOT_L);
  const y = (v: number) =>
    PLOT_B - ((v - yMin) / (yMax - yMin)) * (PLOT_B - PLOT_T);

  const startLabels = destack(
    series.lines.map((l) => ({
      text: fmt(l.points[0].value),
      sub: l.label ?? "",
      y: y(l.points[0].value),
    })),
  );
  const endLabels = destack(
    series.lines.map((l) => ({
      text: fmt(l.points[l.points.length - 1].value),
      sub: l.label ?? "",
      y: y(l.points[l.points.length - 1].value),
    })),
  );

  const unit = series.unit ?? "";
  const anyForecast = series.lines.some((l) => l.points.some((p) => p.forecast));
  const anySpan = series.lines.some((l) => l.points.some((p) => p.high !== null));

  const describe = series.lines
    .map(
      (l) =>
        `${l.label ? `${l.label}: ` : ""}${l.points
          .map((p) => `${p.year} ${fmt(p.value)}${p.forecast ? " (projection)" : ""}`)
          .join(", ")}`,
    )
    .join("; ");

  return (
    <figure className="series">
      <svg
        className="series__svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${series.metricLabel}, ${series.firstYear} to ${series.lastYear}, in ${unit}. ${describe}.`}
      >
        {years.map((yr) => (
          <line
            key={yr}
            x1={x(yr)}
            x2={x(yr)}
            y1={PLOT_T - 4}
            y2={PLOT_B + 4}
            className="series__grid"
          />
        ))}
        <line
          x1={PLOT_L}
          x2={PLOT_R}
          y1={PLOT_B + 4}
          y2={PLOT_B + 4}
          className="series__base"
        />

        {series.lines.map((line, i) => {
          /* Observed segments are solid; the approach to a projection is
             dashed, so the reader sees where observation stops. */
          const segments: { d: string; forecast: boolean }[] = [];
          for (let j = 1; j < line.points.length; j += 1) {
            const a = line.points[j - 1];
            const b = line.points[j];
            segments.push({
              d: `M${x(a.year)} ${y(a.value)} L${x(b.year)} ${y(b.value)}`,
              forecast: b.forecast,
            });
          }
          return (
            <g key={line.label ?? "only"}>
              {segments.map((s, j) => (
                <path
                  key={j}
                  d={s.d}
                  className={`series__line${s.forecast ? " series__line--forecast" : ""}`}
                  strokeDasharray={s.forecast ? "3 3" : DASH[i % DASH.length]}
                />
              ))}
              {line.points.map((p) => (
                <g key={p.year}>
                  {p.high !== null && (
                    <line
                      x1={x(p.year)}
                      x2={x(p.year)}
                      y1={y(p.value)}
                      y2={y(p.high)}
                      className="series__span"
                    />
                  )}
                  <circle
                    cx={x(p.year)}
                    cy={y(p.value)}
                    r={2.6}
                    className={`series__dot${p.forecast ? " series__dot--forecast" : ""}`}
                  />
                </g>
              ))}
            </g>
          );
        })}

        {annotations.map((a) => {
          const line =
            series.lines.find((l) => l.label === (a.lineLabel ?? null)) ??
            series.lines[0];
          const point = line.points.find((p) => p.year === a.year);
          if (!point) return null;
          const py = y(point.value);
          const ay = a.below ? py + 20 : py - 14;
          return (
            <g key={`${a.year}-${a.text}`} className="series__annot">
              <line
                x1={x(a.year)}
                x2={x(a.year)}
                y1={a.below ? py + 5 : py - 5}
                y2={a.below ? ay - 8 : ay + 4}
                className="series__annot-leader"
              />
              <text
                x={x(a.year)}
                y={ay}
                className="series__annot-text"
                textAnchor="middle"
              >
                {a.text}
              </text>
            </g>
          );
        })}

        {startLabels.map((l) => (
          <text
            key={`s-${l.sub}`}
            x={PLOT_L - 10}
            y={l.y + 3.5}
            className="series__label series__label--start"
          >
            {l.sub && <tspan className="series__label-sub">{l.sub} </tspan>}
            {l.text}
          </text>
        ))}
        {endLabels.map((l) => (
          <text key={`e-${l.sub}`} x={PLOT_R + 10} y={l.y + 3.5} className="series__label">
            {l.text}
            {l.sub && <tspan className="series__label-sub"> {l.sub}</tspan>}
          </text>
        ))}

        <text x={PLOT_L} y={H - 10} className="series__year series__year--start">
          {series.firstYear}
        </text>
        <text x={PLOT_R} y={H - 10} className="series__year series__year--end">
          {series.lastYear}
        </text>
      </svg>

      <figcaption className="series__caption">
        {caption && <span className="series__caption-lead">{caption} </span>}
        <span className="series__range">
          Vertical range {fmt(lo)}&ndash;{fmt(hi)} {unit}; the axis does not start
          at zero.
        </span>
        {anyForecast && (
          <span className="series__range">
            {" "}
            A hollow mark on a dashed approach is a figure the source calls a
            projection.
          </span>
        )}
        {anySpan && (
          <span className="series__range">
            {" "}
            A short vertical bar is a year two records give different values
            for; both are kept.
          </span>
        )}
        {series.transcription && (
          <span className="series__trace">
            Read from <span className="data">{series.evidenceId}</span>, which
            transcribes the figures as: &ldquo;{series.transcription}&rdquo;
          </span>
        )}
      </figcaption>
    </figure>
  );
}
