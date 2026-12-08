"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { PrincipleMark, principleById } from "@/design/PrincipleMark";
import type { Perspective } from "@/scenarios/model-01";
import { supplied } from "@/scenarios/supplied";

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

   WHAT THE BACK HOLDS, AND WHERE IT COMES FROM

   All five backs are complete since the Phase 2 v2 package arrived. The
   business question and the one-sentence recommendation are quoted from
   the approved persona card, the strategic objective from that case's
   Layer A section 2, and the concept title from the card. Not one line is
   written here, and the provenance is printed under the card so a reader
   can check it.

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
  /* A portrait the owner has supplied wins over the reserved frame. These
     five clients are fictional, so the picture under one is conceptual by
     definition — a real face under an invented name and job title would
     be a claim about that person. */
  const portrait = supplied(`m01-portrait-${p.id}`, p.portrait);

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
              {portrait.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={portrait.src} alt={portrait.alt ?? ""} />
              ) : (
                <span className="fc__portrait-label">
                  {p.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")
                    .slice(0, 2)}
                  <span>fictional persona</span>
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

            {/* The concept title is drawn as a title rather than as a
                field: it is the name the commission is known by, not one
                more attribute of it. */}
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
            <Link href={p.back.href} className="fc__go">
              View proposal
              <span aria-hidden> →</span>
            </Link>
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

          <p className="fc__ids">Quoted from the approved handoff · {p.back.source}</p>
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
