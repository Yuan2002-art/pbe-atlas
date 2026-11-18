import type { LadderStepVM } from "@/research/reading/types";

/* ===========================================================================
   A ladder of evidence steps, and the point where it stops.

   Two ladders in this Atlas use it: measurement maturity (described →
   scheduled → occurred → used/attended → repeated → valued/trusted →
   commercially linked) and the proof consumer chain (Presented → Used →
   Understood → Believed → Valued).

   THE RULE THE SHAPE EXISTS TO ENFORCE

   **A later step is never inferred from an earlier one.** Scheduling an event
   is not evidence it happened; presenting proof is not evidence anyone used
   it. So the steps are drawn as separate boxes with a gap between them, never
   as one bar filling up — a progress bar would say the later steps are
   partially reached, which is exactly the claim the research refuses to make.

   Three states, and the third is the one that matters:
   - **reached**, with a count where the package states one
   - **reached, no count stated** — the package records the step without
     counting it, which is not the same as zero
   - **empty**, where the package states a zero or says no record exists.
     Drawn hollow with a dashed edge, and everything after the first empty
     step is drawn the same way, because that is where the evidence stops.

   Counts come from the package's own sentences and are never recomputed from
   records. The approved synthesis outranks a count this layer could work out
   for itself, and where it states none the step says so.
   =========================================================================== */

export function StepLadder({
  steps,
  caption,
  showEvidence = false,
}: {
  steps: LadderStepVM[];
  caption: string;
  /** The chain prints the package's sentence under each step; the measurement
   *  ladder prints counts instead. */
  showEvidence?: boolean;
}) {
  if (steps.length === 0) return null;
  const firstEmpty = steps.findIndex((s) => !s.reached);
  const stopsAt = firstEmpty === -1 ? null : steps[firstEmpty];

  return (
    <figure className="ladder">
      <ol className="ladder__steps">
        {steps.map((s, i) => {
          const beyond = firstEmpty !== -1 && i >= firstEmpty;
          return (
            <li
              key={s.name}
              className={`ladder__step${beyond ? " ladder__step--empty" : ""}`}
            >
              <span className="data ladder__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="ladder__name">{s.name}</span>
              {s.count !== null ? (
                <span className="data ladder__count">
                  {s.count}
                  <span className="ladder__count-unit">
                    {s.count === 1 ? " unit" : " units"}
                  </span>
                </span>
              ) : (
                !showEvidence && (
                  <span className="ladder__nocount">no count stated</span>
                )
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
          {steps.length - firstEmpty > 1 && <> or any step after it</>}. A step
          that is empty is not partly reached: the later steps are not inferred
          from the earlier ones, so they are drawn hollow rather than shaded in.
        </p>
      )}

      <figcaption className="ladder__caption">{caption}</figcaption>
    </figure>
  );
}
