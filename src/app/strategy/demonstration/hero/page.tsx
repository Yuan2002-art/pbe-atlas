import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/ui/Primitives";
import { claimsFor, demonstrationReady, getDemonstration } from "@/strategy/demonstration/package";
import { Block, SHELL } from "@/strategy/components/Parts";
import {
  ClaimRow,
  DemoCaveat,
  DemoProvenance,
  DemoRail,
  LabelMark,
  ScenarioBand,
} from "@/strategy/demonstration/components/Marks";
import {
  JourneySwimlane,
  ProgrammeHierarchy,
  ZoningDiagram,
} from "@/strategy/demonstration/components/Diagrams";
import {
  DecisionTrace,
  FormatsTested,
  MeasurementPlan,
  RationaleTable,
  Recommendation,
  RequirementMatrix,
} from "@/strategy/demonstration/components/HeroParts";
import { ProofChainRail } from "@/strategy/components/Measurement";
import { getFramework } from "@/strategy/framework/package";
import { DEMO_TAKEAWAY } from "@/strategy/demonstration/public-copy";

/* ===========================================================================
   The Hero case.

   THE HIERARCHY, AND WHY IT IS THIS WAY ROUND

   Scenario → Recommendation → Decision Trace → Why this, not that →
   Journey → Spatial logic → Measurement → Brief → Handoff.

   The recommendation comes second, before any of the reasoning, which is the
   opposite of how the live system works — and deliberately so. The system is
   an instrument and builds toward an answer; this is a presentation of an
   answer already reached, and a reader who has to assemble it from eight
   sections of argument will not get to the argument at all.

   What follows it is the thesis: the trace, and the fourth column of the
   trace in particular. "What would have changed it" is the difference
   between a story about a decision and a method.

   PROGRESSIVE DISCLOSURE

   The full seventy-thousand-word report is not dumped here. The evidence
   behind the context, the full measurement plan and the ten-block Brief all
   sit behind disclosures. The Hero story comes first.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Hero case — demonstration",
  description:
    "Arc'teryx × Trail / Outdoor × Vancouver × Technical Credibility: the approved worked case, traced end to end.",
};

export default function HeroPage() {
  const demo = getDemonstration();
  const pkg = getFramework();

  if (!demonstrationReady(demo) || !demo.hero || !demo.decisions.Hero) {
    return (
      <>
        <PageHeader
          eyebrow="Decision system · demonstration"
          title="Hero case"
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

  const hero = demo.hero;
  const decision = demo.decisions.Hero;
  const scenario = demo.scenarioInputs.find((r) => /hero/i.test(r.case));
  const claims = claimsFor(demo, "Hero");
  const problems = demo.state.kind === "ok" ? demo.state.problems : [];

  return (
    <>
      <PageHeader
        eyebrow="Decision system · demonstration"
        title="Arc&rsquo;teryx · Vancouver"
        lede="Technical Credibility, demonstrated through a trail-adjacent training base. The approved Hero case, traced from the inputs to the design handoff."
        ledeMax="62ch"
        back={{ href: "/strategy/demonstration", label: "Demonstration" }}
      />

      <div className={SHELL}>
        <DemoRail current="/strategy/demonstration/hero" />
        <DemoCaveat />

        {/* ---- A. SCENARIO ------------------------------------------------ */}
        <Block num="A" title="Scenario" note="supplied, not found">
          {scenario && <ScenarioBand row={scenario} />}
        </Block>

        {/* ---- B. RECOMMENDATION ------------------------------------------ */}
        <Block num="B" title="Recommendation">
          <Recommendation decision={decision} />
          {hero.experienceStrategy && (
            <div className="mt-10">
              <p className="sderived__label">Strategic statement</p>
              <p className="sbrief__statement">{hero.experienceStrategy}</p>
            </div>
          )}
        </Block>

        {/* ---- C. DECISION TRACE ------------------------------------------ */}
        <Block num="C" title="Decision trace" note="context → brief">
          <DecisionTrace steps={hero.trace} />
        </Block>

        {/* ---- D. WHY THIS, NOT THAT -------------------------------------- */}
        <Block num="D" title="Why this, not that" note="every format tested">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div>
              <p className="label mb-3">Formats tested</p>
              <FormatsTested formats={hero.formats} />
            </div>
            <div>
              <p className="label mb-3">Decision by decision</p>
              <RationaleTable rows={hero.rationale} />
            </div>
          </div>
        </Block>

        {/* ---- E. JOURNEY -------------------------------------------------- */}
        <Block num="E" title="Participant journey" note="action · space · measurement">
          <JourneySwimlane moments={hero.journey} />
        </Block>

        {/* ---- F. SPATIAL AND PROGRAMME ------------------------------------ */}
        <Block num="F" title="Programme and spatial logic" note="not a floor plan">
          <ZoningDiagram
            relationships={hero.relationships}
            requirements={hero.requirements}
          />

          <div className="mt-12">
            <p className="label mb-4">The twelve requirements</p>
            <RequirementMatrix requirements={hero.requirements} />
          </div>

          {hero.derivedOrder && (
            <div className="mt-10">
              <p className="label mb-2">Derived order</p>
              <p className="max-w-[80ch] text-[14px] leading-relaxed text-ink">
                {hero.derivedOrder}
              </p>
            </div>
          )}
        </Block>

        {/* ---- G. MEASUREMENT ---------------------------------------------- */}
        <Block num="G" title="Measurement" note="Believed, on the Proof chain">
          {pkg.proofChain && (
            <div className="mb-10">
              <ProofChainRail
                chain={pkg.proofChain}
                stages={pkg.proofStages}
                target="Believed"
              />
            </div>
          )}
          <MeasurementPlan rows={hero.measurement} />
        </Block>

        {/* ---- H. THE BRIEF, folded ---------------------------------------- */}
        <Block num="H" title="The generated Brief" note="ten blocks">
          <p className="mb-5 max-w-[72ch] text-[13.5px] leading-relaxed text-graphite">
            The same ten blocks the live system produces, filled by the approved
            demonstration. It is folded away because the Hero story above is the
            argument; this is the document that argument produces.
          </p>

          <details className="sread__full">
            <summary className="sread__full-summary">
              <span className="label">Open the full Brief</span>
              <span className="sread__full-hint">
                01 Context · 02 Diagnosis · 03 Experience strategy · 04 Configuration ·
                05 Format &amp; journey · 06 Programme &amp; spatial · 07 Measurement ·
                08 Rationale · 09 Uncertainty · 10 Design handoff
              </span>
            </summary>
            <div className="sread__full-body grid gap-10">
              {/* 01 */}
              <div>
                <p className="label mb-3">01 Context</p>
                <div className="sprog">
                  {hero.context.map((c) => (
                    <div key={c.topic} className="sprog__row">
                      <span aria-hidden className="sprog__mark sprog__mark--optional" />
                      <p className="sprog__name">
                        {c.topic}
                        <span className="mt-1.5 block">
                          <LabelMark label={/signal/i.test(c.label) ? "SIGNAL" : "FACT"} raw={c.label} />
                        </span>
                      </p>
                      <p className="sprog__why">{c.shows}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 02 */}
              <div>
                <p className="label mb-3">02 Diagnosis</p>
                <ul className="slist">
                  {hero.diagnosis.map((d) => (
                    <li key={d.slice(0, 50)} className="!text-[13.5px]">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 03 + 04 */}
              <div>
                <p className="label mb-3">03 Experience strategy</p>
                <p className="max-w-[76ch] text-[15px] leading-relaxed text-ink">
                  {hero.experienceStrategy}
                </p>
                <p className="label mb-3 mt-8">04 Configuration</p>
                <div className="sprog">
                  {hero.configuration.map((c) => (
                    <div key={c.layer} className="sprog__row">
                      <span aria-hidden className="sprog__mark sprog__mark--required" />
                      <p className="sprog__name">
                        {c.layer}
                        <span className="label ml-2">{c.role}</span>
                      </p>
                      <p className="sprog__why">{c.details}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 09 */}
              <div>
                <p className="label mb-3">09 Uncertainty</p>
                <div className="grid gap-3">
                  {hero.uncertainty.map((u) => (
                    <div key={u.slice(0, 50)} className="sunknown">
                      <p className="sunknown__why !mt-0">{u}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </details>
        </Block>

        {/* ---- I. DESIGN HANDOFF ------------------------------------------- */}
        {hero.handoff && (
          <Block num="I" title="Design handoff" note="strategic qualities only">
            <p className="sderived__label">Experience principle</p>
            <p className="sbrief__principle">{hero.handoff.principle}</p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="label mb-1">Primary layer</p>
                <p className="text-[16px]">{hero.handoff.primaryLayer}</p>
              </div>
              <div>
                <p className="label mb-1">Supporting layer</p>
                <p className="text-[16px]">{hero.handoff.supportingLayer}</p>
              </div>
            </div>

            <div className="spair mt-10">
              <div>
                <p className="label mb-3">Design must enable</p>
                <ul className="slist">
                  {hero.handoff.mustEnable.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label mb-3">Design must avoid</p>
                <ul className="slist slist--avoid">
                  {hero.handoff.mustAvoid.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>

            {hero.handoff.programmePriorities.length > 0 && (
              <div className="mt-10">
                <p className="label mb-3">Programme priorities</p>
                <ProgrammeHierarchy priorities={hero.handoff.programmePriorities} />
              </div>
            )}

            <div className="mt-10">
              <p className="label mb-3">Atmosphere and expression</p>
              <ul className="slist">
                {hero.handoff.atmosphere.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
              <p className="srule mt-4">
                Strategic qualities only. No materials, colour palette, furniture,
                architectural style or rendering — those are the designer&rsquo;s, and
                the package contains none of them.
              </p>
            </div>
          </Block>
        )}

        <p className="flex flex-wrap gap-4">
          <Link href="/strategy/demonstration/sensitivity" className="btn-primary">
            Now change one input
          </Link>
          <Link href="/strategy/demonstration/compare" className="btn-quiet">
            Compare the three cases
          </Link>
        </p>

        <p className="dcaveat">{DEMO_TAKEAWAY}</p>

        <DemoProvenance manifest={demo.manifest} problems={problems}>
          <div>
            <p className="label mb-2">The evidence behind this case</p>
            <p className="mb-4">
              {claims.length} claims, each with the kind of statement it is and the
              class of source it came from. Claim references are a traceability layer
              and resolve in the package&rsquo;s own appendix.
            </p>
            <div className="max-h-[32rem] overflow-y-auto quiet-scroll pr-2">
              {claims.map((c) => (
                <ClaimRow key={c.ref} claim={c} />
              ))}
            </div>
          </div>
          {demo.validationSources.length > 0 && (
            <div>
              <p className="label mb-2">Demonstration validation sources</p>
              <p className="mb-3">
                Five narrow public pages, opened once, used for the Hero market only.
                Each is a <strong>Demonstration Validation Source — not Research
                Core</strong>, none is joined to any Core record, and they may appear
                only as scenario validation or geographic plausibility.
              </p>
              <ul className="slist">
                {demo.validationSources.map((v) => (
                  <li key={v.id} className="!text-[13px]">
                    <span className="data mr-2">{v.id}</span>
                    {v.title} — <span className="text-pencil">{v.usedFor}</span>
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
