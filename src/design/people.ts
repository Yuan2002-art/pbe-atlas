/* ===========================================================================
   The entourage — one figure library for every drawing on the site.

   WHY THIS REPLACED THE STICK FIGURE

   Every drawing used one mark for a person: a filled circle on a line,
   with two lines for legs and one for an arm. It was honest about scale
   and it said nothing else. Eleven proposals about what somebody does in
   a room were illustrated by a figure that was not doing anything, and
   at hero size the circular head read as a diagram of a person rather
   than as a person.

   The owner's direction is the architectural entourage associated with
   SANAA: minimal black silhouettes, a small simplified head, slender
   limbs, an abstract torso that reads as a coat rather than as a body,
   restrained posture, no face. These are drawn from that direction, not
   traced from it — every path below is authored here, in this file.

   HOW A POSE IS BUILT, AND WHY IN THREE PARTS

   A silhouette that is one path has to choose between a solid torso and
   thin limbs, and whichever it chooses it gets the other one wrong: a
   stroked figure has no mass and a filled figure has fat arms. So each
   pose is three things drawn together —

     head    a small ellipse, filled
     body    one closed path, filled. The torso and whatever it wears.
     limbs   open paths, stroked thin. Arms and legs.

   — and the stroke width is set in the same units as the geometry, so a
   figure drawn 20px tall and one drawn 200px tall have limbs in the same
   proportion to their bodies.

   THE UNITS ARE THE POINT

   Every pose is authored in a box one unit tall: the ground is y = 0 and
   the crown of a standing figure is y = -1. x is centred on the figure's
   own standing point and the figure faces +x. A caller scales that box to
   whatever a person's height is in its own drawing — 1.7 scene units in
   an axonometric, a perspective-divided height in an eye-level view — so
   a figure cannot be the wrong size relative to the proposal beside it.
   That is the rule `scale.ts` exists to protect, and it is the reason the
   library is unit-height rather than pixel-height.

   A SEATED FIGURE IS STILL AUTHORED IN THE SAME BOX. `crown` says how far
   up the box that pose actually reaches, so a caller that wants a seated
   person to be the right size relative to a standing one scales by the
   standing height and lets the pose be short. Scaling a seated pose to
   fill the box would make a sitting person as tall as a standing one.
   =========================================================================== */

export type Pose =
  | "stand"
  | "walk"
  | "sit"
  | "read"
  | "observe"
  | "reach"
  | "interact"
  | "talk"
  | "crouch"
  | "wheel";

export interface PoseGeometry {
  /** Head: centre and radii, in unit-box coordinates. */
  head: { cx: number; cy: number; rx: number; ry: number };
  /** The torso, closed and filled. */
  body: string;
  /** Arms and legs, stroked. */
  limbs: string;
  /** Anything the figure is holding, filled — a sheet, a product. Only
   *  two poses carry one, and both are poses whose whole meaning is the
   *  object: a person reading is a person reading something. */
  holds?: string;
  /** How far up the unit box this pose reaches. 1 for a standing figure;
   *  less for one that is sitting or crouching. Callers scale by the
   *  STANDING height and let a short pose be short. */
  crown: number;
}

/* ---------------------------------------------------------------------------
   The nine poses.

   Each one is a thing a visitor does in these proposals, and the list was
   written from the journeys rather than from a figure sheet: the approved
   journeys walk people in, stop them at a panel to read, sit them at a
   table, put a product in their hand at counter height, and gather them.
   There is no pose here for an activity no case contains.

   Small asymmetries are deliberate and they are not noise. Two legs the
   same length, planted the same way, is a mannequin; a figure whose
   weight is on one side reads as a person standing. Every pose is
   slightly off its own axis for that reason, and `flip` mirrors it so a
   row of them does not repeat.
   ------------------------------------------------------------------------ */

const HEAD = { rx: 0.042, ry: 0.054 };

/* THE PROPORTIONS, ONCE, SO A POSE CANNOT DISAGREE WITH ITS NEIGHBOUR.

   A standing figure: crown at -1, head centre at -0.944, shoulders at
   -0.878, hem of the coat at -0.46, feet on 0. Legs are therefore 46% of
   the figure, which is longer than a body actually is and is what makes
   an entourage figure read as drawn rather than as measured.

   A SEATED FIGURE IS NOT A STANDING ONE SQUASHED. Its hips drop to seat
   height — 0.26 of standing — and its torso keeps its own length, so the
   crown lands at about 0.80. The first version of this file drew a seated
   figure at 0.93 and it came out as tall as the person standing next to
   it, which is exactly the scale failure `scale.ts` exists to prevent. */

