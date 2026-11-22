import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/ui/Primitives";
import { getFramework } from "@/strategy/framework/package";
import { FrameworkProvenance, SHELL } from "@/strategy/components/Parts";
import {
  NOT_A_MODEL,
  STRATEGY_INTRO,
  SYSTEM_DESCRIPTION,
  SYSTEM_SHAPE,
  SYSTEM_TITLE,
} from "@/strategy/public-copy";
import { STRATEGY_PATHS } from "@/strategy/demonstration/public-copy";

/* ===========================================================================
   The decision system's way in.

   WHY THIS IS A SEPARATE ROUTE AND NOT A RESEARCH PAGE

   The Atlas now does two different things and they are not the same kind of
   object. The map, the register, the brands, the events and the research
   layer are evidence you read. This is a method you use. Folding the second
   into the first would make the research pages feel like a product and the
   product feel like a claim, and both would be wrong.

   So: Research keeps its name and its pages are untouched. Strategy is a new
   primary entry, and the header says which is which — explore the evidence,
   or use the decision system.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Strategy",
  description: SYSTEM_DESCRIPTION,
};

export default function StrategyLanding() {
  const pkg = getFramework();
  const absent = pkg.state.kind === "absent";
  const problems = pkg.state.kind === "ok" ? pkg.state.problems : [];

  return (
    <>
      <PageHeader
        eyebrow={STRATEGY_INTRO.landing.eyebrow}
        title="Use the method"
        lede="The research says what performance brands do and where the public record stops. This is the other half: a method for deciding what to build, and how its success would be shown."
        ledeMax="62ch"
      />

      <div className={SHELL}>
        <section className="shero">
          <div>
            <h2 className="shero__title">{SYSTEM_TITLE}</h2>
            <p className="shero__lede">{SYSTEM_DESCRIPTION}</p>

            <div className="sshape" aria-label="The shape of the system">
              {SYSTEM_SHAPE.map((n, i) => (
                <span key={n} className="flex items-center gap-2">
                  {i > 0 && (
                    <span aria-hidden className="sshape__arrow">
                      →
                    </span>
                  )}
                  <span className="sshape__node">{n}</span>
                </span>
              ))}
            </div>

            <p className="mt-9 flex flex-wrap items-center gap-4">
              {absent ? (
                <span className="label-lg" style={{ color: "var(--red)" }}>
                  The approved framework package is not installed here.
                </span>
              ) : (
                <>
                  <Link href="/strategy/new" className="btn-primary">
                    {STRATEGY_PATHS.build.title}
                  </Link>
                  <Link href="/strategy/demonstration" className="btn-quiet">
                    {STRATEGY_PATHS.demonstration.title}
                  </Link>
                </>
              )}
            </p>
          </div>

          <div className="flex flex-col gap-5">
            {pkg.flow.length > 0 && (
              <div className="rounded-[var(--radius-card)] border border-rule bg-paper-raised p-5">
                <p className="label mb-3">The method, in full</p>
                <ol className="slist">
                  {pkg.flow.map((s, i) => (
                    <li key={s} className="!pl-7 !text-[14px]">
                      <span
                        className="data absolute left-0 top-[0.15em] text-pencil"
                        aria-hidden
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <div className="rounded-[var(--radius-card)] border border-dashed border-rule-strong bg-paper-sunk p-5">
              <p className="label mb-2">Not a model</p>
              <p className="text-[13px] leading-relaxed text-graphite">{NOT_A_MODEL}</p>
            </div>
          </div>
        </section>

        {/* ---- the two other ways in --------------------------------------
            The demonstration is no longer "future": it is approved at v0.1
            and finished, so it sits beside the system as a second way in
            rather than as something still to come. */}
        <section>
          <p className="label-lg mb-4 border-b border-rule pb-2" style={{ color: "var(--ink)" }}>
            Or read a finished one
          </p>
          <div className="grid gap-0 sm:grid-cols-2 sm:gap-x-12">
            <Link href="/strategy/demonstration" className="srow">
              <p className="srow__title">{STRATEGY_PATHS.demonstration.title}</p>
              <p className="srow__sub">{STRATEGY_PATHS.demonstration.line}</p>
            </Link>
            <Link href="/strategy/archetypes" className="srow">
              <p className="srow__title">{STRATEGY_INTRO.archetypes.title}</p>
              <p className="srow__sub">
                {STRATEGY_INTRO.archetypes.lede} Three worked Briefs you can read end to
                end, and load into the system to see it reproduce them.
              </p>
            </Link>
          </div>
        </section>

        {/* ---- the link back to the evidence ------------------------------ */}
        <section className="sevidence">
          <p className="label mb-2">Where the framework came from</p>
          <p className="max-w-[72ch] text-[13.5px] leading-relaxed text-graphite">
            Every rule in this system was derived from the research layer and approved
            separately from it. The research is the evidence and the reading; this is
            the method. They are kept apart on purpose, and the link runs one way — a
            recommendation may cite the research, and the research never changes
            because of a recommendation.
          </p>
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/research" className="label-lg underline" style={{ color: "var(--blue)" }}>
              The research layer →
            </Link>
            <Link href="/research/gaps" className="label-lg underline" style={{ color: "var(--blue)" }}>
              Where the evidence runs out →
            </Link>
          </p>
        </section>

        <FrameworkProvenance
          manifest={pkg.manifest}
          invariants={pkg.invariants}
          problems={problems}
        >
          <p>
            This system consumes an owner-approved framework package: a decision
            framework, a measurement architecture and a Brief system, each approved at
            version 0.1. Nothing on these pages is derived independently from the
            evidence records, and no rule here was invented by the interface.
          </p>
          {pkg.manifest?.productState.final_demonstration === "not_started" && (
            <p>
              The final demonstration has not started. The three archetypes are system
              tests with no brand attached, and the demonstration scenarios are owner
              decisions about what to show later.
            </p>
          )}
        </FrameworkProvenance>
      </div>
    </>
  );
}
