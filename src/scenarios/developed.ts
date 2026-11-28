import type { DevelopedCase } from "@/scenarios/case-types";

import { S01_2_CASE } from "@/scenarios/s01-2";
import { MODEL_02_CASES } from "@/scenarios/model-02";

/* ===========================================================================
   Every developed case, in one register.

   The case route and the Studio both read this, so a case that exists is
   reachable and a case that does not is absent everywhere at once. Adding a
   case is adding a data file and a line here; there is no fourth place to
   remember.
   ======================================================================== */

export const DEVELOPED: DevelopedCase[] = [S01_2_CASE, ...MODEL_02_CASES];

export function developedById(id: string): DevelopedCase | null {
  return DEVELOPED.find((c) => c.id === id) ?? null;
}