export const POSES: Record<Pose, PoseGeometry> = {
  /* Weight on the left leg, shoulders level, arms hanging. The baseline
     the other nine are departures from. */
  stand: {
    head: { cx: 0, cy: -0.944, ...HEAD },
    body:
      "M-0.043 -0.878 C-0.063 -0.798 -0.079 -0.640 -0.086 -0.462 " +
      "L0.089 -0.456 C0.085 -0.640 0.069 -0.798 0.045 -0.878 Z",
    limbs:
      "M-0.033 -0.462 L-0.039 0 M0.035 -0.457 L0.046 0 " +
      "M-0.051 -0.846 L-0.071 -0.556 M0.052 -0.846 L0.077 -0.574",
    crown: 1,
  },

  /* Mid-stride: the back foot has left the ground, the leading arm is
     forward. A walking figure is what makes a route read as a route
     rather than as a line on a floor. */
  walk: {
    head: { cx: 0.015, cy: -0.943, ...HEAD },
    body:
      "M-0.029 -0.876 C-0.057 -0.796 -0.077 -0.638 -0.093 -0.464 " +
      "L0.081 -0.452 C0.079 -0.638 0.067 -0.796 0.055 -0.876 Z",
    limbs:
      "M-0.023 -0.464 L-0.122 -0.030 L-0.156 -0.014 " +
      "M0.029 -0.456 L0.105 -0.036 L0.131 0 " +
      "M0.055 -0.844 L0.119 -0.664 M-0.049 -0.844 L-0.103 -0.648",
    crown: 1,
  },

  /* Seated: hips at seat height, thighs forward, shins down, one hand on
     the table. Short, and short on purpose — see the note above. */
  sit: {
    head: { cx: 0.026, cy: -0.742, ...HEAD },
    body:
      "M-0.035 -0.676 C-0.053 -0.590 -0.067 -0.420 -0.073 -0.272 " +
      "L0.083 -0.264 C0.077 -0.420 0.061 -0.590 0.041 -0.676 Z",
    limbs:
      "M-0.010 -0.268 L0.157 -0.262 M0.157 -0.262 L0.165 -0.006 L0.203 0 " +
      "M-0.029 -0.272 L0.131 -0.288 M0.131 -0.288 L0.139 -0.006 " +
      "M0.045 -0.648 L0.101 -0.420 L0.149 -0.300",
    crown: 0.796,
  },

  /* Stopped, head inclined, both hands up at a sheet held at chest
     height. The sheet is drawn because a figure holding nothing with its
     hands at that height reads as a figure checking a phone. */
  read: {
    head: { cx: 0.018, cy: -0.938, ...HEAD },
    body:
      "M-0.041 -0.876 C-0.061 -0.796 -0.077 -0.638 -0.084 -0.462 " +
      "L0.091 -0.456 C0.087 -0.638 0.071 -0.796 0.047 -0.876 Z",
    limbs:
      "M-0.031 -0.462 L-0.036 0 M0.037 -0.457 L0.049 0 " +
      "M-0.049 -0.844 L-0.056 -0.690 L0.004 -0.638 " +
      "M0.051 -0.844 L0.086 -0.706 L0.070 -0.644",
    /* Held out in front and tilted, not flat against the chest: a white
       rectangle on the body reads as a logo panel, which is the one
       thing a silhouette must not have. */
    holds: "M0.000 -0.672 L0.082 -0.654 L0.088 -0.586 L0.006 -0.604 Z",
    crown: 1,
  },

  /* Looking up and across at something on a panel: one arm folded to the
     chest, the other hanging, chin raised. The pose for every element
     that is read standing rather than handled. */
  observe: {
    head: { cx: -0.012, cy: -0.946, ...HEAD },
    body:
      "M-0.045 -0.878 C-0.064 -0.798 -0.080 -0.640 -0.087 -0.462 " +
      "L0.088 -0.456 C0.084 -0.640 0.068 -0.798 0.044 -0.878 Z",
    limbs:
      "M-0.035 -0.462 L-0.043 0 M0.034 -0.457 L0.043 0 " +
      "M0.050 -0.848 L0.086 -0.734 L0.014 -0.778 " +
      "M-0.050 -0.848 L-0.072 -0.560",
    crown: 1,
  },

  /* One arm out at counter height toward a product. The only pose whose
     silhouette breaks its own column, which is the point: a person
     reaching is a person who has arrived at something. */
  reach: {
    head: { cx: 0.022, cy: -0.941, ...HEAD },
    body:
      "M-0.035 -0.876 C-0.057 -0.796 -0.075 -0.638 -0.086 -0.462 " +
      "L0.088 -0.456 C0.084 -0.638 0.070 -0.796 0.051 -0.876 Z",
    limbs:
      "M-0.027 -0.462 L-0.045 0 M0.038 -0.457 L0.056 0 " +
      "M0.052 -0.846 L0.196 -0.812 " +
      "M-0.049 -0.846 L-0.068 -0.588",
    crown: 1,
  },

  /* Both hands down on a worktop: the posture of somebody doing
     something rather than looking at it. */
  interact: {
    head: { cx: 0.028, cy: -0.934, ...HEAD },
    body:
      "M-0.038 -0.872 C-0.059 -0.792 -0.076 -0.636 -0.087 -0.462 " +
      "L0.087 -0.456 C0.083 -0.636 0.069 -0.792 0.049 -0.872 Z",
    limbs:
      "M-0.029 -0.462 L-0.042 0 M0.036 -0.457 L0.052 0 " +
      "M0.050 -0.842 L0.142 -0.726 L0.166 -0.664 " +
      "M-0.046 -0.842 L0.038 -0.716 L0.064 -0.660",
    crown: 1,
  },

  /* Turned out of the drawing's axis with one hand raised in front:
     talking to whoever is standing beside it. Placed in pairs, mirrored,
     it is the whole of the group-activity vocabulary — two people facing
     each other is a conversation and three is a gathering, without a
     separate "group" figure that only works at one spacing. */
  talk: {
    head: { cx: 0.019, cy: -0.942, ...HEAD },
    body:
      "M-0.038 -0.876 C-0.062 -0.796 -0.082 -0.638 -0.091 -0.462 " +
      "L0.083 -0.456 C0.081 -0.638 0.067 -0.796 0.049 -0.876 Z",
    limbs:
      "M-0.030 -0.462 L-0.047 0 M0.035 -0.457 L0.045 0 " +
      "M0.050 -0.844 L0.134 -0.766 L0.109 -0.692 " +
      "M-0.047 -0.844 L-0.070 -0.574",
    crown: 1,
  },

  /* Down on one knee at something underfoot or at seat height — a tray,
     a low plinth, a mat. The shortest pose in the library. */
  crouch: {
    head: { cx: 0.036, cy: -0.566, ...HEAD },
    body:
      "M-0.029 -0.510 C-0.045 -0.438 -0.057 -0.320 -0.063 -0.208 " +
      "L0.089 -0.202 C0.083 -0.320 0.067 -0.438 0.045 -0.510 Z",
    limbs:
      "M0.010 -0.206 L0.139 -0.196 L0.147 -0.004 " +
      "M-0.027 -0.210 L-0.059 -0.006 L-0.099 0 " +
      "M0.049 -0.488 L0.125 -0.330 L0.159 -0.236",
    crown: 0.62,
  },

  /* A wheelchair user, drawn the same way everybody else is. Present in
     these drawings because every surface in these proposals has to be
     reachable from this height, and a reach that is only claimed in a
     caption is a reach nobody checked. The chair is one wheel and a
     footplate, added by the caller — not a medical diagram. */
  wheel: {
    head: { cx: 0.018, cy: -0.756, ...HEAD },
    body:
      "M-0.033 -0.696 C-0.049 -0.610 -0.063 -0.440 -0.069 -0.292 " +
      "L0.079 -0.284 C0.073 -0.440 0.057 -0.610 0.039 -0.696 Z",
    limbs:
      "M-0.006 -0.288 L0.149 -0.280 M0.149 -0.280 L0.157 -0.096 L0.191 -0.088 " +
      "M0.043 -0.666 L0.097 -0.456 L0.143 -0.320",
    crown: 0.81,
  },
};

