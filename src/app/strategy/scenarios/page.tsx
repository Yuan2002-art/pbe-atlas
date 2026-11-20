import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/ui/Primitives";
import { getFramework } from "@/strategy/framework/package";
import { SHELL, ScenarioBanner } from "@/strategy/components/Parts";
import { STRATEGY_INTRO } from "@/strategy/public-copy";

/* ===========================================================================
   The future demonstration scenarios.

   WHY THEY GET A PAGE OF THEIR OWN, AND A QUIET ONE

   Three brands, three markets, three objectives have been chosen for a
   demonstration that has not started. Leaving them out would hide a decision
   the project has made; putting them anywhere near the archetypes or a
   generated Brief would let them read as finished work. So: their own route,
   their own warning, every cell labelled Scenario Input, and nothing on the
   page that looks like an output.

   **No Brief is generated here, and no control offers to generate one.** The
   final demonstration has not started, and a system that would happily
   produce a Brief for "Arc'teryx × Vancouver" on request is a system that
   has quietly started it.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Future demonstration",
  description:
    "Owner-selected scenarios for a demonstration that has not started. Every value is a Scenario Input.",
};

export default function ScenariosPage() {
  const pkg = getFramework();
  const state = pkg.manifest?.productState ?? {};

  return (
    <>
      <PageHeader
        eyebrow="Decision system"
        title={STRATEGY_INTRO.scenarios.title}
        lede={STRATEGY_INTRO.scenarios.lede}
        ledeMax="62ch"
        back={{ href: "/strategy", label: "Strategy" }}
      />

      <div className={SHELL}>
        <ScenarioBanner />

        {pkg.scenarios.length === 0 ? (
          <p className="text-[14px] text-graphite">
            No demonstration scenarios were read from the framework package.
          </p>
        ) : (
          <div className="grid gap-4 lg:grid-cols-3">
            {pkg.scenarios.map((s) => (
              <div
                key={s.role}
                className="rounded-[var(--radius-sm)] border border-dashed border-rule-strong bg-paper-sunk p-5"
              >
                <p className="label mb-3">{s.role}</p>
                <dl className="grid gap-3">
                  {(
                    [
                      ["Brand", s.brand],
                      ["Activity", s.activity],
                      ["Market", s.market],
                      ["Strategic objective", s.objective],
                      ["Related system test", s.relatedArchetype],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label}>
                      <dt className="label">
                        {label}
                        {label !== "Related system test" && (
                          <span className="ml-2" style={{ color: "var(--red)" }}>
                            Scenario Input
                          </span>
                        )}
                      </dt>
                      <dd className="mt-0.5 text-[14.5px] leading-snug">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        )}

        <section className="sevidence">
          <p className="label mb-2">What has and has not happened</p>
          <ul className="slist">
            <li className="!text-[13.5px]">
              Value position for each scenario: not yet supplied. It will be recorded
              later, as a Scenario Input.
            </li>
            <li className="!text-[13.5px]">
              No Brief has been generated for any of them, and the system does not offer
              to generate one.
            </li>
            <li className="!text-[13.5px]">
              Final demonstration: {state.final_demonstration?.replace(/_/g, " ") ?? "not reported"}.
              Spatial design: {state.spatial_design?.replace(/_/g, " ") ?? "not reported"}.
            </li>
            <li className="!text-[13.5px]">
              None of this is a research finding. The brand, market and value-position
              assumptions are owner decisions about what to demonstrate, and the Atlas
              holds no evidence that any of these experiences exist.
            </li>
          </ul>
          <p className="mt-4">
            <Link
              href="/strategy/archetypes"
              className="label-lg underline"
              style={{ color: "var(--blue)" }}
            >
              The three system tests these relate to →
            </Link>
          </p>
        </section>
      </div>
    </>
  );
}
