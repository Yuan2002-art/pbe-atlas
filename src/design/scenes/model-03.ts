import type { Element, Scene } from "@/design/scene";

/* ===========================================================================
   Model 03 — three access routes, three rooms that already exist.

   The owner's brief is specific here: the supplied programme-adjacency
   flowcharts must not be the primary spatial illustration. They are
   relationship diagrams and they stay — in Layer B, where a matrix
   belongs — and what leads is a conceptual plan and an axonometric drawn
   from the same relations.

   Nothing below invents a venue. C1's rooms are documented but their
   layouts are not; C2's venue is unknown until a partner agrees; C3's
   2027 hub and allocation are unknown. All three are drawn ghost and say
   so in their own room note.
   =========================================================================== */

/* ---------------------------------------------------------------------------
   M03-C1 — Wall to Rock
   Principle: "Table before wall."

   The principle is a position, so the geometry is a position: the
   workbench stands between the entrance and the existing wall, and the
   route cannot reach the wall without passing it. The wall is ghost and
   unaltered — it is the venue's, and the approved record is emphatic that
   climbing happens under the venue's own rules.

   The arrangement is the handoff's own wall-less version, which it
   describes in words and which nothing had yet drawn.
   ------------------------------------------------------------------------ */

const C1_KIT: Element[] = [
  {
    node: "N1",
    name: "Arrive — a workbench, not a display",
    at: [1.4, 4.4],
    size: [0.9, 0.9],
    form: "block",
    h: 1.05,
    does: "Arrive at a workbench rather than a display.",
  },
  {
    node: "N2",
    name: "Portable workbench — between the entrance and the wall",
    at: [4.2, 3.8],
    size: [2.8, 1.2],
    form: "block",
    h: 0.92,
    accent: true,
    does: "Inspect your own harness alongside an instructor, using the published steps. Staff never clear a harness.",
  },
  {
    name: "Tools and retired samples, visible on the bench",
    at: [4.5, 4.0],
    size: [2.2, 0.8],
    form: "cluster",
    parts: 4,
    h: 0.18,
    z: 0.92,
    accent: true,
  },
  {
    node: "N3",
    name: "Wall-to-rock rail — indoor and outdoor preparation compared",
    at: [7.6, 2.4],
    size: [0.24, 3.6],
    form: "panel",
    h: 1.6,
    parts: 3,
    does: "Compare indoor and outdoor preparation, conditions and care, from published brand guidance only.",
  },
  {
    node: "N5",
    name: "Conversation corner — the existing lounge or patio",
    at: [3.4, 7.0],
    size: [2.6, 1.8],
    form: "cluster",
    parts: 4,
    h: 0.45,
    does: "Ask questions in the lounge or patio the venue already has.",
  },
  {
    node: "N6",
    name: "Leave with a care card — no data required",
    at: [1.4, 6.8],
    size: [0.8, 0.8],
    form: "block",
    h: 1.0,
    does: "Leave with a care card. No data is required of you.",
  },
];

const C1_WALL: Element = {
  node: "N4",
  name: "The existing climbing wall — unaltered, under the venue's own rules",
  at: [10.8, 1.0],
  size: [0.5, 8.0],
  form: "panel",
  h: 3.4,
  tone: "ghost",
  parts: 0,
  does: "Climb on the wall the venue already has, under its own rules and supervision.",
};

