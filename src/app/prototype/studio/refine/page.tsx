import Link from "next/link";

import { Frame, Shell } from "../../parts";

/* ===========================================================================
   STAGE 02 — REFINE

   One compact screen in place of seven.

   WHICH FIELDS ARE ACTUALLY REQUIRED, READ FROM THE SCHEMA

   `isRunnable()` gates on ONE field: the primary objective. Nothing else
   blocks a derivation. `missingFields()` additionally reports brand,
   activity and market as missing — they are shown to the consultant, they
   are carried into the Brief as recorded unknowns, and they never stop the
   engine.

   So the five fields on this screen — brand, market, sport/activity,
   audience, objective — are the whole of `missingFields()` plus commitment,
   and they are the only ones that need asking up front. Everything else in
   `StrategyInput` has a legitimate unknown state that the framework is
   explicit about preserving.

   WHAT IS BEHIND THE DISCLOSURE

   Proof capability, cultural role, price stance, paid participation,
   premium intent, market note, brand role, secondary objective and the six
   standing conditions. All optional, all left unknown if untouched.

   THE ONE CONDITIONAL

   Proof capability is promoted out of the disclosure when the objective is
   Technical Credibility or Trial, because for those two the framework reads
   it directly and an undocumented capability changes the proof level. That
   is the "only expose additional questions when necessary" rule, applied
   from the framework's own logic rather than by guesswork.

   NOTHING IS SILENTLY FILLED. An untouched field stays unknown and is
   reported as unknown; the screen never writes a default into a field the
   consultant did not answer.
   =========================================================================== */

const OBJECTIVES = [
  { label: "Product understanding", plain: "Help people grasp what the product does and why it is made that way.", on: true },
  { label: "Demonstrate technical performance", plain: "Make a technical claim believable by letting people see or use it." },
  { label: "Build cultural relevance", plain: "Give the brand a place in a scene, a city or a community." },
  { label: "Encourage participation", plain: "Get people doing the activity with the brand, not just looking." },
  { label: "Strengthen loyalty", plain: "Give people already with the brand a reason to come back." },
];

export default function Refine() {
  return (
    <Shell
      stage="02"
      label="Refine"
      note="All the necessary context on one screen, instead of asking across eight."
    >
      <Frame dark>
        <header className="pr-bar">
          <span className="pr-word">TLR.</span>
          <span className="pr-bar__right">02 / Refine</span>
        </header>

        <div className="pr-refine">
          <h1 className="pr-h2">Let&rsquo;s define the opportunity.</h1>
          <p className="pr-sub">Confirm the essential context before analysis.</p>

          <div className="pr-rule" />

          <div className="pr-fields">
            <Field label="Brand" value="Nike" />
            <Field label="Market" value="Las Vegas" />
            <Field label="Sport / Context" value="Motorsport" />
            <Field label="Audience" value="Race-week visitors" />
          </div>

          <p className="pr-qlabel">What should the experience achieve?</p>
          <div className="pr-choices">
            {OBJECTIVES.map((o) => (
              <label key={o.label} className={`pr-choice${o.on ? " pr-choice--on" : ""}`}>
                <span className="pr-radio" aria-hidden />
                <span>
                  <span className="pr-choice__label">{o.label}</span>
                  {/* Plain English, not framework vocabulary. The stored
                      value is unchanged; only the wording is translated. */}
                  <span className="pr-choice__plain">{o.plain}</span>
                </span>
              </label>
            ))}
          </div>

          <details className="pr-more">
            <summary>
              Additional context &amp; constraints
              <span className="pr-more__count">9 optional · all left unknown unless answered</span>
            </summary>
            <div className="pr-more__body">
              <p className="pr-more__note">
                Technical substance · brand role · cultural role · price stance · paid
                participation · premium intent · market note · secondary objective ·
                six standing conditions.
              </p>
              <p className="pr-more__note pr-more__note--flag">
                Technical substance moves up beside the objective when
                &ldquo;Demonstrate technical performance&rdquo; or a trial objective is
                chosen — the framework reads it directly for those two.
              </p>
            </div>
          </details>

          <Link href="/prototype/studio/discover" className="pr-go">
            Review &amp; analyze
            <span aria-hidden>→</span>
          </Link>
        </div>
      </Frame>

      <p className="pr-caption">
        <strong>Required:</strong> the objective is the only field that blocks analysis
        — <code>isRunnable()</code> gates on it alone. Brand, market and activity are
        reported by <code>missingFields()</code> and carried as recorded unknowns, not
        enforced. All validation and fail-closed behaviour is unchanged.
      </p>
    </Shell>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="pr-field">
      <span className="pr-field__label">{label}</span>
      <span className="pr-field__box">{value}</span>
    </div>
  );
}
