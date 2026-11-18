import { publicClusterName } from "@/research/reading/public-copy";
import type { ClusterVM } from "@/research/reading/types";

/* ===========================================================================
   The configurations, compared.

   Drawn as one table rather than seven cards because the whole point is to
   read them against each other: the widest configuration has no technical
   proof in it at all, and the one where proof concentrates is half its size.
   Seven equal cards would say they are seven equal things.

   WHAT THE EDITORIAL PASS CHANGED

   - **Public names lead.** K1–K7 are the research's coding labels. They are
     how the package cross-references itself and they mean nothing to a
     reader, so "Recurring Community" is the name on the page and the code
     moves into the detail row with the rest of the apparatus.
   - **"Brand groups" became "brands represented".** The grouping rule exists
     so two publications from one parent company are not read as two
     independent sources; that is a methodology point, not a column header,
     and it now lives in the provenance drawer.
   - **"Units" became "experiences"**, explained once above the table.

   WHAT IT IS STILL CAREFUL NOT TO SAY

   - Not a market taxonomy. Every row carries the label, and the caption says
     the dataset was assembled case by case rather than sampled.
   - The reading is separated from the description: the definition column is
     what the records state, the reading column is interpretation, and it sits
     behind a dashed rule with its own standing tag.
   - The excluding-the-densest-brand column stays. One brand contributes a
     quarter of the dataset, the research checks every configuration with it
     removed, and dropping that column would hide the check.
   =========================================================================== */

export function ClusterTable({ clusters }: { clusters: ClusterVM[] }) {
  if (clusters.length === 0) return null;
  const mostUnits = Math.max(...clusters.map((c) => c.units), 1);
  const totalUnits = clusters.reduce((n, c) => n + c.units, 0);

  return (
    <figure className="clusters">
      <div className="clusters__scroll quiet-scroll">
        <table className="clusters__table">
          <caption className="sr-only">
            Each configuration the dataset falls into, with how many documented
            experiences and how many brands sit in it, and the strategic
            reading of each.
          </caption>
          <thead>
            <tr>
              <th scope="col">Configuration</th>
              <th scope="col">What the records describe</th>
              <th scope="col" className="clusters__num">
                Experiences
              </th>
              <th scope="col" className="clusters__num">
                Brands
              </th>
              <th scope="col" className="clusters__num">
                Excl. densest brand
              </th>
              <th scope="col">
                Strategic reading
                <span className="clusters__tag">Interpretation</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {clusters.map((c) => (
              <tr key={c.id}>
                <th scope="row" className="clusters__head">
                  <span className="clusters__name">
                    {publicClusterName(c.id, c.name)}
                  </span>
                  <span className="clusters__kind label">
                    dataset-derived configuration
                  </span>
                </th>
                <td className="clusters__def">{c.definition}</td>
                <td className="clusters__num">
                  <span className="clusters__bar-wrap">
                    <span
                      className="clusters__bar"
                      style={{ width: `${(c.units / mostUnits) * 100}%` }}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="data clusters__n">{c.units}</span>
                </td>
                <td className="clusters__num data">{c.brandGroups}</td>
                <td className="clusters__num data clusters__excl">{c.exclTopBrand}</td>
                <td className="clusters__reading">{c.reading}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <figcaption className="clusters__caption">
        {clusters.length} configurations over {totalUnits} documented
        experiences. These are the shapes this dataset falls into, not a map of
        the market: it was assembled case by case rather than sampled, so the
        set is not exhaustive and the counts are counts of records. The last
        column is interpretation; the two before it are what the records state.
      </figcaption>

      <details className="clusters__codes">
        <summary className="clusters__codes-summary">
          <span className="label">Research coding reference</span>
        </summary>
        <ul className="clusters__codes-list">
          {clusters.map((c) => (
            <li key={c.id}>
              <span className="data">{c.id}</span>{" "}
              {publicClusterName(c.id, c.name)}
              <span className="clusters__codes-orig"> &mdash; {c.name}</span>
            </li>
          ))}
        </ul>
      </details>
    </figure>
  );
}