export const M03_C1_SCENE: Scene = {
  caseId: "m03-c1",
  stem: "M03-C1",
  principle:
    "Knowledge is the threshold to climbing: a portable workbench sits between the entrance and the existing wall, so every visit starts with inspection and preparation.",
  rooms: [
    {
      name: "An existing store or gym",
      note: "Abbot Kinney store documented; layout unknown. Portable kit only — no new structure.",
      at: [0.6, 0.6],
      size: [11.6, 8.8],
      entry: [0.6, 4.8],
    },
  ],
  elements: [...C1_KIT, C1_WALL],
  routes: [
    {
      label: "Table before wall",
      points: [
        [0.6, 4.8],
        [2.4, 4.6],
        [4.2, 4.4],
        [7.0, 4.2],
        [8.4, 4.2],
        [10.6, 4.6],
      ],
    },
    {
      dashed: true,
      points: [
        [6.4, 5.0],
        [5.2, 6.9],
      ],
    },
  ],
  people: [
    [6.0, 3.3],
    [5.2, 5.4],
    [4.6, 8.2],
  ],
  extent: [0, 0, 13.2, 10.0],
  note: "The same kit redeploys between a store and a gym. The wall belongs to the venue and is drawn as existing; nothing proposed is taller than the people using it.",
  arrangements: [
    {
      label: "Where a wall is documented",
      note: "The bench stands between the entrance and the wall, so preparation comes first.",
      elements: [...C1_KIT, C1_WALL],
    },
    {
      label: "The wall-less version",
      note: "Table, rail and corner only — used where no wall is documented. The rail turns to face the corner, and the sequence ends in conversation instead of climbing.",
      elements: [
        ...C1_KIT.map((e) =>
          e.node === "N3"
            ? { ...e, at: [7.4, 5.4] as const, size: [2.8, 0.24] as const }
            : e,
        ),
      ],
      routes: [
        {
          points: [
            [0.6, 4.8],
            [2.4, 4.6],
            [4.2, 4.4],
            [7.0, 4.6],
            [8.6, 5.2],
            [6.4, 6.8],
            [5.0, 7.4],
          ],
        },
      ],
    },
  ],
};

/* ---------------------------------------------------------------------------
   M03-C2 — Care & Conditions
   Principle: "The repair bench as hearth."

   A hearth is a centre with people round it, so the bench is literally in
   the middle of the room and everything else faces it. The task light over
   the bench is drawn as an open frame — the kit's mark for the one fixed
   thing in a set of movable pieces, which is exactly what it is in a room
   that packs away after each session.
   ------------------------------------------------------------------------ */

export const M03_C2_SCENE: Scene = {
  caseId: "m03-c2",
  stem: "M03-C2",
  principle:
    "The working bench is the centre of the room and gathering forms around the work.",
  rooms: [
    {
      name: "A partner's room",
      note: "Venue unknown until a partner agrees. Transportable; packs away after each session.",
      at: [0.6, 0.6],
      size: [10.8, 8.6],
      entry: [0.6, 4.4],
    },
  ],
  elements: [
    {
      node: ["N1", "N6"],
      name: "Drop-off shelf — gear in, gear out",
      at: [1.6, 3.4],
      size: [0.8, 2.2],
      form: "block",
      h: 1.15,
      does: "Drop worn gear at the shelf on the way in, and collect it on the way out.",
    },
    {
      node: "N2",
      name: "Inspection table — your own harness, the published method",
      at: [4.4, 1.6],
      size: [2.0, 1.0],
      form: "block",
      h: 0.92,
      does: "Inspect your own harness with a qualified person, using the published method. Staff never clear a harness.",
    },
    {
      node: "N3",
      name: "The bench — the centre of the room",
      at: [4.4, 3.6],
      size: [3.0, 1.5],
      form: "block",
      h: 0.95,
      accent: true,
      does: "Watch care or repair at the central bench — only what a qualified repairer accepts.",
    },
    {
      name: "Task light over the bench",
      at: [4.5, 3.7],
      size: [2.8, 1.3],
      form: "cage",
      h: 2.2,
    },
    {
      node: "N4",
      name: "Care station — beside the bench",
      at: [8.4, 3.4],
      size: [1.4, 1.9],
      form: "block",
      h: 0.9,
      does: "Learn to care for your own gear at the station beside the bench.",
    },
    {
      node: "N5",
      name: "Shared table — gathering faces the bench",
      at: [4.2, 6.2],
      size: [3.4, 1.3],
      form: "block",
      h: 0.74,
      does: "Talk conditions at the shared table with a qualified local professional.",
    },
    {
      name: "Seating at the shared table",
      at: [4.0, 5.6],
      size: [3.8, 2.6],
      form: "cluster",
      parts: 6,
      h: 0.42,
    },
    {
      name: "Referral, where a repair is not accepted on site",
      at: [8.6, 6.4],
      size: [1.2, 1.2],
      form: "block",
      tone: "ghost",
      h: 0.8,
    },
  ],
  routes: [
    {
      label: "Drop · watch · learn · talk · collect",
      points: [
        [0.6, 4.4],
        [2.0, 4.4],
        [3.6, 2.4],
        [5.4, 2.8],
        [6.2, 3.5],
        [8.2, 4.3],
        [7.0, 5.5],
        [5.0, 5.9],
        [2.4, 5.0],
      ],
    },
    {
      dashed: true,
      points: [
        [8.4, 5.2],
        [9.0, 6.3],
      ],
    },
  ],
  people: [
    [6.2, 2.9],
    [8.2, 4.4],
    [5.6, 5.4],
    [3.4, 6.6],
  ],
  extent: [0, 0, 12.2, 9.8],
  note: "An independent programme, not an authorised World Climbing activation: no event names, marks, athletes or timing hooks, and no Innsbruck store, repair facility or partner is assumed.",
};

