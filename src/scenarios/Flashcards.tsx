"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { PrincipleMark, principleById } from "@/design/PrincipleMark";
import type { Perspective } from "@/scenarios/model-01";

/* ===========================================================================
   The client flashcards.

   ONE CARD, TWO FACES, AND TWO SEPARATE TARGETS

   The front turns the card over. The back holds the proposal link. The
   owner's instruction is that navigation and flipping must not compete for
   the same click, so the front is one button and nothing else is clickable
   on it; the back's only controls are the proposal link and a visible
   "Turn back". Clicking the back's body does nothing, deliberately — a
   reader half-way through the question should not lose it by resting a
   click on the text.

   WHAT THE FRONT IS FOR

   A character card, not a document card: a dominant portrait, a name, a
   role and one line of responsibility. Every card is the same proportion
   and the portrait is the same proportion in all five, so the set reads as
   a cast rather than as five layouts.

   WHAT THE BACK MAY AND MAY NOT HOLD

   The concept title is on every back, because the owner named all five.
   The business question, the objective and the recommendation are on one,
   because one is all that has been approved — the other four carry the
   reserved block in their place. A title is not a proposal and the two are
   drawn differently so they cannot be read as the same thing.

   WHAT HOLDS THE HIDDEN FACE SHUT

   `backface-visibility` hides a face from the eye and from nothing else: a
   keyboard still tabs into it and a screen reader still reads it. So the
   face that is away is `inert` and `aria-hidden`, and the one facing the
   reader is neither. That is the whole accessibility of this component, and
   it is two attributes rather than a focus-management library.

   REDUCED MOTION

   The flip is a transform with a transition, and the transition is removed
   under `prefers-reduced-motion`. The card still turns — it turns at once.
   Removing the interaction would remove the content behind it; removing the
   animation removes only the animation.
   =========================================================================== */

function Face({
  hidden,
  className,
  children,
}: {
  hidden: boolean;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className} aria-hidden={hidden} inert={hidden}>
      {children}
    </div>
  );
}

function Card({ p }: { p: Perspective }) {
  const [flipped, setFlipped] = useState(false);
  const titleId = `fc-${p.id}-title`;
  const principle = principleById(p.principle);

  /* The face that turns away goes inert, which means the control the
     reader just pressed stops existing for the keyboard. Focus has to
     follow the card round, or a keyboard user turns a card over and lands
     back at the top of the document. The first render is skipped: a page
     of five cards must not steal focus on load. */
  const turnRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    (flipped ? backRef : turnRef).current?.focus();
  }, [flipped]);

  return (
    <li className="fc" data-flipped={flipped}>
      <div className="fc__inner">
        {/* ---- Front: the client ------------------------------------- */}
        <Face hidden={flipped} className="fc__face fc__front">
          <button
            ref={turnRef}
            type="button"
            className="fc__turn"
            aria-expanded={flipped}
            aria-controls={`fc-${p.id}-back`}
            onClick={() => setFlipped(true)}
          >
            <span className="fc__portrait">
              {p.portrait.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.portrait.src} alt={p.portrait.alt ?? ""} />
              ) : (
                <span className="fc__portrait-label">
                  Portrait slot
                  <span>fictional persona · image to come</span>
                </span>
              )}
            </span>

            <span className="fc__n">{p.n}</span>

            <span className="fc__name" id={titleId}>
              {p.name}
            </span>

            <span className="fc__role">{p.role}</span>
            <span className="fc__where">
              {p.brand}
              {p.market ? ` · ${p.market}` : ""}
            </span>
            <span className="fc__resp">{p.responsibility}</span>

            <span className="fc__hint">
              <span className="fc__hint-glyph" aria-hidden>
                ⟳
              </span>
              Turn over
            </span>
          </button>
        </Face>

        {/* ---- Back: the commission ----------------------------------- */}
        <Face hidden={!flipped} className="fc__face fc__back">
          <div className="fc__back-body" id={`fc-${p.id}-back`}>
            <p className="fc__back-who">
              {p.name} · {p.role}
            </p>

            {p.back.status === "developed" ? (
              <dl className="fc__fields">
                <div>
                  <dt>Business question</dt>
                  <dd className="fc__q">{p.back.question}</dd>
                </div>
                <div>
                  <dt>Strategic objective</dt>
                  <dd className="fc__obj">{p.back.objective}</dd>
                </div>
                <div>
                  <dt>Recommendation</dt>
                  <dd className="fc__rec">{p.back.recommendation}</dd>
                </div>
              </dl>
            ) : (
              <div className="fc__awaiting">
                <p className="fc__awaiting-label">
                  {p.back.stage === "refining"
                    ? "Under refinement"
                    : "Awaiting approved content"}
                </p>
                <p className="fc__awaiting-what">
                  No business question, objective or recommendation has been approved for
                  this desk.
                </p>
                <p className="fc__awaiting-needs">{p.back.needs}</p>
              </div>
            )}

            {/* The concept title sits on every back, and is drawn as a
                title rather than as a field, because for four of the five
                it is all there is. */}
            <div className="fc__concept-block">
              <p className="fc__concept-label">Creative concept</p>
              <p className="fc__concept">{p.concept}</p>
              <p className="fc__principle">
                <PrincipleMark id={p.principle} />
                {principle.label}
              </p>
              {p.scale && <p className="fc__scale">{p.scale}</p>}
            </div>
          </div>

          <div className="fc__actions">
            {p.back.status === "developed" ? (
              <Link href={p.back.href} className="fc__go">
                View proposal
                <span aria-hidden> →</span>
              </Link>
            ) : (
              <span className="fc__go fc__go--off">
                {p.back.stage === "refining"
                  ? "Proposal under refinement"
                  : "Proposal not yet developed"}
              </span>
            )}
            <button
              ref={backRef}
              type="button"
              className="fc__back-btn"
              onClick={() => setFlipped(false)}
            >
              <span aria-hidden>⟲ </span>
              Turn back
            </button>
          </div>

          {p.back.status === "developed" && (
            <p className="fc__ids">
              Quoted from the approved handoff · {p.back.ids}
            </p>
          )}
        </Face>
      </div>
    </li>
  );
}

export function Flashcards({ perspectives }: { perspectives: Perspective[] }) {
  return (
    <ul className="fc-grid">
      {perspectives.map((p) => (
        <Card key={p.id} p={p} />
      ))}
    </ul>
  );
}
