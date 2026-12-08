"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { encodeInput, type StrategyInput } from "@/strategy/engine/input";
import { EMPTY_INPUT } from "@/studio/demos";

/* ===========================================================================
   STAGE 01 — DESCRIBE

   One question, one input, three ways in. Nothing else on the screen.

   THE DISCLOSURE IS ONE SENTENCE

   The prototype carried three lines explaining that the field is not an AI
   prompt. One is enough and the owner asked for less: the system does not
   interpret unrestricted natural language, and the consultation that
   follows is where the analysis gets what it needs.

   A PRELOADED BRIEF IS NOT A CONFIRMED FACT

   An example card carries approved demonstration context into Refine, where
   every value is shown for confirmation before anything is derived. The
   card does not skip the confirmation step; it fills the form.
   =========================================================================== */

export interface Example {
  id: string;
  label: string;
  sub: string;
  question: string;
  /** Approved demonstration context, shown for confirmation in Refine. */
  input: Partial<StrategyInput>;
  image: { src: string; credit: string } | null;
  /** Where the Atlas has no photograph for this subject. */
  reserved?: string;
}

/* A set of briefs offered behind one card. Three more full-size cards
   would have made this screen a list to scroll; one card that opens into
   three choices is the same three briefs in a quarter of the height. */
export interface Group {
  id: string;
  label: string;
  sub: string;
  blurb: string;
  /** The model's own overview page. Passed in rather than built from the
   *  id here, so this card and the register's "Open Model 0X" link are
   *  the same destination by construction. */
  href: string;
  /** The model's own hero, resolved on the server from the owner's
   *  `model-0X-hero` slot. Passed in rather than looked up here: this is
   *  a client component, and `modelPlate` reaches the Atlas and therefore
   *  `node:fs`. The shape is `Example`'s, so the two kinds of card show a
   *  picture the same way. */
  image: { src: string; credit: string } | null;
  options: {
    id: string;
    label: string;
    sub: string;
    question: string;
    input: Partial<StrategyInput>;
  }[];
}

export function Describe({
  examples,
  groups = [],
  initialQuestion = "",
}: {
  examples: Example[];
  groups?: Group[];
  /** Carried back from Refine, so stepping back does not lose the brief. */
  initialQuestion?: string;
}) {
  const router = useRouter();
  const [question, setQuestion] = useState(initialQuestion);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const go = (q: string, preset?: Partial<StrategyInput>, from?: string) => {
    const params = new URLSearchParams(
      preset ? encodeInput({ ...EMPTY_INPUT, ...preset } as StrategyInput) : "",
    );
    if (q.trim()) params.set("cq", q.trim());
    if (from) params.set("demo", from);
    router.push(`/studio/refine?${params.toString()}`);
  };

  return (
    <div className="sv-dark">
      <header className="sv-bar">
        <a href="/" className="sv-word">TLR.</a>
        <span className="sv-bar__right">
          Decision Studio
          <i className="sv-dot" aria-hidden />
        </span>
      </header>

      <div className="sv-describe">
        {/* The product is called the Studio; what a visitor needs to know
            first is what it does. Phase 2 §2. */}
        <p className="sv-eyebrow">The Decision Tool</p>
        <h1 className="sv-ask">What are you trying to achieve?</h1>
        <p className="sv-sub">
          Start with a business question. The Studio turns it into a strategy,
          a design brief and an evaluation plan.
        </p>

        <form
          className="sv-input"
          onSubmit={(e) => {
            e.preventDefault();
            go(question);
          }}
        >
          <label className="sr-only" htmlFor="cq">
            The client&rsquo;s business question
          </label>
          <textarea
            id="cq"
            className="sv-input__field"
            rows={3}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Describe your opportunity"
          />
          <div className="sv-input__foot">
            <span className="sv-input__hint">
              Recorded in your words. Not interpreted automatically.
            </span>
            <button type="submit" className="sv-send" aria-label="Continue">
              <span aria-hidden>↑</span>
            </button>
          </div>
        </form>

        <p className="sv-or">Or explore an example</p>

        <div className="sv-examples">
          {examples.map((e) => (
            <button
              key={e.id}
              type="button"
              className="sv-example"
              onClick={() => go(e.question, e.input, e.id)}
            >
              {e.image ? (
                <span className="sv-example__plate">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={e.image.src} alt="" loading="lazy" />
                  <span className="sv-example__credit">{e.image.credit}</span>
                </span>
              ) : (
                <span className="sv-example__plate sv-example__plate--reserved">
                  <span>{e.reserved ?? "Image slot reserved"}</span>
                </span>
              )}
              <span className="sv-example__label">{e.label}</span>
              <span className="sv-example__sub">{e.sub}</span>
            </button>
          ))}
        </div>

        {groups.map((g) => {
          const open = openGroup === g.id;
          return (
            <div key={g.id} className={`sv-group${open ? " sv-group--open" : ""}`}>
              {/* TWO CONTROLS IN ONE ROW, AND THEY DO DIFFERENT THINGS.
                  The head used to be a single button. The title is now a
                  link to the model's own page — the same destination
                  the register's "Open Model 0X" link uses — and the
                  rest of the row still opens the examples. An anchor
                  cannot live inside a button, so the row is a plain box
                  with the two controls side by side; nothing about its
                  type, spacing or picture changed.

                  The picture stays a toggle because it always was one,
                  and it is hidden from assistive technology and from the
                  tab order: it is a redundant pointer target for a
                  control that is also reachable as text, and offering it
                  twice to a screen reader would be offering two ways to
                  do one thing. */}
              <div className="sv-group__head">
                {g.image && (
                  <button
                    type="button"
                    className="sv-group__plate"
                    tabIndex={-1}
                    aria-hidden
                    onClick={() => setOpenGroup(open ? null : g.id)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.image.src} alt="" />
                  </button>
                )}

                <Link href={g.href} className="sv-group__title">
                  <span className="sv-group__label">{g.label}</span>
                  <span className="sv-group__go" aria-hidden>
                    &rarr;
                  </span>
                </Link>

                <button
                  type="button"
                  className="sv-group__open"
                  aria-expanded={open}
                  aria-controls={`group-${g.id}`}
                  aria-label={`${open ? "Hide" : "Show"} the ${g.options.length} ${g.label} examples`}
                  onClick={() => setOpenGroup(open ? null : g.id)}
                >
                  <span className="sv-group__sub">{g.sub}</span>
                  <span className="sv-group__count" aria-hidden>
                    {open ? "−" : `+${g.options.length}`}
                  </span>
                </button>
              </div>
              {open && (
                <div className="sv-group__body" id={`group-${g.id}`}>
                  <p className="sv-group__blurb">{g.blurb}</p>
                  <div className="sv-group__opts">
                    {g.options.map((o) => (
                      <button
                        key={o.id}
                        type="button"
                        className="sv-group__opt"
                        onClick={() => go(o.question, o.input, o.id)}
                      >
                        <span className="sv-group__opt-label">{o.label}</span>
                        <span className="sv-group__opt-sub">{o.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* ---- What this tool does, and what it does not -------------------
          The brief is explicit: do not simulate capabilities that are not
          implemented. Applying the framework to what you type is live and
          happens here. The research the framework reasons over is not: it
          is carried out by consultants, reviewed, and installed as a
          dated version. A tool that implied it was searching the web
          while you waited would be claiming the second as the first. */}
      <p className="sv-how">
        The framework is applied to your answers here, as you go. The
        research it reasons over is not gathered live — it is carried out
        and reviewed by us, then installed as a dated version, so two
        people asking the same question on the same day get the same
        answer.
      </p>
    </div>
  );
}
