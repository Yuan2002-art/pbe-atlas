import type { Metadata } from "next";
import Link from "next/link";

import { Axon } from "@/design/Axon";
import { CUTAWAY_LAB, CUTAWAY_LAB_OPTIONS } from "@/design/concepts/cutaway-lab";
import {
  CUTAWAY_LAB_KEYWORDS,
  CUTAWAY_LAB_REF_INTRO,
  CUTAWAY_LAB_REFERENCES,
} from "@/design/concepts/cutaway-lab-references";
import { VisualReferences } from "@/design/VisualReferences";
import { OptionBoard } from "@/design/concepts/OptionBoard";
import { Switcher } from "@/design/concepts/Switcher";
import { BackLink } from "@/components/ui/BackLink";

/* ===========================================================================
   HOKA — three installations for one approved recommendation.

   WHY THIS PAGE IS NOT ON THE CASE PAGE

   A case page states what was researched and what was recommended. This is
   a designer's answer to that recommendation, and it is neither research
   nor framework output. Mixing the two would put an invented building
   inside a document whose whole claim is that it separates what is known
   from what is proposed. So it lives one click away, labelled, and links
   both ways.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Cutaway Lab — three spatial proposals",
  description:
    "Three conceptual installations for HOKA's Cutaway Lab at Chamonix race week, inside a venue the brand does not own: an exploded display, a motion loop and a kit of terrain modules.",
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
            <p className="s12__label">The selected direction</p>
            <p className="s12__lead">{CUTAWAY_LAB.combination.statement}</p>
            <ul className="dx__strip">
              {CUTAWAY_LAB_OPTIONS.map((o) => (
                <li
                  key={o.id}
                  className="dx__strip-item"
                  data-role={
                    CUTAWAY_LAB.combination.lead.includes(o.id) ? "lead" : "supporting"
                  }
                >
                  <p className="dx__role">
                    {CUTAWAY_LAB.combination.lead.includes(o.id) ? "Leads" : "Supports"}
                  </p>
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
              venue is drawn ghost in every view because it already exists and belongs to
              somebody else — everything solid is what TLR would add to it.
            </p>
          </section>

          {/* ---- Each in full ------------------------------------------- */}
          <section className="s12__sec s12__sec--major">
            <p className="s12__label">The three studies, in full</p>
            <p className="s12__lead">
              Each is drawn twice — once to show how it goes together, once from standing
              height to show what a visitor actually sees.
            </p>
            <Switcher
              label="Spatial option"
              tone="lettered"
              items={CUTAWAY_LAB_OPTIONS.map((o) => ({
                id: o.id,
                label: `${o.letter} / ${o.name}`,
                sub: o.driver,
                node: <OptionBoard option={o} />,
              }))}
            />
          </section>

          <VisualReferences
            refs={CUTAWAY_LAB_REFERENCES}
            intro={CUTAWAY_LAB_REF_INTRO}
            keywords={CUTAWAY_LAB_KEYWORDS}
          />

          {/* ---- What is being decided ---------------------------------- */}
          <section className="s12__sec">
            <p className="s12__label">What was decided, and what each move does</p>
            <p className="s12__lead">{CUTAWAY_LAB.combination.reading}</p>
            <ul className="dx__decide">
              <li>
                <span>The separation</span>
                The shoe&rsquo;s layers pulled apart as open trays at hand height. Strongest
                product argument; needs staffing and has nowhere to hide anything.
              </li>
              <li>
                <span>The sequence</span>
                Attention produced by the spacing of plinths rather than by a sign.
                Cheapest to move; disappears in a crowd.
              </li>
              <li>
                <span>The furniture</span>
                One module in three heights, grouped differently through the week.
                Only one of the three a visitor would stay in; weakest at explaining a shoe.
              </li>
              <li data-chosen="true">
                <span>Two of them, and the third as furniture</span>
                The moves are separable, which is what made the combination possible: a
                route between rigs, closing on a cluster of modules. That is the
                selected direction.
              </li>
            </ul>
            <p className="s12__note">
              {CUTAWAY_LAB.combination.decided}. Choosing between spatial ideas is a
              design decision and the framework does not make it — the engine fails
              closed on exactly this kind of question. This one was made by the owner,
              and the three studies stay published because the reasoning is in them.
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
