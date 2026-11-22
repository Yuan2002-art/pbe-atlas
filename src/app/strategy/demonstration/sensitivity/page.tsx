import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/ui/Primitives";
import { demonstrationReady, getDemonstration } from "@/strategy/demonstration/package";
import { Block, SHELL } from "@/strategy/components/Parts";
import {
  DemoCaveat,
  DemoProvenance,
  DemoRail,
} from "@/strategy/demonstration/components/Marks";
import { SensitivityComparison } from "@/strategy/demonstration/components/Diagrams";
import { SENSITIVITY_TITLE } from "@/strategy/demonstration/public-copy";

/* ===========================================================================
   The sensitivity test.

   The strongest single argument the thesis makes, so it gets a page of its
   own rather than a section inside the Hero. Brand, market and activity are
   held constant and one input moves; everything downstream of it moves too.

   WHAT THE PAGE IS CAREFUL NOT TO SAY

   That either configuration is better. Neither has been tested on anyone.
   The claim is narrower and harder to argue with: the recommendation is a
   function of the inputs, so it is not a house style dressed up as analysis.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Sensitivity — demonstration",
  description:
    "Brand, market and activity held constant; only the objective changes. The primary layer, format, structure and measurement target all change with it.",
};

export default function SensitivityPage() {
  const demo = getDemonstration();

  if (!demonstrationReady(demo) || !demo.decisions.Hero || !demo.decisions.Sensitivity) {
    return (
      <>
        <PageHeader
          eyebrow="Decision system · demonstration"
          title={SENSITIVITY_TITLE}
          back={{ href: "/strategy/demonstration", label: "Demonstration" }}
        />
        <div className={SHELL}>
          <p className="text-[14px] text-graphite">
            The demonstration package is not installed here.
          </p>
        </div>
      </>
    );
  }

  const hero = demo.decisions.Hero;
  const variant = demo.decisions.Sensitivity;
  const scenario = demo.scenarioInputs.find((r) => /hero/i.test(r.case));
  const problems = demo.state.kind === "ok" ? demo.state.problems : [];

  return (
    <>
      <PageHeader
        eyebrow="Decision system · demonstration"
        title={SENSITIVITY_TITLE}
        lede="Same brand, same market, same activity. A different objective, and a different answer all the way down."
        ledeMax="62ch"
        back={{ href: "/strategy/demonstration", label: "Demonstration" }}
      />

      <div className={SHELL}>
        <DemoRail current="/strategy/demonstration/sensitivity" />
        <DemoCaveat />

        {/* ---- the two outcomes, side by side ------------------------------ */}
        <Block num="" title="The two recommendations">
          <div className="grid gap-4 lg:grid-cols-2">
            {[
              { title: "Technical Credibility", d: hero, changed: false },
              { title: "Community / Participation", d: variant, changed: true },
            ].map(({ title, d, changed }) => (
              <div
                key={title}
                className="rounded-[var(--radius-card)] border p-6"
                style={{
                  borderColor: changed ? "var(--blue)" : "var(--ink)",
                  background: changed ? "var(--blue-sunk)" : "var(--paper-raised)",
                  borderWidth: 2,
                }}
              >
                <p className="label">Objective</p>
                <p className="mt-1 text-[20px] leading-tight tracking-[-0.015em]">{title}</p>

                <dl className="mt-6 grid gap-4">
                  {(
                    [
                      ["Primary layer", d.primaryLayer],
                      ["Format", d.format.split(/;\s*/)[0]],
                      ["Participation structure", d.participationStructure],
                      ["Success stage", d.successStage],
                      ["Primary KPI", d.primaryKpi],
                    ] as const
                  ).map(([label, value]) => (
                    <div key={label}>
                      <dt className="label">{label}</dt>
                      <dd className="mt-0.5 text-[14.5px] leading-snug text-ink">
                        {value || "—"}
                      </dd>
                    </div>
                  ))}
                </dl>

                {d.primaryKpiStatus && (
                  <p className="mt-5">
                    <span className={d.primaryKpiStatus.includes("planned") ? "skpi__planned" : "label"}>
                      {d.primaryKpiStatus}
                    </span>
                  </p>
                )}
              </div>
            ))}
          </div>
        </Block>

        {/* ---- dimension by dimension -------------------------------------- */}
        <Block num="" title="What moved, and why" note="brand · market · activity held constant">
          <SensitivityComparison
            rows={demo.sensitivity}
            result={demo.sensitivityResult}
            heroObjective="Technical Credibility"
            variantObjective="Community / Participation"
          />
        </Block>

        {/* ---- the held-constant inputs ------------------------------------ */}
        {scenario && (
          <section className="sevidence">
            <p className="label mb-2">Held constant</p>
            <p className="max-w-[72ch] text-[13.5px] leading-relaxed text-graphite">
              {scenario.brand} · {scenario.activity} · {scenario.market}. All three are
              Scenario Inputs, supplied by the owner for the demonstration and not
              research findings. Only the objective was changed between the two
              columns above.
            </p>
          </section>
        )}

        <p className="flex flex-wrap gap-4">
          <Link href="/strategy/demonstration/compare" className="btn-primary">
            Three cases, three answers
          </Link>
          <Link href="/strategy/new" className="btn-quiet">
            Run the system on your own context
          </Link>
        </p>

        <DemoProvenance manifest={demo.manifest} problems={problems} />
      </div>
    </>
  );
}
