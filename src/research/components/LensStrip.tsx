import { PROPOSITION_STATUS_LABEL, type LensVM } from "@/research/view/lenses";

/* ===========================================================================
   What is changing, in one screen.

   Four rows, one each: the lens, what it found in a line, how strongly the
   research rates it, and how many figures stand behind it drawn to a shared
   scale. A reader who stops here should still leave with four findings and a
   sense of which rests on the most reading.

   The brief for 7.1 is specific about what this band is for: *what is
   changing*, not *how the research database works*. So the one-line findings
   lead, the bars are a thin trailing column, and the methodology that used to
   sit here is a note under the lenses that opens if asked.

   What this is not: a KPI row. Four tiles printing 36, 38, 21 and 45 at the
   same size say the four lenses are equally supported, and the bars are here
   precisely to say they are not. The counts are figures, never scores —
   nothing is weighted, ranked or combined, and a long bar means more readings
   exist, not that they agree.
   =========================================================================== */

export function LensStrip({
  lenses,
  totalFigures,
}: {
  lenses: LensVM[];
  /** Every market figure in the snapshot, lensed or not: the difference
   *  between this and the bars is itself a fact, so the caption states it. */
  totalFigures: number;
}) {
  const most = Math.max(...lenses.map((l) => l.figures), 1);
  const lensed = lenses.reduce((n, l) => n + l.figures, 0);
  const outside = totalFigures - lensed;

  return (
    <figure className="lensstrip">
      <ol className="lensstrip__rows">
        {lenses.map((lens) => (
          <li key={lens.key} className="lensstrip__row">
            <a className="lensstrip__link" href={`#lens-${lens.key}`}>
              <span className="data lensstrip__index">{lens.index}</span>
              <span className="lensstrip__text">
                <span className="lensstrip__title">{lens.title}</span>
                <span className="lensstrip__finding">{lens.strapline}</span>
              </span>
              <span
                className={`lensstrip__prop lensstrip__prop--${lens.propositionStatus}`}
              >
                {PROPOSITION_STATUS_LABEL[lens.propositionStatus]}
              </span>
              <span className="lensstrip__track" aria-hidden="true">
                <span
                  className="lensstrip__bar"
                  style={{ width: `${(lens.figures / most) * 100}%` }}
                />
              </span>
              <span className="data lensstrip__count">{lens.figures}</span>
            </a>
          </li>
        ))}
      </ol>
      <figcaption className="lensstrip__caption">
        The chip is the research workstream&rsquo;s rating of the proposition,
        not a property of the records. The bar is a count of market figures
        assigned to each lens, on one scale &mdash; {lensed} of the{" "}
        {totalFigures} in the snapshot
        {outside > 0 && `, with ${outside} held as market context`}. A count,
        not a score: nothing is weighted or ranked, and a long bar means more
        readings exist, not that they agree.
      </figcaption>
    </figure>
  );
}
