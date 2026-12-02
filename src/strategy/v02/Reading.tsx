import { FIT_PLAIN, STATE_PLAIN, outputState } from "@/strategy/v02/package";
import { ROUTE_PLAIN } from "@/strategy/v02/package";
import type { V02Reading } from "@/strategy/v02/route";

/* ===========================================================================
   The v0.2 reading, as a client reads it.

   TWO THINGS THIS COMPONENT REFUSES TO DO

   1. **It never prints one answer.** Strategic Fit and Readiness are drawn
      as two separate paragraphs with a rule between them, because that is
      the whole of OD-01: a direction can fit well and still not be ready,
      and a system that averages the two has destroyed the information.
      There is no score here and there is no combined label.

   2. **It never shows the plumbing.** No DR numbers, no evidence classes,
      no readiness table, no agent procedure — the owner's instruction is
      explicit. The internal vocabulary is on the Methodology page, where
      it documents itself rather than stamping a client's recommendation.

   Everything it does print that is a framework sentence is the framework's
   own sentence, read from the committed v0.2 export.
   =========================================================================== */

export function stateTitle(r: V02Reading): string {
  return STATE_PLAIN[r.state] ?? r.state;
}

export function V02ReadingBlock({ r }: { r: V02Reading }) {
  const state = outputState(r.state);
  const confirmed = r.readiness.filter((x) => x.supplied);
  const open = r.readiness.filter((x) => !x.supplied);
  const openCentral = open.filter((x) => x.central);
  const openElse = open.filter((x) => !x.central);

  return (
    <div className="v02">
      {state && (
        <p className="v02__says">
          <strong>{state.name}.</strong> {state.says}
        </p>
      )}

      <div className="v02__split">
        <section className="v02__half">
          <h4 className="v02__h">Does it serve the objective?</h4>
          <p className="v02__value">{FIT_PLAIN[r.fit] ?? r.fit}</p>
          <p className="v02__why">{r.fitBecause}</p>
        </section>

        <section className="v02__half">
          <h4 className="v02__h">Is it ready to be carried out?</h4>
          <p className="v02__value">
            {openCentral.length === 0
              ? "Everything it depends on has an answer"
              : openCentral.length === 1
                ? "One thing it depends on is still to be confirmed"
                : `${openCentral.length} things it depends on are still to be confirmed`}
          </p>
          {openCentral.length > 0 && (
            <ul className="v02__list">
              {openCentral.map((x) => (
                <li key={x.requirement}>
                  {x.requirement} — needs {ROUTE_PLAIN[x.route]}.
                </li>
              ))}
            </ul>
          )}
          {confirmed.length > 0 && (
            <p className="v02__why">
              Confirmed: {confirmed.map((x) => x.requirement.toLowerCase()).join("; ")}.
            </p>
          )}
          {openElse.length > 0 && (
            <p className="v02__why">
              Useful but not load-bearing here:{" "}
              {openElse.map((x) => x.requirement.toLowerCase()).join("; ")}.
            </p>
          )}
        </section>
      </div>

      <p className="v02__rule">
        These are two readings, not one. A direction can fit the objective well and
        still not be ready, and the reverse. They are never combined into a single
        score, and something unknown is neither a fit nor a misfit.
      </p>

      {r.alternatives.length > 0 && (
        <section className="v02__next">
          <h4 className="v02__h">What can be done now</h4>
          <ul className="v02__list">
            {r.alternatives.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>
      )}

      {r.conditions.length > 0 && (
        <section className="v02__next">
          <h4 className="v02__h">Conditions that travel with it</h4>
          <ul className="v02__list">
            {r.conditions.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>
      )}

      {r.pendingConsultantReview && (
        <p className="v02__review">
          A reading of what was supplied, not a research finding. It goes to
          consultant review before it is used with a client.
        </p>
      )}
    </div>
  );
}
