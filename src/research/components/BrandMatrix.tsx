import type { BrandRowVM, BrandUnitVM } from "@/research/reading/types";

/* ===========================================================================
   Nine brands against five working lenses.

   NO SCORES. NOT EVEN SECRETLY.

   The obvious build is a heat grid — high / medium / low per cell — and it
   would be a lie told in a convenient shape. The research assessed these
   qualitatively and said so; turning "Paris: R&D innovation wall and 2D foot
   scanning" into a 3 would throw away the only thing that makes the cell
   usable and would invite a reader to add up a row. So every cell is the
   research's own sentence, and the table is wide because the findings are
   sentences.

   **"No evidence in dataset" is printed, not left blank.** A blank cell reads
   as an oversight; the phrase reads as what it is — the coded records do not
   state it, which is not the same as the brand not doing it. It is set in the
   absence style the Atlas uses everywhere else.

   COVERAGE IS SHOWN, AND IT IS NOT THE ASSESSMENT

   Each brand carries its experience-unit count in a separate column, visually
   quiet, with company-level units counted apart because filings wording is
   not an experience. It is there because one brand contributes a quarter of
   the dataset and a reader should see that. It is NOT a score: a brand with
   fourteen units is better documented, not better positioned, and the caption
   says so.

   This table is also the reason the Atlas stopped reading brand standing out
   of local record counts. The experience-unit view here is the approved one;
   where the Core snapshot installed locally cannot reproduce it, that is a
   data-shape problem for the Atlas, not a finding about the brand.
   =========================================================================== */

const ABSENT = /^no evidence in dataset/i;

function Cell({ text }: { text: string }) {
  return (
    <td className={`bmatrix__cell${ABSENT.test(text) ? " bmatrix__cell--absent" : ""}`}>
      {text}
    </td>
  );
}

export function BrandMatrix({
  brands,
  unitsByBrand,
  unresolvedIds = new Set<string>(),
}: {
  brands: BrandRowVM[];
  unitsByBrand: Map<string, BrandUnitVM[]>;
  unresolvedIds?: Set<string>;
}) {
  if (brands.length === 0) return null;
  const mostUnits = Math.max(...brands.map((b) => b.experienceUnits), 1);

  return (
    <div className="bmatrix">
      <div className="bmatrix__scroll quiet-scroll">
        <table className="bmatrix__table">
          <caption className="sr-only">
            Qualitative assessment of each brand across the five working
            lenses, with experience-unit coverage shown separately.
          </caption>
          <thead>
            <tr>
              <th scope="col">Brand</th>
              <th scope="col">Proof</th>
              <th scope="col">Participation</th>
              <th scope="col">Culture</th>
              <th scope="col">Format</th>
              <th scope="col">Measurement</th>
            </tr>
          </thead>
          <tbody>
            {brands.map((b) => (
              <tr key={b.brand}>
                <th scope="row" className="bmatrix__brand">
                  <span className="bmatrix__name">{b.brand}</span>
                  <span className="bmatrix__coverage">
                    <span className="bmatrix__cov-track" aria-hidden="true">
                      <span
                        className="bmatrix__cov-bar"
                        style={{ width: `${(b.experienceUnits / mostUnits) * 100}%` }}
                      />
                    </span>
                    <span className="data bmatrix__cov-n">
                      {b.experienceUnits} exp.
                      {b.companyUnits > 0 && ` + ${b.companyUnits} co.`}
                    </span>
                  </span>
                </th>
                <Cell text={b.proof} />
                <Cell text={b.participation} />
                <Cell text={b.culture} />
                <Cell text={b.format} />
                <Cell text={b.measurement} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="bmatrix__caption">
        Qualitative assessment only; no numeric scores, and nothing in a row
        adds up. The bar beside each brand is <em>coverage</em> &mdash; how many
        experience units the dataset holds for it, with company-level filings
        wording counted separately &mdash; and coverage is not standing: a brand
        with more units is better documented, not better positioned.{" "}
        &ldquo;No evidence in dataset&rdquo; means the coded records do not state
        it, not that the brand does not do it.
      </p>

      <details className="bmatrix__units">
        <summary className="bmatrix__units-summary">
          <span className="label">Experience units behind each brand</span>
          <span className="bmatrix__units-hint">
            unit coding, clusters and the records under each
          </span>
        </summary>
        <div className="bmatrix__units-body">
          {brands.map((b) => {
            const units = unitsByBrand.get(b.brand) ?? [];
            if (units.length === 0) return null;
            return (
              <section key={b.brand} className="bunits">
                <p className="label bunits__head">{b.brand}</p>
                <ul className="bunits__list">
                  {units.map((u) => (
                    <li key={u.code} className="bunits__item">
                      <p className="bunits__top">
                        <span className="data bunits__code">{u.code}</span>
                        <span className="bunits__label">{u.label}</span>
                        <span
                          className={`data bunits__cluster${
                            /company-level/i.test(u.cluster) ? " bunits__cluster--co" : ""
                          }`}
                        >
                          {u.cluster}
                        </span>
                      </p>
                      <p className="bunits__lenses">
                        <span>
                          <span className="label">proof</span> {u.proof}
                        </span>
                        <span>
                          <span className="label">participation</span> {u.participation}
                        </span>
                        <span>
                          <span className="label">culture</span> {u.culture}
                        </span>
                        <span>
                          <span className="label">reaches</span> {u.steps}
                        </span>
                      </p>
                      {u.evidenceIds.length > 0 && (
                        <p className="bunits__ids">
                          {u.evidenceIds.map((id) => (
                            <span
                              key={id}
                              className={`data bunits__id${
                                unresolvedIds.has(id) ? " bunits__id--unresolved" : ""
                              }`}
                              title={
                                unresolvedIds.has(id)
                                  ? "Cited by the research; not present in the Core snapshot installed here"
                                  : undefined
                              }
                            >
                              {id}
                            </span>
                          ))}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </details>
    </div>
  );
}
