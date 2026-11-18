import type { KeyFigure } from "@/research/reading/public-copy";

/* ===========================================================================
   The figures a gap rests on, before the prose.

   The old gap page opened with a 60-word strategic statement and three
   bulleted paragraphs of fact base. All of it approved, all of it necessary,
   and none of it scannable: the reader had to assemble the finding out of
   sentences.

   These are the same numbers, lifted out of those sentences and set in a row
   so the shape of the gap is visible before a word of it is read. They are
   not new findings; every one appears verbatim in the gap's own fact base,
   and the figure block names the sentence it came from.

   THE ZEROES ARE THE POINT

   Three of the four gaps turn on something being zero — nothing valued,
   nothing commercially linked, nothing showing proof being used. A zero
   rendered like any other number reads as a small number. So a stated zero
   is drawn differently: struck through its own rule, in the Atlas's absence
   style, because what it records is an absence rather than a quantity.

   Not a KPI row: no trend, no comparison, no colour-coded status, and every
   figure belongs to the same finding rather than to five different ones.
   =========================================================================== */

export function KeyFigures({
  figures,
  from,
}: {
  figures: KeyFigure[];
  /** The fact-base sentence these were read from, shown in a drawer so the
   *  claim can be checked without opening the research package. */
  from: string;
}) {
  if (figures.length === 0) return null;

  return (
    <figure className="kfig">
      <ol className="kfig__list">
        {figures.map((f) => (
          <li
            key={f.label}
            className={`kfig__item${f.zero ? " kfig__item--zero" : ""}`}
          >
            <span className="kfig__value">{f.value}</span>
            <span className="kfig__label">{f.label}</span>
          </li>
        ))}
      </ol>
      <details className="kfig__from">
        <summary className="kfig__from-summary">
          <span className="label">Where these figures come from</span>
        </summary>
        <p className="kfig__from-body">{from}</p>
      </details>
    </figure>
  );
}
