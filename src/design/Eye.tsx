import type { ReactNode } from "react";

/* ===========================================================================
   The eye-level view.

   WHY THE KIT NEEDED A SECOND PROJECTION

   An axonometric is a drawing of an object. It is the right tool for
   showing how a thing is put together and the wrong one for answering the
   question this layer now has to answer: what does a visitor standing in
   the room actually see? An axonometric of a display rig and an
   axonometric of a building look alike. An eye-level view of the two does
   not, because the horizon is at a person's eye and everything else is
   measured against it.

   So: one-point perspective, camera on the axis at standing eye height,
   looking into the scene. The horizon line is drawn, and it is drawn at
   eye height by construction — which means every element in the picture is
   read against the height of the person looking at it, without a single
   dimension appearing anywhere.

   THE SCENE UNITS ARE THE SAME ONES THE AXONOMETRIC USES

   A concept authors one set of coordinates and can draw them either way.
   Nothing here is to scale — there are no dimensions and no figures on the
   drawing — but the two views of one installation agree with each other,
   which is the only internal consistency a conceptual drawing owes.

   WHAT THIS IS NOT: a rendering. No materials, no shadows, no light. It is
   line work, in the same four tones as everything else, so it sits beside
   the axonometric rather than competing with it.
   =========================================================================== */

export type Tone = "base" | "module" | "added" | "ground" | "ghost";

/* THE THREE NUMBERS LIVE IN `perspective.ts` NOW, AND THEY HAVE TO.

   A hand-authored eye-level view of the HOKA rig and a generated one of
   the Nike store have to put the horizon in the same place, or the two
   drawings make different claims about how tall a person is. This file
   draws from a camera bolted to the origin; `SceneEye.tsx` draws from a
   camera computed per scene. Different cameras, one eye height. */
import { CAM, EYE, F } from "@/design/perspective";

/** One-point perspective. x is across, y is depth into the picture, z up. */
export function eye(x: number, y: number, z: number): [number, number] {
  const dy = y + CAM;
  // Behind the camera is not a view; clamp rather than wrap the geometry.
  const d = Math.max(dy, 0.35);
  return [r((x * F) / d), r(((EYE - z) * F) / d)];
}

function r(n: number): number {
  return Math.round(n * 100) / 100;
}

