import type { Metadata } from "next";
import Link from "next/link";

import { BackLink } from "@/components/ui/BackLink";
import { modelPlate } from "@/company/imagery";
import { PrincipleMark, principleById } from "@/design/PrincipleMark";
import { SceneAxon } from "@/design/SceneAxon";
import { SceneCard } from "@/design/SceneCard";
import { mergeScenes } from "@/design/compose";
import { sceneFor } from "@/design/scenes";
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
  /* The five arrangements on one grid, at one scale, from one viewpoint.
     This drawing was the model's overview image for a while and it is the
     wrong picture for that job — an overview answers "what is this about"
     and a composite answers "how do the five differ". Here, under the
     heading that asks exactly that question, it is the only drawing on
     the site that shows the five at a shared scale: the cards below are
     each framed to their own contents, so a small arrangement and a large
     one fill the same card. See `design/compose.ts`. */
  const scenes = PERSPECTIVES.map((p) => sceneFor(p.back.caseId)).filter(
    (sc): sc is NonNullable<typeof sc> => sc !== null,
  );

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

          {/* ---- The model hero ----------------------------------------
              Read through `modelPlate`, which reads the owner's
              `model-01-hero` slot, so this page, the Strategy & Design
              register and the Decision Tool's sample card are the same
              picture by construction rather than by three people
              remembering. The caption and the credit come off the slot;
              this page writes neither. */}
          {(() => {
            const hero = modelPlate("model-01");
            if (!hero?.src) return null;
            return (
              <figure className="s12__slot">
                <span className="s12__hero">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={hero.src} alt={hero.caption} />
                </span>
                <figcaption className="s12__slot-cap">
                  {hero.caption} · {hero.credit}
                </figcaption>
              </figure>
            );
          })()}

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

            {/* The provenance the long note used to spell out is printed
                on every card already. What is left is the one thing a
                reader cannot see from a card: these people do not exist. */}
            <p className="s12__note">
              All five clients are fictional personas. None is a real Nike employee,
              and no portrait of any real person is used.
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

            {scenes.length > 1 && (
              <figure className="m01-compare">
                <SceneAxon scene={mergeScenes(scenes, 3)} compact label={null} />
                <figcaption>
                  The five arrangements at one scale and one viewpoint — the same
                  geometry the five cards below draw, on one grid so their sizes
                  can be compared. Three across, then two: a single row of five
                  runs so far across an isometric that each arrangement ends up
                  too small to read. Conceptual drawing by TLR.
                </figcaption>
              </figure>
            )}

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
