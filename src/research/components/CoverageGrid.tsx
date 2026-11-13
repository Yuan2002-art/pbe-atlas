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

function Mark({ mark }: { mark: CoverageMarkVM }) {
  const title = `${mark.evidenceId} · ${mark.label} · ${mark.valueLabel} · ${mark.periodLabel} · ${mark.geoLabel}`;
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
                      cell.marks.map((m) => <Mark key={m.evidenceId} mark={m} />)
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
          Global
        </span>
        <span className="coverage__key-item">
          <span className="coverage__none" aria-hidden="true" />
          no reading
        </span>
        {coverage.emptyYears.length > 0 && (
          <span className="coverage__key-note">
            {coverage.emptyYears.join(" and ")} {coverage.emptyYears.length === 1 ? "has" : "have"}{" "}
            no market evidence at all.
          </span>
        )}
      </figcaption>
    </figure>
  );
}
