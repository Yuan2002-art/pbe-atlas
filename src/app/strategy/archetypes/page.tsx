import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/ui/Primitives";
import { getFramework } from "@/strategy/framework/package";
import { SHELL, TestArchetypeBanner } from "@/strategy/components/Parts";
import { STRATEGY_INTRO } from "@/strategy/public-copy";

export const metadata: Metadata = {
  title: "System tests",
  description:
    "Three worked archetype Briefs approved with the framework. System tests, with no brand assigned.",
};

/* The archetypes are the framework's own worked examples. They are rendered
   as written and never regenerated — which is what makes them usable as QA:
   `npm run validate` runs the engine on their inputs and reports every place
   the two disagree. */
export default function ArchetypeIndex() {
  const pkg = getFramework();

  return (
    <>
      <PageHeader
        eyebrow="Decision system"
        title={STRATEGY_INTRO.archetypes.title}
        lede={STRATEGY_INTRO.archetypes.lede}
        ledeMax="62ch"
        back={{ href: "/strategy", label: "Strategy" }}
      />

      <div className={SHELL}>
        <TestArchetypeBanner />

        {pkg.archetypes.length === 0 ? (
          <p className="text-[14px] text-graphite">
            No archetypes were read from the framework package.
          </p>
        ) : (
          <div className="grid gap-0 sm:gap-x-12 lg:grid-cols-3">
            {pkg.archetypes.map((a) => (
              <Link key={a.id} href={`/strategy/archetypes/${a.id}`} className="srow">
                <p className="label mb-2">{a.label}</p>
                <p className="srow__title">{a.archetype}</p>
                <p className="srow__sub">
                  {a.configuration?.experienceStrategy.slice(0, 180)}
                  {(a.configuration?.experienceStrategy.length ?? 0) > 180 ? "…" : ""}
                </p>
              </Link>
            ))}
          </div>
        )}

        <section className="sevidence">
          <p className="label mb-2">What these are for</p>
          <p className="max-w-[76ch] text-[13.5px] leading-relaxed text-graphite">
            Each one applies the same framework by hand, end to end, to a different
            primary layer. Together they prove the system does not produce one answer
            for every question: one is participation-led, one proof-led, one
            culture-led, none of them defaults to a flagship, and none activates all
            three layers. Each page carries a control that loads its context into the
            system so you can watch the engine reach the same configuration.
          </p>
        </section>
      </div>
    </>
  );
}
