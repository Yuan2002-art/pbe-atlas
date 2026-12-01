import type { Scene } from "@/design/scene";

import {
  S01_1_SCENE,
  S01_2_SCENE,
  S01_3_SCENE,
  S01_4_SCENE,
  S01_5_SCENE,
} from "@/design/scenes/model-01";
import { S02_1_SCENE, S02_2_SCENE, S02_3_SCENE } from "@/design/scenes/model-02";
import { M03_C1_SCENE, M03_C2_SCENE, M03_C3_SCENE } from "@/design/scenes/model-03";

/* ===========================================================================
   Every conceptual scene, in one register.

   Eleven cases, eleven scenes, and the case board looks one up by id. A
   case with no scene renders the reserved mark rather than nothing, in the
   same way a case with no picture reserves its header band — but the point
   of this round is that there is no such case any more, and
   `npm run validate` fails if one appears.
   =========================================================================== */

export const SCENES: Record<string, Scene> = {
  "s01-1": S01_1_SCENE,
  "s01-2": S01_2_SCENE,
  "s01-3": S01_3_SCENE,
  "s01-4": S01_4_SCENE,
  "s01-5": S01_5_SCENE,
  "s02-1": S02_1_SCENE,
  "s02-2": S02_2_SCENE,
  "s02-3": S02_3_SCENE,
  "m03-c1": M03_C1_SCENE,
  "m03-c2": M03_C2_SCENE,
  "m03-c3": M03_C3_SCENE,
};

export function sceneFor(caseId: string): Scene | null {
  return SCENES[caseId] ?? null;
}

export const SCENE_IDS = Object.keys(SCENES);
