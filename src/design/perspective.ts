import { baseOf, heightOf, type Scene } from "@/design/scene";

/* ===========================================================================
   The perspective camera — the geometry, with no React in it.

   WHY A CAMERA AND NOT A SECOND HAND-DRAWN VIEW

   `Eye.tsx` draws one-point perspective from a camera bolted to the
   origin: it stands at (0, -4.2) and looks straight down +y. That was
   right when two concepts were authored directly in its coordinates, and
   it is useless for the eleven scenes, which are authored wherever their
   rooms happen to be and face whichever way their entrances happen to
   face. Pointing a fixed camera at them would frame eleven back walls.

   So the camera moves, and the scene does not. A scene says where a
   visitor comes in and where the element the concept turns on stands;
   this stands at the first and looks at the second. Nothing is authored
   twice, which is the same reason the plan and the axonometric are
   generated rather than drawn.

   WHAT IS SHARED WITH `Eye.tsx`, AND WHY IT HAS TO BE

   Standing eye height and the focal length. A hand-authored eye-level
   view of the HOKA rig and a generated one of the Nike store have to put
   the horizon in the same place, or the two drawings make different
   claims about how tall a person is. One definition, imported by both.
   =========================================================================== */

/** Standing eye height, in scene units. The horizon is here, in every
 *  perspective drawing on the site. */
export const EYE = 1.62;

/** Focal length, in screen units. */
export const F = 430;

/** The fixed camera `Eye.tsx` uses: on the axis, this far in front of the
 *  scene origin, looking down +y. Kept here so there is one number. */
export const CAM = 4.2;

/** Nothing closer than this is drawn. Clamping geometry that has passed
 *  behind the camera does not rescue it, it only draws it somewhere
 *  false. */
export const NEAR = 0.4;

export type Pt2 = readonly [number, number];
export type Pt3 = readonly [number, number, number];

export interface Camera {
  /** Where the viewer stands, in scene units. Eye height is EYE. */
  at: Pt2;
  /** Unit vector the viewer faces. */
  forward: Pt2;
}

/** A projector for one camera. x across the picture, y down from the
 *  horizon — the same screen convention `Eye.tsx` uses, so the two can
 *  share a stylesheet. */
export function projector(cam: Camera) {
  const [cx, cy] = cam.at;
  const [fx, fy] = cam.forward;
  return function project(p: Pt3): Pt2 {
    const ex = p[0] - cx;
    const ey = p[1] - cy;
    const depth = Math.max(ex * fx + ey * fy, NEAR);
    const across = ex * fy - ey * fx;
    return [round((across * F) / depth), round(((EYE - p[2]) * F) / depth)];
  };
}

/** How far in front of the viewer a point is. Negative is behind them. */
export function depthOf(cam: Camera, p: Pt3 | Pt2): number {
  const [cx, cy] = cam.at;
  const [fx, fy] = cam.forward;
  return (p[0] - cx) * fx + (p[1] - cy) * fy;
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}

export function path(pts: Pt2[], close = true): string {
  if (pts.length === 0) return "";
  return (
    pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ") +
    (close ? " Z" : "")
  );
}

/* ---- Where the viewer stands ----------------------------------------------
   A STANDPOINT IS A DESIGN DECISION AND IT IS MADE FROM THE SCENE.

   A perspective is a claim about what somebody sees, so where the camera
   goes decides what the drawing argues. Putting it somewhere flattering
   would be the drawing equivalent of writing the recommendation to suit
   the picture. It goes where the data already says a visitor is: at the
   room's own entry, facing the element the concept turns on.

   Where a scene states neither — a distributed case has four rooms and no
   single doorway — it falls back to the long axis of the extent, which is
   a framing decision and nothing more. */
