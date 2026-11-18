import type { LadderStepVM } from "@/research/reading/types";

/* ===========================================================================
   A ladder of evidence steps, and the cliff in the middle of it.

   Two ladders use this: measurement maturity (described → scheduled →
   occurred → used/attended → repeated → valued/trusted → commercially linked)
   and the proof consumer chain (Presented → Used → Understood → Believed →
   Valued).

   THE RULE THE SHAPE EXISTS TO ENFORCE

   **A later step is never inferred from an earlier one.** Scheduling an event
   is not evidence it happened; presenting proof is not evidence anyone used
   it. So the steps are separate boxes with gaps between them and never one
   bar filling up: a progress bar would say the later steps are partially
   reached, which is exactly the claim the research refuses to make. It also
   implies a conversion funnel, and nothing here measures anyone converting.

   WHAT THE EDITORIAL PASS ADDED

   A reader should see where the evidence thins before reading anything. So
   the drop is drawn, not only described: the counts set the height of a mark
   inside each box, the first empty step carries a rule across the ladder, and
   everything past it is hollow and dashed. The sentence under it says the
   same thing in words, for anyone who reads rather than looks.

   Three states, and the third is the one that matters:
   - **reached**, with a count where the package states one;
   - **reached, no count stated** — the package records the step without
     counting it, which is not the same as zero;
   - **empty**, where the package states a zero or says no record exists.

   Counts come from the package's own sentences and are never recomputed.
   =========================================================================== */

export function StepLadder({
  steps,
  caption,
  showEvidence = false,
  /** The one line a reader should take from the shape. */
  takeaway,
}: {
  steps: LadderStepVM[];
  caption: string;
  showEvidence?: boolean;
  takeaway?: string;
}) {
  if (steps.length === 0) return null;
  const firstEmpty = steps.findIndex((s) => !s.reached);
  const stopsAt = firstEmpty === -1 ? null : steps[firstEmpty];
  const counts = steps.map((s) => s.count).filter((c): c is number => c !== null);
  const most = counts.length > 0 ? Math.max(...counts, 1) : 0;

  return (
    <figure className="ladder">
      {takeaway && (
        <p className="ladder__takeaway">
          {takeaway}
        </p>
      )}

      <ol className="ladder__steps">
        {steps.map((s, i) => {
          const beyond = firstEmpty !== -1 && i >= firstEmpty;
          const atCliff = i === firstEmpty;
          return (
            <li
              key={s.name}
              className={`ladder__step${beyond ? " ladder__step--empty" : ""}${
                atCliff ? " ladder__step--cliff" : ""
              }`}
            >
              <span className="data ladder__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="ladder__name">{s.name}</span>

              {/* The count drawn as well as printed: a 10 beside a 3 beside a
                  0 is read as three numbers; drawn, it is read as a fall. */}
              {most > 0 && (
                <span className="ladder__gauge" aria-hidden="true">
                  <span
                    className="ladder__gauge-fill"
                    style={{
                      height:
                        s.count === null ? "0" : `${Math.max((s.count / most) * 100, s.count > 0 ? 6 : 0)}%`,
                    }}
                  />
                </span>
              )}

              {s.count !== null ? (
                <span className="data ladder__count">
                  {s.count}
                  <span className="ladder__count-unit">
                    {s.count === 1 ? " experience" : " experiences"}
                  </span>
                </span>
              ) : (
                !showEvidence && <span className="ladder__nocount">not counted</span>
              )}

              {showEvidence && s.evidence && (
                <span className="ladder__evidence">{s.evidence}</span>
              )}
            </li>
          );
        })}
      </ol>

      {stopsAt && (
        <p className="ladder__stop">
          <span className="label ladder__stop-label">Evidence stops here</span>
          Nothing in the dataset reaches <strong>{stopsAt.name}</strong>
          {steps.length - firstEmpty > 1 && <> or any step after it</>}. An
          empty step is not a partly reached one: the later steps are not
          inferred from the earlier ones, and nothing here measures anyone
          moving from one to the next.
        </p>
      )}

      <figcaption className="ladder__caption">{caption}</figcaption>
    </figure>
  );
}
