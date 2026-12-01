import type { CSSProperties } from "react";

import { Vignette } from "@/design/SceneAxon";
import { elementsFor, type Element, type Scene } from "@/design/scene";

import type { Node } from "@/scenarios/case-types";

/* ===========================================================================
   The illustrated experience journey.

   A VISITOR STORY, NOT A PROCESS DIAGRAM. Each step is an action — a verb
   — with a small scene of the place it happens in and one plain sentence.
   The approved programme is underneath all of it: the nodes, their order
   and their optional branches are the case's own, and nothing here adds a
   step, reorders one or merges two. What this file chooses is the words a
   client reads and the shape the row takes.

   TWO THINGS THE OWNER ASKED FOR, AND WHY THEY NEEDED STRUCTURE

   1. No ambiguous duplicate numbering. The approved numbering gives an
      optional step the number of the step it hangs off with a dot after
      it — `04·` beside `04` — which is precise in a handoff and
      unreadable on a card. So the main path is numbered 01..N
      consecutively and an optional step carries no number at all: it
      carries where it branches from and where it rejoins, which is the
      thing that actually tells a reader what it is.

   2. No orphan card in an empty final row. The row is given its own
      column count rather than an auto-fit minimum, so six steps make six
      columns and five make five. Below the breakpoint it wraps to two,
      which is balanced for every count this portfolio has.

   A STEP WITH NO ELEMENT STAYS A STEP. Where the scene houses nothing for
   a node — an offsite clinic, a street, a store floor the proposal does
   not touch — the card says so in one line rather than showing an
   invented scene.
   =========================================================================== */

type ColStyle = CSSProperties & { "--jsc-cols"?: number };

/* Where the scene houses the step, the card uses the plain action and the
   plain sentence the scene carries. Where it does not — an offsite clinic,
   a street — it falls back to the approved node, whose name sometimes
   carries its qualification in brackets: "Clinic at the crag (unchanged,
   outside the installation)". That is a title and a note in one. Split in
   two it reads as a card; nothing is added and nothing is dropped. */

function bracket(name: string): { head: string; aside: string } {
  const m = name.match(/^(.*?)\s*\(([^)]*)\)\s*$/);
  return m ? { head: m[1], aside: m[2] } : { head: name, aside: "" };
}

function labelFor(els: Element[], node: Node): string {
  return els.find((e) => e.act)?.act ?? bracket(node.name).head;
}

function textFor(els: Element[], node: Node): string {
  const does = els.find((e) => e.does)?.does;
  if (does) return does;
  const { aside } = bracket(node.name);
  if (!aside) return node.detail;
  const a = aside.charAt(0).toUpperCase() + aside.slice(1);
  return /[.!?]$/.test(a) ? a : `${a}.`;
}

export function JourneyScenes({ scene, nodes }: { scene: Scene; nodes: Node[] }) {
  const main = nodes.filter((n) => !n.optional);

  /* HOW MANY COLUMNS. Up to six steps go in one row. Beyond that a single
     row squeezes a card to the width of its own number — Field Notes has
     ten — so the row splits into two balanced ones instead, which is the
     same instruction the owner gave about the orphan card read the other
     way round. */
  const cols = main.length <= 6 ? main.length : Math.ceil(main.length / 2);

  /* An optional step branches from the last main step before it. The
     approved order states that; it is not inferred from anything else. */
  const branches = nodes
    .map((n, i) => ({
      node: n,
      from: nodes.slice(0, i).filter((m) => !m.optional).slice(-1)[0],
    }))
    .filter((b) => b.node.optional);

  const nameOfMain = (n: Node | undefined) =>
    n ? labelFor(elementsFor(scene, n.id), n) : null;

  const rejoinName = (at: string | undefined) => {
    if (!at) return null;
    const idx = Number(at) - 1;
    return nameOfMain(main[idx]);
  };

  return (
    <div className="jsc">
      <ol className="jsc__row" style={{ "--jsc-cols": cols } as ColStyle}>
        {main.map((n, i) => {
          const els = elementsFor(scene, n.id);
          return (
            <li
              key={n.id}
              className={`jsc__step${els.some((e) => e.accent) ? " jsc__step--on" : ""}`}
            >
              <div className="jsc__plate">
                {els.length > 0 ? (
                  <Vignette scene={scene} node={n.id} />
                ) : (
                  <p className="jsc__none">Outside the proposal</p>
                )}
              </div>
              <p className="jsc__n">{String(i + 1).padStart(2, "0")}</p>
              <h4 className="jsc__name">{labelFor(els, n)}</h4>
              <p className="jsc__does">{textFor(els, n)}</p>
            </li>
          );
        })}
      </ol>

      {branches.length > 0 && (
        <ul className="jsc__opt">
          {branches.map((b) => {
            const els = elementsFor(scene, b.node.id);
            const from = nameOfMain(b.from);
            const to = rejoinName(b.node.rejoinsAt);
            return (
              <li key={b.node.id} className="jsc__step jsc__step--opt">
                <div className="jsc__plate">
                  {els.length > 0 ? (
                    <Vignette scene={scene} node={b.node.id} />
                  ) : (
                    <p className="jsc__none">Outside the proposal</p>
                  )}
                </div>
                <p className="jsc__n">Optional</p>
                <h4 className="jsc__name">{labelFor(els, b.node)}</h4>
                <p className="jsc__does">{textFor(els, b.node)}</p>
                {(from || to) && (
                  <p className="jsc__flag">
                    {from ? `Branches from ${from}` : "A branch off the main route"}
                    {to ? `, rejoins before ${to}` : ""}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
