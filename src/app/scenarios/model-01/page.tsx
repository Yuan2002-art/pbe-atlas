import type { Metadata } from "next";
import Link from "next/link";

import { BackLink } from "@/components/ui/BackLink";
import { PrincipleMark, principleById } from "@/design/PrincipleMark";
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

   FOUR CARDS ARE EMPTY AND THE PAGE SAYS SO TWICE — once in the opening,
   once on each card. The structures exist; the content is a research
   handoff that has not arrived.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Model 01 — One partnership. Five perspectives.",
  description:
    "The Nike × Formula 1 partnership read from five different desks inside one brand: five questions, and five different briefs.",
};

export default function Model01Page() {
  const developed = PERSPECTIVES.filter((p) => p.back.status === "developed").length;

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
              Five decision-makers · {developed} of {PERSPECTIVES.length} developed
            </p>
            <p className="s12__lead">
              Turn a card over to see what that desk is asking, and what TLR
              proposed.
            </p>

            <Flashcards perspectives={PERSPECTIVES} />

            <p className="s12__note">
              All five clients are fictional personas, invented for this demonstration.
              None is a real Nike employee and no portrait of any real person is used.
              Four of the five carry a name, a role, a concept title and a spatial
              principle — and a reserved block where the commission goes. A concept
              title is not a proposal, and no business question, objective or
              recommendation has been written in the meantime.
            </p>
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
