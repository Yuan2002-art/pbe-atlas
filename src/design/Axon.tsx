import type { ReactNode } from "react";

import { poseByIndex, type Pose } from "@/design/people";
import { Silhouette } from "@/design/Entourage";
import { box, d, d2, iso, K, panel, plate, type P2, type P3 } from "@/design/projection";

/* ===========================================================================
   The axonometric primitives.

   Six marks, and every conceptual drawing on this site is made of them:
   a ground plate, a solid, a standing panel, a structural frame, a person
   and a label on a leader. Nothing here holds content — each takes scene
   coordinates from a concept file and draws them.

   TONE IS THE WHOLE LEGEND

   Four tones, used the same way in every drawing, so a reader learns them
   once:

     base      carbon, solid — what is fixed and does not move
     module    paper, outlined — what can be moved, added or taken away
     added     Signal Green — what was contributed or added since the start
     ghost     dashed, unfilled — an alternative, a reserve, a thing absent

   That is the same vocabulary the rest of the site already uses: Signal
   Green is the accent on an active state, and the dashed unfilled box is
   the `Awaiting` mark. An architectural drawing that invented its own
   colour code would be a second language on the same page.
   =========================================================================== */

type Tone = "base" | "module" | "added" | "ground" | "ghost";

/* ---- The frame -----------------------------------------------------------
   Every drawing carries its own disclaimer, inside the picture. A caption
   can be cropped out of a screenshot; a line inside the viewBox travels
   with the drawing. */

export function Axon({
  view = "-250 -210 500 360",
  label = "Conceptual axonometric / no scale",
  children,
  className,
}: {
  view?: string;
  label?: string | null;
  children: ReactNode;
  className?: string;
}) {
  const [vx, vy, , vh] = view.split(" ").map(Number);
  return (
    <svg
      className={`ax${className ? ` ${className}` : ""}`}
      viewBox={view}
      role="img"
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
      {label && (
        <text className="ax__stamp" x={vx + 8} y={vy + vh - 10}>
          {label}
        </text>
      )}
    </svg>
  );
}

/* ---- Solids --------------------------------------------------------------- */

/** A box. Three faces, drawn top / right flank / left flank, so the same
 *  solid shades the same way in every drawing. */
export function Slab({
  at,
  size,
  tone = "base",
  glass,
}: {
  at: P3;
  size: readonly [number, number, number];
  tone?: Tone;
  /** A plane you can see the design through — a canopy, a translucent
   *  roof. Not a tone: it is the same material, rendered as what it is. */
  glass?: boolean;
}) {
  const f = box(at, size);
  return (
    <g className={`ax-${tone}${glass ? " ax--glass" : ""}`}>
      <path className="ax__f ax__f--left" d={d(f.left)} />
      <path className="ax__f ax__f--right" d={d(f.right)} />
      <path className="ax__f ax__f--top" d={d(f.top)} />
    </g>
  );
}

/** A horizontal plane with no thickness — a floor, a deck, a terrace top,
 *  a footprint outline. */
export function Plate({
  at,
  w,
  depth,
  tone = "ground",
}: {
  at: P3;
  w: number;
  depth: number;
  tone?: Tone;
}) {
  return (
    <g className={`ax-${tone}`}>
      <path className="ax__f ax__f--top" d={d(plate(at, w, depth))} />
    </g>
  );
}

/** A free polygon lying flat — contour rings, irregular decks. */
export function Field({ points, tone = "ground" }: { points: readonly P3[]; tone?: Tone }) {
  return (
    <g className={`ax-${tone}`}>
      <path className="ax__f ax__f--top" d={d(points)} />
    </g>
  );
}

/** A standing plane: an exhibition panel, a screen, a wall. `lines` rules
 *  it like a sheet of notes, which is what makes a blank panel read as
 *  something with content on it rather than a blank wall. */
export function Panel({
  from,
  to,
  h,
  tone = "module",
  lines = 0,
}: {
  from: P3;
  to: P3;
  h: number;
  tone?: Tone;
  lines?: number;
}) {
  const quad = panel(from, to, h);
  const rules: string[] = [];
  for (let i = 1; i <= lines; i++) {
    const z = from[2] + (h * i) / (lines + 1);
    rules.push(
      d(
        [
          [from[0], from[1], z],
          [to[0], to[1], z],
        ],
        false,
      ),
    );
  }
  return (
    <g className={`ax-${tone}`}>
      <path className="ax__f ax__f--panel" d={d(quad)} />
      {rules.map((p, i) => (
        <path key={i} className="ax__rule" d={p} />
      ))}
    </g>
  );
}

/** A path computed elsewhere — a ribbon, a contour, anything the box kit
 *  cannot express. The geometry comes from `axon.ts`; this only draws it.
 *  `face` shades it like a horizontal surface, `edge` like a line. */
export function Shape({
  d: path,
  tone = "base",
  face = "top",
}: {
  d: string;
  tone?: Tone;
  face?: "top" | "right" | "left" | "panel" | "edge";
}) {
  return (
    <g className={`ax-${tone}`}>
      <path className={face === "edge" ? "ax__edge" : `ax__f ax__f--${face}`} d={path} />
    </g>
  );
}

/** A line in the scene — a post, a cable, an edge, a route. */
export function Edge({
  points,
  tone = "base",
  dashed,
  close,
}: {
  points: readonly P3[];
  tone?: Tone;
  dashed?: boolean;
  close?: boolean;
}) {
  /* The tone class goes on a wrapper, never on the same element as the
     mark class. Every tone rule in the stylesheet is a descendant selector,
     and a descendant selector does not match an element against itself —
     which once filled a dashed, unfilled footprint solid black. */
  return (
    <g className={`ax-${tone}`}>
      <path className={`ax__edge${dashed ? " ax__edge--dash" : ""}`} d={d(points, !!close)} />
    </g>
  );
}

