/* ===========================================================================
   The axonometric kit — the geometry, with no React in it.

   WHY A KIT AND NOT A DRAWING

   Phase 2 asks for conceptual architecture: axonometrics, sections,
   organisation diagrams, several options per project, comparable to one
   another. Drawing each one by hand in SVG would mean six unrelated
   drawings in six coordinate systems, and the first thing a reader would
   notice is that they do not sit in the same world.

   So the projection lives here, once. Every scene on the site is authored
   in scene units — x to the lower right, y to the lower left, z straight
   up — and projected by the same function at the same angle. Two options
   for the same project can then be compared because they are literally
   drawn from the same viewpoint.

   WHAT A SCENE UNIT IS NOT

   It is not a metre. Nothing here is dimensioned, nothing is to scale, and
   every drawing that uses this kit is labelled conceptual on its face. The
   unit exists so that the parts of one drawing relate to each other, which
   is what a concept diagram is for; it says nothing about how big the
   thing would be. See `ConceptNote` in `Axon.tsx` — the label is part of
   the frame, not an optional caption a page can forget.
   =========================================================================== */

export type P3 = readonly [number, number, number];
export type P2 = readonly [number, number];

/** Screen units per scene unit. One place, so every drawing matches. */
export const K = 26;

const COS30 = 0.8660254;

/** The projection. 30° isometric — the axonometric of a drawing board. */
export function iso(p: P3, k = K): P2 {
  const [x, y, z] = p;
  return [(x - y) * COS30 * k, ((x + y) * 0.5 - z) * k];
}

/** An SVG path through projected points. */
export function d(points: readonly P3[], close = true, k = K): string {
  const pts = points.map((p) => iso(p, k));
  return d2(pts, close);
}

