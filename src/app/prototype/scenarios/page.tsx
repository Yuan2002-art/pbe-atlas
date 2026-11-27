import { PORTFOLIO } from "../assets";
import { Shell, SlotImage } from "../parts";

/* ===========================================================================
   SCENARIO PORTFOLIO — landing.

   Cinematic rather than tabular. Each model is a full-width chapter: a
   large number, a large title, one line of what it demonstrates, and an
   image that fills the width. The business question is the only prose.

   The evidence apparatus is not here at all — it is on the case pages and
   in the methodology disclosure, where it supports a specific claim. On a
   landing page it was the first thing a reader met, which made the
   provenance system the portfolio's message instead of its foundation.

   Development status still shows, because a reader must not take an
   undeveloped model for a finished case. It is one line in the corner
   rather than a deficiency notice.
   =========================================================================== */

export default function PortfolioLanding() {
  return (
    <Shell note="Case-first. Large titles, cinematic imagery, one business question each.">
      <div className="pr-frame pr-frame--tall">
        <header className="pr-bar pr-bar--light">
          <span className="pr-word">TLR. / Scenarios</span>
          <span className="pr-bar__right">Three ways to use TLR</span>
        </header>

        <div className="pr-portfolio">
          <h1 className="pr-h1 pr-h1--wide">Three ways to use TLR.</h1>

          {PORTFOLIO.map((m) => (
            <article key={m.code} className="pr-chapter">
              <div className="pr-chapter__media">
                <SlotImage slot={m.slot} ratio="16 / 9" mono />
                <span className="pr-chapter__num">{m.code}</span>
              </div>
              <div className="pr-chapter__text">
                <p className="pr-chapter__subject">{m.subject}</p>
                <h2 className="pr-chapter__title">{m.pattern}</h2>
                <p className="pr-chapter__line">{m.line}</p>
                <p className="pr-chapter__status">{m.developed}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <p className="pr-caption">
        Hypothetical-engagement labels stay on every case page. Nothing undeveloped is
        given an invented recommendation here.
      </p>
    </Shell>
  );
}
