import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/ui/Primitives";
import { getFramework } from "@/strategy/framework/package";
import { derive } from "@/strategy/engine/derive";
import { decodeInput, stepHref, type SearchParams } from "@/strategy/engine/input";
import {
  Blocked,
  Block,
  DerivedField,
  DerivedValue,
  FrameworkProvenance,
  Rule,
  SHELL,
  StepRail,
} from "@/strategy/components/Parts";
import {
  CommercialLadderView,
  CultureValuation,
  GeneralChain,
  KpiPlan,
  MetricQuality,
  PrivacyNote,
  ProofChainRail,
} from "@/strategy/components/Measurement";
import { ProgrammeList } from "@/strategy/components/Brief";
import { NeedsExperienceObjective } from "@/strategy/components/Configuration";
import { STRATEGY_INTRO } from "@/strategy/public-copy";

/* ===========================================================================
   Measurement — the half of the product the research exists because of.

   The gap synthesis found that brands can describe these experiences and the
   public record rarely shows what they are worth. This screen is the
   framework's answer to that, and the thing it refuses to do is the point:
   where the real outcome cannot be measured yet, it says so and leaves the
   slot empty rather than filling it with attendance.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Measurement",
  description:
    "One success stage, one primary KPI, the method behind it and the limits on what it can be read to mean.",
};

export default async function MeasurementPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const input = decodeInput(await searchParams);
  const pkg = getFramework();
  const out = derive(pkg, input);

  /* The guard withholds everything downstream of the configuration, this
     screen included. A measurement plan is keyed on the objective rather
     than the configuration, so one could technically be derived here -- but
     a plan shown beneath a configuration that does not exist reads as part
     of a recommendation, and there is no recommendation. One rule, applied
     to the whole flow: no configuration, nothing after it. */
  if (out.needsExperienceObjective) {
    return (
      <>
        <PageHeader
          eyebrow="Decision system"
          title={STRATEGY_INTRO.measurement.title}
          lede={STRATEGY_INTRO.measurement.lede}
          ledeMax="62ch"
          back={{ href: "/strategy", label: "Strategy" }}
        />
        <div className={SHELL}>
          <StepRail current="/strategy/measurement" input={input} />
          <Block num="" title="No measurement plan yet" note="not yet derivable">
            <NeedsExperienceObjective
              state={out.needsExperienceObjective}
              hrefFor={(key) =>
                stepHref("/strategy/configuration", {
                  ...input,
                  objectiveSecondary: input.objective,
                  objective: key,
                })
              }
            />
          </Block>
        </div>
      </>
    );
  }

  if (!out.ok || !out.measurement) {
    return (
      <>
        <PageHeader
          eyebrow="Decision system"
          title={STRATEGY_INTRO.measurement.title}
          lede={STRATEGY_INTRO.measurement.lede}
          back={{ href: "/strategy", label: "Strategy" }}
        />
        <div className={SHELL}>
          <Blocked reason={out.blocked} input={input} />
        </div>
      </>
    );
  }

  const m = out.measurement;
  const proofSelected =
    out.configuration?.layers.some((l) => l.layer === "PROOF" && l.role !== "Not needed") ??
    false;
  const cultureSelected =
    out.configuration?.layers.some((l) => l.layer === "CULTURE" && l.role !== "Not needed") ??
    false;
  const commercial = m.ladderLevel !== null;

  return (
    <>
      <PageHeader
        eyebrow="Decision system"
        title={STRATEGY_INTRO.measurement.title}
        lede={STRATEGY_INTRO.measurement.lede}
        ledeMax="62ch"
        back={{ href: "/strategy", label: "Strategy" }}
      />

      <div className={SHELL}>
        <StepRail current="/strategy/measurement" input={input} />

        {/* ---- the intended success stage -------------------------------- */}
        <Block num="07" title="Intended success stage" note={m.objective}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <DerivedField label="Success stage" field={m.stage} mono />
            {pkg.generalChain && (
              <GeneralChain
                chain={pkg.generalChain}
                target={m.chain === "general chain" ? m.stage.value : null}
              />
            )}
          </div>
        </Block>

        {/* ---- the proof chain, separately ------------------------------- */}
        {proofSelected && pkg.proofChain && (
          <Block num="" title="Proof chain" note="never merged with the general chain">
            <ProofChainRail
              chain={pkg.proofChain}
              stages={pkg.proofStages}
              target={m.proofStage}
            />
            {!m.proofStage && (
              <p className="srule mt-4">
                The framework sets a Proof-chain target only where the objective sits on
                that chain. Proof is supporting here, so the target is a plan decision:
                what the operating records can show is Presented and Used; everything
                after that needs consumer-side validation.
              </p>
            )}
          </Block>
        )}

        {/* ---- the KPI plan ---------------------------------------------- */}
        <Block num="" title="KPI plan" note={`ceiling ${m.ceiling.max}`}>
          <KpiPlan plan={m} />

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div>
              <DerivedValue label="Collection method" value={m.method} />
              {m.window && <DerivedField label="Time window" field={m.window} />}
            </div>
            <div>
              <DerivedValue label="Interpretation limit" value={m.interpretationLimit} />
              <DerivedValue label="What would count as failure" value={m.failureCondition} />
            </div>
          </div>

          <div className="mt-6">
            <p className="label mb-2">Wrong proxies — what this KPI is not</p>
            <p className="max-w-[72ch] text-[13.5px] leading-relaxed text-graphite">
              {m.wrongProxies}
            </p>
          </div>
        </Block>

        {/* ---- metric quality -------------------------------------------- */}
        <Block num="" title="Metric quality" note="four axes, never combined">
          <MetricQuality plan={m} axes={pkg.qualityAxes} />
        </Block>

        {/* ---- consumer validation --------------------------------------- */}
        <Block num="" title="Consumer validation">
          <div className="grid gap-8 lg:grid-cols-2">
            <DerivedValue label="Required" value={m.consumerValidation.required}>
              {m.consumerValidation.status && <Rule>{m.consumerValidation.status}</Rule>}
            </DerivedValue>
            <div>
              {m.consumerValidation.constructs.length > 0 ? (
                <>
                  <p className="label mb-2">Constructs this plan would need</p>
                  <ul className="slist">
                    {m.consumerValidation.constructs.map((c) => {
                      const cv = pkg.consumerValidation.find((x) => x.construct === c);
                      return (
                        <li key={c}>
                          <strong style={{ color: "var(--ink)" }}>{c}</strong>
                          {cv && (
                            <span className="mt-1 block text-[12.5px] leading-relaxed text-graphite">
                              Ask: {cv.ask}. When: {cv.when}. Comparison: {cv.comparison}.
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </>
              ) : (
                <p className="text-[14px] leading-relaxed text-graphite">
                  No consumer-side construct is required by the primary KPI for this
                  objective.
                </p>
              )}
              <p className="srule mt-4">
                Consumer validation is planned, not executed. Nothing on this page
                reports a consumer-side result, and none exists.
              </p>
            </div>
          </div>
        </Block>

        {/* ---- culture valuation ----------------------------------------- */}
        {cultureSelected && (
          <Block num="" title="Culture valuation module" note="no composite score">
            <CultureValuation plan={m} module={pkg.cultureModule} />
          </Block>
        )}

        {/* ---- commercial linkage ---------------------------------------- */}
        {commercial && (
          <Block num="" title="Commercial linkage" note={m.ladderLevel ?? undefined}>
            <CommercialLadderView ladder={pkg.commercialLadder} selected={m.ladderLevel} />
          </Block>
        )}

        {/* ---- privacy ---------------------------------------------------- */}
        <Block num="" title="Privacy and consent">
          <PrivacyNote plan={m} />
        </Block>

        {/* ---- 06 PROGRAMME ----------------------------------------------- */}
        <Block num="06" title="Programme and spatial requirements" note="not a floor plan">
          <ProgrammeList elements={out.programme} />
        </Block>

        <p>
          <Link href={stepHref("/strategy/brief", input)} className="btn-primary">
            Generate the Brief
          </Link>
        </p>

        <FrameworkProvenance manifest={pkg.manifest} invariants={pkg.invariants}>
          {pkg.chainRules && (
            <div>
              <p className="label mb-2">What is not equal to what</p>
              <ul className="slist">
                {[...pkg.chainRules.notEqual, ...pkg.chainRules.guards].map((r) => (
                  <li key={r} className="!text-[13px]">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {pkg.kpiRule && (
            <p>
              The KPI rule: {pkg.kpiRule.primary} primary outcome KPI,{" "}
              {pkg.kpiRule.process} process KPIs, at most{" "}
              {pkg.kpiRule.diagnosticOptional} diagnostic and{" "}
              {pkg.kpiRule.businessLinkageOptional} business-linkage KPI; ceiling{" "}
              {pkg.kpiRule.ceiling}, or {pkg.kpiRule.ceilingCoPrimary} with a co-primary
              configuration. A consumer-side primary that cannot be measured stays
              &ldquo;{pkg.kpiRule.unmeasurablePrimary}&rdquo; and is never replaced by a
              proxy.
            </p>
          )}
        </FrameworkProvenance>
      </div>
    </>
  );
}