/** The open structural cage: four posts and a top rectangle. Shelter with
 *  nothing enclosed — the one move that says "fixed infrastructure" in a
 *  drawing where everything else can be carried away. */
export function Cage({
  at,
  size,
}: {
  at: P3;
  size: readonly [number, number, number];
}) {
  const [x, y, z] = at;
  const [w, dp, h] = size;
  const feet: P3[] = [
    [x, y, z],
    [x + w, y, z],
    [x + w, y + dp, z],
    [x, y + dp, z],
  ];
  return (
    <g className="ax-base ax__cage">
      {feet.map((f, i) => (
        <path key={i} className="ax__edge" d={d([f, [f[0], f[1], f[2] + h]], false)} />
      ))}
      <path
        className="ax__edge"
        d={d(
          feet.map((f) => [f[0], f[1], f[2] + h] as P3),
          true,
        )}
      />
    </g>
  );
}

/* ---- People ---------------------------------------------------------------
   Drawn in screen space at a projected point, so a figure is the same size
   wherever it stands. An architectural drawing without people is a model
   photograph; with them it is a proposal about what somebody does there. */

/** A standing person, 1.7 scene units tall unless told otherwise.
 *
 *  THE HEIGHT IS IN SCENE UNITS, AND THAT CHANGED FOR A REASON. The first
 *  version drew every figure at a fixed 13px whatever the drawing, so a
 *  person was whatever fraction of the geometry the geometry happened to be
 *  — which is precisely how a set of installation drawings came to read as
 *  buildings. A figure is the only scale reference these drawings have, so
 *  it is the one thing that must be measured. `h` is a height in the same
 *  units the scene is authored in. */
export function Figure({
  at,
  flip,
  size = 1,
  h = 1.7,
  pose = "stand",
}: {
  at: P3;
  flip?: boolean;
  size?: number;
  h?: number;
  /** What this person is doing. See `people.ts`; the default is the
   *  figure that was here before, standing. */
  pose?: Pose;
}) {
  const [sx, sy] = iso(at);
  /* A vertical of length h projects to h * K screen units — the z term of
     `iso` is linear and unscaled by the 30° rotation — so the standing
     height the silhouette needs is that, directly. */
  return (
    <Silhouette x={sx} y={sy} h={h * K * size} pose={pose} flip={flip} />
  );
}

export function Crowd({
  points,
  size,
  poses,
}: {
  points: readonly P3[];
  size?: number;
  /** One pose per point, where a caller has them. Short lists repeat, so
   *  a two-pose conversation can be handed to a crowd of four. */
  poses?: readonly Pose[];
}) {
  return (
    <>
      {points.map((p, i) => (
        <Figure
          key={i}
          at={p}
          flip={i % 2 === 1}
          size={size}
          pose={poses?.length ? poses[i % poses.length] : poseByIndex(i)}
        />
      ))}
    </>
  );
}

/* ---- Labels ---------------------------------------------------------------
   A short leader out of the drawing to a word. Labels sit outside the
   geometry rather than on it, which is how a drawing stays readable when
   the names get long. */

export function Note({
  at,
  to,
  text,
  anchor = "start",
  accent,
}: {
  at: P3;
  /** Where the word sits, in screen units from the anchor. */
  to: P2;
  text: string;
  anchor?: "start" | "end" | "middle";
  accent?: boolean;
}) {
  const [sx, sy] = iso(at);
  const tx = sx + to[0];
  const ty = sy + to[1];
  return (
    <g className={`ax__note${accent ? " ax__note--on" : ""}`}>
      <path
        className="ax__lead"
        d={d2(
          [
            [sx, sy],
            [tx, ty],
          ],
          false,
        )}
      />
      <circle className="ax__dot" cx={round(sx)} cy={round(sy)} r={2} />
      <text
        x={round(tx + (anchor === "end" ? -5 : anchor === "middle" ? 0 : 5))}
        y={round(ty)}
        textAnchor={anchor}
      >
        {text}
      </text>
    </g>
  );
}

function round(n: number): number {
  return Math.round(n * 100) / 100;
}

/* ---- The legend -----------------------------------------------------------
   Printed under a drawing, from the same four tones. It is a component
   rather than markup on each page so the four can never be described
   differently in two places. */

export interface ToneLabel {
  tone: Tone;
  label: string;
}

/** The default reading. A drawing may name its tones differently — a key
 *  belongs to its drawing — but what a tone *is* never changes: carbon is
 *  fixed, outline is movable, green is the element the concept turns on,
 *  dashed is absent. */
export const TONE_MEANING: ToneLabel[] = [
  { tone: "base", label: "Fixed / structural" },
  { tone: "module", label: "Movable / modular element" },
  { tone: "added", label: "The element the concept turns on" },
  { tone: "ghost", label: "Reserved, alternative, or not present" },
];

export function AxonKey({ items, tones }: { items?: ToneLabel[]; tones?: Tone[] }) {
  const base = items ?? TONE_MEANING;
  const rows = tones ? base.filter((t) => tones.includes(t.tone)) : base;
  return (
    <ul className="ax-key">
      {rows.map((r) => (
        <li key={r.tone}>
          <span className={`ax-key__sw ax-key__sw--${r.tone}`} aria-hidden />
          {r.label}
        </li>
      ))}
    </ul>
  );
}
