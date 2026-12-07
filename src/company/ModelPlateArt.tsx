import { SceneAxon } from "@/design/SceneAxon";
import { mergeScenes } from "@/design/compose";
import { sceneFor } from "@/design/scenes";
import { PartnershipPlate } from "@/company/PartnershipPlate";
import type { ModelPlate } from "@/company/imagery";

/* ===========================================================================
   The picture inside a model plate — a photograph, or a drawing.

   TWO OF THE THREE MODELS HAVE A PHOTOGRAPH AND ONE DOES NOT, and the one
   that does not is not going to get one, because the experience it is
   about has not been built. So the frame takes either: an `<img>` where
   there is a file, and the model's own conceptual drawing where there is
   not.

   THE DRAWING IS OF THE MODEL, NOT OF ONE CASE IN IT. The first version
   drew a single case, so the model's picture argued that the model is
   that case. A model is a claim about difference, so its picture is every
   arrangement it contains, laid on a grid at one scale — see
   `design/compose.ts`.

   None of it is stored anywhere. These are the scenes the case pages
   draw, rendered by the component the case pages render them with, so
   this plate cannot show an arrangement a proposal does not have — the
   same rule the model landing pages already keep for their text.

   ONE COMPONENT RATHER THAN TWO BRANCHES. The home page and the Strategy
   register both show model plates at different sizes with different
   captions. If each decided for itself what a drawn plate looks like, the
   two would drift, and the drift would be invisible until somebody put the
   pages side by side. */
export function ModelPlateArt({ plate }: { plate: ModelPlate }) {
  if (plate.art === "partnership") {
    return (
      <span className="plate-art plate-art--art" role="img" aria-label={plate.caption}>
        <PartnershipPlate />
      </span>
    );
  }
  if (plate.scenes && plate.scenes.length > 0) {
    const scenes = plate.scenes
      .map((id) => sceneFor(id))
      .filter((s): s is NonNullable<typeof s> => s !== null);
    /* No scenes, no frame. A reserved box here would be a reserved box on
       the front page of the site, and the plate is optional everywhere it
       is used. A model whose scenes have partly gone draws the ones that
       remain rather than nothing — the picture is a comparison and a
       comparison of four still is one. */
    if (scenes.length === 0) return null;
    const merged = scenes.length === 1 ? scenes[0] : mergeScenes(scenes);
    return (
      <span className="plate-art plate-art--drawn" role="img" aria-label={plate.caption}>
        <SceneAxon scene={merged} compact label={null} />
      </span>
    );
  }
  if (!plate.src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={plate.src} alt={plate.caption} loading="lazy" />
  );
}
