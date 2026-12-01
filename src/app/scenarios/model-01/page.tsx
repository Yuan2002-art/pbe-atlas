import type { Metadata } from "next";
import Link from "next/link";

import { BackLink } from "@/components/ui/BackLink";
import { PrincipleMark, principleById } from "@/design/PrincipleMark";
import { SCENE_CARD_NOTE, SceneCard } from "@/design/SceneCard";
import { Flashcards } from "@/scenarios/Flashcards";
import { M01, PERSPECTIVES } from "@/scenarios/model-01";

/* ===========================================================================
   Model 01 — one partnership, five perspectives.

   WHY FLASHCARDS AND NOT FIVE MORE CASE PAGES

   The model's claim is about difference: five desks, five questions, five
   answers. A reader has to be able to hold the five next to each other, and
   five scrolling pages cannot be held next to anything. A card that shows
   the client on one side and the commission on the other puts the whole
   claim on one screen.

   ALL FIVE ARE DEVELOPED. Until the Phase 2 v2 package arrived, four of
   the five carried a reserved block where the commission goes; the package
   supplies all five, and every line on a card is quoted from it.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Model 01 — One partnership. Five perspectives.",
  description:
    "The Nike × Formula 1 partnership read from five different desks inside one brand: five questions, and five different briefs.",
};

export default function Model01Page() {
  return (
    <div className="tlr s12-page">
      <div className="s12-shell">
        <div className="s12-nav">
          <BackLink fallback={{ href: "/scenarios", label: "Strategy & Design" }} />
        </div>

        <article className="s12">
          <header className="s12__bar">
            <span className="s12__series">{M01.code} / {M01.subject}</span>
            <span className="s12__model">{M01.pattern}</span>
          </header>

          <p className="s12__kicker">Nike × Formula 1 · Las Vegas 2027</p>
          <h1 className="s12__title">{M01.headline}</h1>
          <p className="s12__subtitle">
            One real partnership, five desks inside one brand. The briefs differ
            because the questions do.
          </p>
          <p className="s12__disclosure">{M01.disclosure}</p>

          <section className="s12__sec">
            <p className="s12__label">
              Five decision-makers · all {PERSPECTIVES.length} developed
            </p>
            <p className="s12__lead">
              Turn a card over to see what that desk is asking, and what TLR
              proposed.
            </p>

            <Flashcards perspectives={PERSPECTIVES} />

            <p className="s12__note">
              All five clients are fictional personas, invented for this demonstration.
              None is a real Nike employee and no portrait of any real person is used.
              Every back is quoted from the approved Phase 2 v2 handoff — the business
              question and the recommendation from that desk&rsquo;s persona card, the
              objective from its Layer A — and the provenance is printed on the card.
            </p>
          </section>

          {/* ---- The five spatial explorations -------------------------
              Visual first, in the owner's words: five conceptual plans,
              one per desk, each linking to its own proposal. Drawn from
              the cases' own scenes, so this row cannot show an
              arrangement a case page does not. */}
          <section className="s12__sec s12__sec--major">
            <p className="s12__label">Five desks, five spatial explorations</p>
            <p className="s12__lead">
              What each commission would put on a floor. Read across, the five plans
              are the clearest statement of how differently one partnership can be
              built.
            </p>

            <ul className="sc-row sc-row--five">
              {PERSPECTIVES.map((p) => (
                <SceneCard
                  key={p.id}
                  caseId={p.back.caseId}
                  href={p.back.href}
                  title={p.concept}
                  sub={`${p.n} · ${p.name}`}
                  principle={principleById(p.principle).label}
                />
              ))}
            </ul>

            <p className="s12__note">{SCENE_CARD_NOTE}</p>
          </section>

          {/* ---- The five principles, compared ------------------------- */}
          <section className="s12__sec s12__sec--major">
            <p className="s12__label">Five desks, five spatial principles</p>
            <p className="s12__lead">
              One rule each — the constraint the space would have to obey. Read across,
              the five are the clearest statement of how far apart these commissions are.
            </p>

            <ul className="pr-row">
              {PERSPECTIVES.map((p) => {
                const pr = principleById(p.principle);
                return (
                  <li key={p.id} className="pr-row__item">
                    <span className="pr-row__mark">
                      <PrincipleMark id={p.principle} size="plate" />
                    </span>
                    <p className="pr-row__label">{pr.label}</p>
                    <p className="pr-row__who">
                      {p.n} · {p.name}
                    </p>
                    <p className="pr-row__concept">{p.concept}</p>
                    <p className="pr-row__test">{pr.test}</p>
                  </li>
                );
              })}
            </ul>

            <p className="s12__note">{M01.principleNote}</p>
          </section>

          <section className="s12__sec">
            <p className="s12__label">What is real here</p>
            <p className="s12__note s12__note--wide">{M01.realWorld}</p>
          </section>

          <footer className="s12__foot">
            <span>TLR / {M01.code} · {M01.pattern}</span>
            <Link href="/scenarios" className="s12b__link">
              ← All projects
            </Link>
          </footer>
        </article>
      </div>
    </div>
  );
}
