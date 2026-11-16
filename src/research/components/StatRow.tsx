/* ===========================================================================
   A few figures that belong to one finding but not to one scale.

   The EU green-claims audit prints 53% of claims, 40% of claims and 62% of
   respondents. All three are percentages and no two share a base, so putting
   them on one axis would invent a comparison the sources never made. They are
   set in a row instead, each with the base it is a percentage OF written
   underneath it, which is the part a bar chart would have thrown away.

   No bars, no shared maximum, no ordering by size: the order is the order of
   the argument.
   =========================================================================== */

export interface Stat {
  evidenceId: string;
  value: string;
  what: string;
  /** What the percentage is a percentage of, and when. */
  base: string;
}

export function StatRow({ stats, caption }: { stats: Stat[]; caption?: string }) {
  return (
    <figure className="statrow">
      <ol className="statrow__items">
        {stats.map((s) => (
          <li key={s.evidenceId} className="statrow__item" data-evidence={s.evidenceId}>
            <p className="statrow__value">{s.value}</p>
            <p className="statrow__what">{s.what}</p>
            <p className="data statrow__base">{s.base}</p>
            <p className="data statrow__id">{s.evidenceId}</p>
          </li>
        ))}
      </ol>
      <figcaption className="statrow__caption">
        {caption ? `${caption} ` : ""}No two of these share a base, so they are
        not drawn to one scale and none is a share of another.
      </figcaption>
    </figure>
  );
}
