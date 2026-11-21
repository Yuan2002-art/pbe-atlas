import Link from "next/link";

import { Rule } from "@/strategy/components/Parts";
import type {
  Configuration,
  Derivation,
  FormatChoice,
} from "@/strategy/engine/types";
import { NO_RULE_NOTE } from "@/strategy/public-copy";

/* ===========================================================================
   The configuration moment — the most important screen in the system.

   Three layers, three independent decisions, shown as three frames of equal
   width so none of them reads as the answer before you have read the roles.
   Role is carried by the frame's stroke: solid for Primary, dashed for
   Supporting, dotted and struck for Not needed. No radar chart (it would
   imply three scores on one scale), no scoring, no percentage.

   The trade-off has to be visible, which is why "Not needed" is drawn at all
   rather than omitted. A layer the framework switched off is a decision, and
   a decision that leaves no mark on the page cannot be argued with.
   =========================================================================== */

const ROLE_CLASS: Record<string, string> = {
  Primary: "slayer slayer--primary",
  Supporting: "slayer slayer--supporting",
  "Not needed": "slayer slayer--off",
};

export function LayerGrid({ configuration }: { configuration: Configuration }) {
  return (
    <div className="slayers">
      {configuration.layers.map((l) => (
        <div key={l.layer} className={ROLE_CLASS[l.role] ?? "slayer"}>
          <p className="slayer__name">{l.layer}</p>
          <p className="slayer__role">
            <span aria-hidden className="slayer__mark" />
            {l.role}
          </p>
          {l.because && <p className="slayer__because">{l.because}</p>}
          {l.conditional && (
            <p className="slayer__cond" role="note">
              <strong>Conditional.</strong> {l.conditional}
            </p>
          )}
          {l.permanence.length > 0 && (
            <div className="slayer__perm">
              <p className="label mb-1">Where it happens</p>
              <ul className="slist">
                {l.permanence.map((p) => (
                  <li key={p} className="!text-[13px]">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export function LayerRules({ configuration }: { configuration: Configuration }) {
  return (
    <div className="mt-6">
      <p className="label mb-2">
        The constraint on this screen
        {configuration.coPrimary ? " · two co-primary layers" : ""}
      </p>
      <ul className="slist">
        {configuration.rules.map((r) => (
          <li key={r.slice(0, 40)} className="!text-[13px] !text-graphite">
            {r}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Format
   ------------------------------------------------------------------------ */

export function FormatPanel({ format }: { format: FormatChoice }) {
  if (format.notSpecified) {
    return (
      <div>
        <div className="sunknown">
          <p className="sunknown__what">{format.notSpecified.statement}</p>
          <p className="sunknown__why">{NO_RULE_NOTE}</p>
          <p className="sunknown__rule">
            <span className="label">Missing decision rule</span>
            <br />
            {format.notSpecified.missingRule}
          </p>
        </div>
        {format.nearest.length > 0 && (
          <div className="mt-5">
            <p className="label mb-2">How far away a rule is</p>
            <div className="sreject">
              {format.nearest.map((n) => (
                <div key={n.rule + n.ifChanged} className="sreject__item">
                  <p className="sreject__q">{n.ifChanged}</p>
                  <p className="sreject__a">
                    the rule <em>“{n.rule}”</em> would apply, offering{" "}
                    {n.candidates.join(" or ")}.
                  </p>
                </div>
              ))}
            </div>
            <p className="srule mt-4">
              Shown because it locates the gap, not because it is a recommendation.
              Changing a stated fact to reach a rule is the reverse of the method.
            </p>
          </div>
        )}
      </div>
    );
  }

  /* An owner addendum selects by a stated condition rather than by listing
     interchangeable candidates, so its branches are drawn as the conditions
     they are — and the panel says, in the heading, that this is the owner's
     decision and not something the Framework says. */
  if (format.ownerRule) {
    return (
      <div>
        <p className="sderived__label">
          Format — owner-approved rule, {format.ownerRule.approved}
        </p>
        <p className="sbrief__statement">By siting condition</p>
        <p className="mt-3 max-w-[62ch] text-[13.5px] leading-relaxed text-graphite">
          {format.ownerRule.statedAs}
        </p>
        <div className="sreject mt-5">
          {format.ownerRule.branches.map((b) => (
            <div key={b.condition} className="sreject__item sreject__item--kept">
              <p className="sreject__q">{b.condition}</p>
              <p className="sreject__a">
                &rarr; <strong style={{ color: "var(--ink)" }}>{b.format}</strong>
              </p>
            </div>
          ))}
        </div>
        <Rule from={`Owner addendum · approved ${format.ownerRule.approved}`}>
          This is an owner decision, not a rule in the approved Framework package.{" "}
          {format.ownerRule.gap} The condition that selects a branch is a client
          input; the system does not infer it.
        </Rule>
      </div>
    );
  }

  return (
    <div>
      <p className="sderived__label">Chosen format</p>
      <p className="sbrief__statement">{format.candidates.join(" or ")}</p>
      {format.candidates.length > 1 && (
        <p className="mt-3 max-w-[62ch] text-[13.5px] leading-relaxed text-graphite">
          The rule that matches offers both and does not choose between them. That
          choice is a site decision, not a framework decision, and the system does not
          make it for you.
        </p>
      )}
      <Rule from={format.matchedRule ?? undefined}>{format.why}</Rule>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   The guard: an objective that cannot configure anything on its own
   ------------------------------------------------------------------------ */

/**
 * Drawn instead of a configuration, never alongside one.
 *
 * The temptation here is to show a configuration anyway and mark it
 * provisional. That would be worse than useless: a reader skims the shape
 * and remembers it, and the shape would be one the system made up. So this
 * replaces the configuration, the format, the journey, the programme and the
 * Brief until an experience objective is supplied.
 */
export function NeedsExperienceObjective({
  state,
  hrefFor,
}: {
  state: NonNullable<Derivation["needsExperienceObjective"]>;
  /** Builds a link that adds the chosen objective to the current scenario. */
  hrefFor: (key: string) => string;
}) {
  return (
    <div>
      <div className="sunknown">
        <p className="sunknown__what">{state.message}</p>
        <p className="sunknown__why">{state.explanation}</p>
      </div>

      <p className="label mb-3 mt-6">Add one experience objective</p>
      <div className="flex flex-wrap gap-2">
        {state.offer.map((o) => (
          <Link key={o.key} href={hrefFor(o.key)} className="schoice">
            {o.name}
          </Link>
        ))}
      </div>
      <p className="srule mt-5">
        The system will not pick one. Choosing an experience mechanism on the
        reader&rsquo;s behalf is inventing the recommendation rather than deriving it,
        and it is the one output this flow exists to refuse.
      </p>
    </div>
  );
}

export function WhyNotFormats({ format }: { format: FormatChoice }) {
  return (
    <div className="sreject">
      {format.rejected.map((r) => {
        const kept = r.why.startsWith("Not rejected");
        return (
          <div
            key={r.question}
            className={`sreject__item${kept ? " sreject__item--kept" : ""}`}
          >
            <p className="sreject__q">{r.question}</p>
            <p className="sreject__a">{r.why}</p>
          </div>
        );
      })}
    </div>
  );
}
