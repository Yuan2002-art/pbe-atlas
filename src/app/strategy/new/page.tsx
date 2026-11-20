import type { Metadata } from "next";

import { PageHeader } from "@/components/ui/Primitives";
import { getAtlas } from "@/lib/queries";
import { getFramework } from "@/strategy/framework/package";
import { decodeInput, type SearchParams } from "@/strategy/engine/input";
import { ContextForm } from "@/strategy/components/ContextForm";
import { Blocked, FrameworkProvenance, SHELL, StepRail } from "@/strategy/components/Parts";
import { STRATEGY_INTRO } from "@/strategy/public-copy";

export const metadata: Metadata = {
  title: "Define the context",
  description:
    "Brand, activity, market, objective and value position — the five inputs the decision framework works from.",
};

/* The form is prefilled from the query string, so an archetype preset, a
   scenario, or a link somebody sent you all open here with their values in
   place and editable. */
export default async function NewStrategy({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const input = decodeInput(params);
  const pkg = getFramework();

  if (pkg.state.kind === "absent") {
    return (
      <>
        <PageHeader
          eyebrow="Decision system"
          title={STRATEGY_INTRO.input.title}
          lede={STRATEGY_INTRO.input.lede}
          back={{ href: "/strategy", label: "Strategy" }}
        />
        <div className={SHELL}>
          <Blocked
            reason="The approved framework package is not installed here, so there is nothing to apply."
            input={input}
          />
        </div>
      </>
    );
  }

  const atlas = getAtlas();
  const hints: Record<string, string> = {};
  for (const f of pkg.inputFields) hints[f.name] = f.ifUnknown;

  return (
    <>
      <PageHeader
        eyebrow="Decision system"
        title={STRATEGY_INTRO.input.title}
        lede={STRATEGY_INTRO.input.lede}
        ledeMax="62ch"
        back={{ href: "/strategy", label: "Strategy" }}
      />

      <div className={SHELL}>
        <StepRail current="/strategy/new" input={input} />

        <ContextForm
          initial={input}
          hints={hints}
          brands={atlas.brands
            .map((b) => ({ slug: b.slug, name: b.name }))
            .sort((a, b) => a.name.localeCompare(b.name))}
          objectives={pkg.objectives.map((o) => ({
            key: o.key,
            name: o.name,
            isDefault: o.isDefault,
            status: o.status,
            thinEvidence: o.thinEvidence,
            defaultSuccessStage: o.defaultSuccessStage,
          }))}
          conditions={pkg.contextConditions.map((c) => ({
            key: c.key,
            name: c.name,
            meaning: c.meaning,
            status: c.status,
            directional: c.directional,
            invariant: c.invariant,
          }))}
        />

        <FrameworkProvenance manifest={pkg.manifest} invariants={pkg.invariants}>
          <p>
            The five input groups and their unknown-handling rules come from the
            approved decision framework. Nothing typed here is stored: the whole
            scenario travels in the address bar, which is why a diagnosis can be sent
            as a link and reopened unchanged.
          </p>
        </FrameworkProvenance>
      </div>
    </>
  );
}