export function cameraFor(scene: Scene): Camera {
  const target = targetOf(scene);
  const stand = clearOf(scene, target, standOf(scene, target));

  let dx = target[0] - stand[0];
  let dy = target[1] - stand[1];
  const len = Math.hypot(dx, dy);
  if (len < 0.01) {
    dx = 0;
    dy = 1;
  } else {
    dx /= len;
    dy /= len;
  }

  /* STEP BACK UNTIL THE PROPOSAL FITS, rather than standing at a fixed
     distance. A fixed distance is what a fixed camera is, and it fails
     the same way: in one scene the nearest plinth was two units from the
     viewer and filled half the picture, while in another the whole
     installation sat in the far third. So the distance is solved for,
     against two conditions a conceptual perspective has to meet.

       1. Nothing is nearer than NEAR_OK. Closer than that, one element
          eclipses the proposal it belongs to.
       2. Everything is inside a sane field of view. Wider than SPREAD_OK
          and the edges distort in the way that makes a one-point view
          look like a mistake rather than a drawing.

     It is solved by stepping, not by algebra, because the condition is
     over every corner of every element and a reader can check a step. */
  const boxes = elementBoxes(scene);
  let back = Math.max(CAM, len * 0.55);
  for (let i = 0; i < 80; i++) {
    const at: Pt2 = [stand[0] - dx * back, stand[1] - dy * back];
    if (fits({ at, forward: [dx, dy] }, boxes)) break;
    back += 0.45;
  }

  return {
    at: [round(stand[0] - dx * back), round(stand[1] - dy * back)],
    forward: [round(dx), round(dy)],
  };
}

/** Nothing nearer to the viewer than this. */
const NEAR_OK = 4.2;
/** The widest an element may sit off the centre line, as a fraction of
 *  its own depth. 0.62 is about a 64-degree field — a normal lens. */
const SPREAD_OK = 0.62;
/** No single element may stand taller than this share of the width of
 *  everything in the picture. */
const TALLEST_OK = 0.42;

interface Boxish {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  /** Top of the element, in scene units. */
  z: number;
}

/* THREE CONDITIONS, AND THE THIRD IS THE ONE THAT MATTERS.

   The first two are obvious: nothing closer than NEAR_OK, and everything
   inside a normal lens. Both were satisfied by a camera that put a
   2.2-unit reading panel five units from the viewer and let it fill four
   fifths of the picture — technically in frame, and a drawing of a panel
   rather than a drawing of a proposal.

   So the third asks what a designer asks when they step back: is any one
   thing swallowing the composition? It compares the tallest element to
   the width of everything, both measured on the picture plane, where the
   comparison is actually made. Nothing here is about scene units, which
   is why it could not be written as a rule about heights. */
function fits(cam: Camera, boxes: Boxish[]): boolean {
  if (boxes.length === 0) return true;
  const [cx, cy] = cam.at;
  const [fx, fy] = cam.forward;

  let near = Infinity;
  let left = Infinity;
  let right = -Infinity;
  let tallest = 0;

  for (const b of boxes) {
    let boxNear = Infinity;
    for (const [px, py] of [
      [b.x0, b.y0],
      [b.x1, b.y0],
      [b.x1, b.y1],
      [b.x0, b.y1],
    ]) {
      const ex = px - cx;
      const ey = py - cy;
      const depth = ex * fx + ey * fy;
      if (depth <= 0.2) return false;
      const across = ex * fy - ey * fx;
      if (Math.abs(across) / depth > SPREAD_OK) return false;
      const sx = (across * F) / depth;
      if (sx < left) left = sx;
      if (sx > right) right = sx;
      if (depth < boxNear) boxNear = depth;
      if (depth < near) near = depth;
    }
    const h = (b.z * F) / boxNear;
    if (h > tallest) tallest = h;
  }

  if (near < NEAR_OK) return false;
  return tallest <= (right - left) * TALLEST_OK;
}

/** Every element proposed, as a footprint and a top height. The room is
 *  left out on purpose: an indicative extent is usually far larger than
 *  what stands in it, and framing to it would push the viewer back until
 *  the proposal was a smudge in the middle of a floor. */
function elementBoxes(scene: Scene): Boxish[] {
  const out: Boxish[] = [];
  for (const e of scene.elements) {
    if (e.tone === "ghost") continue;
    out.push({
      x0: e.at[0],
      y0: e.at[1],
      x1: e.at[0] + e.size[0],
      y1: e.at[1] + e.size[1],
      z: baseOf(e) + heightOf(e),
    });
  }
  if (out.length === 0) {
    const [x, y, w, d] = scene.extent;
    out.push({ x0: x, y0: y, x1: x + w, y1: y + d, z: 1 });
  }
  return out;
}

