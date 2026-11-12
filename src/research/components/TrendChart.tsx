import { scaleLinear, scaleTime } from "d3-scale";
import { line as d3line } from "d3-shape";

import type { SeriesPointVM, TrendVM } from "@/research/view/types";
import { ResearchStatusBadge } from "@/research/components/ResearchStatusBadge";
import { ResearchSectionEmpty } from "@/research/components/ResearchEmpty";

/* ===========================================================================
   One series over time, with its gaps left as gaps.

   d3 is used for two things only — `scaleTime` / `scaleLinear` for positioning
   and `line` for the path string. Every mark, axis, label and colour below is
   this project's own. There is no d3 selection code, no d3 axis, and nothing
   that would pull a dashboard idiom in with it.

   Three rules the chart enforces rather than relies on the caller for.

   Fewer than two real values and it does not draw a line. Two observations
   cannot establish a direction, and a line between them asserts one; those
   cases render as a dot plot with the reason stated.

   A null value breaks the path. Interpolating across a gap invents the
   measurement that is missing, which is the one thing a research chart must
   never do.

   An estimated point is drawn hollow, so a modelled value never reads as an
   observed one at a glance.
   =========================================================================== */

const W = 720;
const H = 260;
const PAD = { top: 16, right: 18, bottom: 34, left: 56 };

function parse(t: string): Date {
  const [y, m, d] = t.split("-").map(Number);
  return new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1));
}

/** Split into runs of consecutive non-null points. Each run becomes its own
 *  path, which is what makes a gap render as a gap. */
function runs(points: SeriesPointVM[]): SeriesPointVM[][] {
  const out: SeriesPointVM[][] = [];
  let cur: SeriesPointVM[] = [];
  for (const p of points) {
    if (p.v === null) {
      if (cur.length) out.push(cur);
      cur = [];
    } else {
      cur.push(p);
    }
  }
  if (cur.length) out.push(cur);
  return out;
}

export function TrendChart({ trend }: { trend: TrendVM }) {
  const real = trend.points.filter((p) => p.v !== null);

  if (real.length === 0) {
    return (
      <figure className="research-chart">
        <TrendHead trend={trend} />
        <ResearchSectionEmpty
          title={trend.label}
          reason="No values recorded for this series."
        />
      </figure>
    );
  }

  /* The rule that matters most: under three real points, no line. Two points
     describe a difference, not a trend. */
  const drawLine = real.length >= 3;

  const xs = trend.points.map((p) => parse(p.t));
  const x = scaleTime()
    .domain([xs[0], xs[xs.length - 1]])
    .range([PAD.left, W - PAD.right]);

  const values = real.map((p) => p.v as number);
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const pad = hi === lo ? Math.abs(hi || 1) * 0.2 : (hi - lo) * 0.15;
  const y = scaleLinear()
    .domain([lo - pad, hi + pad])
    .nice()
    .range([H - PAD.bottom, PAD.top]);

  const path = d3line<SeriesPointVM>()
    .x((p) => x(parse(p.t)))
    .y((p) => y(p.v as number));

  const yTicks = y.ticks(4);
  const xTicks = x.ticks(Math.min(6, trend.points.length));

  return (
    <figure className="research-chart">
      <TrendHead trend={trend} />

      <svg
        className="research-chart__svg"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`${trend.label}, ${real.length} recorded values${drawLine ? "" : ", shown as points because there are too few for a trend line"}`}
      >
        {yTicks.map((t) => (
          <g key={`y-${t}`}>
            <line
              className="research-chart__grid"
              x1={PAD.left}
              x2={W - PAD.right}
              y1={y(t)}
              y2={y(t)}
            />
            <text className="research-chart__tick" x={PAD.left - 8} y={y(t)} textAnchor="end" dominantBaseline="middle">
              {t}
            </text>
          </g>
        ))}

        {xTicks.map((d) => (
          <text
            key={`x-${d.toISOString()}`}
            className="research-chart__tick"
            x={x(d)}
            y={H - PAD.bottom + 18}
            textAnchor="middle"
          >
            {d.getUTCFullYear()}
          </text>
        ))}

        <line
          className="research-chart__axis"
          x1={PAD.left}
          x2={W - PAD.right}
          y1={H - PAD.bottom}
          y2={H - PAD.bottom}
        />

        {drawLine &&
          runs(trend.points).map((run, i) =>
            run.length > 1 ? (
              <path key={`run-${i}`} className="research-chart__line" d={path(run) ?? undefined} />
            ) : null,
          )}

        {real.map((p) => (
          <circle
            key={p.t}
            className={`research-chart__dot${p.estimated ? " research-chart__dot--estimated" : ""}`}
            cx={x(parse(p.t))}
            cy={y(p.v as number)}
            r={p.estimated ? 4.5 : 3.5}
          >
            <title>
              {p.t}: {p.v} {trend.unit}
              {p.estimated ? " (estimated)" : ""}
            </title>
          </circle>
        ))}
      </svg>

      <figcaption className="research-chart__caption">
        {!drawLine && (
          <p className="research-chart__note">
            {real.length} recorded value{real.length === 1 ? "" : "s"} — shown as
            points. A line is not drawn below three, because two observations
            describe a difference rather than a trend.
          </p>
        )}
        {trend.points.some((p) => p.v === null) && (
          <p className="research-chart__note">
            Gaps in the line are missing values, not zeroes.
          </p>
        )}
        {trend.points.some((p) => p.estimated) && (
          <p className="research-chart__note">
            Hollow points are estimated rather than observed.
          </p>
        )}
        {trend.limitations.map((l) => (
          <p key={l} className="research-chart__note">
            {l}
          </p>
        ))}
        <p className="research-chart__trace">
          {trend.evidenceIds.length} evidence · {trend.sourceIds.length} source
          {trend.sourceIds.length === 1 ? "" : "s"}
          {trend.geography ? ` · ${trend.geography}` : ""}
        </p>
      </figcaption>
    </figure>
  );
}

function TrendHead({ trend }: { trend: TrendVM }) {
  return (
    <header className="research-chart__head">
      <div>
        <p className="label">{trend.label}</p>
        <p className="data research-chart__unit">{trend.unit}</p>
      </div>
      <ResearchStatusBadge status={trend.status} size="sm" />
    </header>
  );
}
