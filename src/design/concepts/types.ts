import type { ReactNode } from "react";

import type { Adjacency } from "@/design/adjacency";
import type { OrgSpec, FootprintOption } from "@/design/Organisation";
import type { SectionSpec } from "@/design/Section";
import type { MethodSelection } from "@/design/translation";
import type { Node } from "@/scenarios/case-types";

/* ===========================================================================
   A spatial option.

   WHAT THIS LAYER IS, AND WHERE IT SITS

   The six layers the Atlas already keeps apart run Evidence → Reading →
   Framework → Scenario Input → Generated Brief → Final Demonstration.
   This is a seventh, and it sits after all of them:

     Design Exploration   what an architect proposes, having read the brief

   It is the first layer on this site that is neither research nor
   framework output. Nothing in it is derived, nothing is approved, and
   nothing upstream may ever be changed to agree with it. It is a designer
   answering an approved recommendation with drawings, which is what the
   owner asked Phase 2 for and what no engine can produce.

   THE RULE THAT KEEPS IT HONEST

   An option may rearrange the approved programme. It may not rewrite it.
   Every option in this directory houses the *same* approved journey from
   the case it belongs to — the nodes, their names and their order are
   imported, not retyped — and what differs between options is where those
   steps happen and what the visitor passes through on the way. That is
   what makes three options comparable, and it is also what stops an
   architectural idea quietly becoming a strategy change.

   Where an option needs a space the approved programme does not name, it
   is added as an explicitly marked design addition and says what it adds.
   =========================================================================== */

export interface MaterialNote {
  label: string;
  body: string;
}

export interface SpatialOption {
  id: string;
  /** A, B, C — the owner's own lettering in the brief. */
  letter: string;
  name: string;
  /** The one-line driver, as the brief names it. */
  driver: string;
  /** The central architectural concept, in the designer's own words. */
  concept: string;
  /** The three or four moves that make the concept a building. */
  moves: MaterialNote[];
  /** The axonometric. */
  axon: ReactNode;
  axonView?: string;
  /** What the drawing is showing, under it. */
  axonReading: string;
  organisation: OrgSpec;
  section: SectionSpec;
  /** The approved journey, as housed by this option. */
  journey: Node[];
  /** Where each approved step happens in this option. */
  housing: { n: string; where: string }[];
  adjacency: Adjacency;
  methods: MethodSelection;
  material: MaterialNote[];
  atmosphere: string;
  footprints: FootprintOption[];
  strengths: string[];
  limits: string[];
}
