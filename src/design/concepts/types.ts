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

     Design Exploration   what a designer proposes, having read the brief

   It is the first layer on this site that is neither research nor
   framework output. Nothing in it is derived, nothing is approved, and
   nothing upstream may ever be changed to agree with it.

   THE SCALE CORRECTION, AND WHY THE TYPE CHANGED

   The first version of this layer proposed buildings: pavilions, canopies,
   terraced ground, structural frames. The owner's correction is that TLR
   designs branded spatial experiences inside venues that already exist —
   installations, display systems, interaction points, furniture, sequence
   and materials. So the shape of an option changed with it.

   Gone: the building envelope, the roof, the structure, the multi-level
   circulation. Added, and required of every option:

     kit        the modular components it is assembled from
     surfaces   what a visitor actually touches, and at what height
     access     how someone reaches all of it, standing or seated
     eye        an eye-level view — what you see from inside the room
     lighting   stated separately from material, because at this scale it
                is the element doing most of the work

   The venue is drawn ghost in every view. Everything TLR proposes is
   solid; everything already there and belonging to somebody else is dashed
   and unfilled. One mark, and it carries the whole correction.

   THE RULE THAT KEEPS IT HONEST

   An option may rearrange the approved programme. It may not rewrite it.
   Every option in this directory houses the *same* approved journey from
   the case it belongs to — the nodes, their names and their order are
   imported, not retyped — and what differs is where those steps happen and
   what the visitor passes through on the way.
   =========================================================================== */

export interface MaterialNote {
  label: string;
  body: string;
}

/** One component of the modular kit an option is assembled from. */
export interface KitPart {
  name: string;
  /** What it is, physically. */
  what: string;
  /** What it does in the experience. */
  role: string;
  /** How many of it a compact arrangement uses, and an expanded one. */
  count: [number, number];
}

/** A surface a visitor touches, and the height band it sits in. */
export interface Surface {
  name: string;
  /** Seated, standing, or both — stated as a band, never as a dimension. */
  height: "seated" | "standing" | "both";
  what: string;
}

export interface SpatialOption {
  id: string;
  /** A, B, C — the owner's own lettering in the brief. */
  letter: string;
  name: string;
  /** The one-line driver, as the brief names it. */
  driver: string;
  /** The central spatial idea, in the designer's own words. */
  concept: string;
  /** The three or four moves that make the concept an installation. */
  moves: MaterialNote[];

  /** The axonometric: how it is put together. */
  axon: ReactNode;
  axonView?: string;
  axonReading: string;

  /** The eye-level view: what a visitor standing in the venue sees. */
  eye: ReactNode;
  eyeView?: string;
  eyeReading: string;

  kit: KitPart[];
  surfaces: Surface[];
  /** How the installation is reached and used from any height. */
  access: string[];

  organisation: OrgSpec;
  section: SectionSpec;

  /** The approved journey, as housed by this option. */
  journey: Node[];
  /** Where each approved step happens in this option. */
  housing: { n: string; where: string }[];
  adjacency: Adjacency;
  methods: MethodSelection;

  material: MaterialNote[];
  lighting: string;
  atmosphere: string;

  footprints: FootprintOption[];
  strengths: string[];
  limits: string[];

  /** The earlier building-scale study this option was reduced from. Kept
   *  because the owner asked for it to be kept, shown as history and never
   *  as the proposal. */
  earlier?: {
    name: string;
    node: ReactNode;
    view?: string;
    note: string;
  };
}
