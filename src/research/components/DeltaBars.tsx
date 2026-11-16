/* ===========================================================================
   Year-on-year changes, from a common zero.

   One source, one year, one unit, four categories: the only arrangement in
   which setting figures side by side is an observation rather than an
   argument. The zero line is drawn because the sign is the whole point — a
   category that fell has to look different from one that grew by a little,
   and a bar chart without a visible zero cannot do that.

   Highlighting is by weight, not hue: the row the finding turns on is drawn
   solid and the rest in outline, so the emphasis survives greyscale. The
   caption says which row is highlighted and why, because an emphasis a reader
   cannot account for reads as decoration.
   =========================================================================== */

export interface DeltaBar {
  evidenceId: string;
  label: string;
  value: number;
  printed: string;
  /** Drawn solid rather than outlined. */
  emphasis?: boolean;
}

export function DeltaBars({
  bars,
  unit,
  caption,
}: {
  bars: DeltaBar[];
  unit: string;
  caption: string;
}) {
  const extent = Math.max(...bars.map((b) => Math.abs(b.value)), 1);
  /* Zero sits proportionally, so a set with no negative value does not get a
     half-empty chart and a set with one does not hide it. */
  const neg = Math.min(...bars.map((b) => b.value), 0);
  const pos = Math.max(...bars.map((b) => b.value), 0);
  const span = pos - neg || 1;
  const zeroPct = ((0 - neg) / span) * 100;

  return (
    <figure className="deltas">
      <ol className="deltas__rows">
        {bars.map((b) => {
          const from = Math.min(b.value, 0);
          const to = Math.max(b.value, 0);
          const left = ((from - neg) / span) * 100;
          const width = ((to - from) / span) * 100;
          return (
            <li key={b.evidenceId} className="deltas__row" data-evidence={b.evidenceId}>
              <p className="deltas__label">{b.label}</p>
              <div className="deltas__track">
                <span
                  className="deltas__zero"
                  style={{ left: `${zeroPct}%` }}
                  aria-hidden="true"
                />
                <span
                  className={`deltas__bar${b.emphasis ? " deltas__bar--on" : ""}${
                    b.value < 0 ? " deltas__bar--down" : ""
                  }`}
                  style={{ left: `${left}%`, width: `${Math.max(width, 0.6)}%` }}
                  aria-hidden="true"
                />
              </div>
              <p
                className={`data deltas__value${b.value < 0 ? " deltas__value--down" : ""}`}
              >
                {b.printed}
              </p>
            </li>
          );
        })}
      </ol>
      <figcaption className="deltas__caption">
        {caption} In {unit}; the vertical rule is zero, and the bars reach{" "}
        {extent} at most.
      </figcaption>
    </figure>
  );
}
