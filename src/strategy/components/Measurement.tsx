import type {
  Chain,
  CommercialLadder,
  CultureModule,
  ProofStage,
  QualityAxes,
} from "@/strategy/framework/types";
import type { MeasurementPlan } from "@/strategy/engine/types";
import { CHAIN_GLOSS, PROOF_CHAIN_GLOSS } from "@/strategy/public-copy";

/* ===========================================================================
   Measurement.

   FOUR THINGS THIS FILE REFUSES TO DRAW

   1. **A funnel.** Both chains are rails of equal segments. A narrowing
      shape would say each stage loses people, which is a claim about
      outcomes nobody has measured — and it would imply every experience
      ought to reach the end, which the framework explicitly denies.
   2. **A merged chain.** The general chain and the Proof chain are separate
      components with separate headings, because Presented ≠ Used and the
      package forbids running them together.
   3. **A score.** No culture score, no brand-experience score, no combined
      metric-quality grade, no confidence percentage, no traffic light. The
      four quality axes are four independent scales and the unchosen options
      stay visible beside the chosen one.
   4. **A proxy standing in for a missing outcome.** Where the real primary
      cannot be measured yet it is drawn, labelled "planned — not yet
      measurable", and left empty. Attendance never moves up into its place.
   =========================================================================== */

export function ChainRail({
  chain,
  target,
  consumerStages = [],
  title,
  gloss,
}: {
  chain: Chain;
  target: string | null;
  /** Stages that cannot be reached without consumer-side validation. Hatched,
   *  so a reader sees where the measurable part of the chain stops. */
  consumerStages?: string[];
  title: string;
  gloss: string;
}) {
  const index = target ? chain.stages.indexOf(target) : -1;
  return (
    <div>
      <p className="label mb-2">{title}</p>
      <div className="schain" role="img" aria-label={`${title}: ${chain.stages.join(", ")}${target ? `. Target: ${target}` : ""}`}>
        {chain.stages.map((s, i) => {
          const isTarget = i === index;
          const cls = [
            "schain__stage",
            isTarget ? "schain__stage--target" : i < index ? "schain__stage--before" : "schain__stage--after",
            consumerStages.includes(s) ? "schain__stage--cv" : "",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <span key={s} className={cls}>
              {s}
              {isTarget && <span className="schain__tag">target</span>}
            </span>
          );
        })}
      </div>
      <div className="schain__key">
        {index >= 0 && <span>▬ target stage</span>}
        {consumerStages.length > 0 && <span>▨ needs consumer-side validation</span>}
        <span>not every experience reaches every stage</span>
      </div>
      <p className="srule mt-3">{gloss}</p>
    </div>
  );
}

export function GeneralChain({
  chain,
  target,
}: {
  chain: Chain;
  target: string | null;
}) {
  return (
    <ChainRail
      chain={chain}
      target={target}
      title="General experience chain"
      gloss={
        target
          ? CHAIN_GLOSS
          : `${CHAIN_GLOSS} No stage is marked here because this objective's success stage sits on the Proof chain; the general chain still carries the process stages the experience passes through.`
      }
    />
  );
}

