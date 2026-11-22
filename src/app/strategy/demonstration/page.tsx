import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/ui/Primitives";
import { getDemonstration, demonstrationReady } from "@/strategy/demonstration/package";
import {
  DemoCaveat,
  DemoProvenance,
  DemoRail,
  ScenarioBand,
} from "@/strategy/demonstration/components/Marks";
import { ConfigurationComparison } from "@/strategy/demonstration/components/Diagrams";
import { SHELL } from "@/strategy/components/Parts";
import {
  DEMO_LEDE,
  DEMO_TAKEAWAY,
  DEMO_TITLE,
} from "@/strategy/demonstration/public-copy";

/* ===========================================================================
   The demonstration's way in.

   It leads with the flow the package names — Scenario → Decision Trace →
   Recommendation → Experience Brief → Measurement → Design Handoff →
   Compare Cases — and with the configuration comparison, because the
   comparison IS the thesis claim: three inputs, three different answers.

   WHY IT SITS UNDER STRATEGY AND NOT RESEARCH

   This is a worked example of the method, not a finding about the market.
   Filed under Research it would read as a fourth research domain; filed
   under Strategy it reads as what it is — the system, run once, in public.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Demonstration",
  description: DEMO_LEDE,
};

export default function DemonstrationIndex() {
  const demo = getDemonstration();

  if (!demonstrationReady(demo)) {
    return (
      <>
        <PageHeader
          eyebrow="Decision system"
          title={DEMO_TITLE}
          lede={DEMO_LEDE}
          back={{ href: "/strategy", label: "Strategy" }}
        />
        <div className={SHELL}>
          <div className="rounded-[var(--radius-card)] border border-dashed border-rule-strong bg-paper-sunk px-6 py-12 text-center">
            <p className="label-lg" style={{ color: "var(--ink)" }}>
              The demonstration package is not installed here
            </p>
            <p className="mx-auto mt-3 max-w-[52ch] text-[13.5px] leading-relaxed text-graphite">
              The approved Final Demonstration is a read-only import, like the research
              snapshot and the framework package. Without it this route has nothing to
              present, and it presents nothing rather than approximating it.
            </p>
          </div>
        </div>
      </>
    );
  }

  const problems = demo.state.kind === "ok" ? demo.state.problems : [];
  const rows = demo.scenarioInputs;
  const hero = rows.find((r) => /hero/i.test(r.case));

  const cases = [
    { key: "Hero", row: rows.find((r) => /hero/i.test(r.case)), decision: demo.decisions.Hero },
    { key: "Contrast A", row: rows.find((r) => /A$/i.test(r.case)), decision: demo.decisions.A },
    { key: "Contrast C", row: rows.find((r) => /C$/i.test(r.case)), decision: demo.decisions.C },
  ].filter((c) => c.decision);

  return (
    <>
      <PageHeader
        eyebrow="Decision system · demonstration"
        title={DEMO_TITLE}
        lede={DEMO_LEDE}
        ledeMax="62ch"
        back={{ href: "/strategy", label: "Strategy" }}
      />

      <div className={SHELL}>
        <DemoRail current="/strategy/demonstration" />

        <DemoCaveat whatThisIsNot={demo.whatThisIsNot} />

        {/* ---- the flow --------------------------------------------------- */}
        {demo.flow.length > 0 && (
          <section>
            <p className="label mb-3">What the demonstration walks through</p>
            <div className="sshape">
              {demo.flow.map((n, i) => (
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
          </section>
        )}

        {/* ---- the claim, as a picture ------------------------------------ */}
        <section>
          <p className="label-lg mb-1 border-b border-rule pb-2" style={{ color: "var(--ink)" }}>
            {DEMO_TAKEAWAY}
          </p>
          <p className="mb-6 max-w-[72ch] text-[13.5px] leading-relaxed text-graphite">
            The same framework, three times, from three different sets of inputs. What
            changes between the columns is the input; what the system did with it is
            the same method each time.
          </p>
          <ConfigurationComparison
            cases={cases.map((c) => ({
              key: c.key,
              name: c.row?.brand ?? c.key,
              objective: c.row?.objective ?? "",
              decision: c.decision!,
            }))}
          />
        </section>

        {/* ---- the Hero scenario ------------------------------------------ */}
        {hero && (
          <section>
            <p className="label-lg mb-4 border-b border-rule pb-2" style={{ color: "var(--ink)" }}>
              The Hero case starts here
            </p>
            <ScenarioBand row={hero} />
            <p className="mt-6">
              <Link href="/strategy/demonstration/hero" className="btn-primary">
                Follow the Hero case
              </Link>
            </p>
          </section>
        )}

        {/* ---- the other two ways in --------------------------------------- */}
        <section>
          <div className="grid gap-0 sm:grid-cols-2 sm:gap-x-12">
            <Link href="/strategy/demonstration/sensitivity" className="srow">
              <p className="srow__title">Change one input</p>
              <p className="srow__sub">
                Brand, market and activity held constant; only the objective moves. The
                primary layer, the format, the structure, the journey and the
                measurement target all move with it.
              </p>
            </Link>
            <Link href="/strategy/demonstration/compare" className="srow">
              <p className="srow__title">Compare the three cases</p>
              <p className="srow__sub">
                Sixteen dimensions side by side, plus the two condensed contrast briefs
                and what the demonstration does and does not establish.
              </p>
            </Link>
          </div>
        </section>

        {/* ---- owner assumptions ------------------------------------------- */}
        {demo.ownerAssumptions.length > 0 && (
          <section>
            <p className="label-lg mb-4 border-b border-rule pb-2" style={{ color: "var(--ink)" }}>
              The owner&rsquo;s demonstration assumptions
            </p>
            <p className="mb-5 max-w-[72ch] text-[13.5px] leading-relaxed text-graphite">
              Design choices made for the demonstration. They are scenario inputs, not
              research findings and not research truth, and they are listed in full
              here rather than buried in the cases they shape.
            </p>
            <div className="grid gap-3">
              {demo.ownerAssumptions.map((a, i) => (
                <div key={`${a.case}-${i}`} className="sunknown">
                  <p className="sunknown__resolve">{a.case}</p>
                  <p className="sunknown__why !mt-1">{a.assumption}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <DemoProvenance manifest={demo.manifest} problems={problems} />
      </div>
    </>
  );
}