/* ---------------------------------------------------------------------------
   M03-C3 — Field Notes
   Principle: a modular knowledge installation inside the existing hub —
   a few fixed elements, and panels, clusters, connections and responses
   that change each morning.

   THE DAY SEQUENCE IS THE ARRANGEMENTS, AND THE PANEL COUNTS ARE THE
   GEOMETRY. Day 1 is seed panels only, Day 2 adds the first reviewed
   notes, Day 3 is the fullest state with clusters and professional
   responses. The three arrangements below hold exactly those panel sets,
   so the page cannot state a number the drawing contradicts — which is
   the rule this case already keeps on its exploration page.

   The accessible route is a ribbon rather than a line because the approved
   record calls it continuous and says panels, link cards and furniture
   never block it. A route drawn as a hairline states nothing about width.
   ------------------------------------------------------------------------ */

const C3_ROUTE: readonly (readonly [number, number])[] = [
  [1.2, 5.6],
  [4.0, 5.4],
  [7.2, 5.4],
  [10.2, 5.2],
  [13.0, 5.2],
];

const C3_FIXED: Element[] = [
  {
    name: "Accessible circulation route — continuous, kept clear",
    at: [0.8, 4.4],
    size: [12.6, 2.0],
    form: "ribbon",
    path: C3_ROUTE,
    width: 1.6,
    tone: "module",
  },
  {
    node: "j1",
    name: "Arrival and check-in",
    at: [1.1, 4.9],
    size: [0.9, 1.2],
    form: "block",
    h: 1.1,
    does: "Arrive and check in at the hub.",
  },
  {
    node: "j2",
    name: "Fixed worktable — how guides plan the day",
    at: [3.4, 2.0],
    size: [2.8, 1.3],
    form: "block",
    h: 0.92,
    does: "Hear a guide explain how they plan the day, in their own words.",
  },
  {
    node: "j3",
    name: "Read the Wear module — check your own harness",
    at: [7.2, 2.0],
    size: [1.7, 1.3],
    form: "block",
    h: 1.1,
    does: "Check your own harness with the published method. Staff never clear a harness.",
  },
  {
    node: "j5",
    name: "Debrief seating — talk the day through, then write",
    at: [2.6, 7.0],
    size: [3.0, 2.0],
    form: "cluster",
    parts: 6,
    h: 0.45,
    does: "Debrief with guides, then write a note or a question. No name needed.",
  },
  {
    node: "j6",
    name: "Closed drop box — nothing is displayed yet",
    at: [6.6, 7.4],
    size: [0.7, 0.7],
    form: "block",
    h: 1.0,
    accent: true,
    does: "The note enters a closed drop box. Nothing is displayed, and it is not advice.",
  },
  {
    node: ["j7", "j9"],
    name: "Review station — a qualified reviewer reads it the next morning",
    at: [8.2, 7.0],
    size: [2.0, 1.3],
    form: "block",
    h: 0.92,
    does: "The next morning a qualified reviewer reads it; professionals' replies are reviewed before display.",
  },
  {
    name: "Evening session area — kept apart from the busier hub",
    at: [12.6, 7.4],
    size: [2.4, 1.8],
    form: "cluster",
    parts: 4,
    h: 0.44,
  },
  {
    name: "Busier hub areas",
    at: [0.9, 0.8],
    size: [1.8, 1.8],
    form: "plate",
    tone: "ghost",
  },
];

