/* ===========================================================================
   The conceptual section.

   WHAT A SECTION IS FOR HERE

   An axonometric shows what the thing is. A section shows what happens
   above a visitor's head and under their feet — compression and release,
   shelter and opening, what you can see over and what you cannot. Those
   are the decisions that separate the three HOKA options from one another,
   and none of them is visible in plan.

   WHAT THIS SECTION IS NOT

   Dimensioned. There are no measurements, no levels and no datum figures.
   Heights are relative to a standing figure, which is drawn, and that is
   the only reference the drawing offers. The stamp says so on the face of
   the drawing rather than in a caption.
   =========================================================================== */

export type SectionTone = "base" | "module" | "added" | "ground" | "ghost";

export interface SectionElement {
  /** Left edge and width, 0–100 across the section. */
  x: number;
  w: number;
  /** Base height and height, in figure-heights (1 = a standing person). */
  base: number;
  h: number;
  tone?: SectionTone;
  /** A horizontal plane rather than a solid — a canopy, a shelf, a deck. */
  plane?: boolean;
  label?: string;
}

export interface SectionSpec {
  elements: SectionElement[];
  /** Where the figures stand, 0–100. */
  people: number[];
  /** The one sentence the section is making. */
  reading: string;
}

const H = 34; // screen units per figure-height
const GROUND = 150;
const SCALE = 6.4; // screen units per section unit across

function px(x: number): number {
  return Math.round(x * SCALE * 100) / 100;
}

function py(h: number): number {
  return Math.round((GROUND - h * H) * 100) / 100;
}

export function SectionDiagram({ spec }: { spec: SectionSpec }) {
  return (
    <figure className="sx">
      <svg
        className="sx__svg"
        viewBox="0 0 640 190"
        role="img"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* The ground, and the only thing in the drawing that is certain. */}
        <path className="sx__ground" d={`M0 ${GROUND} L640 ${GROUND}`} />
        <path
          className="sx__earth"
          d={Array.from({ length: 40 }, (_, i) => `M${i * 16} ${GROUND} l-7 12`).join(" ")}
        />

        {spec.elements.map((e, i) => {
          const x = px(e.x);
          const w = px(e.w);
          const top = py(e.base + e.h);
          const bot = py(e.base);
          return (
            <g key={i} className={`sx-${e.tone ?? "base"}`}>
              {e.plane ? (
                <path className="sx__plane" d={`M${x} ${top} L${x + w} ${top}`} />
              ) : (
                <path
                  className="sx__mass"
                  d={`M${x} ${bot} L${x} ${top} L${x + w} ${top} L${x + w} ${bot} Z`}
                />
              )}
              {e.label && (
                <text className="sx__label" x={x + w / 2} y={top - 7} textAnchor="middle">
                  {e.label}
                </text>
              )}
            </g>
          );
        })}

        {spec.people.map((p, i) => (
          <g key={`f${i}`} className="sx__fig" transform={`translate(${px(p)} ${GROUND})`}>
            <circle cx={0} cy={-30} r={4.4} />
            <path d="M0 -25.5 L0 -12 M0 -21 L6 -16 M0 -21 L-6 -16 M0 -12 L-5 0 M0 -12 L5 0" />
          </g>
        ))}

        <text className="sx__stamp" x={8} y={182}>
          Conceptual section / no dimensions / heights relative to a standing figure
        </text>
      </svg>
      <figcaption className="sx__reading">{spec.reading}</figcaption>
    </figure>
  );
}
