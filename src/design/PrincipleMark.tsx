/* ===========================================================================
   The spatial principle marks.

   WHAT A SPATIAL PRINCIPLE IS

   One rule the space has to obey, stated so a designer can test a plan
   against it. "Fixed core, local edge" is not a description of a building;
   it is a constraint that rules out a hundred buildings, which is what
   makes it useful at the point where strategy is handed to design.

   WHY THESE ARE DIAGRAMS AND NOT A TABLE

   Five rows of prose about spatial organisation is the least spatial way
   to present spatial organisation. Each principle gets one mark instead:
   the same frame, the same linework, the same single accent, so the five
   can be read against each other in a glance — which is the comparison the
   set exists to make.

   WHAT THEY ARE NOT

   Plans. There is no footprint, no scale and no dimension in any of them;
   a filled shape is a condition, not a room. Nor are they derived: the
   five principles are the owner's own wording from the Phase 2 brief, and
   the drawing beside each one is this studio's reading of that wording,
   which the caption says.
   =========================================================================== */

export type PrincipleId =
  | "fixed-core"
  | "human-first"
  | "open-edge"
  | "home-base"
  | "distributed";

export interface Principle {
  id: PrincipleId;
  /** The owner's wording, unchanged. */
  label: string;
  /** What the rule rules out — the test a plan has to pass. */
  test: string;
}

export const PRINCIPLES: Principle[] = [
  {
    id: "fixed-core",
    label: "Fixed core, local edge",
    test: "One element is identical in every market and everything touching the outside is not. A plan fails if the local material is decoration on a fixed shell, or if the core drifts from city to city.",
  },
  {
    id: "human-first",
    label: "Human before product",
    test: "A visitor meets a person, a body or a need before they meet an object. A plan fails if the first thing in the sequence is a product on a plinth.",
  },
  {
    id: "open-edge",
    label: "Open edge, shared centre",
    test: "No controlled threshold, and the middle belongs to nobody in particular. A plan fails if entry is a queue, or if the centre is occupied by the brand.",
  },
  {
    id: "home-base",
    label: "A home base, not a showroom",
    test: "The space is for the people who use it repeatedly, not for passing traffic. A plan fails if the window is the most considered elevation.",
  },
  {
    id: "distributed",
    label: "Distributed nodes, one gathering",
    test: "Several small presences and exactly one place where they all meet. A plan fails if the nodes are a trail to a flagship, or if there is no single gathering at all.",
  },
];

const SW = { thin: 1.6, bold: 2.6 };

export function PrincipleMark({ id, size = "mark" }: { id: PrincipleId; size?: "mark" | "plate" }) {
  const w = size === "plate" ? SW.bold : SW.thin;
  return (
    <svg
      className={`pm pm--${size}`}
      viewBox="0 0 120 90"
      fill="none"
      stroke="currentColor"
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
    >
      {FIGURES[id](w)}
    </svg>
  );
}

const FIGURES: Record<PrincipleId, (w: number) => React.ReactNode> = {
  /* One solid centre; four edges, each a different length and position,
     none of them touching the core. */
  "fixed-core": () => (
    <>
      <rect className="pm-fill" x={46} y={31} width={28} height={28} />
      <path d="M14 18 H44" />
      <path d="M12 72 H38" />
      <path d="M106 24 H82" />
      <path d="M108 66 H76" />
      <path d="M14 18 V30" />
      <path d="M106 24 V40" />
      <path d="M12 72 V60" />
      <path d="M108 66 V52" />
    </>
  ),

  /* A figure first; the objects are behind it and smaller. */
  "human-first": () => (
    <>
      <circle className="pm-fill" cx={34} cy={34} r={8} />
      <path d="M34 42 V62" />
      <path d="M34 48 L22 58 M34 48 L46 58" />
      <path d="M34 62 L24 78 M34 62 L44 78" />
      <rect x={66} y={46} width={18} height={18} />
      <rect x={92} y={52} width={14} height={12} />
      <path d="M58 82 H112" />
    </>
  ),

  /* A perimeter drawn only in fragments — the gaps are the principle —
     and one filled centre. */
  "open-edge": () => (
    <>
      <path d="M18 20 H44" />
      <path d="M76 20 H102" />
      <path d="M18 70 H40" />
      <path d="M80 70 H102" />
      <path d="M18 20 V34" />
      <path d="M18 70 V56" />
      <path d="M102 20 V38" />
      <path d="M102 70 V54" />
      <circle className="pm-fill" cx={60} cy={45} r={15} />
    </>
  ),

  /* An enclosure with one opening, a table inside, nothing facing out. */
  "home-base": () => (
    <>
      <path d="M20 22 H100 V68 H66" />
      <path d="M48 68 H20 V22" />
      <rect className="pm-fill" x={46} y={37} width={28} height={16} />
      <path d="M52 68 V80" />
      <path d="M62 68 V80" />
    </>
  ),

  /* Four small, one large, all connected to it and not to each other. */
  distributed: () => (
    <>
      <circle className="pm-fill" cx={60} cy={45} r={13} />
      <circle cx={20} cy={20} r={7} />
      <circle cx={102} cy={22} r={7} />
      <circle cx={18} cy={70} r={7} />
      <circle cx={100} cy={72} r={7} />
      <path d="M26 25 L49 39" strokeDasharray="4 4" />
      <path d="M96 27 L71 39" strokeDasharray="4 4" />
      <path d="M24 65 L49 52" strokeDasharray="4 4" />
      <path d="M94 68 L71 52" strokeDasharray="4 4" />
    </>
  ),
};

export function principleById(id: PrincipleId): Principle {
  const p = PRINCIPLES.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown spatial principle: ${id}`);
  return p;
}