function poly(pts: [number, number][], close = true): string {
  return (
    pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x} ${y}`).join(" ") + (close ? " Z" : "")
  );
}

/* ---- The frame ----------------------------------------------------------- */

export function EyeView({
  children,
  view = "-320 -170 640 330",
  label = "Conceptual eye-level view / no scale / horizon at standing eye height",
  floor,
}: {
  children: ReactNode;
  view?: string;
  label?: string | null;
  /** The existing floor the installation sits on, as depth from / to. */
  floor?: { from: number; to: number; halfWidth: number };
}) {
  const [vx, vy, vw, vh] = view.split(" ").map(Number);
  const f = floor ?? { from: -1.5, to: 14, halfWidth: 9 };

  return (
    <svg
      className="ey"
      viewBox={view}
      role="img"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* The existing floor. Ghost, because the venue is not ours — and the
          tone class goes on a wrapper, never on the same element as the
          mark class, for the reason written up in `Axon.tsx`. */}
      <g className="ax-ghost">
        <path
          className="ax__f ax__f--top"
          d={poly([
            eye(-f.halfWidth, f.from, 0),
            eye(f.halfWidth, f.from, 0),
            eye(f.halfWidth, f.to, 0),
            eye(-f.halfWidth, f.to, 0),
          ])}
        />
      </g>

      {/* The horizon, at the eye of whoever is looking. */}
      <path className="ey__horizon" d={`M${vx} 0 L${vx + vw} 0`} />
      <text className="ey__horizon-label" x={vx + vw - 6} y={-7} textAnchor="end">
        eye level
      </text>

      {children}

      {label && (
        <text className="ax__stamp" x={vx + 8} y={vy + vh - 10}>
          {label}
        </text>
      )}
    </svg>
  );
}

/* ---- Solids ---------------------------------------------------------------
   A box, drawn with the faces a camera on the axis can actually see: the
   near face always, the top when the box is below eye height, and the one
   flank that turns toward the middle of the picture. */

export function Vol({
  at,
  size,
  tone = "module",
  label,
}: {
  /** Near-left-bottom corner: x across, y depth, z up. */
  at: readonly [number, number, number];
  /** Width across, depth back, height up. */
  size: readonly [number, number, number];
  tone?: Tone;
  label?: string;
}) {
  const [x0, y0, z0] = at;
  const [w, dp, h] = size;
  const x1 = x0 + w;
  const y1 = y0 + dp;
  const z1 = z0 + h;

  const near: [number, number][] = [
    eye(x0, y0, z0),
    eye(x1, y0, z0),
    eye(x1, y0, z1),
    eye(x0, y0, z1),
  ];
  const top: [number, number][] = [
    eye(x0, y0, z1),
    eye(x1, y0, z1),
    eye(x1, y1, z1),
    eye(x0, y1, z1),
  ];
  // The flank that faces the camera is the one on the far side of the axis.
  const flankX = x0 > 0 ? x0 : x1 < 0 ? x1 : null;
  const flank: [number, number][] | null =
    flankX === null
      ? null
      : [
          eye(flankX, y0, z0),
          eye(flankX, y1, z0),
          eye(flankX, y1, z1),
          eye(flankX, y0, z1),
        ];

  return (
    <g className={`ax-${tone}`}>
      {z1 < EYE && <path className="ax__f ax__f--top" d={poly(top)} />}
      {flank && <path className="ax__f ax__f--right" d={poly(flank)} />}
      <path className="ax__f ax__f--panel" d={poly(near)} />
      {label && (
        <text
          className="ey__label"
          x={(near[2][0] + near[3][0]) / 2}
          y={near[2][1] - 8}
          textAnchor="middle"
        >
          {label}
        </text>
      )}
    </g>
  );
}

/** A flat upright sheet — a panel, a screen, a graphic. No thickness. */
export function Sheet({
  at,
  w,
  h,
  tone = "module",
  lines = 0,
}: {
  at: readonly [number, number, number];
  w: number;
  h: number;
  tone?: Tone;
  lines?: number;
}) {
  const [x0, y0, z0] = at;
  const x1 = x0 + w;
  const z1 = z0 + h;
  const rules: string[] = [];
  for (let i = 1; i <= lines; i++) {
    const z = z0 + (h * i) / (lines + 1);
    rules.push(poly([eye(x0, y0, z), eye(x1, y0, z)], false));
  }
  return (
    <g className={`ax-${tone}`}>
      <path
        className="ax__f ax__f--panel"
        d={poly([eye(x0, y0, z0), eye(x1, y0, z0), eye(x1, y0, z1), eye(x0, y0, z1)])}
      />
      {rules.map((p, i) => (
        <path key={i} className="ax__rule" d={p} />
      ))}
    </g>
  );
}

/** A line in the scene — a route on the floor, a cable, a reveal. */
export function Line3({
  points,
  tone = "base",
  dashed,
}: {
  points: readonly (readonly [number, number, number])[];
  tone?: Tone;
  dashed?: boolean;
}) {
  return (
    <g className={`ax-${tone}`}>
      <path
        className={`ax__edge${dashed ? " ax__edge--dash" : ""}`}
        d={poly(
          points.map((p) => eye(p[0], p[1], p[2])),
          false,
        )}
      />
    </g>
  );
}

/* ---- People ---------------------------------------------------------------
   Drawn in perspective: a figure at the back is smaller than one at the
   front, by construction, and a standing figure's eyes land on the horizon
   wherever they stand. That is what makes the view readable as a room. */

export function Person({
  x,
  y,
  h = 1.72,
  flip,
  seated,
}: {
  x: number;
  y: number;
  h?: number;
  flip?: boolean;
  seated?: boolean;
}) {
  const top = seated ? h * 0.76 : h;
  const [fx, fy] = eye(x, y, 0);
  const [, hy] = eye(x, y, top);
  const px = fx;
  const s = (fy - hy) / 1.76;
  const f = flip ? -1 : 1;
  if (s < 3) return null;

  return (
    <g className="ax__fig" transform={`translate(${px} ${r(fy)})`}>
      <circle cx={0} cy={r(-s * 1.55)} r={r(s * 0.21)} />
      <path
        d={
          seated
            ? `M0 ${r(-s * 1.34)} L0 ${r(-s * 0.72)} M0 ${r(-s * 1.1)} L${r(
                f * s * 0.42,
              )} ${r(-s * 0.9)} M0 ${r(-s * 0.72)} L${r(f * s * 0.5)} ${r(
                -s * 0.72,
              )} L${r(f * s * 0.5)} 0`
            : `M0 ${r(-s * 1.34)} L0 ${r(-s * 0.62)} M0 ${r(-s * 1.12)} L${r(
                f * s * 0.4,
              )} ${r(-s * 0.84)} M0 ${r(-s * 0.62)} L${r(-s * 0.26)} 0 M0 ${r(
                -s * 0.62,
              )} L${r(s * 0.3)} 0`
        }
      />
    </g>
  );
}

/** A seated-height wheelchair user, drawn the same way a standing figure is.
 *  Present in the drawing because every surface in these proposals has to
 *  be reachable from this height, and a reach that is only claimed in a
 *  caption is a reach nobody checked. */
export function Seated({ x, y, flip }: { x: number; y: number; flip?: boolean }) {
  const [fx, fy] = eye(x, y, 0);
  const [, hy] = eye(x, y, 1.3);
  const s = (fy - hy) / 1.4;
  const f = flip ? -1 : 1;
  if (s < 3) return null;
  return (
    <g className="ax__fig" transform={`translate(${fx} ${r(fy)})`}>
      <circle cx={0} cy={r(-s * 1.2)} r={r(s * 0.18)} />
      <path
        d={`M0 ${r(-s * 1.02)} L0 ${r(-s * 0.55)} M0 ${r(-s * 0.86)} L${r(
          f * s * 0.42,
        )} ${r(-s * 0.72)} M0 ${r(-s * 0.55)} L${r(f * s * 0.46)} ${r(-s * 0.55)}`}
      />
      <circle
        className="ey__wheel"
        cx={r(f * s * 0.12)}
        cy={r(-s * 0.26)}
        r={r(s * 0.26)}
      />
    </g>
  );
}

/* ---- The existing venue ---------------------------------------------------
   Ghost, always. Everything TLR proposes is drawn solid; everything that is
   already there and belongs to somebody else is drawn dashed and unfilled.
   That distinction is the whole point of the scale correction. */

export function Existing({
  kind,
  x,
  y,
  w = 3,
  h = 3.4,
}: {
  kind: "wall" | "column";
  x: number;
  y: number;
  w?: number;
  h?: number;
}) {
  if (kind === "column") {
    return (
      <g className="ax-ghost">
        <path
          className="ax__f ax__f--panel"
          d={poly([eye(x, y, 0), eye(x + 0.34, y, 0), eye(x + 0.34, y, h), eye(x, y, h)])}
        />
      </g>
    );
  }
  return (
    <g className="ax-ghost">
      <path
        className="ax__f ax__f--panel"
        d={poly([eye(x, y, 0), eye(x + w, y, 0), eye(x + w, y, h), eye(x, y, h)])}
      />
    </g>
  );
}
