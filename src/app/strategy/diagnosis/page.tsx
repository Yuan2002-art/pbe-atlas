import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/ui/Primitives";
import { cardsForBrand, getBrand } from "@/lib/queries";
import { getFramework } from "@/strategy/framework/package";
import { derive } from "@/strategy/engine/derive";
import { conditionOn, decodeInput, stepHref, type SearchParams } from "@/strategy/engine/input";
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
import { NeedsExperienceObjective } from "@/strategy/components/Configuration";
import { EvidenceContext, ScenarioSummary } from "@/strategy/components/Scenario";
import { STRATEGY_INTRO } from "@/strategy/public-copy";

/* ===========================================================================
   Diagnosis — the screen that has to exist before any format is chosen.

   WHAT IT IS FOR

   A brief that opens with a recommendation is an opinion. This screen is the
   argument the recommendation rests on: who the experience is for, what the
   market already treats as standard, and what the objective needs. Put it
   after the format and the format becomes the thing being justified; put it
   first and the format becomes a consequence.

   THE ONE THING IT MUST NOT DO

   Treat rarity as opportunity. The package is explicit — a configuration
   that is rare in a collected dataset is a hypothesis to test, never a
   recommendation by itself — and that sentence is printed under the
   differentiation block every time, not tucked into methodology.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Diagnosis",
  description:
    "Who the experience is for, what is already baseline, and what the objective needs — before any format is chosen.",
};

export default async function DiagnosisPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const input = decodeInput(await searchParams);
  const pkg = getFramework();
  const out = derive(pkg, input);

  if (!out.ok || !out.diagnosis) {
    return (
      <>
        <PageHeader
          eyebrow="Decision system"
          title={STRATEGY_INTRO.diagnosis.title}
          lede={STRATEGY_INTRO.diagnosis.lede}
          back={{ href: "/strategy", label: "Strategy" }}
        />
        <div className={SHELL}>
          <Blocked reason={out.blocked} input={input} />
        </div>
      </>
    );
  }

  const d = out.diagnosis;
  const brand = input.brandFromAtlas ? getBrand(input.brand) : undefined;
  const cards = brand ? cardsForBrand(brand.slug) : [];
  /* Only the conditions that bear on this configuration, and only the ones
     left switched on. Printing all six would present a set of watch
     variables as a standing description of every market. */
  const inPlay = new Set(d.conditionsInPlay);
  const liveConditions = pkg.contextConditions.filter(
    (c) => c.directional && inPlay.has(c.key) && conditionOn(c, input),
  );
  const weak = pkg.contextConditions.filter((c) => !c.directional && inPlay.has(c.key));
  const switchedOff = pkg.contextConditions.filter(
    (c) => c.directional && !conditionOn(c, input),
  );

  return (
    <>
      <PageHeader
        eyebrow="Decision system"
        title={STRATEGY_INTRO.diagnosis.title}
        lede={STRATEGY_INTRO.diagnosis.lede}
        ledeMax="62ch"
        back={{ href: "/strategy", label: "Strategy" }}
      />

      <div className={SHELL}>
        <StepRail current="/strategy/diagnosis" input={input} />

        {/* ---- 01 CONTEXT ------------------------------------------------ */}
        <Block num="01" title="Context" note="Scenario Input">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <ScenarioSummary input={input} />
            {brand && <EvidenceContext brand={brand} cards={cards} />}
          </div>
        </Block>

        {/* ---- the objective --------------------------------------------- */}
        <Block num="" title="The objective, and how well it is evidenced">
          <div className="grid gap-8 lg:grid-cols-2">
            <DerivedValue
              label="Primary objective"
              value={
                <>
                  {out.objectiveName}
                  {out.secondaryName && (
                    <span className="text-graphite"> + {out.secondaryName}</span>
                  )}
                </>
              }
            >
              {out.exploratory && (
                <Rule>
                  This family is Custom / Exploratory. It can be chosen, and no evidence
                  base exists for typical configurations under it — the Brief says so
                  rather than presenting the result as equally grounded.
                </Rule>
              )}
              {out.thinEvidence && !out.exploratory && (
                <Rule from="Research traceability">
                  The research records this family as thin: {out.thinEvidence}.
                </Rule>
              )}
            </DerivedValue>

            <div>
              <p className="label mb-2">Context conditions in play</p>
              <ul className="slist">
                {liveConditions.map((c) => (
                  <li key={c.key} className="!text-[13.5px]">
                    <strong style={{ color: "var(--ink)" }}>{c.name}</strong> —{" "}
                    <span className="text-graphite">{c.meaning}</span>
                  </li>
                ))}
                {weak.map((c) => (
                  <li key={c.key} className="!text-[13.5px] !text-graphite">
                    <strong>{c.name}</strong> — {c.status}. {c.invariant}
                  </li>
                ))}
                {switchedOff.map((c) => (
                  <li key={c.key} className="!text-[13.5px] !text-pencil line-through">
                    <strong>{c.name}</strong> — switched off for this scenario
                  </li>
                ))}
              </ul>
              <p className="srule mt-3">
                Watch variables, not findings, and only the ones that bear on this
                configuration are listed. Any of them can be switched off on the
                context screen, and the diagnosis changes when you do.
              </p>
            </div>
          </div>
        </Block>

        {/* ---- 02 DIAGNOSIS ---------------------------------------------- */}
        <Block num="02" title="Diagnosis">
          <div className="grid gap-x-12 gap-y-2 lg:grid-cols-2">
            <div>
              <DerivedField label="Participation profile" field={d.participationProfile} />

              <div className="sderived">
                <span className="sderived__label">Baseline — what is already standard</span>
                {d.baseline.length === 0 ? (
                  <p className="sderived__value">
                    Nothing in the conditions you left switched on marks a baseline for
                    this configuration.
                  </p>
                ) : (
                  <ul className="slist mt-1">
                    {d.baseline.map((b) => (
                      <li key={b.what} className="!text-[16px]">
                        {b.what}
                        <Rule>{b.because}</Rule>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="sderived">
                <span className="sderived__label">Differentiation opportunity</span>
                {d.differentiation.length === 0 ? (
                  <p className="sderived__value">
                    The conditions in play do not locate a differentiator for this
                    objective.
                  </p>
                ) : (
                  d.differentiation.map((x) => (
                    <div key={x.source + x.value} className="mb-4">
                      <p className="sderived__value">{x.value}</p>
                      <Rule from={x.source}>{x.because}</Rule>
                    </div>
                  ))
                )}
                <p className="srule" style={{ borderLeftColor: "var(--red)" }}>
                  {d.rarityGuard}
                </p>
              </div>
            </div>

            <div>
              <DerivedField label="Proof need" field={d.proofNeed} mono />
              {d.proofConditional && (
                <p className="slayer__cond mb-6" role="note">
                  <strong>Conditional.</strong> {d.proofConditional}
                </p>
              )}

              <DerivedField label="Culture need" field={d.cultureNeed} mono />
              {d.cultureDedicated && (
                <DerivedField label="Dedicated or layered" field={d.cultureDedicated} />
              )}

              <DerivedValue
                label="Participation structure"
                mono
                value={
                  d.participationStructure.value.length
                    ? d.participationStructure.value.join(" + ")
                    : "not applicable — no participation layer is needed"
                }
              >
                <Rule from={d.participationStructure.source}>
                  {d.participationStructure.because}
                </Rule>
              </DerivedValue>
            </div>
          </div>
        </Block>

        {/* The owner's guard is a diagnosis state, so it is returned here as
            well as on the screens downstream -- this is where a reader is
            asking what the inputs imply, and "they do not imply a
            configuration yet" is the answer. */}
        {out.needsExperienceObjective ? (
          <Block num="" title="No experience configuration yet" note="not yet derivable">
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
        ) : (
          <p>
            <Link href={stepHref("/strategy/configuration", input)} className="btn-primary">
              Configure the experience
            </Link>
          </p>
        )}

        <FrameworkProvenance manifest={pkg.manifest} invariants={pkg.invariants}>
          <div>
            <p className="label mb-2">The diagnosis steps this screen runs</p>
            <ul className="slist">
              {pkg.diagnosisSteps
                .filter((s) => s.flowStage === "DIAGNOSIS" || s.flowStage === "INPUT")
                .map((s) => (
                  <li key={s.name} className="!text-[13px]">
                    <strong style={{ color: "var(--ink)" }}>{s.name}</strong> — {s.question}
                  </li>
                ))}
            </ul>
          </div>
        </FrameworkProvenance>
      </div>
    </>
  );
}
