import type { ConflictVM } from "@/research/view/transform";

/* ===========================================================================
   Where the evidence disagrees with itself.

   This exists because Research Core started recording conflicts as a field.
   `conflicts_with_ids` is a structured statement that two records do not
   agree, written by the research; everything drawn here comes from it.
   Nothing in this component compares two numbers and decides they conflict —
   a frontend that did that would be doing the research's job and would be
   wrong the first time two figures differed for a good reason.

   The form is a pair facing each other across a rule, with the recorded
   reason underneath. Deliberately not: a winner, a reconciliation, an
   average, or a "best estimate". The disagreement is the finding; resolving
   it is a reading, and no reading has been written.

   A one-sided conflict — where one record names another and the other does
   not answer — is marked, because that asymmetry is information too.
   =========================================================================== */

export function ConflictPairs({
  conflicts,
  unresolved = 0,
}: {
  conflicts: ConflictVM[];
  /** Conflicts pointing at records outside this domain, counted rather than
   *  drawn half-empty. */
  unresolved?: number;
}) {
  if (conflicts.length === 0) return null;

  return (
    <div className="conflicts">
      <ol className="conflicts__list">
        {conflicts.map((c) => (
          <li key={c.key} className="conflicts__item">
            <div className="conflicts__faces">
              {c.sides.map((s, i) => (
                <div key={s.evidenceId} className="conflicts__side">
                  <span className="conflicts__value">{s.valueLabel}</span>
                  <span className="conflicts__label">{s.label}</span>
                  <span className="data conflicts__meta">
                    {s.evidenceId}
                    {s.periodLabel ? ` · ${s.periodLabel}` : ""}
                  </span>
                  <span className="conflicts__pub">{s.publisher}</span>
                  {i === 0 && (
                    <span className="conflicts__versus" aria-hidden="true">
                      against
                    </span>
                  )}
                </div>
              ))}
            </div>

            {c.oneSided && (
              <p className="conflicts__onesided">
                Recorded on one side only — {c.sides[0].evidenceId} names{" "}
                {c.sides[1].evidenceId}, and {c.sides[1].evidenceId} does not
                answer it.
              </p>
            )}

            {c.sides
              .map((s) => (s.note ? { id: s.evidenceId, note: s.note } : null))
              .filter((n): n is { id: string; note: string } => n !== null)
              .map((n) => (
                <p key={n.id} className="conflicts__note">
                  <span className="data conflicts__note-id">{n.id}</span>
                  {n.note}
                </p>
              ))}
          </li>
        ))}
      </ol>

      {unresolved > 0 && (
        <p className="conflicts__unresolved">
          {unresolved} further conflict{unresolved === 1 ? " is" : "s are"}{" "}
          recorded against records outside the market domain. There is nothing
          to set beside them here, so they are counted rather than drawn.
        </p>
      )}
    </div>
  );
}
