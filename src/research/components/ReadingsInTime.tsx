import type { ReadingRowVM } from "@/research/view/transform";

/* ===========================================================================
   Participation readings, positioned in time, with the breaks shown.

   This is the graphic that replaces a line chart, and the replacement is the
   argument. Readings of how many Americans take part in something exist across
   a handful of years. Drawn as a line they would say participation rose. They
   cannot say that: each row below counts a different population under a
   different definition, and where two readings share a definition the Research
   Core has recorded, in the data, that the two report editions are not merged
   into one series.

   So: one row per measure, marks at their years, and **no line anywhere**.
   There is no code path in this component that connects two marks. Where the
   Core cross-references another record as a different definition of the same
   thing, the row carries a break mark and the Core's own sentence saying why.

   The axis is shared across rows, so position still means when. That is the
   part worth keeping from a timeline; the connecting line is the part that
   would have lied.

   ---------------------------------------------------------------------------
   LABEL COLLISION, AND WHY IT IS NOT SOLVED BY SMALLER TYPE

   Once the axis stretched to fifteen years, 2024 and 2025 landed a few pixels
   apart and their values — "181.1M people" and "183.2M people" — printed on
   top of each other. Shrinking the text would have bought one more year of
   headroom and cost every reader legibility, which is the wrong trade in a
   document meant to be printed into a thesis.

   So the marks stay exactly where their years put them, and the LABELS move:
   each reading is assigned the first free lane, a lane being a row of vertical
   space in which no earlier label sits within `MIN_GAP_PCT` of this one. A
   label in a lower lane is tied to its mark by a leader line, so the reader
   can always see which number belongs to which year. The track grows to fit
   however many lanes a row needed; a row with no collision looks exactly as it
   did before.
   =========================================================================== */

/** Horizontal clearance a label needs, as a percentage of the track width.
 *  Sized for the longest value label the market data prints. */
const MIN_GAP_PCT = 9;

/** Vertical step between lanes, in rem. Must match `--lane-step` in the CSS. */
const LANE_STEP_REM = 3;

interface Placed<T> {
  reading: T;
  x: number;
  lane: number;
}

/** First-fit lane packing, left to right. Deterministic, so the server and the
 *  browser always agree. */
function placeLabels<T extends { year: number }>(
  readings: T[],
  at: (year: number) => number,
): { placed: Placed<T>[]; lanes: number } {
  const lastInLane: number[] = [];
  const placed = [...readings]
    .sort((a, b) => a.year - b.year)
    .map((reading) => {
      const x = at(reading.year);
      let lane = 0;
      while (
        lastInLane[lane] !== undefined &&
        x - lastInLane[lane] < MIN_GAP_PCT
      ) {
        lane += 1;
      }
      lastInLane[lane] = x;
      return { reading, x, lane };
    });
  return { placed, lanes: lastInLane.length - 1 };
}

export function ReadingsInTime({
  rows,
  years,
}: {
  rows: ReadingRowVM[];
  years: number[];
}) {
  if (rows.length === 0 || years.length === 0) return null;

  const from = years[0];
  const span = Math.max(years[years.length - 1] - from, 1);
  const at = (y: number) => ((y - from) / span) * 100;

  return (
    <figure className="readings">
      <div className="readings__axis" aria-hidden="true">
        {years.map((y) => (
          <span key={y} className="data readings__tick" style={{ left: `${at(y)}%` }}>
            {y}
          </span>
        ))}
      </div>

      <ol className="readings__rows">
        {rows.map((row) => {
          const { placed, lanes } = placeLabels(row.readings, at);
          return (
            <li key={row.key} className="readings__row">
              <p className="readings__label">
                {row.label}
                {row.relatedIds.length > 0 && (
                  <span className="readings__related">
                    the record names {row.relatedIds.join(", ")} as a different
                    definition of the same thing
                  </span>
                )}
              </p>

              <div
                className="readings__track"
                style={{ "--lanes": lanes } as React.CSSProperties}
              >
                <span className="readings__rule" aria-hidden="true" />
                {placed.map(({ reading: r, x, lane }) => (
                  <span
                    key={r.evidenceId}
                    className="readings__reading"
                    style={{ left: `${x}%`, "--lane": lane } as React.CSSProperties}
                    data-evidence={r.evidenceId}
                  >
                    <span className="readings__dot" aria-hidden="true" />
                    {lane > 0 && (
                      <span className="readings__leader" aria-hidden="true" />
                    )}
                    <span className="readings__labels">
                      <span className="readings__value">{r.valueLabel}</span>
                      <span className="data readings__meta">
                        {r.year} &middot; {r.evidenceId}
                      </span>
                    </span>
                  </span>
                ))}
              </div>

              {row.breakNote && (
                <p className="readings__break">
                  <span className="readings__break-mark" aria-hidden="true">
                    ╱╱
                  </span>
                  <span>
                    <span className="label">Not one series</span>
                    {row.breakNote}
                  </span>
                </p>
              )}
            </li>
          );
        })}
      </ol>
      <figcaption className="readings__key">
        Marks sit at the year each figure was read for. Where two years fall too
        close for their values to be printed side by side, the lower value is
        stepped down and joined to its mark by a hairline; the mark itself has
        not moved. Lane step {LANE_STEP_REM}rem.
      </figcaption>
    </figure>
  );
}
