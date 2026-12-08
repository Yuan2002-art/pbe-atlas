import type { BrandIdentity } from "@/scenarios/case-types";

/* ===========================================================================
   Strategy → Space — the three inputs.

   WHAT THIS IS

   The chain does not start at the objective alone. Two commissions with the
   same objective and different brands, or the same brand in two different
   situations, do not produce the same recommendation — which is the claim
   Models 02 and 03 exist to test. Those three inputs are what this block
   states, and nothing more.

   WHAT WAS HERE, AND WHY IT IS NOT

   This component once drew the whole chain: 01 recommendation, 02 Experience
   Translation, 03 desired visitor behaviour, 04 programme, 05 spatial
   principle, 06 spatial exploration, with a closing paragraph explaining that
   the chain runs one way. The owner struck all six steps and the paragraph on
   the December 2026 editorial review: the case page already states the
   recommendation, the journey and the drawings in their own sections, and the
   chain was restating them a second time under numbered headings.

   The props the steps consumed are still accepted, because the underlying
   records — the move, the method selection, the behaviour statement, the
   journey, the principles and the exploration link — are unchanged and are
   rendered elsewhere on the page. Nothing was deleted from the data.
   =========================================================================== */

export interface StrategyToSpaceProps {
  objective: string;
  /** How the brand's own character should read in a space. */
  identity?: BrandIdentity;
  /** The situation the commission sits in — event, access, moment. */
  context?: string | null;
}

export function StrategyToSpace({
  objective,
  identity,
  context,
}: StrategyToSpaceProps) {
  return (
    <div className="s2s">
      <div className="s2s__inputs">
        <p className="s2s__inputs-label">The three inputs</p>
        <div className="s2s__inputs-row">
          <div className="s2s__input">
            <p className="s2s__input-label">Business objective</p>
            <p className="s2s__input-value">{objective}</p>
          </div>
          <div className="s2s__input">
            <p className="s2s__input-label">Brand identity</p>
            {identity?.status === "approved" && identity.item ? (
              <p className="s2s__input-value">{identity.item.text}</p>
            ) : (
              <p className="s2s__input-value s2s__input-value--off">
                Awaiting the approved brand-identity handoff.
              </p>
            )}
          </div>
          <div className="s2s__input">
            <p className="s2s__input-label">Context</p>
            {context ? (
              <p className="s2s__input-value">{context}</p>
            ) : (
              <p className="s2s__input-value s2s__input-value--off">
                Not stated separately on this case.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
