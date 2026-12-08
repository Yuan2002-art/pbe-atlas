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

/* THE HEAD IS SMALL, AND IT SITS ON A NECK. At four head-widths of
   shoulder the first version's head was 78% of the shoulder line, which
   enlarged read as a lollipop rather than as a person. It is now 0.058
   across against a 0.092 shoulder — under two thirds — and the gap
   between the jaw and the shoulders is left open, because the neck is
   what separates an entourage figure from a pictogram. */
const HEAD = { rx: 0.029, ry: 0.040 };

/* THE PROPORTIONS, ONCE, SO A POSE CANNOT DISAGREE WITH ITS NEIGHBOUR.

   A standing figure: crown at -1, head centre at -0.956, shoulders at
   -0.880, hem of the coat at -0.500, feet on 0. Legs are therefore half
   the figure, which is longer than a body actually is and is what makes
   an entourage figure read as drawn rather than as measured.

   THE TORSO WAS TOO WIDE AND THE ARMS WERE INSIDE IT. The first version
   ran the coat out to 0.086 either side — four head-widths — and hung the
   arms at 0.071, which is inside that. Every figure came out as a bell
   with two legs and no gesture, which is what the owner saw. The coat is
   now 0.060 at the hem, a little over three head-widths, and every arm is
   drawn OUTSIDE the silhouette it belongs to, because the body is painted
   over the limbs and an arm inside the coat is an arm nobody will see.

   A SEATED FIGURE IS NOT A STANDING ONE SQUASHED. Its hips drop to seat
   height — 0.265 of standing, a 450mm seat under a 1.7m person — and its
   torso keeps its own length, so the crown lands at 0.78. An early
   version drew a seated figure at 0.93 and it came out as tall as the
   person standing next to it, which is exactly the scale failure
   `scale.ts` exists to prevent.

   EVERY LEG ENDS IN A SHORT FOOT, forward along +x. It is 0.028 long —
   one and a half head-widths — and it is there because a leg that stops
   dead on the ground line reads as a pin and gives the figure no
   direction. Two rows of figures facing the same way is also what tells
   a reader which way a route runs, which the coat alone cannot say. */

