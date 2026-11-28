"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { encodeInput, type StrategyInput } from "@/strategy/engine/input";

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

export function Describe({
  examples,
  initialQuestion = "",
}: {
  examples: Example[];
  /** Carried back from Refine, so stepping back does not lose the brief. */
  initialQuestion?: string;
}) {
  const router = useRouter();
  const [question, setQuestion] = useState(initialQuestion);

  const go = (q: string, preset?: Partial<StrategyInput>, from?: string) => {
    const params = new URLSearchParams(
      preset ? encodeInput({ ...EMPTY, ...preset } as StrategyInput) : "",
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
        <h1 className="sv-ask">What are you trying to achieve?</h1>
        <p className="sv-sub">Start with a business question.</p>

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
      </div>
    </div>
  );
}

/* The engine's empty input, so a preset only has to name what it sets. */
const EMPTY: StrategyInput = {
  brand: "",
  brandFromAtlas: false,
  brandRole: "",
  proofCapability: "unknown",
  culturalRole: "",
  activity: "",
  commitment: "unknown",
  market: "",
  marketNote: "",
  objective: null,
  objectiveSecondary: null,
  price: "unknown",
  paid: "unknown",
  premiumIntent: "unknown",
  conditionsOff: [],
};
