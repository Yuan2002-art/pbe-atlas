/* ===========================================================================
   The scale TLR designs at.

   WHY THIS IS WRITTEN DOWN ONCE

   The first round of design exploration produced buildings — a pavilion, a
   walled route, a terraced landform with a roof on it. They were coherent
   and they were the wrong size, and the reason they were the wrong size is
   that nobody had said what the right size was. So it is said here, once,
   and every proposal is held to it.

   A TLR proposal designs what stands on a floor somebody else owns:
   installations, display systems, interaction points, furniture, the
   sequence between them and the material and light they are made of. It
   does not design envelopes, roofs, structure or circulation between
   levels. Where a venue is needed, the venue exists already and is drawn
   as existing.

   THE TEST, AND IT IS A DRAWING TEST

   In every view, the people are taller than the proposal, or the proposal
   is clearly furniture beside them. A drawing where the figures are small
   is a drawing of a building, whatever the caption says.
   =========================================================================== */

export const SPATIAL_SCALE = {
  label: "The scale we design at",
  statement:
    "TLR designs the branded experience inside a venue that already exists. What is proposed is the installation, the display system, the interaction points, the furniture, the sequence between them, and the materials and light they are made of — not the building they stand in.",
  designs: [
    "Installations and display systems",
    "Interaction points and the surfaces a visitor touches",
    "Furniture, at seated and standing height",
    "The sequence between them, and how it is reached",
    "Material, light and finish",
  ],
  doesNot: [
    "Building envelopes, roofs and enclosures",
    "Structural systems",
    "Multi-level circulation",
    "The venue itself, which is drawn as existing",
  ],
  drawingTest:
    "In every view, the people are taller than the proposal, or the proposal is clearly furniture beside them. A drawing in which the figures are small is a drawing of a building, whatever the caption says.",
};

/** A one-line scale brief for a case, in the owner's own words. These say
 *  what kind of spatial intervention each case is, and nothing about what
 *  it contains — the content is the research team's, and it has not
 *  arrived. */
export interface ScaleBrief {
  /** The owner's wording, unchanged. */
  text: string;
}

export const SCALE_BRIEFS: Record<string, ScaleBrief> = {
  "season-one": {
    text: "A recurring social and knowledge environment in an existing space.",
  },
  "wall-to-rock": {
    text: "A modular educational intervention inside an existing climbing store or gym.",
  },
  "care-and-conditions": {
    text: "Temporary equipment-care and technical-knowledge stations in an existing venue.",
  },
  "field-notes": {
    text: "A worktable, a review station and movable panels inside a space the client already has.",
  },
};

export const SCALE_BRIEF_NOTE =
  "A scale brief, not a proposal. It says what kind of spatial intervention the case is; what it contains comes from the research handoff, which has not arrived.";
