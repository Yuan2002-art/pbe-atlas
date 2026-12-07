import { SceneAxon } from "@/design/SceneAxon";
import { sceneFor } from "@/design/scenes";
import type { ModelPlate } from "@/company/imagery";

/* ===========================================================================
   The picture inside a model plate — a photograph, or a drawing.

   TWO OF THE THREE MODELS HAVE A PHOTOGRAPH AND ONE DOES NOT, and the one
   that does not is not going to get one, because the experience it is
   about has not been built. So the frame takes either: an `<img>` where
   there is a file, and the case's own conceptual axonometric where there
   is not.

   The drawing is not stored anywhere. It is the scene the case page draws,
   rendered by the component the case page renders it with, so this plate
   cannot show an arrangement the proposal does not have — the same rule
   the model landing pages already keep for their text.

   ONE COMPONENT RATHER THAN TWO BRANCHES. The home page and the Strategy
   register both show model plates at different sizes with different
   captions. If each decided for itself what a drawn plate looks like, the
   two would drift, and the drift would be invisible until somebody put the
   pages side by side. */
export function ModelPlateArt({ plate }: { plate: ModelPlate }) {
  if (plate.scene) {
    const scene = sceneFor(plate.scene);
    /* No scene, no frame. A reserved box here would be a reserved box on
       the front page of the site, and the plate is optional everywhere it
       is used. */
    if (!scene) return null;
    return (
      <span className="plate-art plate-art--drawn" role="img" aria-label={plate.caption}>
        <SceneAxon scene={scene} compact label={null} />
      </span>
    );
  }
  if (!plate.src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={plate.src} alt={plate.caption} loading="lazy" />
  );
}
