import Link from "next/link";

import { EXAMPLE_ARCTERYX, EXAMPLE_NIKE, EXAMPLE_UTMB, type Slot } from "../assets";
import { Frame, Shell, SlotImage } from "../parts";

/* ===========================================================================
   STAGE 01 — DESCRIBE

   Dark, focused, minimal and inviting, following the approved reference.

   WHAT THE SCREEN DELIBERATELY DOES NOT HAVE

   The eight-step rail and the empty parameter sidebar are both gone. On the
   old opening screen the sidebar showed fifteen rows of "Not supplied",
   which is a list of everything the user has failed to do before they have
   done anything. The reference replaces both with one question.

   WHAT THE INPUT IS

   A brief field. It records the business question in the client's words and
   nothing reads it afterwards — no extraction, no interpretation, no model.
   The line under it says so, because a large free-text box on a dark screen
   is exactly what an AI prompt looks like and the system must not borrow
   that impression.
   =========================================================================== */

const EXAMPLES: { label: string; sub: string; slot: Slot | null; href: string }[] = [
  {
    label: "Nike × F1",
    sub: "Race-week retail, Las Vegas",
    slot: EXAMPLE_NIKE,
    href: "/prototype/studio/refine",
  },
  {
    label: "UTMB",
    sub: "Race week, Chamonix",
    slot: EXAMPLE_UTMB,
    href: "/prototype/studio/refine",
  },
  {
    label: "Arc'teryx",
    sub: "Climbing opportunities",
    slot: EXAMPLE_ARCTERYX,
    href: "/prototype/studio/refine",
  },
];

export default function Describe() {
  return (
    <Shell stage="01" label="Describe" note="Dark, focused, minimal and inviting.">
      <Frame dark>
        <header className="pr-bar">
          <span className="pr-word">TLR.</span>
          <span className="pr-bar__right">
            Decision Studio
            <i className="pr-dot" aria-hidden />
          </span>
        </header>

        <div className="pr-describe">
          <h1 className="pr-ask">What are you trying to achieve?</h1>
          <p className="pr-sub">Start with a business question.</p>

          <div className="pr-input">
            <p className="pr-input__text">
              We want to develop a physical experience for Nike&rsquo;s new Formula 1
              partnership in Las Vegas.
            </p>
            <div className="pr-input__foot">
              <span className="pr-input__hint">Describe your opportunity</span>
              <span className="pr-send" aria-hidden>
                ↑
              </span>
            </div>
          </div>

          {/* Stated under the control, where someone is about to type. */}
          <p className="pr-note">
            Recorded in your words and carried through the consultation. It is not
            interpreted automatically — TLR will ask you for the details the analysis
            needs.
          </p>

          <p className="pr-or">Or explore an example</p>

          <div className="pr-examples">
            {EXAMPLES.map((e) => (
              <Link key={e.label} href={e.href} className="pr-example">
                <SlotImage slot={e.slot} ratio="4 / 3" mono />
                <span className="pr-example__label">{e.label}</span>
                <span className="pr-example__sub">{e.sub}</span>
              </Link>
            ))}
          </div>
        </div>
      </Frame>

      <p className="pr-caption">
        Approved demonstration briefs load with their context already filled, so a
        reviewer reaches a recommendation in two clicks.
      </p>
    </Shell>
  );
}
