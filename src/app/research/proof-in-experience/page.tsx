import type { Metadata } from "next";

import { PageHeader } from "@/components/ui/Primitives";
import { knownEvidenceIds } from "@/research/core/snapshot";
import { allCitedIds, getHandoff, resolveIds } from "@/research/reading/handoff";
import { ReadingBanner, ReadingAbsent } from "@/research/components/ReadingBanner";
import { StepLadder } from "@/research/components/StepLadder";

/* ===========================================================================
   PROOF-IN-EXPERIENCE — a working construct, and the hypothesis it replaced.

   Two things on one page, in this order, because the second explains the
   first: the construct the research is currently working with, and the closure
   of the hypothesis it came out of.

   WHAT THE PAGE HAS TO SAY OUT LOUD, EVERY TIME

   - It is a **Reading-layer construct**, not canonical Core vocabulary. The
     Atlas's controlled vocabularies live in `data/vocab/`; this is not one of
     them and must never be added to one.
   - It is **not a market category**.
   - It is **not Technical Luxury renamed**. Technical Luxury is the original
     tested hypothesis, closed, and historical documents keep that name.
   - It is **brand-side**. The evidence is strongest at Presented and the
     consumer side is untested, which the chain draws rather than asserts.

   WHY TECHNICAL LUXURY IS HERE AND NOT IN THE NAVIGATION

   Because it is history. Giving it a nav entry would make a closed hypothesis
   look like a current analytical model, which is the one thing the closure
   document asks the Atlas not to do. It appears once, below the construct
   that survived it, as the account of how that construct was arrived at.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Proof-in-Experience",
  description:
    "A working strategic construct: technical substance made operable in brand spaces. Brand-side evidence only — the consumer side is untested.",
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
          eyebrow="Research · Reading layer"
          title="Proof-in-Experience"
          lede="A working strategic construct."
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

  const ids = resolveIds(allCitedIds(handoff), knownEvidenceIds());

  return (
    <>
      <PageHeader
        eyebrow="Research · Reading layer"
        title="Proof-in-Experience"
        lede="Technical substance made visible, tangible or operable in a brand space — a working construct, evidenced on the brand side only."
        back={{ href: "/research", label: "Research" }}
      />

      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-16 px-4 py-8 sm:px-6 sm:py-10">
        <ReadingBanner manifest={handoff.manifest} ids={ids} problems={problems} />

        {/* ---- the definition ---------------------------------------- */}
        <section className="rsection">
          <p className="rsection__eyebrow label">Working definition</p>
          <blockquote className="construct__def">{P.definition}</blockquote>
          <p className="construct__status">
            <span className="label construct__status-label">Status</span>
            Working strategic construct, Reading layer. Owner-accepted as a
            working definition &mdash; not a finished Framework category.
          </p>
        </section>

        {/* ---- what it is not ----------------------------------------- */}
        <section className="rsection">
          <p className="rsection__eyebrow label">What it is, and is not</p>
          <ul className="rolelist">
            {P.currentRole.map((r) => (
              <li
                key={r.slice(0, 40)}
                className={`rolelist__item${/^not\b/i.test(r) ? " rolelist__item--not" : ""}`}
              >
                {r}
              </li>
            ))}
          </ul>
        </section>

        {/* ---- the lenses --------------------------------------------- */}
        {P.lenses.length > 0 && (
          <section className="rsection">
            <p className="rsection__eyebrow label">The three working lenses</p>
            <ul className="lenslist lenslist--three">
              {P.lenses.map((l) => (
                <li key={l.name} className="lenslist__item">
                  <p className="lenslist__name">{l.name}</p>
                  <p className="lenslist__desc">{l.description}</p>
                </li>
              ))}
            </ul>
            <p className="rsection__note">
              Independent and combinable; not assumed to co-occur, not assumed
              causal, and <strong>not yet the final Framework</strong>.
            </p>
          </section>
        )}

        {/* ---- the consumer chain ------------------------------------- */}
        <section id="chain" className="rsection scroll-mt-28">
          <p className="rsection__eyebrow label">The consumer chain</p>
          <h2 className="rsection__head">
            The evidence is strongest at the first step, and empty after it.
          </h2>
          <p className="rsection__intro">
            Proof-in-Experience is a <strong>brand-side condition</strong>: it
            describes what brands present in physical spaces. Whether anyone
            uses, understands, believes or values that proof is a separate
            question for each step, and the records answer none of them.
          </p>
          <StepLadder
            steps={P.chain}
            showEvidence
            caption="Each step is a separate evidence step for every proof element. Later steps are not inferred from earlier ones: presenting proof is not evidence that anyone used it."
          />
        </section>

        {/* ---- where it appears --------------------------------------- */}
        {P.whereItAppears.length > 0 && (
          <section className="rsection">
            <p className="rsection__eyebrow label">Where it appears in the evidence</p>
            <ul className="factlist">
              {P.whereItAppears.map((w) => (
                <li key={w.slice(0, 40)}>{w}</li>
              ))}
            </ul>
          </section>
        )}

        {/* ---- falsifiers --------------------------------------------- */}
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

        {/* ---- Technical Luxury, as history --------------------------- */}
        {T && (
          <section id="technical-luxury" className="tlux scroll-mt-28">
            <p className="rsection__eyebrow label">
              Technical Luxury
              <span className="tlux__flag">historical tested hypothesis</span>
            </p>
            <h2 className="rsection__head">Where this construct came from.</h2>
            <p className="rsection__intro">{T.preamble}</p>

            <ol className="tlux__arc">
              <li className="tlux__step">
                <p className="label tlux__step-label">Original hypothesis</p>
                <p>{T.hypothesis}</p>
              </li>
              <li className="tlux__step">
                <p className="label tlux__step-label">Tested</p>
                <p>
                  Six propositions: one brand-side, five consumer-side
                  (credibility and trust, premium value and willingness to pay,
                  cultural meaning, design and craft cues, brand experience as a
                  proof mechanism).
                </p>
              </li>
              <li className="tlux__step tlux__step--verdict">
                <p className="label tlux__step-label">Verdict</p>
                <p className="tlux__verdict">{T.verdict}</p>
                <ul className="tlux__detail">
                  {T.verdictDetail.map((d) => (
                    <li key={d.slice(0, 40)}>{d}</li>
                  ))}
                </ul>
              </li>
              <li className="tlux__step tlux__step--survived">
                <p className="label tlux__step-label">Surviving construct</p>
                <p>
                  <strong>Proof-in-Experience</strong> &mdash; the part that
                  recurred across brands and formats. Everything above on this
                  page is that construct.
                </p>
              </li>
            </ol>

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
                  Removed as required conditions
                </p>
                <ul className="factlist factlist--quiet factlist--struck">
                  {T.removed.map((s) => (
                    <li key={s.slice(0, 40)}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>

            {T.reframed.length > 0 && (
              <div className="tlux__reframed">
                <p className="label tlux__col-head">Reframed</p>
                <ul className="factlist factlist--quiet">
                  {T.reframed.map((s) => (
                    <li key={s.slice(0, 40)}>{s}</li>
                  ))}
                </ul>
              </div>
            )}

            <p className="tlux__close">
              Technical Luxury remains the name of the original tested
              hypothesis and historical research documents keep it. It is
              closed, it is not the current analytical model, and it is not
              carried forward as the surviving construct&rsquo;s name.
            </p>
          </section>
        )}

        <section className="handoff">
          <p className="label handoff__head">Read on</p>
          <p className="handoff__link">
            <a href="/research/gaps#g2">
              G2, the Proof-to-Consumer Gap &mdash; the gap this chain describes &rarr;
            </a>
          </p>
          <p className="handoff__link">
            <a href="/research/landscape#clusters">
              Industry Landscape &mdash; where proof concentrates &rarr;
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
