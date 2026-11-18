/* ===========================================================================
   The three readings a visitor should leave with.

   This is the one place in the Atlas where a finding is allowed to be short.
   Everything else on these pages is hedged, sourced and qualified, which is
   right for the body of the work and fatal at the top of it: a reader who
   meets six qualifications before the first claim never reaches the claim.

   So three statements, large, with the full approved wording and its
   confidence sitting directly underneath further down the page. The short
   form is not a different claim — it restates the same one at the same
   strength, keeping "appears to be" where the research keeps it.

   WHAT STOPS THIS BEING A KPI ROW

   - The Interpretation tag sits on the band, not buried in a caption.
   - No numbers. These are readings, and a figure beside a reading makes the
     reading look measured.
   - They are numbered and ordered, like an argument, not tiled like a
     dashboard. The dividing rules are dashed — the Atlas's standing mark for
     "not solid evidence" — so even at a glance the band reads as
     interpretation rather than as a row of facts.
   =========================================================================== */

export interface HeroReadingVM {
  headline: string;
  line: string;
  /** Anchor to the full approved claim further down. */
  href: string;
}

export function HeroReadings({ readings }: { readings: HeroReadingVM[] }) {
  if (readings.length === 0) return null;

  return (
    <section className="hero3" aria-label="The three strategic readings">
      <p className="hero3__eyebrow">
        <span className="label">What the evidence appears to say</span>
        <span className="hero3__tag">Interpretation</span>
      </p>
      <ol className="hero3__list">
        {readings.map((r, i) => (
          <li key={r.headline} className="hero3__item">
            <a className="hero3__link" href={r.href}>
              <span className="data hero3__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="hero3__head">{r.headline}</span>
              <span className="hero3__line">{r.line}</span>
              <span className="label hero3__more">See the evidence &rarr;</span>
            </a>
          </li>
        ))}
      </ol>
      <p className="hero3__foot">
        Readings, not market facts. Each one is bounded by this dataset, each
        carries the research&rsquo;s own confidence, and each can be overturned
        by the counter-evidence named with it further down.
      </p>
    </section>
  );
}
