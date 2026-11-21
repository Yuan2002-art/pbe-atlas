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
  FormatPanel,
  LayerGrid,
  NeedsExperienceObjective,
  WhyNotFormats,
} from "@/strategy/components/Configuration";
import {
  DesignHandoffView,
  JourneyList,
  ProgrammeList,
  Unknowns,
  WhyNotTable,
} from "@/strategy/components/Brief";
import { GeneralChain, KpiPlan, MetricQuality } from "@/strategy/components/Measurement";
import { ScenarioSummary } from "@/strategy/components/Scenario";
import { STRATEGY_INTRO } from "@/strategy/public-copy";

/* ===========================================================================
   The generated Experience Brief — ten blocks, five screens.

   WHAT "GENERATED" MEANS HERE, AND WHAT IT DOES NOT

   Every line below was produced by the approved framework applied to the
   inputs in the address bar. No language model wrote any of it; the one
   assembled sentence, the experience strategy, is built from four parts the
   package requires it to name, and the rest is the framework's own wording
   carried through.

   THE TWO BLOCKS THAT ARE NEVER FOLDED AWAY

   08 Rationale and 09 Uncertainty. The first is how a client can argue with
   the recommendation; the second is what the recommendation does not know.
   Both sit in the primary layer at full size. A Brief that hid either would
   be more persuasive and less true, which is the trade this whole system
   exists to refuse.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Experience Brief",
  description:
    "The ten-block Brief, generated from the approved decision framework and the context supplied.",
};

export default async function BriefPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const input = decodeInput(await searchParams);
  const pkg = getFramework();
  const out = derive(pkg, input);

  /* No configuration, no Brief. The guard is the whole page here, because a
     Brief is the one artefact a reader will take away and act on. */
  if (out.needsExperienceObjective) {
    return (
      <>
        <PageHeader
          eyebrow="Decision system"
          title={STRATEGY_INTRO.brief.title}
          lede={STRATEGY_INTRO.brief.lede}
          ledeMax="62ch"
          back={{ href: "/strategy", label: "Strategy" }}
        />
        <div className={SHELL}>
          <StepRail current="/strategy/brief" input={input} />
          <Block num="" title="No Brief can be generated yet">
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

  if (!out.ok || !out.configuration || !out.format || !out.diagnosis) {
    return (
      <>
        <PageHeader
          eyebrow="Decision system"
          title={STRATEGY_INTRO.brief.title}
          lede={STRATEGY_INTRO.brief.lede}
          back={{ href: "/strategy", label: "Strategy" }}
        />
        <div className={SHELL}>
          <Blocked reason={out.blocked} input={input} />
        </div>
      </>
    );
  }

  const d = out.diagnosis;
  const m = out.measurement;

  return (
    <>
      <PageHeader
        eyebrow="Decision system · Experience Brief"
        title={input.brand || "Experience Brief"}
        lede={
          out.objectiveName
            ? `${out.objectiveName}${out.secondaryName ? ` and ${out.secondaryName}` : ""}${
                input.market ? ` · ${input.market}` : ""
              }`
            : undefined
        }
        ledeMax="62ch"
        back={{ href: "/strategy", label: "Strategy" }}
      />

      <div className={SHELL}>
        <StepRail current="/strategy/brief" input={input} />

        <div className="sbanner" role="note">
          <span className="sbanner__label">Generated Brief · Scenario Input</span>
          <p className="sbanner__text">
            Produced by applying the approved decision framework to the context
            supplied. The brand, activity, market and value position are Scenario
            Inputs, not research findings, and nothing here has been validated with
            consumers.
          </p>
        </div>

        <div className="sbrief">
          {/* ============ SCREEN 1 — THE RECOMMENDATION =================== */}
          <section className="sbrief__screen">
            <p className="sbrief__screenname">Screen 1 of 5 — the recommendation</p>

            <Block num="03" title="Experience strategy">
              <p className="sbrief__statement">{out.experienceStrategy}</p>
              <Rule>
                Assembled from the diagnosis: the audience, the objective, the
                mechanism and the baseline or proxy it rejects. The framework requires
                a strategy statement to name all four, so that it cannot be made to
                sound stronger by saying less.
              </Rule>
            </Block>

            <div className="mt-12" />

            <Block num="01" title="Context" note="Scenario Input">
              <ScenarioSummary input={input} />
            </Block>

            <div className="mt-12" />

            <Block num="02" title="Diagnosis">
              <div className="grid gap-x-12 gap-y-0 lg:grid-cols-2">
                <div>
                  <DerivedField label="Participation profile" field={d.participationProfile} />
                  <DerivedValue
                    label="Baseline"
                    value={
                      d.baseline.length
                        ? d.baseline.map((b) => b.what).join("; ")
                        : "No baseline is marked by the conditions in play."
                    }
                  />
                </div>
                <div>
                  <DerivedField label="Proof need" field={d.proofNeed} mono />
                  <DerivedField label="Culture need" field={d.cultureNeed} mono />
                </div>
              </div>
              <p className="srule" style={{ borderLeftColor: "var(--red)" }}>
                {d.rarityGuard}
              </p>
              <p className="mt-4">
                <Link
                  href={stepHref("/strategy/diagnosis", input)}
                  className="label-lg underline"
                  style={{ color: "var(--blue)" }}
                >
                  The full diagnosis →
                </Link>
              </p>
            </Block>

            <div className="mt-12" />

            <Block
              num="04"
              title="Configuration"
              note={out.configuration.coPrimary ? "two co-primary" : "one primary"}
            >
              <LayerGrid configuration={out.configuration} />
            </Block>
          </section>

          {/* ============ SCREEN 2 — FORM ================================= */}
          <section className="sbrief__screen">
            <p className="sbrief__screenname">Screen 2 of 5 — format and journey</p>

            <Block num="05" title="Format and journey">
              <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
                <div>
                  <FormatPanel format={out.format} />
                  <div className="mt-8">
                    <DerivedField label="Permanence" field={out.format.permanence} />
                  </div>
                </div>
                <div>
                  <p className="label mb-3">Why not the obvious alternative</p>
                  <WhyNotFormats format={out.format} />
                </div>
              </div>

              <div className="mt-10">
                <p className="label mb-4">Participant journey</p>
                <JourneyList moments={out.journey} />
              </div>
            </Block>
          </section>

          {/* ============ SCREEN 3 — PROGRAMME ============================ */}
          <section className="sbrief__screen">
            <p className="sbrief__screenname">Screen 3 of 5 — what it has to contain</p>
            <Block num="06" title="Programme and spatial requirements" note="not a floor plan">
              <ProgrammeList elements={out.programme} />
            </Block>
          </section>

          {/* ============ SCREEN 4 — MEASUREMENT ========================== */}
          <section className="sbrief__screen">
            <p className="sbrief__screenname">Screen 4 of 5 — how success would be shown</p>
            <Block num="07" title="Measurement">
              {m ? (
                <>
                  <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
                    <DerivedField label="Intended success stage" field={m.stage} mono />
                    {pkg.generalChain && (
                      <GeneralChain
                        chain={pkg.generalChain}
                        target={m.chain === "general chain" ? m.stage.value : null}
                      />
                    )}
                  </div>

                  <div className="mt-10">
                    <KpiPlan plan={m} />
                  </div>

                  <div className="mt-10 grid gap-8 lg:grid-cols-2">
                    <DerivedValue label="Method" value={m.method} />
                    <DerivedValue label="Interpretation limit" value={m.interpretationLimit} />
                  </div>

                  <div className="mt-10">
                    <p className="label mb-3">Metric quality</p>
                    <MetricQuality plan={m} axes={pkg.qualityAxes} />
                  </div>

                  <p className="mt-6">
                    <Link
                      href={stepHref("/strategy/measurement", input)}
                      className="label-lg underline"
                      style={{ color: "var(--blue)" }}
                    >
                      The full measurement plan — chains, culture module, privacy →
                    </Link>
                  </p>
                </>
              ) : (
                <p className="text-[14px] text-graphite">
                  This objective family has no measurement card in the approved
                  architecture, so no plan is derived for it.
                </p>
              )}
            </Block>
          </section>

          {/* ============ SCREEN 5 — THE ARGUMENT ========================= */}
          <section className="sbrief__screen">
            <p className="sbrief__screenname">Screen 5 of 5 — the argument, and its limits</p>

            <Block num="08" title="Why this, not that" note="never folded away">
              <WhyNotTable rows={out.rationale} />
            </Block>

            <div className="mt-12" />

            <Block num="09" title="Uncertainty">
              <Unknowns unknowns={out.unknowns} whatCouldChange={out.whatCouldChange} />
            </Block>

            <div className="mt-12" />

            <Block num="10" title="Design handoff" note="strategic qualities only">
              {out.designHandoff && <DesignHandoffView handoff={out.designHandoff} />}
            </Block>
          </section>
        </div>

        <FrameworkProvenance manifest={pkg.manifest} invariants={pkg.invariants}>
          <div>
            <p className="label mb-2">The ten blocks, as the framework defines them</p>
            <ul className="slist">
              {pkg.briefBlocks.map((b) => (
                <li key={b.block} className="!text-[13px]">
                  <strong style={{ color: "var(--ink)" }}>{b.block}</strong> — {b.content}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label mb-2">What the framework guards against</p>
            <ul className="slist">
              {pkg.failureModes.map((f) => (
                <li key={f.failure} className="!text-[13px]">
                  <strong style={{ color: "var(--ink)" }}>{f.failure}</strong> — {f.guard}
                </li>
              ))}
            </ul>
          </div>
        </FrameworkProvenance>
      </div>
    </>
  );
}
