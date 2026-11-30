import type { DevelopedCase } from "@/scenarios/case-types";

import { GENERATED_CASES, reconcileV2 } from "@/scenarios/portfolio";
import { S01_2_CASE } from "@/scenarios/s01-2";
import { MODEL_02_CASES } from "@/scenarios/model-02";

/* ===========================================================================
   Every developed case, in one register.

   The case route and the Studio both read this, so a case that exists is
   reachable and a case that does not is absent everywhere at once. Adding a
   case is adding a data file and a line here; there is no fourth place to
   remember.

   ELEVEN CASES, FROM TWO PLACES, AND THE SPLIT IS DELIBERATE

   Four were written by hand before the Phase 2 v2 package arrived, with
   Layer B dossiers richer than the package's own; generating over them
   would lose that, so they keep their modules and take only their v2
   fields from `portfolio.ts`. The other seven are generated from the
   package in full. Both kinds are the same `DevelopedCase` and render
   through the same board, which is the only thing a reader should be able
   to tell.

   Order is the order of the portfolio: Model 01's five, Model 02's three,
   Model 03's three.
   ======================================================================== */

/* The four hand-authored cases, with the v2 fields the package supplies
   filled in. Before it arrived, four blocks on each of them rendered as
   reserved; `applyV2` is what clears them, and it adds nothing the
   package does not state. */
const HAND_AUTHORED: [DevelopedCase, string][] = [
  [S01_2_CASE, "S01-2"],
  [MODEL_02_CASES[0], "M02-ACG"],
  [MODEL_02_CASES[1], "M02-ARCTERYX"],
  [MODEL_02_CASES[2], "M02-HOKA"],
];

const BY_ID = new Map(
  [
    ...HAND_AUTHORED.map(([c, stem]) => reconcileV2(c, stem)),
    ...GENERATED_CASES,
  ].map((c) => [c.id, c]),
);

const ORDER = [
  "s01-1",
  "s01-2",
  "s01-3",
  "s01-4",
  "s01-5",
  "s02-1",
  "s02-2",
  "s02-3",
  "m03-c1",
  "m03-c2",
  "m03-c3",
];

export const DEVELOPED: DevelopedCase[] = ORDER.map((id) => {
  const c = BY_ID.get(id);
  if (!c) throw new Error(`developed.ts: no case registered for ${id}`);
  return c;
});

export function developedById(id: string): DevelopedCase | null {
  return DEVELOPED.find((c) => c.id === id) ?? null;
}