/** An SVG path through points that are already in screen space. */
export function d2(points: readonly P2[], close = true): string {
  if (points.length === 0) return "";
  const head = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${r(x)} ${r(y)}`);
  return head.join(" ") + (close ? " Z" : "");
}

function r(n: number): number {
  return Math.round(n * 100) / 100;
}

/* ---- Boxes ---------------------------------------------------------------
   The three faces a viewer can see, in draw order: top, then the two
   vertical faces nearest the eye. Everything in this kit is authored
   back-to-front rather than depth-sorted, because a concept diagram has
   ten elements, not ten thousand, and a sort would be a mechanism nobody
   can read off the page. */

export interface BoxFaces {
  top: P3[];
  /** The face at max x — the right-hand flank. */
  right: P3[];
  /** The face at max y — the left-hand flank. */
  left: P3[];
}

export function box(o: P3, size: readonly [number, number, number]): BoxFaces {
  const [x, y, z] = o;
  const [w, dp, h] = size;
  const x1 = x + w;
  const y1 = y + dp;
  const z1 = z + h;
  return {
    top: [
      [x, y, z1],
      [x1, y, z1],
      [x1, y1, z1],
      [x, y1, z1],
    ],
    right: [
      [x1, y, z1],
      [x1, y1, z1],
      [x1, y1, z],
      [x1, y, z],
    ],
    left: [
      [x, y1, z1],
      [x1, y1, z1],
      [x1, y1, z],
      [x, y1, z],
    ],
  };
}

/** A flat rectangle lying on a horizontal plane — a floor, a platform top,
 *  a footprint. */
export function plate(o: P3, w: number, dp: number): P3[] {
  const [x, y, z] = o;
  return [
    [x, y, z],
    [x + w, y, z],
    [x + w, y + dp, z],
    [x, y + dp, z],
  ];
}

/** A vertical rectangle standing on two ground points — an exhibition
 *  panel, a wall, a screen. */
export function panel(a: P3, b: P3, h: number): P3[] {
  return [a, b, [b[0], b[1], b[2] + h], [a[0], a[1], a[2] + h]];
}

/* ---- Curves ---------------------------------------------------------------
   The Motion Loop needs a path that bends, which no box kit gives you. A
   ribbon is a centre line plus a width: offset each sample perpendicular
   to the line in the ground plane, run out along one side and back along
   the other. */

export type Width = number | ((t: number) => number);

function widthAt(w: Width, i: number, n: number): number {
  return (typeof w === "number" ? w : w(n <= 1 ? 0 : i / (n - 1))) / 2;
}

export function ribbon(centre: readonly P3[], width: Width, k = K): string {
  const left: P2[] = [];
  const right: P2[] = [];

  centre.forEach((p, i) => {
    const half = widthAt(width, i, centre.length);
    const prev = centre[Math.max(0, i - 1)];
    const next = centre[Math.min(centre.length - 1, i + 1)];
    const tx = next[0] - prev[0];
    const ty = next[1] - prev[1];
    const len = Math.hypot(tx, ty) || 1;
    // Perpendicular in the ground plane.
    const nx = -ty / len;
    const ny = tx / len;
    left.push(iso([p[0] + nx * half, p[1] + ny * half, p[2]], k));
    right.push(iso([p[0] - nx * half, p[1] - ny * half, p[2]], k));
  });

  return d2([...left, ...right.reverse()], true);
}

/** The outer lip of a ribbon, raised — a parapet, a bench edge, a wall
 *  following a path. Returns the two polylines as one path, open. */
export function ribbonEdge(
  centre: readonly P3[],
  width: Width,
  rise: number,
  k = K,
): string {
  const top: P2[] = [];
  const base: P2[] = [];

  centre.forEach((p, i) => {
    const half = widthAt(width, i, centre.length);
    const prev = centre[Math.max(0, i - 1)];
    const next = centre[Math.min(centre.length - 1, i + 1)];
    const tx = next[0] - prev[0];
    const ty = next[1] - prev[1];
    const len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len;
    const ny = tx / len;
    base.push(iso([p[0] + nx * half, p[1] + ny * half, p[2]], k));
    top.push(iso([p[0] + nx * half, p[1] + ny * half, p[2] + rise], k));
  });

  return d2([...base, ...top.reverse()], true);
}

/** A point offset perpendicular to a path, outward. Used to hang a panel
 *  or a bench off the outer face of a route without re-deriving the
 *  tangent at the call site. */
export function offsetAt(path: readonly P3[], i: number, dist: number): P3 {
  const p = path[Math.max(0, Math.min(path.length - 1, i))];
  const prev = path[Math.max(0, i - 1)];
  const next = path[Math.min(path.length - 1, i + 1)];
  const tx = next[0] - prev[0];
  const ty = next[1] - prev[1];
  const len = Math.hypot(tx, ty) || 1;
  return [p[0] + (-ty / len) * dist, p[1] + (tx / len) * dist, p[2]];
}

/** Sample a parametric curve into scene points. */
export function sample(
  f: (t: number) => P3,
  steps: number,
  from = 0,
  to = 1,
): P3[] {
  const out: P3[] = [];
  for (let i = 0; i <= steps; i++) {
    out.push(f(from + ((to - from) * i) / steps));
  }
  return out;
}

/* ---- Terrain -------------------------------------------------------------
   A contour ring: a rounded rectangle at one height. Stack several and the
   result reads as terraced ground, which is the one architectural idea
   that cannot be drawn with boxes without looking like boxes. */

export function ring(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  z: number,
  steps = 36,
  squareness = 2.6,
): P3[] {
  const out: P3[] = [];
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const c = Math.cos(t);
    const s = Math.sin(t);
    // A superellipse: squareness 2 is an ellipse, higher is a soft rectangle.
    const px = Math.sign(c) * Math.abs(c) ** (2 / squareness);
    const py = Math.sign(s) * Math.abs(s) ** (2 / squareness);
    out.push([cx + px * rx, cy + py * ry, z]);
  }
  return out;
}
