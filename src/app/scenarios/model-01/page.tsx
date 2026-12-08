import type { Metadata } from "next";
import Link from "next/link";

import { BackLink } from "@/components/ui/BackLink";
import { modelPlate } from "@/company/imagery";
import { PrincipleMark, principleById } from "@/design/PrincipleMark";
import { SceneAxon, axonExtent } from "@/design/SceneAxon";
import { SceneCard } from "@/design/SceneCard";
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
  /* The five arrangements as five drawings, in one row, at ONE scale.
     This was a single composite on a three-plus-two grid until the owner
     selected the five-column row in December 2026. Five columns need the
     shared scale to be carried deliberately: each drawing is framed to
     its own contents by default, so a small arrangement and a large one
     would fill the same column and the comparison would be a lie. The
     largest box across the five is computed here and handed to every one
     of them. */
  const drawings = PERSPECTIVES.map((p) => ({ p, scene: sceneFor(p.back.caseId) })).filter(
    (d): d is { p: (typeof PERSPECTIVES)[number]; scene: NonNullable<ReturnType<typeof sceneFor>> } =>
      d.scene !== null,
  );
  const uniform = drawings.reduce(
    (acc, d) => {
      const e = axonExtent(d.scene, true);
      return { w: Math.max(acc.w, e.w), h: Math.max(acc.h, e.h) };
    },
    { w: 0, h: 0 },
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
                  {/* The LABEL, not the alt text. `modelPlate` sets
                      `caption` to the slot's alt — a full visual
                      description for a screen reader, four lines long
                      printed under the picture. The register page always
                      used the label; these three did not. */}
                  {hero.label} · {hero.credit}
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
              ONE WIDE BOARD, not a wide row inside a narrow one. The
              drawings were widened first and the heading, the lead and
              the cards were left in the 64rem reading column, which left
              the tinted band stepped — a wide strip of drawings hanging
              off a narrow block. The whole section breaks out now, so
              the heading, the five drawings, their labels and the five
              cards all sit on one field at one width and one grid. */}
          <section className="s12__sec s12__sec--major s12__sec--board">
            <p className="s12__label">Five desks, five spatial explorations</p>
            <p className="s12__lead">
              What each commission would put on a floor. Read across, the five plans
              are the clearest statement of how differently one partnership can be
              built.
            </p>

            {drawings.length > 1 && (
              <ol className="m01-axons">
                {drawings.map(({ p, scene }, i) => (
                  <li key={p.id} className="m01-axons__item">
                    <span className="m01-axons__n">{String(i + 1).padStart(2, "0")}</span>
                    {/* The plate takes the UNIFORM box's own proportion. A
                        fixed 4:3 letterboxed every drawing by whatever the
                        shared box did not match, which is whitespace that
                        makes the drawings smaller for nothing. */}
                    <span
                      className="m01-axons__plate"
                      style={{ aspectRatio: `${uniform.w} / ${uniform.h}` }}
                    >
                      <SceneAxon scene={scene} compact label={null} uniform={uniform} />
                    </span>
                    <span className="m01-axons__name">{p.concept}</span>
                  </li>
                ))}
              </ol>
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
