import type { Metadata } from "next";

import { PageHeader } from "@/components/ui/Primitives";
import { knownEvidenceIds } from "@/research/core/snapshot";
import { allCitedIds, getHandoff, resolveIds } from "@/research/reading/handoff";
import {
  PROOF_MECHANISMS,
  PROOF_STANDFIRST,
  PROOF_TAKEAWAY,
} from "@/research/reading/public-copy";
import { redactIds } from "@/research/view/public-visibility";
import { ReadingAbsent } from "@/research/components/ReadingBanner";
import { ProvenanceDrawer, ReadingMark } from "@/research/components/ProvenanceDrawer";
import { StepLadder } from "@/research/components/StepLadder";

/* ===========================================================================
   PROOF-IN-EXPERIENCE.

   THE ORDER, AND WHY IT CHANGED

   The page used to open with a provenance panel, then a heading reading
   "Working definition", then the definition itself. A reader met the
   construct's filing status before the construct.

   Now: what it is in one line, what the mechanisms are, the definition, where
   the evidence stops. The definition is still verbatim and still labelled;
   it has simply stopped being the first thing on the page.

   WHAT THE PAGE HAS TO SAY OUT LOUD, EVERY TIME

   - It is a working construct, not finished vocabulary and not a market
     category.
   - It is not Technical Luxury renamed. That hypothesis is closed and
     historical documents keep the name.
   - It is brand-side. The evidence is strongest at Presented and the consumer
     side is untested, which the chain draws rather than asserts.

   TECHNICAL LUXURY IS HISTORY AND IS DRAWN AS HISTORY

   It sits below, in a quieter register, as a four-step lineage rather than as
   a second essay: hypothesis, tested, partially survived, surviving
   construct. The removed conditions are still listed, now behind a
   disclosure, because they are the detail of a closure rather than a finding
   anyone needs today. Giving it equal weight would make a closed hypothesis
   look like a current analytical model, which is the one thing the closure
   document asks the Atlas not to do.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Proof-in-Experience",
  description:
    "Technical substance becomes something people can see, touch, test or operate. A working construct, evidenced on the brand side only.",
};

export default function ProofInExperiencePage() {
  const handoff = getHandoff();
  const P = handoff.proof;
  const T = handoff.technicalLuxury;
  const problems = handoff.state.kind === "ok" ? handoff.state.problems : [];

  if (!handoff.manifest || !P) {
    return (
      <>
        <PageHeader
          eyebrow="Research"
          title="Proof-in-Experience"
          lede={PROOF_STANDFIRST}
          back={{ href: "/research", label: "Research" }}
        />
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-6 sm:py-10">
          <ReadingAbsent
            what="Proof-in-Experience"
            problems={
              handoff.state.kind === "unreadable" ? handoff.state.problems : problems
            }
          />
        </div>
      </>
    );
  }

  const ids = resolveIds(redactIds(allCitedIds(handoff)), knownEvidenceIds());
  const notList = P.currentRole.filter((r) => /^not\b/i.test(r));
  const isList = P.currentRole.filter((r) => !/^not\b/i.test(r));

  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Proof-in-Experience"
        lede={PROOF_STANDFIRST}
        back={{ href: "/research", label: "Research" }}
      />

      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-16 px-4 py-6 sm:px-6 sm:py-8">
        <ReadingMark>
          A working strategic construct for reading the evidence &mdash; not
          finished vocabulary, not a market category, and evidenced on the
          brand side only.
        </ReadingMark>

        {/* ---- INSIGHT: the mechanisms -------------------------------- */}
        <section className="rsection rsection--open">
          <p className="rsection__eyebrow label">What it looks like in a space</p>
          <ul className="mechs">
            {PROOF_MECHANISMS.map((m) => (
              <li key={m} className="mechs__item">
                {m}
              </li>
            ))}
          </ul>
          <p className="mechs__note">
            Any of these, made available to a visitor rather than described to
            them. It may sit alongside social or cultural programming, and does
            not require it.
          </p>
        </section>

        {/* ---- the definition, verbatim ------------------------------- */}
        <section className="rsection">
          <p className="rsection__eyebrow label">The definition, as approved</p>
          <blockquote className="construct__def">{P.definition}</blockquote>
          <div className="construct__isnot">
            <div>
              <p className="label construct__isnot-head">It is</p>
              <ul className="rolelist">
                {isList.map((r) => (
                  <li key={r.slice(0, 40)} className="rolelist__item">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label construct__isnot-head">It is not</p>
              <ul className="rolelist">
                {notList.map((r) => (
                  <li
                    key={r.slice(0, 40)}
                    className="rolelist__item rolelist__item--not"
                  >
                    {r.replace(/^not\s+/i, "")}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ---- INSIGHT: the chain ------------------------------------- */}
        <section id="chain" className="rsection scroll-mt-28">
          <p className="rsection__eyebrow label">From presented to valued</p>
          <h2 className="rsection__head">{PROOF_TAKEAWAY}</h2>
          <p className="rsection__intro">
            Proof-in-Experience is a <strong>brand-side condition</strong>: it
            describes what brands put in physical spaces. Whether anyone uses,
            understands, believes or values that proof is a separate question
            at each step, and the records answer none of them.
          </p>
          <StepLadder
            steps={P.chain}
            showEvidence
            caption="Each step is a separate evidence step for every proof element. Later steps are not inferred from earlier ones: presenting proof is not evidence that anyone used it, and nothing here measures anyone moving between steps."
          />
        </section>

        {/* ---- EVIDENCE ----------------------------------------------- */}
        {/* Evidence detail, behind a disclosure. These bullets carry record
            references and the research's own cluster codes, which belong in
            the detail layer rather than in the primary flow — the reader who
            wants them opens this, and the reader who does not is not asked to
            step over them. */}
        {P.whereItAppears.length > 0 && (
          <section className="rsection">
            <details className="whereap">
              <summary className="whereap__summary">
                <span className="label">Where it appears in the evidence</span>
                <span className="whereap__hint">
                  the spaces and records behind this construct
                </span>
              </summary>
              <ul className="factlist whereap__list">
                {P.whereItAppears.map((w) => (
                  <li key={w.slice(0, 40)}>{w}</li>
                ))}
              </ul>
            </details>
          </section>
        )}

        {P.whatCouldChange.length > 0 && (
          <section className="rsection rsection--falsifier">
            <p className="rsection__eyebrow label">What could change this reading</p>
            <ul className="factlist">
              {P.whatCouldChange.map((w) => (
                <li key={w.slice(0, 40)}>{w}</li>
              ))}
            </ul>
          </section>
        )}

        {/* ---- HISTORY: Technical Luxury ------------------------------ */}
        {T && (
          <section id="technical-luxury" className="tlux scroll-mt-28">
            <p className="rsection__eyebrow label">
              Lineage
              <span className="tlux__flag">historical</span>
            </p>
            <h2 className="tlux__head">
              This construct is what survived an earlier hypothesis.
            </h2>

            <ol className="tlux__arc">
              <li className="tlux__step">
                <p className="label tlux__step-label">Technical Luxury</p>
                <p>
                  Proposed that performance brands combine technical
                  legitimacy, visible proof, cultural meaning and premium
                  positioning.
                </p>
              </li>
              <li className="tlux__step">
                <p className="label tlux__step-label">Tested</p>
                <p>
                  Six propositions: one brand-side, five consumer-side.
                </p>
              </li>
              <li className="tlux__step tlux__step--verdict">
                <p className="label tlux__step-label">Partially survived</p>
                <p className="tlux__verdict">{T.verdict}</p>
              </li>
              <li className="tlux__step tlux__step--survived">
                <p className="label tlux__step-label">Surviving construct</p>
                <p>
                  <strong>Proof-in-Experience</strong> &mdash; the part that
                  recurred across brands and formats, and the subject of this
                  page.
                </p>
              </li>
            </ol>

            <p className="tlux__close">
              Technical Luxury remains the name of the original tested
              hypothesis and historical research documents keep it. It is
              closed, it is not the current analytical model, and it is not
              carried forward as the surviving construct&rsquo;s name.
            </p>

            <details className="tlux__detail-drawer">
              <summary className="tlux__detail-summary">
                <span className="label">What the closure decided</span>
                <span className="tlux__detail-hint">
                  the verdict in full, what survived, and what was dropped as a
                  requirement
                </span>
              </summary>
              <div className="tlux__detail-body">
                {T.verdictDetail.length > 0 && (
                  <>
                    <p className="label tlux__col-head">The verdict</p>
                    <ul className="factlist factlist--quiet">
                      {T.verdictDetail.map((d) => (
                        <li key={d.slice(0, 40)}>{d}</li>
                      ))}
                    </ul>
                  </>
                )}
                <div className="tlux__cols">
                  <div>
                    <p className="label tlux__col-head">What survived</p>
                    <ul className="factlist factlist--quiet">
                      {T.survived.map((s) => (
                        <li key={s.slice(0, 40)}>{s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="label tlux__col-head">
                      Dropped as required conditions
                    </p>
                    <ul className="factlist factlist--quiet factlist--struck">
                      {T.removed.map((s) => (
                        <li key={s.slice(0, 40)}>{s}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                {T.reframed.length > 0 && (
                  <>
                    <p className="label tlux__col-head">Reframed</p>
                    <ul className="factlist factlist--quiet">
                      {T.reframed.map((s) => (
                        <li key={s.slice(0, 40)}>{s}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </details>
          </section>
        )}

        {/* ---- METHODOLOGY / PROVENANCE ------------------------------- */}
        <ProvenanceDrawer manifest={handoff.manifest} ids={ids} problems={problems}>
          <p className="label prov__head">How this construct is used</p>
          <p>
            Proof, Participation and Culture are working analytical lenses for
            reading the evidence. They are independent and combinable: the
            research does not assume they occur together and does not assume
            one causes another. <strong>They are not a finished framework.</strong>
          </p>
          {P.lenses.length > 0 && (
            <ul className="prov__lenses">
              {P.lenses.map((l) => (
                <li key={l.name}>
                  <span className="prov__lens-name">{l.name}</span>
                  <span className="prov__lens-desc">{l.description}</span>
                </li>
              ))}
            </ul>
          )}
        </ProvenanceDrawer>

        <section className="handoff">
          <p className="label handoff__head">Read on</p>
          <p className="handoff__link">
            <a href="/research/gaps#g2">
              The gap this chain describes &mdash; brands present the proof,
              nobody has shown it used &rarr;
            </a>
          </p>
          <p className="handoff__link">
            <a href="/research/landscape#configurations">
              Industry Landscape &mdash; where proof concentrates &rarr;
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
