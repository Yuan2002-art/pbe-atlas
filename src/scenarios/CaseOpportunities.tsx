import type { CaseOpportunity } from "@/scenarios/case-opportunities";

/* ===========================================================================
   The directions a case opens but does not contain.

   WHY THIS IS A SEPARATE SECTION AND NOT A LIST INSIDE THE PROPOSAL

   Each of these came out of the same opportunity research as the proposal
   above and none of them is part of it. An alternative printed inside a
   recommendation reads as part of the recommendation, and a conditional
   programme printed that way reads as something the client is getting. So
   they sit under the proposal, behind their own heading, and every one
   says in plain words what we would do with it and what it is waiting on.

   NO CODES, NO TABLE

   The run holds evidence classes, gap ids, readiness rows and rule
   references for all of this. None of them is here: the state is a
   sentence, what it is waiting on is a sentence, and the vocabulary is in
   the Methodology pages for anyone who wants it.
   =========================================================================== */

function Card({ o }: { o: CaseOpportunity }) {
  return (
    <li className="c-op">
      <p className="c-op__state">{o.state}</p>
      <p className="c-op__name">
        {o.title}
        {o.kind && <span className="c-op__kind">{o.kind}</span>}
      </p>
      <p className="c-op__text">{o.description}</p>

      {o.conditions.length > 0 && (
        <p className="c-op__line">
          <span className="c-op__lead">Only on these terms</span>
          {o.conditions.join(" · ")}
        </p>
      )}

      {o.waitingOn.length > 0 && (
        <ul className="c-op__waits">
          {o.waitingOn.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      )}

      {o.alternatives.length > 0 && (
        <p className="c-op__line">
          <span className="c-op__lead">If that is not possible</span>
          {o.alternatives.join(" · ")}
        </p>
      )}
    </li>
  );
}

export function CaseOpportunities({ items }: { items: CaseOpportunity[] }) {
  if (items.length === 0) return null;
  return (
    <section className="s12__sec">
      <p className="s12__label">Other directions this opens</p>
      <p className="s12__body">
        These came out of the same research as the proposal above, and none
        of them is part of it. Each is a direction of its own, with what we
        would do with it today and what it is waiting on.
      </p>
      <ul className="c-ops">
        {items.map((o) => (
          <Card key={o.id} o={o} />
        ))}
      </ul>
    </section>
  );
}

/** The display content the experience itself carries. Same shape, different
 *  claim: this is inside the proposal, so it is not headed as an
 *  alternative and it does not carry the "not part of it" sentence. */
export function CaseDisplayContent({ items }: { items: CaseOpportunity[] }) {
  if (items.length === 0) return null;
  return (
    <section className="s12__sec">
      <p className="s12__label">What the experience shows</p>
      {items.map((o) => (
        <div key={o.id} className="c-op c-op--inline">
          <p className="c-op__name">{o.title}</p>
          <p className="c-op__text">{o.description}</p>
          {o.conditions.length > 0 && (
            <p className="c-op__line">
              <span className="c-op__lead">Only on these terms</span>
              {o.conditions.join(" · ")}
            </p>
          )}
          {o.alternatives.length > 0 && (
            <p className="c-op__line">
              <span className="c-op__lead">If that is not possible</span>
              {o.alternatives.join(" · ")}
            </p>
          )}
        </div>
      ))}
    </section>
  );
}
