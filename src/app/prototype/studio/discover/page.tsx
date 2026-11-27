import { DISCOVER_HERO } from "../../assets";
import { Frame, Shell, SlotImage } from "../../parts";

/* ===========================================================================
   STAGE 03 — DISCOVER

   The working environment goes dark; the answer comes back on paper. That
   switch is the approved reference's strongest idea: it marks the moment
   the consultation stops and the recommendation begins, without a label
   having to say so.

   THE LABEL ON THE RECOMMENDATION

   S01-2's direction is the consultant's, arrived at by reading the
   framework. It is NOT an engine output, and the green block says
   "consultant-led direction" rather than carrying an engine mark. The same
   screen rendered for a scenario the engine HAS run would say "engine
   recommendation" there instead, and the two must never be interchangeable:
   a consultant's judgement under an engine label borrows an authority it
   does not have.

   Everything technical — the trace, the evidence, the brief, the
   measurement plan — is one tap away rather than on the page. Four closed
   rows instead of four open sections is the whole difference between a
   consulting answer and a research report.
   =========================================================================== */

export default function Discover() {
  return (
    <Shell
      stage="03"
      label="Discover"
      note="Light editorial. The recommendation is the dominant element; detail is one tap away."
    >
      <Frame>
        <header className="pr-bar pr-bar--light">
          <span className="pr-word">TLR. / Strategy</span>
          <span className="pr-bar__right">S01-2</span>
        </header>

        <div className="pr-discover">
          <p className="pr-kicker">Nike × Formula 1 / Las Vegas</p>
          <h1 className="pr-h1">Your next move.</h1>

          <SlotImage slot={DISCOVER_HERO} ratio="16 / 9" mono />

          {/* The recommendation, as the dominant visual element. The label
              is fixed by who authored it, not by what it says. */}
          <div className="pr-rec">
            <p className="pr-rec__tag">Consultant-led direction</p>
            <p className="pr-rec__text">
              Make product innovation understandable through an existing race-week
              retail experience.
            </p>
          </div>

          <div className="pr-pair">
            <div>
              <p className="pr-pair__label">Objective</p>
              <p className="pr-pair__value">Product Understanding</p>
            </div>
            <div>
              <p className="pr-pair__label">Format</p>
              <p className="pr-pair__value">Temporary retail experience</p>
            </div>
          </div>

          <div className="pr-rows">
            <Row title="Why this direction?" />
            <Row title="Research & evidence" />
            <Row title="Experience brief" />
            <Row title="Measurement plan" />
          </div>

          <p className="pr-foot">
            Illustrative layout using the existing consultant-led S01-2 direction.
            Technical content and the final creative concept remain pending.
          </p>
        </div>
      </Frame>

      <p className="pr-caption">
        Where the engine <em>has</em> produced a recommendation this block carries an
        engine label instead, and where it cannot, the block states the missing
        decision rule rather than listing candidate formats as though they were an
        answer.
      </p>
    </Shell>
  );
}

function Row({ title }: { title: string }) {
  return (
    <details className="pr-row">
      <summary>
        {title}
        <span aria-hidden>›</span>
      </summary>
      <p className="pr-row__body">
        Opens in place. Detail lives here rather than on the page — the trace, the
        cited evidence, the brief and the KPI plan, each with the rule or source
        behind it.
      </p>
    </details>
  );
}
