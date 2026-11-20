import { Rule } from "@/strategy/components/Parts";
import type { Configuration, FormatChoice } from "@/strategy/engine/types";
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
  if (!format.candidates.length) {
    return (
      <div>
        <div className="sunknown">
          <p className="sunknown__what">No approved format rule matches this configuration.</p>
          <p className="sunknown__why">{NO_RULE_NOTE}</p>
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