export const POSES: Record<Pose, PoseGeometry> = {
  /* Weight slightly to one side, shoulders level, arms hanging clear of
     the coat. The baseline the other nine are departures from. */
  stand: {
    head: { cx: 0, cy: -0.956, ...HEAD },
    body:
      "M-0.045 -0.880 C-0.053 -0.800 -0.058 -0.660 -0.059 -0.500 " +
      "L0.060 -0.500 C0.061 -0.660 0.056 -0.800 0.047 -0.880 Z",
    limbs:
      "M-0.024 -0.500 L-0.031 0 L-0.003 0 M0.026 -0.500 L0.035 0 L0.063 0 " +
      "M-0.047 -0.868 C-0.064 -0.790 -0.072 -0.680 -0.074 -0.596 " +
      "M0.049 -0.868 C0.066 -0.790 0.074 -0.680 0.077 -0.602",
    crown: 1,
  },

  /* Mid-stride: a real stride, front foot well forward and the back heel
     off the ground, arms swinging opposite. A walking figure is what
     makes a route read as a route rather than as a line on a floor. */
  walk: {
    head: { cx: 0.016, cy: -0.954, ...HEAD },
    body:
      "M-0.030 -0.878 C-0.044 -0.800 -0.054 -0.660 -0.062 -0.500 " +
      "L0.057 -0.500 C0.060 -0.660 0.055 -0.800 0.050 -0.878 Z",
    limbs:
      "M0.004 -0.500 L0.086 -0.012 L0.118 0 " +
      "M-0.010 -0.500 L-0.078 -0.034 L-0.108 -0.020 " +
      "M0.048 -0.866 C0.072 -0.800 0.090 -0.726 0.098 -0.664 " +
      "M-0.044 -0.866 C-0.068 -0.800 -0.086 -0.726 -0.094 -0.662",
    crown: 1,
  },

  /* Seated: hips at seat height, thighs forward, shins down, one arm out
     onto the table. Short, and short on purpose — see the note above. */
  sit: {
    head: { cx: 0.024, cy: -0.740, ...HEAD },
    body:
      "M-0.036 -0.665 C-0.044 -0.590 -0.050 -0.420 -0.052 -0.270 " +
      "L0.056 -0.270 C0.057 -0.420 0.052 -0.590 0.044 -0.665 Z",
    limbs:
      "M0.000 -0.268 L0.150 -0.262 L0.158 -0.004 L0.186 -0.002 " +
      "M-0.012 -0.276 L0.124 -0.290 L0.132 -0.004 L0.160 -0.002 " +
      "M0.044 -0.650 C0.082 -0.566 0.118 -0.432 0.140 -0.332 " +
      "M-0.042 -0.650 C-0.058 -0.560 -0.058 -0.420 -0.048 -0.330",
    crown: 0.78,
  },

  /* Stopped, head inclined, both hands up at a sheet held out in front.
     The sheet is drawn because a figure holding nothing with its hands
     at that height reads as a figure checking a phone. */
  read: {
    head: { cx: 0.020, cy: -0.951, ...HEAD },
    body:
      "M-0.042 -0.878 C-0.050 -0.800 -0.055 -0.660 -0.056 -0.500 " +
      "L0.063 -0.500 C0.064 -0.660 0.059 -0.800 0.050 -0.878 Z",
    limbs:
      "M-0.021 -0.500 L-0.028 0 L0.000 0 M0.029 -0.500 L0.038 0 L0.066 0 " +
      "M-0.046 -0.866 C-0.058 -0.800 -0.048 -0.744 -0.010 -0.712 " +
      "M0.050 -0.866 C0.074 -0.804 0.082 -0.748 0.056 -0.716",
    /* Held out in front and tilted, not flat against the chest: a white
       rectangle on the body reads as a logo panel, which is the one
       thing a silhouette must not have. */
    holds: "M-0.006 -0.734 L0.084 -0.710 L0.090 -0.638 L0.000 -0.662 Z",
    crown: 1,
  },

  /* Looking up and across at something on a panel: one arm folded to the
     opposite elbow, the other hanging, chin raised. The pose for every
     element that is read standing rather than handled. */
  observe: {
    head: { cx: -0.012, cy: -0.958, ...HEAD },
    body:
      "M-0.048 -0.880 C-0.055 -0.800 -0.060 -0.660 -0.060 -0.500 " +
      "L0.059 -0.500 C0.059 -0.660 0.053 -0.800 0.044 -0.880 Z",
    limbs:
      "M-0.030 -0.500 L-0.038 0 L-0.010 0 M0.027 -0.500 L0.036 0 L0.064 0 " +
      "M0.048 -0.868 C0.072 -0.808 0.082 -0.752 0.058 -0.722 L-0.014 -0.708 " +
      "M-0.047 -0.868 C-0.064 -0.790 -0.072 -0.680 -0.074 -0.600",
    crown: 1,
  },

  /* One arm straight out at counter height toward a product. The only
     pose whose silhouette breaks its own column, which is the point: a
     person reaching is a person who has arrived at something. */
  reach: {
    head: { cx: 0.024, cy: -0.953, ...HEAD },
    body:
      "M-0.038 -0.878 C-0.046 -0.800 -0.052 -0.660 -0.056 -0.500 " +
      "L0.063 -0.500 C0.064 -0.660 0.059 -0.800 0.052 -0.878 Z",
    limbs:
      "M-0.026 -0.500 L-0.042 0 L-0.014 0 M0.029 -0.500 L0.050 0 L0.078 0 " +
      "M0.050 -0.866 C0.086 -0.856 0.112 -0.842 0.134 -0.822 C0.158 -0.800 0.180 -0.788 0.200 -0.784 " +
      "M-0.045 -0.866 C-0.062 -0.790 -0.070 -0.680 -0.072 -0.600",
    crown: 1,
  },

  /* Both hands down on a worktop: the posture of somebody doing
     something rather than looking at it. Both arms come forward and
     clear the coat on the same side, because an arm crossing the torso
     is an arm the fill swallows. */
  interact: {
    head: { cx: 0.028, cy: -0.949, ...HEAD },
    body:
      "M-0.040 -0.876 C-0.048 -0.798 -0.054 -0.660 -0.057 -0.500 " +
      "L0.062 -0.500 C0.063 -0.660 0.058 -0.798 0.051 -0.876 Z",
    limbs:
      "M-0.028 -0.500 L-0.040 0 L-0.012 0 M0.030 -0.500 L0.046 0 L0.074 0 " +
      "M0.050 -0.864 C0.092 -0.800 0.120 -0.700 0.126 -0.604 " +
      "M-0.045 -0.864 C-0.054 -0.780 -0.006 -0.676 0.082 -0.614",
    crown: 1,
  },

  /* Turned out of the drawing's axis with one hand raised in front:
     talking to whoever is standing beside it. Placed in pairs, mirrored,
     it is the whole of the group-activity vocabulary — two people facing
     each other is a conversation and three is a gathering, without a
     separate "group" figure that only works at one spacing. */
  talk: {
    head: { cx: 0.020, cy: -0.954, ...HEAD },
    body:
      "M-0.040 -0.878 C-0.048 -0.800 -0.054 -0.660 -0.058 -0.500 " +
      "L0.061 -0.500 C0.062 -0.660 0.057 -0.800 0.050 -0.878 Z",
    limbs:
      "M-0.028 -0.500 L-0.046 0 L-0.018 0 M0.030 -0.500 L0.042 0 L0.070 0 " +
      "M0.050 -0.866 C0.090 -0.832 0.116 -0.790 0.106 -0.726 " +
      "M-0.045 -0.866 C-0.062 -0.790 -0.070 -0.680 -0.072 -0.600",
    crown: 1,
  },

  /* Down on one knee at something underfoot or at seat height — a tray,
     a low plinth, a mat. The shortest pose in the library. */
  crouch: {
    head: { cx: 0.034, cy: -0.560, ...HEAD },
    body:
      "M-0.030 -0.505 C-0.038 -0.440 -0.044 -0.320 -0.046 -0.205 " +
      "L0.052 -0.205 C0.053 -0.320 0.048 -0.440 0.040 -0.505 Z",
    limbs:
      "M0.008 -0.205 L0.120 -0.196 L0.128 -0.004 L0.156 -0.002 " +
      "M-0.024 -0.208 L-0.070 -0.010 L-0.104 0 " +
      "M0.042 -0.492 C0.082 -0.420 0.120 -0.320 0.138 -0.238",
    crown: 0.60,
  },

  /* A wheelchair user, drawn the same way everybody else is. Present in
     these drawings because every surface in these proposals has to be
     reachable from this height, and a reach that is only claimed in a
     caption is a reach nobody checked. The chair is one wheel and a
     footplate, added by the caller — not a medical diagram. */
  wheel: {
    head: { cx: 0.018, cy: -0.760, ...HEAD },
    body:
      "M-0.034 -0.680 C-0.042 -0.600 -0.048 -0.430 -0.050 -0.285 " +
      "L0.054 -0.285 C0.055 -0.430 0.050 -0.600 0.042 -0.680 Z",
    limbs:
      "M0.000 -0.283 L0.146 -0.276 L0.154 -0.092 L0.182 -0.090 " +
      "M-0.012 -0.292 L0.120 -0.300 L0.128 -0.094 L0.156 -0.092 " +
      "M0.042 -0.664 C0.076 -0.580 0.100 -0.470 0.106 -0.392",
    crown: 0.80,
  },
};

/* ---------------------------------------------------------------------------
   No two people are the same height.

   A row of figures all drawn at exactly 1.7 reads as one figure repeated,
   which is the other half of what made the first set look like a symbol
   rather than an entourage. This is a fixed sequence rather than a random
   one, so the same drawing renders identically every time; and it stays
   inside the range of adult heights, because the figure is still the only
   scale reference these drawings have.
   ------------------------------------------------------------------------ */

const HEIGHTS = [1, 0.955, 1.035, 0.98, 1.015, 0.94, 1.02, 0.965];

/** A multiplier on the standing height for the nth figure in a drawing —
 *  1.60m to 1.76m against a 1.7m default. */
export function heightAt(i: number): number {
  return HEIGHTS[Math.abs(i) % HEIGHTS.length];
}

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
