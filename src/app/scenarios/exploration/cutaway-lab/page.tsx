import type { Metadata } from "next";
import Link from "next/link";

import { Axon } from "@/design/Axon";
import { CUTAWAY_LAB, CUTAWAY_LAB_OPTIONS } from "@/design/concepts/cutaway-lab";
import { OptionBoard } from "@/design/concepts/OptionBoard";
import { Switcher } from "@/design/concepts/Switcher";
import { BackLink } from "@/components/ui/BackLink";

/* ===========================================================================
   HOKA — three architectures for one approved recommendation.

   WHY THIS PAGE IS NOT ON THE CASE PAGE

   A case page states what was researched and what was recommended. This is
   a designer's answer to that recommendation, and it is neither research
   nor framework output. Mixing the two would put an invented building
   inside a document whose whole claim is that it separates what is known
   from what is proposed. So it lives one click away, labelled, and links
   both ways.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Cutaway Lab — three architectures",
  description:
    "Three conceptual spatial proposals for HOKA's Cutaway Lab at Chamonix race week: an exploded pavilion, a motion loop and a terrain.",
};

export default function CutawayLabExploration() {
  return (
    <div className="tlr s12-page dx-page">
      <div className="s12-shell">
        <div className="s12-nav">
          <BackLink fallback={{ href: "/scenarios/s02-3", label: "S02-3 HOKA" }} />
        </div>

        <article className="s12 dx">
          <header className="s12__bar">
            <span className="s12__series">
              Design exploration / {CUTAWAY_LAB.case.code} {CUTAWAY_LAB.case.brand}
            </span>
            <span className="s12__model">{CUTAWAY_LAB.concept}</span>
          </header>

          <p className="s12__kicker">{CUTAWAY_LAB.title}</p>
          <h1 className="s12__title">{CUTAWAY_LAB.headline}</h1>
          <p className="s12__subtitle">{CUTAWAY_LAB.lede}</p>

          {/* The label that has to be impossible to miss. Everything below
              is invented by a designer; nothing below is research. */}
          <div className="dx__stamp">
            <p className="dx__stamp-label">Conceptual design exploration</p>
            <p className="dx__stamp-body">{CUTAWAY_LAB.constraint}</p>
            <p className="dx__stamp-link">
              <Link href={CUTAWAY_LAB.case.href} className="tlr-link">
                The approved case this answers →
              </Link>
            </p>
          </div>

          {/* ---- The three, side by side ------------------------------- */}
          <section className="s12__sec">
            <p className="s12__label">Three answers to one recommendation</p>
            <p className="s12__lead">
              A stack, a loop and a terrain. Not three versions of one building: three
              different ideas about how a person comes to understand a race shoe.
            </p>
            <ul className="dx__strip">
              {CUTAWAY_LAB_OPTIONS.map((o) => (
                <li key={o.id} className="dx__strip-item">
                  <Axon view={o.axonView} label={null} className="ax--thumb">
                    {o.axon}
                  </Axon>
                  <p className="dx__strip-letter">{o.letter}</p>
                  <p className="dx__strip-name">{o.name}</p>
                  <p className="dx__strip-driver">{o.driver}</p>
                </li>
              ))}
            </ul>
            <p className="s12__note">
              Each drawing is conceptual and carries no scale, no dimension and no site. The
              three are drawn from one viewpoint at one projection so that they can be
              compared; that is the only thing they have in common.
            </p>
          </section>

          {/* ---- Each in full ------------------------------------------- */}
          <section className="s12__sec s12__sec--major">
            <p className="s12__label">Explore each proposal</p>
            <Switcher
              label="Architectural option"
              tone="lettered"
              items={CUTAWAY_LAB_OPTIONS.map((o) => ({
                id: o.id,
                label: `${o.letter} / ${o.name}`,
                sub: o.driver,
                node: <OptionBoard option={o} />,
              }))}
            />
          </section>

          {/* ---- What is being decided ---------------------------------- */}
          <section className="s12__sec">
            <p className="s12__label">What the owner is deciding</p>
            <p className="s12__lead">
              Which architectural ideas to develop — not which building to put up.
            </p>
            <ul className="dx__decide">
              <li>
                <span>The separation</span>
                Layers pulled apart and read from below. Strongest product argument, hardest
                access problem.
              </li>
              <li>
                <span>The compression</span>
                Attention produced by narrowing a path rather than by a sign. Strongest
                behavioural argument, least visible from outside.
              </li>
              <li>
                <span>The made ground</span>
                A step that is a seat on one side and a display on the other. Strongest at a
                race week, weakest at explaining a shoe.
              </li>
              <li>
                <span>Any two of them</span>
                The moves are separable. A terrain with one compressed, covered stretch is a
                legitimate fourth option, and so is a stack set into a terrace.
              </li>
            </ul>
            <p className="s12__note">
              None of the three is recommended here. Selecting between architectural options is
              a design decision and the framework does not make it — the engine fails closed on
              exactly this kind of question, and so does this page.
            </p>
          </section>

          <footer className="s12__foot">
            <span>TLR / Design exploration · {CUTAWAY_LAB.case.code}</span>
            <Link href="/scenarios/model-02" className="s12b__link">
              ← Model 02
            </Link>
          </footer>
        </article>
      </div>
    </div>
  );
}