export function ProofChainRail({
  chain,
  stages,
  target,
}: {
  chain: Chain;
  stages: ProofStage[];
  target: string | null;
}) {
  const consumer = stages.filter((s) => s.consumerSide).map((s) => s.stage);
  return (
    <div>
      <ChainRail
        chain={chain}
        target={target}
        consumerStages={consumer}
        title="Proof chain — measured separately"
        gloss={PROOF_CHAIN_GLOSS}
      />
      <ul className="slist mt-4">
        {stages.map((s) => (
          <li key={s.stage} className="!text-[13px] !text-graphite">
            <strong style={{ color: "var(--ink)" }}>{s.stage}</strong> — {s.limit}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   The KPI plan
   ------------------------------------------------------------------------ */

const SLOT_LABEL: Record<string, string> = {
  primary: "Primary KPI",
  process: "Process KPI",
  diagnostic: "Diagnostic",
  linkage: "Commercial linkage",
};

export function KpiPlan({ plan }: { plan: MeasurementPlan }) {
  return (
    <div>
      <div className="skpi">
        {plan.kpis.map((k, i) => (
          <div key={`${k.slot}-${i}`} className="skpi__row">
            <p className="skpi__slot">{SLOT_LABEL[k.slot] ?? k.slot}</p>
            <div>
              {k.planned && <span className="skpi__planned">Planned — not yet measurable</span>}
              <p className="skpi__text">{k.text}</p>
            </div>
          </div>
        ))}
        {plan.kpis.length === 0 && (
          <div className="skpi__row">
            <p className="skpi__slot">No plan</p>
            <p className="skpi__text">
              This objective family has no measurement card in the approved
              architecture, so no KPI set is derived for it.
            </p>
          </div>
        )}
      </div>
      <p className="label mt-3">
        {plan.ceiling.used} of a ceiling of {plan.ceiling.max}
        {plan.ceiling.coPrimary ? " — raised to six because two layers are co-primary" : ""}
      </p>
      {plan.kpis.some((k) => k.planned) && (
        <p className="srule mt-3">
          The primary outcome is a consumer-side construct and consumer validation is
          planned, not executed. It stays empty and labelled. The package forbids
          replacing it with attendance or any other proxy, so nothing has been put in
          its place.
        </p>
      )}
    </div>
  );
}

export function MetricQuality({
  plan,
  axes,
}: {
  plan: MeasurementPlan;
  axes: QualityAxes | null;
}) {
  if (!axes) return null;
  return (
    <div>
      <div className="saxes">
        {Object.entries(axes.axes).map(([name, options]) => {
          const chosen = plan.quality.find((q) => q.axis === name);
          return (
            <div key={name} className="saxis">
              <p className="saxis__name">{name}</p>
              <p className="saxis__scale">
                {options.map((o) => (
                  <span
                    key={o}
                    className={`saxis__opt${chosen?.value === o ? " saxis__opt--on" : ""}`}
                  >
                    {o}
                  </span>
                ))}
              </p>
              {chosen && <p className="saxis__from">{chosen.readFrom}</p>}
            </div>
          );
        })}
      </div>
      <p className="srule mt-4">
        Four independent axes. They are never summed, averaged or turned into a grade
        — a single quality number would hide exactly the trade-off these four exist to
        show. Each label above is read from the measurement card&rsquo;s own method and
        is declared again in the plan itself.
      </p>
    </div>
  );
}

export function CultureValuation({
  plan,
  module,
}: {
  plan: MeasurementPlan;
  module: CultureModule | null;
}) {
  if (!module || plan.cultureDimensions.length === 0) return null;
  return (
    <div className="spair">
      <div>
        <p className="label mb-2">Dimensions in this plan</p>
        <ul className="slist">
          {plan.cultureDimensions
            .filter((d) => d.included)
            .map((d) => (
              <li key={d.name}>
                {d.name}
                <span className="label ml-2">{d.type}</span>
                <span className="mt-1 block text-[12.5px] leading-relaxed text-graphite">
                  {d.why}
                </span>
              </li>
            ))}
        </ul>
        {plan.cultureDimensions.some((d) => !d.included) && (
          <>
            <p className="label mb-2 mt-5">Not in this plan</p>
            <ul className="slist">
              {plan.cultureDimensions
                .filter((d) => !d.included)
                .map((d) => (
                  <li key={d.name} className="!text-graphite">
                    {d.name} — {d.why}
                  </li>
                ))}
            </ul>
          </>
        )}
      </div>
      <div>
        <p className="label mb-2">Deliberately not measured</p>
        <ul className="slist slist--avoid">
          {module.excluded.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
        <p className="srule mt-4">
          There is no culture score. The dimensions are reported separately, because
          combining them would produce a single number that looks like a result and
          cannot be read back into any of the things it was made from. Intent to
          return belongs to the {module.intentToReturn}, not here.
        </p>
      </div>
    </div>
  );
}

export function CommercialLadderView({
  ladder,
  selected,
}: {
  ladder: CommercialLadder | null;
  selected: string | null;
}) {
  if (!ladder) return null;
  return (
    <div>
      <div className="sladder">
        {ladder.levels.map((l) => {
          const on = selected === l.level;
          const advanced = /Level D/i.test(l.level);
          return (
            <div
              key={l.level}
              className={`sladder__row${on ? " sladder__row--on" : ""}${
                advanced ? " sladder__row--advanced" : ""
              }`}
            >
              <p className="sladder__level">{l.level}</p>
              <p className="sladder__shows">{l.shows}</p>
              <p className="sladder__report">
                {l.reporting}
                {advanced ? " · advanced / optional" : ""}
              </p>
            </div>
          );
        })}
      </div>
      <p className="srule mt-4">
        Level 0 is store context and never counts as experience success. Levels A to C
        are reported as <em>commercially associated</em> — never as caused. Only Level
        D may support a causal estimate, within the limits of its design, and it is
        advanced and optional.
      </p>
    </div>
  );
}

export function PrivacyNote({ plan }: { plan: MeasurementPlan }) {
  if (!plan.privacy.length) return null;
  return (
    <div>
      <ul className="slist">
        {plan.privacy.map((p) => (
          <li key={p.slice(0, 40)}>{p}</li>
        ))}
      </ul>
      <p className="srule mt-4">
        Retention is configurable and no global default is set here. A weaker but
        privacy-safe method is allowed wherever it would otherwise take more data than
        the question needs.
      </p>
    </div>
  );
}