/* ---------------------------------------------------------------------------
   Which pose, and why that one.

   A pose is picked from what the drawing already knows — how high an
   element stands and what form it is — never written per case. Rule 10's
   corollary applied to an illustration: the page cannot show somebody
   sitting at a counter it drew at standing height.

   The height bands are `materials.ts`'s own, named here by their ids so
   the two cannot drift. A caller that has no element to go on falls back
   to the walking/standing alternation, which is what the old figures
   always were.
   ------------------------------------------------------------------------ */

const BY_BAND: Record<string, Pose> = {
  floor: "walk",
  seat: "sit",
  table: "interact",
  counter: "reach",
  "below-eye": "observe",
  "above-eye": "observe",
};

/** The pose for a person standing at an element in one of the named
 *  height bands. `cluster` is the exception the bands cannot see: a
 *  cluster of small pieces is picked up from, whatever height it sits
 *  at. */
export function poseAt(bandId: string | null, form?: string | null): Pose {
  if (form === "cluster") return "reach";
  if (form === "ribbon") return "walk";
  if (!bandId) return "stand";
  return BY_BAND[bandId] ?? "stand";
}

/** The pose for the nth figure in a drawing that has nothing to attach
 *  them to. Not random — the same index gives the same pose on every
 *  render, so a page does not reshuffle its people between builds. */
const DRIFT: Pose[] = ["stand", "walk", "observe", "talk", "stand", "read"];

export function poseByIndex(i: number): Pose {
  return DRIFT[i % DRIFT.length];
}

/** Two figures side by side, facing each other. Returned as a pair so a
 *  caller cannot place one half of a conversation. */
export function conversation(): [Pose, Pose] {
  return ["talk", "observe"];
}
