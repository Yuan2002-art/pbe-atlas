import { Vignette } from "@/design/SceneAxon";
import { elementsFor, type Scene } from "@/design/scene";

import type { Node } from "@/scenarios/case-types";

/* ===========================================================================
   The illustrated experience journey.

   WHAT THE OWNER ASKED FOR, AND WHAT IT REPLACES

   The journey was a row of boxes with arrows, which the owner read — fairly
   — as a circuit diagram. A visitor journey is a sequence of things a
   person does in a place, and a drawing of it should show the place.

   So each approved step gets a small scene: the element that step happens
   at, drawn in the same projection as the case's axonometric, with a
   figure beside it for scale. Then the action title, then one sentence.

   THE SEQUENCE IS THE APPROVED PROGRAMME, NOT A GENERIC JOURNEY. The nodes
   come from the case's own `journey.nodes`, in their own order, with their
   own optional flags and their own rejoin points. This file does not add a
   step, reorder one, or merge two; the owner's brief is explicit that a
   generic visitor journey must not replace the approved programme.

   A STEP WITH NO PICTURE STAYS A STEP. Where the scene houses no element
   for a node — an offsite clinic, a street, a store floor that is not part
   of the proposal — the card prints the mark the rest of the site uses for
   an absent drawing and says why in one line. Nothing is invented to fill
   a frame.
   =========================================================================== */

export function JourneyScenes({
  scene,
  nodes,
  note,
}: {
  scene: Scene;
  /** The approved journey, in the approved order. */
  nodes: Node[];
  /** What the illustrations are and are not, in one line. */
  note?: string;
}) {
  return (
    <div className="jsc">
      <ol className="jsc__row">
        {nodes.map((n) => {
          const els = elementsFor(scene, n.id);
          const does = els.find((e) => e.does)?.does;
          return (
            <li
              key={n.id}
              className={`jsc__step${n.optional ? " jsc__step--opt" : ""}${
                els.some((e) => e.accent) ? " jsc__step--on" : ""
              }`}
            >
              <div className="jsc__plate">
                {els.length > 0 ? (
                  <Vignette scene={scene} node={n.id} />
                ) : (
                  <p className="jsc__none">
                    <span aria-hidden>◻</span>
                    Outside the proposal — nothing is designed here
                  </p>
                )}
              </div>
              <p className="jsc__n">{n.n}</p>
              <h4 className="jsc__name">{n.name}</h4>
              <p className="jsc__does">{does || n.detail}</p>
              {n.optional && (
                <p className="jsc__flag">
                  optional{n.rejoinsAt ? ` · rejoins at ${n.rejoinsAt}` : ""}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      <p className="jsc__key">
        <span className="jsc__key-fig" aria-hidden />
        Every scene carries a figure at the same height, so the steps can be compared.
      </p>

      {note && <p className="jsc__note">{note}</p>}
    </div>
  );
}
