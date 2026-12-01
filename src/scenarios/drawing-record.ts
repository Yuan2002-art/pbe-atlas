import type { DevelopedCase, LayerBBlock } from "@/scenarios/case-types";

/* ===========================================================================
   What belongs to the drawing record rather than to a proposal.

   ONE PREDICATE, TWO READERS. The case page filters these blocks OUT and
   the archive renders them IN. If each decided for itself, a block could
   fall between them and disappear from the site entirely — or appear
   twice, which is how two copies of a statement start to drift.

   WHY THESE BLOCKS. The handoff writes its drawing instructions as a
   Layer B section: an ID, a diagram name, a specification and a caption,
   addressed to whoever draws it. That is an instruction to a draughtsman,
   not a statement about the project, and the owner's direction is that
   none of it belongs on a page a client reads — not even collapsed. The
   design requirements the handoff states alongside them travel with them,
   because they are the input to those same drawings and separating the
   two would leave each half unreadable.

   NOTHING IS DROPPED. Everything matched here renders in full at
   `/methodology/drawings`, beside the specifications and programme
   relations that used to sit at the foot of each case.
   =========================================================================== */

const DRAWING_RECORD = /(visual and )?diagram specifications/i;

export function isDrawingRecord(b: LayerBBlock): boolean {
  return DRAWING_RECORD.test(b.title);
}

/** The Layer B blocks a case page shows. */
export function proposalBlocks(c: DevelopedCase): LayerBBlock[] {
  return c.layerB.blocks.filter((b) => !isDrawingRecord(b));
}

/** The Layer B blocks the archive shows. */
export function drawingBlocks(c: DevelopedCase): LayerBBlock[] {
  return c.layerB.blocks.filter(isDrawingRecord);
}
