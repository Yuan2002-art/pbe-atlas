import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/ui/Primitives";
import { demonstrationReady, getDemonstration } from "@/strategy/demonstration/package";
import { Block, SHELL } from "@/strategy/components/Parts";
import {
  DemoCaveat,
  DemoProvenance,
  DemoRail,
  ScenarioBand,
} from "@/strategy/demonstration/components/Marks";
import {
  CompareTable,
  ConfigurationComparison,
} from "@/strategy/demonstration/components/Diagrams";
import { ContrastCard } from "@/strategy/demonstration/components/HeroParts";
import { DEMO_TAKEAWAY } from "@/strategy/demonstration/public-copy";

/* ===========================================================================
   Compare cases.

   Sixteen dimensions across three cases, the two condensed contrast briefs,
   and the demonstration's own assessment of what it does and does not show.

   THE SENTENCE THIS PAGE EXISTS TO EARN, AND THE ONE IT MUST NOT SAY

   Earns: different inputs produce different recommendations.
   Must not say: the system proves these experiences work. Nothing here has
   been tested on a participant, two of the three primary KPIs cannot be
   measured yet, and the assessment section says so in the demonstration's
   own words rather than the Atlas's.

   A and C stay condensed. The handoff is explicit that they are comparison
   cases, and giving either the Hero's treatment would turn a contrast into
   a second demonstration.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Compare cases — demonstration",
  description:
    "Three brands, three activities, three markets, three objectives — and three different primary layers, formats and success stages.",
};

export default function ComparePage() {
  const demo = getDemonstration();

  if (!demonstrationReady(demo)) {
    return (
      <>
        <PageHeader
          eyebrow="Decision system · demonstration"
          title="Compare cases"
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

  const rows = demo.scenarioInputs;
  const problems = demo.state.kind === "ok" ? demo.state.problems : [];
  const cases = [
    { key: "Hero", row: rows.find((r) => /hero/i.test(r.case)), decision: demo.decisions.Hero },
    { key: "Contrast A", row: rows.find((r) => /A$/i.test(r.case)), decision: demo.decisions.A },
    { key: "Contrast C", row: rows.find((r) => /C$/i.test(r.case)), decision: demo.decisions.C },
  ].filter((c) => c.decision);

  return (
    <>
      <PageHeader
        eyebrow="Decision system · demonstration"
        title={DEMO_TAKEAWAY}
        lede="Three brands, three activities, three markets, three objectives. Three different primary layers, formats and success stages — and none of them a flagship."
        ledeMax="62ch"
        back={{ href: "/strategy/demonstration", label: "Demonstration" }}
      />

      <div className={SHELL}>
        <DemoRail current="/strategy/demonstration/compare" />
        <DemoCaveat />

        {/* ---- configuration at a glance ----------------------------------- */}
        <Block num="" title="Configuration, at a glance">
          <ConfigurationComparison
            cases={cases.map((c) => ({
              key: c.key,
              name: c.row?.brand ?? c.key,
              objective: c.row?.objective ?? "",
              decision: c.decision!,
            }))}
          />
        </Block>

        {/* ---- the full comparison ----------------------------------------- */}
        <Block num="" title="Sixteen dimensions" note={demo.compare.length + " rows"}>
          <CompareTable rows={demo.compare} />
          {demo.compareReading && (
            <p className="mt-6 max-w-[76ch] text-[15.5px] leading-relaxed text-ink">
              {demo.compareReading}
            </p>
          )}
        </Block>

        {/* ---- the two contrasts, condensed -------------------------------- */}
        <Block num="" title="The two contrast cases" note="condensed, by design">
          <p className="mb-6 max-w-[72ch] text-[13.5px] leading-relaxed text-graphite">
            Comparison cases rather than second demonstrations. They carry the same
            Brief structure in condensed form, and their inputs are Scenario Inputs on
            the same terms as the Hero&rsquo;s.
          </p>

          <div className="grid gap-6 lg:grid-cols-2">
            {demo.contrasts.map((c) => {
              const row = rows.find((r) => new RegExp(`${c.key}$`, "i").test(r.case));
              return (
                <div key={c.key} className="grid gap-4">
                  {row && <ScenarioBand row={row} />}
                  <ContrastCard contrast={c} />
                </div>
              );
            })}
          </div>
        </Block>

        {/* ---- system contribution ------------------------------------------ */}
        {demo.contribution.length > 0 && (
          <Block num="" title="What came from where" note="input · evidence · decision">
            <p className="mb-5 max-w-[76ch] text-[13.5px] leading-relaxed text-graphite">
              The handoff separates, per case, what was supplied, what the research
              contributed, what the framework selected and what was interpreted.
              Scenario Inputs never appear in the evidence column.
            </p>
            <div className="dcompare-wrap quiet-scroll">
              <table className="dcompare">
                <thead>
                  <tr>
                    <th className="dcompare__dim">Case</th>
                    <th>Input (supplied)</th>
                    <th>Evidence (research)</th>
                    <th>Framework decision</th>
                    <th>Strategic inference</th>
                  </tr>
                </thead>
                <tbody>
                  {demo.contribution.map((c) => (
                    <tr key={c.case}>
                      <th scope="row" className="dcompare__dim">
                        {c.case}
                      </th>
                      <td>{c.input}</td>
                      <td>{c.evidence}</td>
                      <td className="dcompare__key">{c.decision}</td>
                      <td>{c.inference}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Block>
        )}

        {/* ---- what it does and does not establish --------------------------- */}
        {demo.assessment.length > 0 && (
          <Block num="" title="What the demonstration establishes" note="in its own words">
            <div className="grid gap-5">
              {demo.assessment.map((a) => (
                <div key={a.question}>
                  <p className="text-[15.5px] leading-snug text-ink">{a.question}</p>
                  <p className="srule">{a.answer}</p>
                </div>
              ))}
            </div>
          </Block>
        )}

        {/* ---- what is still open -------------------------------------------- */}
        {demo.openDecisions.length > 0 && (
          <Block num="" title="Still open" note="before the final presentation">
            <div className="grid gap-3">
              {demo.openDecisions.map((d, i) => (
                <div key={i} className="sunknown">
                  <p className="sunknown__why !mt-0">{d}</p>
                </div>
              ))}
            </div>
          </Block>
        )}

        <p>
          <Link href="/strategy/new" className="btn-primary">
            Run the system on your own context
          </Link>
        </p>

        <DemoProvenance manifest={demo.manifest} problems={problems}>
          {demo.visualInputs.length > 0 && (
            <div>
              <p className="label mb-2">Visual brief inputs</p>
              <p className="mb-3">
                The handoff specifies seven analytical visuals and the information each
                needs. All seven are drawn in these pages; none is an architectural
                rendering, and the package contains no renderings, moodboards or floor
                plans.
              </p>
              <ul className="slist">
                {demo.visualInputs.map((v) => (
                  <li key={v.visual} className="!text-[13px]">
                    <strong style={{ color: "var(--ink)" }}>{v.visual}</strong> — {v.purpose}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </DemoProvenance>
      </div>
    </>
  );
}
