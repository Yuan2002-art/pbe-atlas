import { AxonKey } from "@/design/Axon";
import { Plan } from "@/design/Plan";
import { SceneAxon, tallestInFigures } from "@/design/SceneAxon";
import { SCENE_BASIS, arrangementScene, keyOf, type Scene } from "@/design/scene";

/* ===========================================================================
   Spatial Layout — the plan and the axonometric, from one scene.

   THE PUBLIC HEADING IS "SPATIAL LAYOUT", in the owner's words, because
   "programme adjacency" is a phrase from the research register and a brand
   client does not use it. The matrix that phrase belongs to is still kept,
   in Layer B, where the specifications live.

   WHAT THE READER IS BEING TOLD, IN ORDER

   1. The principle, in the approved words — what the arrangement is for.
   2. The plan: where things are, and how a visitor moves between them.
   3. The axonometric: what they are, and how big beside a person.
   4. Where applicable, the other arrangements of the same room.
   5. The tone key, the scale check and what the drawing does not claim.

   THE SCALE CHECK IS COMPUTED, NOT ASSERTED. `scale.ts` sets the drawing
   test — the people are taller than the proposal, or it is clearly
   furniture beside them — and a line of prose claiming a drawing passes it
   is exactly the kind of written-down claim rule 10 exists to stop. So the
   tallest proposed element is measured in figure heights and printed.
   =========================================================================== */

export function SpatialSet({
  scene,
  conditions,
}: {
  scene: Scene;
  /** The case's own conditions on the space, where it states any. */
  conditions?: string[];
}) {
  const tall = tallestInFigures(scene);

  return (
    <section className="s12__sec s12__sec--major sp">
      <p className="s12__label">Spatial Layout</p>
      <p className="sp__principle">{scene.principle}</p>

      <div className="sp__pair">
        <figure className="sp__fig">
          <Plan scene={scene} />
          <figcaption>
            <strong>Conceptual plan.</strong> Where the elements sit, how a visitor moves
            between them, and what the venue already has. The dashed outline is the
            existing space, at an indicative extent.
          </figcaption>
        </figure>

        <figure className="sp__fig">
          <SceneAxon scene={scene} />
          <figcaption>
            <strong>Conceptual axonometric.</strong> The same arrangement, seen at the
            angle every drawing on this site uses, so two proposals can be compared.
          </figcaption>
        </figure>
      </div>

      {/* One key for both drawings, because both are numbered from the
          same list by the same function. Two keys would be two places a
          name could be written differently. */}
      <ol className="sp__key">
        {keyOf(scene.elements).map((k) => (
          <li key={k.n} className={k.el.accent ? "sp__key--on" : undefined}>
            <span>{k.n}</span>
            {k.el.name}
          </li>
        ))}
      </ol>

      {scene.arrangements && scene.arrangements.length > 1 && (
        <div className="sp__arr">
          <p className="sp__arr-label">
            {scene.arrangements.length} arrangements of the same room
          </p>
          <ul className="sp__arr-row">
            {scene.arrangements.map((a) => (
              <li key={a.label}>
                <Plan scene={arrangementScene(scene, a)} compact />
                <h4>{a.label}</h4>
                {a.note && <p>{a.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="sp__foot">
        <AxonKey />
        <p className="sp__scale">
          <strong>Scale check.</strong> The tallest proposed element in this drawing is{" "}
          {tall} of a standing figure. TLR designs what stands on a floor somebody else
          owns — installations, display systems, furniture and the sequence between them —
          not the building they stand in.
        </p>
      </div>

      <p className="sp__basis">{SCENE_BASIS}</p>
      {scene.note && <p className="sp__basis sp__basis--case">{scene.note}</p>}

      {conditions && conditions.length > 0 && (
        <details className="sp__cond">
          <summary>Conditions on the space ({conditions.length})</summary>
          <ul>
            {conditions.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </details>
      )}
    </section>
  );
}
