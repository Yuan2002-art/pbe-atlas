import Link from "next/link";

import { Awaiting } from "@/design/Awaiting";
import { TranslationMark } from "@/design/TranslationMark";
import { METHODS, type MethodSelection } from "@/design/translation";

/* ===========================================================================
   A case's Experience Translation methods, drawn as a row.

   The five are always shown, and the ones this case uses are marked. A row
   that printed only the selected methods would say nothing about what was
   not chosen, and the set only means something as a set.

   WHERE NO SELECTION HAS BEEN APPROVED the row is not drawn at all: five
   greyed methods with nothing marked is a diagram of a decision nobody has
   made. The awaiting state says so instead.
   =========================================================================== */

export function TranslationRow({ selection }: { selection: MethodSelection }) {
  if (selection.status === "awaiting" || selection.ids.length === 0) {
    return (
      <Awaiting
        what="Experience Translation methods for this case."
        needs={selection.note}
      />
    );
  }

  return (
    <div className="xt">
      <ul className="xt__row">
        {METHODS.map((m) => {
          const on = selection.ids.includes(m.id);
          return (
            <li key={m.id} className={`xt__m${on ? " xt__m--on" : ""}`}>
              <TranslationMark method={m.id} size="mark" />
              <span className="xt__name">{m.plain}</span>
              <span className="xt__alt">{m.name}</span>
              <span className="xt__line">{on ? m.line : "not used here"}</span>
            </li>
          );
        })}
      </ul>
      {/* The handoff's rationale for each assignment. It is a paragraph of
          research prose under a row of five icons, so it is kept and
          closed rather than printed: the row says which methods, and a
          reader who wants to know why is one click away. */}
      <details className="xt__why">
        <summary>Why these methods</summary>
        <p>{selection.note}</p>
      </details>
      {/* OUTSIDE the summary. Inside it the two ran together — "Why these
          methodsthe five methods →" — because a summary lays its children
          out inline and the marker takes the first line box. */}
      <p className="xt__more">
        <Link href="/scenarios/methods" className="xt__link">
          the five methods →
        </Link>
      </p>
    </div>
  );
}