/* ---- Standing where you can see -------------------------------------------
   THE ENTRANCE IS THE RIGHT PLACE TO STAND AND SOMETIMES THE WRONG PLACE
   TO LOOK FROM, and the difference is worth writing down because the
   first version got it wrong in a way that looked deliberate.

   S01-2 puts a 2.2-unit reading panel across its entrance: that is the
   proposal — you meet the question on your way in. A camera at the
   entrance therefore looks at the back of a panel, and stepping further
   back only makes a larger picture of the back of a panel. Three cases
   drew as flat rectangles for exactly this reason.

   So the viewer walks around until they can see the thing the concept
   turns on. The standpoint swings about the target in steps, nearest
   first, and stops at the first one with nothing taller than eye height
   in the way. It is the same walk a person makes in a room, and it keeps
   the standpoint a fact about the proposal rather than a composition
   choice: where you have to stand to see what this is about. */
function clearOf(scene: Scene, target: Pt2, stand: Pt2): Pt2 {
  const blockers = scene.elements
    .filter((e) => e.tone !== "ghost" && baseOf(e) + heightOf(e) > EYE)
    .map((e) => ({
      x0: e.at[0],
      y0: e.at[1],
      x1: e.at[0] + e.size[0],
      y1: e.at[1] + e.size[1],
    }));
  if (blockers.length === 0) return stand;

  const r = Math.hypot(stand[0] - target[0], stand[1] - target[1]);
  const a0 = Math.atan2(stand[1] - target[1], stand[0] - target[0]);

  /* Nearest first: 0, then 15 degrees either way, then 30, and so on. A
     swing of more than three quarters of a turn is a different room, so
     it gives up and keeps the entrance — an honest bad view beats a view
     from somewhere nobody stands. */
  for (let step = 0; step <= 12; step++) {
    for (const sign of step === 0 ? [1] : [1, -1]) {
      const a = a0 + sign * step * (Math.PI / 12);
      const p: Pt2 = [target[0] + Math.cos(a) * r, target[1] + Math.sin(a) * r];
      if (clearLine(p, target, blockers)) return [round(p[0]), round(p[1])];
    }
  }
  return stand;
}

interface Rect {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

/** Nothing tall on the line between the two points. Sampled rather than
 *  solved: twenty-four samples across a room is finer than any element in
 *  these scenes, and a sample is something a reader can check. */
function clearLine(from: Pt2, to: Pt2, blockers: Rect[]): boolean {
  for (let i = 1; i < 24; i++) {
    const t = i / 24;
    const x = from[0] + (to[0] - from[0]) * t;
    const y = from[1] + (to[1] - from[1]) * t;
    for (const b of blockers) {
      if (x > b.x0 && x < b.x1 && y > b.y0 && y < b.y1) return false;
    }
  }
  return true;
}

/** What the view is of: the element the concept turns on, or the middle
 *  of everything proposed. */
function targetOf(scene: Scene): Pt2 {
  const accents = scene.elements.filter((e) => e.accent);
  const pool = accents.length > 0 ? accents : scene.elements.filter((e) => e.tone !== "ghost");
  if (pool.length === 0) {
    const [x, y, w, d] = scene.extent;
    return [x + w / 2, y + d / 2];
  }
  const cx = pool.reduce((s, e) => s + e.at[0] + e.size[0] / 2, 0) / pool.length;
  const cy = pool.reduce((s, e) => s + e.at[1] + e.size[1] / 2, 0) / pool.length;
  return [round(cx), round(cy)];
}

/** Where the visitor is: the first room's entry, else the extent edge
 *  furthest from the target, so the view looks across the room rather
 *  than out of it. */
function standOf(scene: Scene, target: Pt2): Pt2 {
  const entry = scene.rooms.find((r) => r.entry)?.entry;
  if (entry) return [entry[0], entry[1]];

  const [x, y, w, d] = scene.extent;
  const corners: Pt2[] = [
    [x, y + d / 2],
    [x + w, y + d / 2],
    [x + w / 2, y],
    [x + w / 2, y + d],
  ];
  let best = corners[0];
  let far = -1;
  for (const c of corners) {
    const dist = Math.hypot(c[0] - target[0], c[1] - target[1]);
    if (dist > far) {
      far = dist;
      best = c;
    }
  }
  return best;
}
