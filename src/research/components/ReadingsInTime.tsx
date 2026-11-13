import type { ReadingRowVM } from "@/research/view/transform";

/* ===========================================================================
   Participation readings, positioned in time, with the breaks shown.

   This is the graphic that replaces a line chart, and the replacement is the
   argument. Six readings of how many Americans take part in something exist
   across three years. Drawn as a line they would say participation rose.
   They cannot say that: each row below counts a different population under a
   different definition, and where two readings share a definition the
   Research Core has recorded, in the data, that the two report editions are
   not merged into one series.

   So: one row per measure, marks at their years, and **no line anywhere**.
   There is no code path in this component that connects two marks. Where the
   Core cross-references another record as a different definition of the same
   thing, the row carries a break mark and the Core's own sentence saying why.

   The axis is shared across rows, so position still means when. That is the
   part worth keeping from a timeline; the connecting line is the part that
   would have lied.
   =========================================================================== */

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
        {rows.map((row) => (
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

            <div className="readings__track">
              <span className="readings__rule" aria-hidden="true" />
              {row.readings.map((r) => (
                <span
                  key={r.evidenceId}
                  className="readings__reading"
                  style={{ left: `${at(r.year)}%` }}
                  data-evidence={r.evidenceId}
                >
                  <span className="readings__dot" aria-hidden="true" />
                  <span className="readings__value">{r.valueLabel}</span>
                  <span className="data readings__meta">
                    {r.year} · {r.evidenceId}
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
        ))}
      </ol>
    </figure>
  );
}
