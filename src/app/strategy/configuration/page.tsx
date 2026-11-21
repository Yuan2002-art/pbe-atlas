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
  FrameworkProvenance,
  SHELL,
  StepRail,
} from "@/strategy/components/Parts";
import {
  FormatPanel,
  LayerGrid,
  LayerRules,
  NeedsExperienceObjective,
  WhyNotFormats,
} from "@/strategy/components/Configuration";
import { JourneyList } from "@/strategy/components/Brief";
import { STRATEGY_INTRO } from "@/strategy/public-copy";

/* ===========================================================================
   Configuration — and only then, format.

   THE ORDER IS THE ARGUMENT

   Layers, permanence, format, journey. The package lists "every Brief
   recommends flagship" as a failure mode, and the guard against it is not a
   warning in the methodology — it is this sequence. A format chosen before
   the layers are decided is a format chosen for how it looks.

   WHY "NOT NEEDED" IS DRAWN

   A layer the framework switched off is a decision. Omitting it would leave
   the page showing only what was chosen, which reads as though the other two
   were never considered. The trade-off is the product.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Configuration",
  description:
    "Proof, Participation and Culture decided independently; the format follows from them.",
};

export default async function ConfigurationPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const input = decodeInput(await searchParams);
  const pkg = getFramework();
  const out = derive(pkg, input);

  /* The guard replaces the configuration rather than sitting above one. A
     reader skims the shape of a configuration and remembers it, so showing
     a provisional one would plant a recommendation the system did not
     make. */
  if (out.needsExperienceObjective) {
    return (
      <>
        <PageHeader
          eyebrow="Decision system"
          title={STRATEGY_INTRO.configuration.title}
          lede={STRATEGY_INTRO.configuration.lede}
          ledeMax="62ch"
          back={{ href: "/strategy", label: "Strategy" }}
        />
        <div className={SHELL}>
          <StepRail current="/strategy/configuration" input={input} />
          <Block num="04" title="Experience configuration" note="not yet derivable">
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

  if (!out.ok || !out.configuration || !out.format) {
    return (
      <>
        <PageHeader
          eyebrow="Decision system"
          title={STRATEGY_INTRO.configuration.title}
          lede={STRATEGY_INTRO.configuration.lede}
          back={{ href: "/strategy", label: "Strategy" }}
        />
        <div className={SHELL}>
          <Blocked reason={out.blocked} input={input} />
        </div>
      </>
    );
  }

  const cfg = out.configuration;

  return (
    <>
      <PageHeader
        eyebrow="Decision system"
        title={STRATEGY_INTRO.configuration.title}
        lede={STRATEGY_INTRO.configuration.lede}
        ledeMax="62ch"
        back={{ href: "/strategy", label: "Strategy" }}
      />

      <div className={SHELL}>
        <StepRail current="/strategy/configuration" input={input} />

        {/* ---- 04 CONFIGURATION ------------------------------------------ */}
        <Block
          num="04"
          title="Experience configuration"
          note={cfg.coPrimary ? "two co-primary layers" : "one primary layer"}
        >
          {cfg.noPrimaryReason && (
            <div className="sunknown mb-6">
              <p className="sunknown__what">No layer leads this configuration.</p>
              <p className="sunknown__why">{cfg.noPrimaryReason}</p>
              <p className="sunknown__resolve">
                Resolved by: adding the experience objective this one supports as the
                primary objective
              </p>
            </div>
          )}
          <LayerGrid configuration={cfg} />
          <LayerRules configuration={cfg} />
        </Block>

        {/* ---- 05 FORMAT ------------------------------------------------- */}
        <Block num="05" title="Format and place" note="chosen after the layers">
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
              <p className="srule mt-4">{out.format.guard}</p>
            </div>
          </div>
        </Block>

        {/* ---- journey ---------------------------------------------------- */}
        <Block num="" title="Participant journey" note="conditional moments are dashed">
          <JourneyList moments={out.journey} />
        </Block>

        <p>
          <Link href={stepHref("/strategy/measurement", input)} className="btn-primary">
            Define the measurement
          </Link>
        </p>

        <FrameworkProvenance manifest={pkg.manifest} invariants={pkg.invariants}>
          <div>
            <p className="label mb-2">The layer rules this screen applies</p>
            <ul className="slist">
              {pkg.layerRules.map((r) => (
                <li key={r.layer} className="!text-[13px]">
                  <strong style={{ color: "var(--ink)" }}>{r.layer}</strong> — {r.rule}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label mb-2">The format rules in the approved framework</p>
            <ul className="slist">
              {pkg.formatRules.map((r) => (
                <li key={r.configuration} className="!text-[13px]">
                  {r.configuration} → {r.candidateFormats.join(", ")}
                </li>
              ))}
            </ul>
            <p className="mt-2">
              A working list, not a taxonomy. Absence from it is not absence from a
              market.
            </p>
          </div>
        </FrameworkProvenance>
      </div>
    </>
  );
}
