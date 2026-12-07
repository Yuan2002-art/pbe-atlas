import { AxonKey } from "@/design/Axon";
import { Plan } from "@/design/Plan";
import { SceneAxon } from "@/design/SceneAxon";
import { SceneEye } from "@/design/SceneEye";
import { arrangementScene, keyOf, type Scene } from "@/design/scene";

/* ===========================================================================
   Spatial Layout — the plan, the axonometric and the key.

   THE PUBLIC HEADING IS "SPATIAL LAYOUT", in the owner's words, because
   "programme adjacency" is a phrase from the research register and a brand
   client does not use it.

   WHAT IS ON THE PAGE, AND WHAT IS NOT ANY MORE

   On the page: the principle in one sentence, the two drawings, a numbered
   key in plain language, the tone legend, and the other arrangements of
   the same room where a case has them.

   Not on the page: how the drawings were made, what they do not claim,
   and a paragraph measuring the tallest element in figure heights. All
   three were true and all three were the apparatus rather than the work —
   a client reading a proposal does not need to be told three times that a
   conceptual drawing is conceptual. The stamp inside each viewBox still
   says it once, which is the part that travels with a screenshot.

   The measured-figure discipline has not gone anywhere: it is checked by
   `npm run validate`, which is where a check belongs.
   =========================================================================== */

export function SpatialSet({ scene }: { scene: Scene }) {
  return (
    <section className="s12__sec s12__sec--major sp">
      <p className="s12__label">Spatial Layout</p>
      <p className="sp__principle">{scene.principle}</p>

      <div className="sp__pair">
        <figure className="sp__fig">
          <Plan scene={scene} />
          <figcaption>Conceptual plan</figcaption>
        </figure>

        <figure className="sp__fig">
          <SceneAxon scene={scene} />
          <figcaption>Conceptual axonometric</figcaption>
        </figure>
      </div>

      {/* ---- The view from inside -------------------------------------
          The plan says where and the axonometric says how it is put
          together. Neither answers what a client asks in a review — what
          is it like to stand in this — and neither makes the scale
          correction visible: an axonometric of a display rig and an
          axonometric of a building look alike.

          The viewer stands at the room's own entry and looks at the
          element the concept turns on. Both come out of the scene, so the
          standpoint is read off the proposal rather than chosen to
          flatter it. It runs full width because a perspective cropped to
          half a column is a perspective of a wall. */}
      <figure className="sp__fig sp__fig--wide">
        <SceneEye scene={scene} />
        <figcaption>
          Conceptual view from standing height, at the entrance
        </figcaption>
      </figure>

      {/* One key for both drawings, because both are numbered from the
          same list by the same function. Two keys would be two places a
          name could be written differently. */}
      <ol className="sp__key">
        {keyOf(scene.elements).map((k) => (
          <li key={k.n} className={k.el.accent ? "sp__key--on" : undefined}>
            <span className="sp__key-n">{String(k.n).padStart(2, "0")}</span>
            <span className="sp__key-name">{k.el.name}</span>
            {k.el.does && <span className="sp__key-does">{k.el.does}</span>}
          </li>
        ))}
      </ol>

      <AxonKey />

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
    </section>
  );
}
