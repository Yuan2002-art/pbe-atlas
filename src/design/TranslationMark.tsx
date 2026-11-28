import type { MethodId } from "@/design/translation";

/* ===========================================================================
   The five Experience Translation diagrams.

   ONE DRAWING PER METHOD, DRAWN THE SAME WAY

   Architectural linework: a single stroke weight, no fills except the one
   Signal Green accent that marks where the method does its work, and no
   gradients, shadows or illustration. Carbon Black on Paper White, and the
   line colour is `currentColor`, so the same drawing works inside a dark
   band without a second copy.

   SCALE IS A PROP, NOT A SECOND FILE

   A 40px mark beside a label and a 220px plate on the method page are the
   same geometry at two stroke weights. A thin line scaled down to a chip
   disappears; a thick line scaled up to a plate reads as a cartoon.

   WHAT THE ACCENT MEANS

   The green element is the part of the drawing the method actually acts
   on — the layer being separated, the moment of interaction, the material
   decision, the site relationship, the gathering. It is not highlighting
   for emphasis, so it is in the same place every time the method appears.
   =========================================================================== */

export type MarkSize = "mark" | "plate";

const WEIGHT: Record<MarkSize, number> = { mark: 2.6, plate: 1.5 };

function Product({ w }: { w: number }) {
  return (
    <>
      {/* The layers, separated: an upper, a midsole, a plate, an outsole. */}
      <rect x="26" y="24" width="68" height="11" rx="5.5" />
      <rect x="20" y="47" width="80" height="13" rx="6.5" className="xm-fill" />
      <rect x="24" y="70" width="72" height="7" rx="3.5" />
      <rect x="20" y="87" width="80" height="11" rx="5.5" />
      {/* Dashed separation axis — the exploding itself. */}
      <path
        d="M60 35 V47 M60 60 V70 M60 77 V87"
        strokeDasharray="3 3"
        strokeWidth={w * 0.8}
      />
      {/* Leaders: every separated part gets named. */}
      <path d="M100 29.5 H112 M104 53.5 H112 M100 73.5 H112 M104 92.5 H112" />
    </>
  );
}

function Behaviour({ w }: { w: number }) {
  return (
    <>
      {/* The route a visitor takes, not a plan of the room. */}
      <path
        d="M22 94 C42 94 40 66 58 62 C76 58 74 34 96 30"
        strokeDasharray="5 4"
        strokeWidth={w * 0.9}
      />
      <circle cx="22" cy="94" r="5" />
      <circle cx="58" cy="62" r="8" className="xm-fill" />
      <circle cx="96" cy="30" r="5" />
      {/* Direction, stated once at the end. */}
      <path d="M90 22 L99 27 L94 36" />
      {/* The moment of interaction, marked where it happens. */}
      <path d="M58 48 V54 M46 62 H50 M66 62 H70" strokeWidth={w * 0.9} />
    </>
  );
}

function Brand({ w }: { w: number }) {
  return (
    <>
      {/* Form: a composition of primitives, overlapping on purpose. */}
      <rect x="20" y="26" width="46" height="52" rx="2" />
      <circle cx="78" cy="44" r="22" />
      <path d="M52 78 L74 78 L63 58 Z" className="xm-fill" />
      {/* Material: three swatches, one decided. */}
      <rect x="20" y="90" width="22" height="14" rx="1.5" />
      <rect x="49" y="90" width="22" height="14" rx="1.5" className="xm-fill" />
      <rect x="78" y="90" width="22" height="14" rx="1.5" />
      <path d="M22 104 L40 91 M28 104 L42 94" strokeWidth={w * 0.7} />
    </>
  );
}

function Context({ w }: { w: number }) {
  return (
    <>
      {/* Terrain: the site, as contour rather than as scenery. */}
      <path d="M12 86 C34 70 50 92 70 76 C84 65 94 72 108 64" />
      <path d="M12 98 C34 84 52 102 72 88 C86 78 96 84 108 78" strokeWidth={w * 0.8} />
      <path d="M14 72 C32 58 48 78 66 62" strokeWidth={w * 0.7} strokeDasharray="4 4" />
      {/* The footprint sits on the site; it does not float above it. */}
      <rect x="44" y="30" width="34" height="26" rx="1.5" className="xm-fill" />
      {/* What it is related to, on either side. */}
      <path d="M22 43 H40 M30 37 L22 43 L30 49" strokeWidth={w * 0.85} />
      <path d="M82 43 H100 M92 37 L100 43 L92 49" strokeWidth={w * 0.85} />
      <path d="M61 56 V68" strokeWidth={w * 0.85} strokeDasharray="3 3" />
    </>
  );
}

function Social({ w }: { w: number }) {
  return (
    <>
      {/* The network, and the gathering point inside it. */}
      <path d="M30 30 L60 58 L92 28 M30 92 L60 58 L92 90 M30 30 V92 M92 28 V90" strokeWidth={w * 0.8} />
      <circle cx="60" cy="58" r="12" className="xm-fill" />
      <circle cx="30" cy="30" r="6" />
      <circle cx="92" cy="28" r="6" />
      <circle cx="30" cy="92" r="6" />
      <circle cx="92" cy="90" r="6" />
      {/* One cluster, drawn as a group rather than as more dots. */}
      <path
        d="M16 20 H44 V44 H16 Z"
        strokeDasharray="4 4"
        strokeWidth={w * 0.7}
      />
    </>
  );
}

const FIGURES: Record<MethodId, (p: { w: number }) => React.ReactElement> = {
  product: Product,
  behaviour: Behaviour,
  brand: Brand,
  context: Context,
  social: Social,
};

export function TranslationMark({
  method,
  size = "mark",
  title,
}: {
  method: MethodId;
  size?: MarkSize;
  title?: string;
}) {
  const w = WEIGHT[size];
  const Figure = FIGURES[method];
  return (
    <svg
      className={`xm xm--${size} xm--${method}`}
      viewBox="0 0 120 120"
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={w}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Figure w={w} />
      </g>
    </svg>
  );
}