/** The panels that change each morning. The count is the state of the day
 *  and nothing else states it. */
function c3Panels(n: number, clusters: boolean, responses: boolean): Element[] {
  const out: Element[] = [];
  for (let i = 0; i < n; i++) {
    const row = i % 3;
    const col = Math.floor(i / 3);
    out.push({
      node: i === 0 ? ["j8", "j10"] : undefined,
      name: i === 0 ? "Exhibition panels — only reviewed notes" : "",
      at: [10.4 + col * 1.1, 1.4 + row * 1.5],
      size: [0.22, 1.2],
      form: "panel",
      h: 1.9,
      parts: 2,
      accent: true,
      does: "Read the reviewed installation the next morning, see what others raised, and add more.",
    });
  }
  if (clusters) {
    out.push({
      name: "Theme clusters — reviewed notes regrouped",
      at: [10.3, 5.9],
      size: [1.8, 0.9],
      form: "cluster",
      parts: 3,
      h: 0.3,
      accent: true,
    });
  }
  if (responses) {
    out.push({
      name: "Response area — replies beside the notes they answer",
      at: [13.0, 1.6],
      size: [0.22, 2.6],
      form: "panel",
      h: 1.9,
      parts: 3,
    });
  }
  return out;
}

const C3_DAY1 = [...C3_FIXED, ...c3Panels(2, false, false)];
const C3_DAY2 = [...C3_FIXED, ...c3Panels(5, false, false)];
const C3_DAY3 = [...C3_FIXED, ...c3Panels(9, true, true)];

export const M03_C3_SCENE: Scene = {
  caseId: "m03-c3",
  stem: "M03-C3",
  principle:
    "A modular knowledge installation inside the existing hub: a few fixed elements, and panels, clusters, connections and responses that change each morning.",
  rooms: [
    {
      name: "An existing Academy hub",
      note: "2027 dates, hub, site, allocation and permits are unknown. Extent indicative.",
      at: [0.6, 0.6],
      size: [14.6, 9.0],
      entry: [0.6, 5.6],
    },
  ],
  elements: C3_DAY3,
  routes: [
    { label: "A repeating daily loop", points: C3_ROUTE },
    {
      dashed: true,
      points: [
        [4.2, 6.4],
        [6.8, 7.3],
        [8.4, 7.0],
        [10.6, 6.2],
      ],
      label: "Reviewed notes only",
    },
  ],
  people: [
    [5.0, 3.6],
    [8.6, 3.4],
    [4.4, 6.4],
    [11.6, 4.0],
    [13.6, 6.8],
  ],
  extent: [0, 0, 16.2, 10.2],
  note: "The clinic at the crag is unchanged and outside the installation, so it has no element here. Box positions are drawing layout, never site positions, and nothing structural is designed.",
  arrangements: [
    {
      label: "Day 1 — seed state",
      note: "Fixed elements set; seed panels only. Nothing a visitor wrote is displayed yet.",
      elements: C3_DAY1,
    },
    {
      label: "Day 2 — first reviewed notes",
      note: "Day 1's notes have passed the next-morning review and joined the panels.",
      elements: C3_DAY2,
    },
    {
      label: "Day 3 — fullest state",
      note: "Theme clusters formed, and reviewed responses placed beside the notes they answer.",
      elements: C3_DAY3,
    },
  ],
};
