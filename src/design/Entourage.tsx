import { POSES, type Pose } from "@/design/people";

/* ===========================================================================
   One person, drawn.

   Every figure on the site goes through this component — the plan does
   not draw people, but the axonometric, the eye-level view and the
   journey vignettes all do, and before this they each drew their own.
   Three drawings of a person is three chances for one of them to be the
   wrong size, which is the failure `scale.ts` is written to prevent.

   THE CALLER GIVES A HEIGHT IN SCREEN UNITS, NOT A SCALE FACTOR. `h` is
   how tall a STANDING person is at this point in this drawing, worked out
   by whatever projection the drawing uses. The pose is then drawn in its
   own unit box at that height, so a seated figure comes out shorter than
   a standing one by construction rather than by somebody remembering to
   pass a smaller number.

   THE STROKE IS PROPORTIONAL, WITH A FLOOR. Limbs are stroked in the
   figure's own units, so a figure drawn large has limbs in the same
   proportion as one drawn small — a fixed pixel width made large figures
   look like wire and small ones look like blobs. The floor is there
   because a thin line stops reading long before it stops rendering: at
   the size a figure comes out in an eye-level view the proportional
   stroke was 0.8px, and what the drawing showed was a head and a coat
   standing on nothing.
   =========================================================================== */

/** Limb thickness as a fraction of standing height. */
const LIMB = 0.019;
/** Below this, the proportional stroke stops being visible. */
const LIMB_MIN_PX = 1.15;

function r(n: number): number {
  return Math.round(n * 100) / 100;
}

export function Silhouette({
  x,
  y,
  h,
  pose = "stand",
  flip,
  className,
}: {
  /** Where the figure stands, in the drawing's own screen units. */
  x: number;
  y: number;
  /** How tall a standing person is here, in screen units. */
  h: number;
  pose?: Pose;
  /** Mirror it. A row of identical figures reads as a repeat pattern. */
  flip?: boolean;
  className?: string;
}) {
  const s = POSES[pose];
  const f = flip ? -1 : 1;
  /* Expressed in the figure's own units, because everything inside the
     group is scaled by `h`. */
  const stroke = Math.max(LIMB, LIMB_MIN_PX / Math.max(h, 1));

  return (
    <g
      className={`ppl${className ? ` ${className}` : ""}`}
      transform={`translate(${r(x)} ${r(y)}) scale(${r(h * f)} ${r(h)})`}
    >
      <path className="ppl__limb" d={s.limbs} strokeWidth={stroke} />
      <path className="ppl__body" d={s.body} />
      <ellipse
        className="ppl__body"
        cx={s.head.cx}
        cy={s.head.cy}
        rx={s.head.rx}
        ry={s.head.ry}
      />
      {s.holds && <path className="ppl__hold" d={s.holds} strokeWidth={stroke * 0.75} />}
    </g>
  );
}
