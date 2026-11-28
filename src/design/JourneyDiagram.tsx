import type { CSSProperties } from "react";

import type { Node } from "@/scenarios/case-types";

/* ===========================================================================
   The Experience Journey, drawn.

   WHAT THE OLD VERSION GOT WRONG

   It was a list of six boxes in a row with the word "optional" printed on
   one of them. A visitor who takes the optional session and a visitor who
   does not are walking two different routes, and a drawing that puts both
   on one line is not showing the design — it is showing the programme in
   order.

   SO THE BRANCH IS A BRANCH. The main path runs across the top with
   arrows. An optional step drops below it on a dashed line and rejoins at
   the node it rejoins at, which the case's own data states. Nothing here
   decides where it rejoins.

   DATA-DRIVEN, AND THE ONLY DATA IS THE CASE'S

   Nodes, names, details and the optional flag all come from the approved
   handoff. This file owns the geometry and nothing else.

   ON A PHONE the row becomes a column — the branch indents instead of
   dropping, because a six-column diagram at 375px is six illegible
   columns.
   =========================================================================== */

type ColStyle = CSSProperties & { "--jd-cols"?: number; "--jd-at"?: number };

export function JourneyDiagram({ nodes }: { nodes: Node[] }) {
  const main = nodes.filter((n) => !n.optional);
  const branches = nodes
    .map((n, i) => ({ node: n, after: nodes[i - 1] }))
    .filter((b) => b.node.optional);

  /* Where a branch hangs: under the main node it leaves from. One-based,
     because CSS grid lines are. */
  const columnOf = (n: Node | undefined) =>
    n ? Math.max(1, main.findIndex((m) => m.n === n.n) + 1) : 1;

  return (
    <div className="jd">
      <ol className="jd__main" style={{ "--jd-cols": main.length } as ColStyle}>
        {main.map((n, i) => (
          <li
            key={n.n}
            className={`jd__node${n.accent ? " jd__node--accent" : ""}`}
          >
            <span className="jd__n">{n.n}</span>
            <span className="jd__name">{n.name}</span>
            <span className="jd__detail">{n.detail}</span>
            {i < main.length - 1 && (
              <span className="jd__arrow" aria-hidden>
                →
              </span>
            )}
          </li>
        ))}
      </ol>

      {branches.length > 0 && (
        <ul
          className="jd__branches"
          style={{ "--jd-cols": main.length } as ColStyle}
        >
          {branches.map((b) => (
            <li
              key={b.node.n}
              className="jd__branch"
              style={{ "--jd-at": columnOf(b.after) } as ColStyle}
            >
              <span className="jd__drop" aria-hidden />
              <div className="jd__node jd__node--opt">
                <span className="jd__n">{b.node.n}</span>
                <span className="jd__name">{b.node.name}</span>
                <span className="jd__detail">{b.node.detail}</span>
                <span className="jd__flag">
                  optional
                  {b.node.rejoinsAt ? ` · rejoins at ${b.node.rejoinsAt}` : ""}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="jd__key">
        <span className="jd__key-main" aria-hidden />
        main path
        <span className="jd__key-opt" aria-hidden />
        optional branch
      </p>
    </div>
  );
}
