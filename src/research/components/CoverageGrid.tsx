import type { CoverageVM, CoverageMarkVM } from "@/research/view/transform";

/* ===========================================================================
   What exists, and what does not.

   A matrix of measure families against years. The thing it is actually for is
   the empty cells: this dataset has nothing at all in 2021 or 2022, one
   reading in 2023, and four in 2025, and that shape is the most useful single
   fact about it. A trend chart would have hidden it behind a line.

   Two rules it keeps, both of them the Atlas's own:

   - **An absence gets a mark.** Blank space reads as "not applicable"; a dot
     reads as "nothing here". The dots are the figure, not the ground.
   - **Shape, not colour.** A filled square is a United States reading, a
     hollow ring a global one, matching the map's shape-coded pins. It
     survives a black-and-white thesis printout and colour-vision deficiency,
     and nothing on this grid is encoded in hue alone.

   Not a heatmap: density would imply a measurement where there is only a
   count of how many times someone opened a PDF.
   =========================================================================== */

function describe(mark: CoverageMarkVM): string {
  return [
    mark.evidenceId,
    mark.label,
    mark.valueLabel,
    mark.periodLabel ?? "no period stated",
    mark.geoLabel,
    mark.spanFrom !== null ? `looks back to ${mark.spanFrom}` : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

function Mark({ mark }: { mark: CoverageMarkVM }) {
  const title = describe(mark);
  return (
    <span
      className={`coverage__mark coverage__mark--${mark.geo}`}
      title={title}
      data-evidence={mark.evidenceId}
    >
      <span className="sr-only">{title}</span>
    </span>
  );
}

export function CoverageGrid({ coverage }: { coverage: CoverageVM }) {
  if (coverage.rows.length === 0) return null;

  return (
    <figure className="coverage">
      <div className="coverage__scroll quiet-scroll">
        <table className="coverage__table">
          <caption className="sr-only">
            Market evidence by measure family and year. Each mark is one
            evidence record; an empty cell means no reading exists for that
            family in that year.
          </caption>
          <thead>
            <tr>
              <th scope="col" className="coverage__corner">
                <span className="sr-only">Measure family</span>
              </th>
              {coverage.years.map((y) => (
                <th key={y} scope="col" className="data coverage__year">
                  {y}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {coverage.rows.map((row) => (
              <tr key={row.family}>
                <th scope="row" className="coverage__row-head">
                  {row.label}
                  <span className="data coverage__count">{row.total}</span>
                </th>
                {row.cells.map((cell) => (
                  <td
                    key={cell.year}
                    className={`coverage__cell${cell.marks.length === 0 ? " coverage__cell--empty" : ""}`}
                  >
                    {cell.marks.length === 0 ? (
                      <span className="coverage__none" aria-hidden="true" />
                    ) : (
                      cell.marks.map((m) => (
                        <span key={m.evidenceId} className="coverage__stack">
                          {/* A record that transcribes earlier years draws a
                              tail back to the first of them. The tail is how
                              far the SOURCE looked, not years the research
                              read — which is why a tail passing through an
                              empty year never fills it. */}
                          {m.spanFrom !== null && m.spanTo !== null && (
                            <span
                              className="coverage__span"
                              style={{
                                width: `${(m.spanTo - m.spanFrom) * 100}%`,
                              }}
                              aria-hidden="true"
                            />
                          )}
                          <Mark mark={m} />
                        </span>
                      ))
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <figcaption className="coverage__key">
        <span className="coverage__key-item">
          <span className="coverage__mark coverage__mark--us" aria-hidden="true" />
          United States
        </span>
        <span className="coverage__key-item">
          <span className="coverage__mark coverage__mark--global" aria-hidden="true" />
          Global or multi-country
        </span>
        <span className="coverage__key-item">
          <span className="coverage__span coverage__span--key" aria-hidden="true" />
          earlier years transcribed in the same record
        </span>
        <span className="coverage__key-item">
          <span className="coverage__none" aria-hidden="true" />
          no reading
        </span>
        {coverage.emptyYears.length > 0 && (
          <span className="coverage__key-note">
            {coverage.emptyYears.length} of the {coverage.years.length} years
            carry no reading at all
            {coverage.emptyYears.length <= 6
              ? ` (${coverage.emptyYears.join(", ")})`
              : ""}
            .
          </span>
        )}
      </figcaption>

      {coverage.offAxis.length > 0 && (
        <div className="coverage__off">
          <p className="label">Not on the axis</p>
          <ul className="coverage__off-list">
            {coverage.offAxis.map((m) => (
              <li key={m.evidenceId} data-evidence={m.evidenceId}>
                <span className="data">{m.evidenceId}</span> {m.label} —{" "}
                {m.forwardLooking
                  ? "an expectation of what people will do, not an observation of what they did"
                  : "no period stated"}
                . Listed here rather than placed on a year it cannot be put in.
              </li>
            ))}
          </ul>
        </div>
      )}
    </figure>
  );
}
