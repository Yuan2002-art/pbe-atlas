import type { ClusterVM } from "@/research/reading/types";

/* ===========================================================================
   The dataset-derived configurations, K1–K7.

   Drawn as a comparison table rather than seven cards, because the whole
   point is to read them against each other: K1 is wide and shallow, K2 is
   where proof concentrates, K3 has one unit in it. Seven equal cards would
   say they are seven equal things.

   Two counts per row, side by side and on one scale: units, and brand groups.
   They answer different questions — how many spaces, and how many separate
   companies — and a configuration that is wide in one and narrow in the other
   is the interesting case. The bars are counts, never scores.

   WHAT THE TABLE IS CAREFUL NOT TO SAY

   - **Not a market taxonomy.** Every row is labelled a dataset-derived
     configuration, and the caption says the dataset was assembled case by
     case rather than sampled. Seven clusters is how this evidence falls out,
     not how the market is organised.
   - **The reading is separated from the definition.** The definition column
     describes what the records state; the reading column is interpretation
     and is set in a different style, with its own standing tag. Same rule as
     the strategic-reading pattern, in table form.
   - **The excluding-On column is kept.** One brand contributes a quarter of
     the units, so the research checks every cluster with it removed. Dropping
     that column would hide the check.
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
            Dataset-derived configurations with unit and brand-group counts and
            the strategic reading of each.
          </caption>
          <thead>
            <tr>
              <th scope="col">Configuration</th>
              <th scope="col">What the records describe</th>
              <th scope="col" className="clusters__num">
                Units
              </th>
              <th scope="col" className="clusters__num">
                Brand groups
              </th>
              <th scope="col" className="clusters__num">
                Excl. On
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
                  <span className="data clusters__id">{c.id}</span>
                  <span className="clusters__name">{c.name}</span>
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
                  <span className="data">{c.units}</span>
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
        {clusters.length} configurations over {totalUnits} experience units.
        These are configurations the dataset falls into, not a market taxonomy:
        the dataset was assembled case by case rather than sampled, so the set
        is not exhaustive and the counts are counts of records, not of the
        market. The reading column is interpretation; the two columns before it
        are what the records state.
      </figcaption>
    </figure>
  );
}
