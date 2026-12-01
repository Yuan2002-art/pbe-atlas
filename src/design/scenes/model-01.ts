import type { Element, Scene } from "@/design/scene";

/* ===========================================================================
   Model 01 — the five Nike × F1 cases, as conceptual spatial arrangements.

   WHERE THE GEOMETRY COMES FROM

   Every element below answers something the approved v2 handoff states:
   its programme nodes, its adjacency relations, its spatial principle and
   its principle-diagram spec. The arrangement, the relative sizes and the
   drawing are TLR's — the owner authorised conceptual spatial development
   from the approved strategy in the Phase 2 creative brief, and the
   section that renders these says so on its face.

   WHAT IS NOT HERE, ON ANY OF THE FIVE

   A venue dimension, a store plan, a permit, a product specification. All
   five handoffs record the venue as a client input and the store layout as
   unknown; the rooms below are indicative extents drawn ghost, and no
   number in this file is a measurement.
   =========================================================================== */

/* ---------------------------------------------------------------------------
   S01-1 — One Frame, Many Doors
   Principle: "Fixed core, local edge."

   The whole case is the relationship between one repeatable thing and many
   different ones, which is exactly what the owner asked the drawing to
   show. So the core is a cage — the kit's mark for fixed infrastructure —
   identical in all three arrangements, and the edge around it is a
   different set of movable modules in each. Three doors, one frame.
   ------------------------------------------------------------------------ */

const S01_1_CORE: Element[] = [
  {
    node: "N1",
    name: "Threshold — the sourced partnership line",
    at: [1.8, 5.6],
    size: [0.28, 2.8],
    form: "panel",
    h: 2.2,
    parts: 1,
    does: "Read the one sourced line about the partnership on the way in.",
  },
  {
    node: "N2",
    name: "The fixed core — identical in every city",
    at: [4.6, 3.2],
    size: [3.6, 3.6],
    form: "cage",
    h: 2.6,
    accent: true,
    does: "Meet three people stories — race staff, F1 ACADEMY, fans — in the frame that travels.",
  },
  {
    name: "Three story panels inside the frame",
    at: [5.0, 3.6],
    size: [2.8, 0.26],
    form: "panel",
    h: 1.9,
    parts: 3,
    accent: true,
  },
  {
    name: "Reading bench at the core",
    at: [5.2, 5.4],
    size: [2.4, 0.8],
    form: "block",
    h: 0.46,
    accent: true,
  },
  {
    node: "N4",
    name: "Product plug-in — only if Nike approves a technical point",
    at: [8.6, 4.4],
    size: [1.3, 1.5],
    form: "block",
    tone: "ghost",
    h: 1.0,
    does: "Not open unless Nike approves a technical point; none is documented in the reviewed sources.",
  },
  {
    node: "N5",
    name: "Store floor — unchanged",
    at: [11.2, 1.2],
    size: [2.6, 7.6],
    form: "plate",
    tone: "ghost",
    does: "Carry on into the store, which the installation does not take over.",
  },
];

/** The local edge, as a set of movable modules wrapping the core. Each
 *  arrangement passes its own, which is the point of the case. */
function s01_1_edge(spec: { at: readonly [number, number]; size: readonly [number, number]; parts: number }[]): Element[] {
  return spec.map((s, i) => ({
    node: "N3",
    name: i === 0 ? "Local edge — a different programme in every city" : "",
    at: s.at,
    size: s.size,
    form: "cluster" as const,
    parts: s.parts,
    h: 0.8,
    does: "Join whatever the local programme is this week — it changes in every city.",
  }));
}

const S01_1_EDGE_A = s01_1_edge([
  { at: [3.0, 1.4], size: [6.8, 1.4], parts: 4 },
  { at: [3.0, 7.2], size: [6.8, 1.4], parts: 4 },
]);

const S01_1_EDGE_B = s01_1_edge([
  { at: [2.9, 2.6], size: [1.3, 4.8], parts: 3 },
  { at: [3.4, 7.4], size: [5.2, 1.3], parts: 3 },
]);

const S01_1_EDGE_C = s01_1_edge([
  { at: [3.0, 1.5], size: [5.4, 1.2], parts: 3 },
  { at: [8.8, 2.0], size: [1.2, 5.0], parts: 3 },
  { at: [3.2, 7.4], size: [3.0, 1.2], parts: 2 },
]);

export const S01_1_SCENE: Scene = {
  caseId: "s01-1",
  stem: "S01-1",
  principle:
    "A compact, identical story core travels the calendar; a local edge wraps it and changes per city; a portion of the floor, not a takeover.",
  rooms: [
    {
      name: "An existing Nike store",
      note: "Which cities and which stores are client inputs. Extent indicative.",
      at: [0.6, 0.6],
      size: [13.6, 8.8],
      entry: [0.6, 6.6],
    },
  ],
  elements: [...S01_1_CORE, ...S01_1_EDGE_A],
  routes: [
    {
      label: "One door",
      points: [
        [0.6, 6.6],
        [2.5, 6.6],
        [3.6, 5.2],
        [5.0, 5.0],
        [6.4, 4.2],
        [8.0, 3.0],
        [9.6, 3.4],
        [10.4, 5.0],
        [12.4, 5.0],
      ],
    },
    {
      dashed: true,
      points: [
        [8.0, 4.4],
        [9.0, 5.0],
      ],
    },
  ],
  people: [
    [6.6, 5.6],
    [4.2, 2.1],
    [9.3, 7.9],
  ],
  extent: [0, 0, 15, 10.4],
  note: "The core is drawn as an open frame because it is the one fixed thing; everything around it is movable, and which programme it holds is decided city by city.",
  arrangements: [
    {
      label: "Door 1",
      note: "The edge runs in front of and behind the core.",
      elements: [...S01_1_CORE, ...S01_1_EDGE_A],
    },
    {
      label: "Door 2",
      note: "A narrower floor: the edge turns the corner.",
      elements: [...S01_1_CORE, ...S01_1_EDGE_B],
    },
    {
      label: "Door 3",
      note: "Three sides, the deepest programme of the three.",
      elements: [...S01_1_CORE, ...S01_1_EDGE_C],
    },
  ],
};

/* ---------------------------------------------------------------------------
   S01-2 — Engineered for the Human
   Principle: "Human before product."

   The spec is nested bands from the entrance inward: people and needs,
   then hands-on, then retail at the exit side. So the bands are the
   geometry — the Decision Table sits at the centre of the inner band and
   the retail plate is at the far side, where the sequence ends.
   ------------------------------------------------------------------------ */

export const S01_2_SCENE: Scene = {
  caseId: "s01-2",
  stem: "S01-2",
  principle:
    "Visitors meet people and needs before any merchandise; hands-on discovery next; the sales floor comes last.",
  rooms: [
    {
      name: "The existing Nike store, Las Vegas",
      note: "Store plan unknown. Extent indicative; sizes are planning assumptions.",
      at: [0.6, 0.6],
      size: [13.0, 9.4],
      entry: [0.6, 7.2],
    },
  ],
  elements: [
    {
      node: "01",
      name: "Question — one need, at the door",
      at: [1.9, 6.0],
      size: [0.26, 2.6],
      form: "panel",
      h: 2.2,
      parts: 1,
      does: "Read one question about a need, before anything is for sale.",
    },
    {
      node: "02",
      name: "People — the outer band",
      at: [3.4, 1.6],
      size: [0.26, 3.0],
      form: "panel",
      h: 2.1,
      parts: 3,
      does: "Meet the people the product is for, and the needs they described.",
    },
    {
      node: "02",
      name: "",
      at: [3.8, 5.6],
      size: [0.26, 3.0],
      form: "panel",
      h: 2.1,
      parts: 3,
    },
    {
      node: "03",
      name: "Decision Table — hands-on, the inner band",
      at: [6.2, 4.0],
      size: [3.0, 1.5],
      form: "block",
      h: 0.92,
      accent: true,
      does: "Pick up a sample, match it to the need, and read the design decision behind it.",
    },
    {
      name: "Samples, laid out in order",
      at: [6.6, 4.3],
      size: [2.2, 0.85],
      form: "cluster",
      parts: 4,
      h: 0.22,
      z: 0.92,
      accent: true,
    },
    {
      node: "04",
      name: "Session — optional guided fitting",
      at: [6.4, 7.0],
      size: [2.6, 1.8],
      form: "cluster",
      parts: 4,
      tone: "ghost",
      h: 0.45,
      does: "Opt in to a ten-minute guided fitting brief, or carry on.",
    },
    {
      node: "05",
      name: "Exit check — one opt-in question",
      at: [10.4, 6.4],
      size: [0.9, 0.9],
      form: "block",
      h: 1.15,
      does: "Answer one opt-in question on the way out, or do not.",
    },
    {
      node: "06",
      name: "Retail — last, not first",
      at: [10.4, 1.2],
      size: [2.6, 4.2],
      form: "plate",
      tone: "ghost",
      does: "Retail as normal, at the end of the sequence rather than the start.",
    },
  ],
  routes: [
    {
      label: "Entrance inward",
      points: [
        [0.6, 7.2],
        [2.6, 7.0],
        [4.4, 5.6],
        [6.0, 5.2],
        [7.6, 4.6],
        [9.8, 5.0],
        [10.9, 6.2],
        [11.6, 5.6],
      ],
    },
    {
      dashed: true,
      points: [
        [7.6, 5.6],
        [7.6, 6.9],
      ],
    },
  ],
  people: [
    [8.0, 5.3],
    [5.0, 2.6],
    [11.0, 7.6],
  ],
  extent: [0, 0, 14.4, 10.8],
  note: "Nested bands, not rooms: nothing here is a partition. All sizes, adjacencies and dwell times are planning assumptions, as the approved record states.",
};

/* ---------------------------------------------------------------------------
   S01-3 — The Fan Commons
   Principle: "Open edge, shared centre."

   The spec is a large open circle with gaps facing the street and
   satellites on the rim. The commons is therefore the biggest element and
   the thing the concept turns on, the threshold is two panels and a gap
   rather than a door, and retail sits outside the boundary because the
   approved adjacency puts it there.
   ------------------------------------------------------------------------ */

export const S01_3_SCENE: Scene = {
  caseId: "s01-3",
  stem: "S01-3",
  principle:
    "Porous threshold, a central commons, activity bays at the perimeter; temporary; retail, if any, outside.",
  rooms: [
    {
      name: "A venue the client identifies",
      note: "None assumed. Temporary, race weekend. Extent indicative.",
      at: [2.0, 0.6],
      size: [13.4, 11.2],
      entry: [2.0, 5.4],
    },
  ],
  elements: [
    {
      node: "N1",
      name: "Street",
      at: [0.0, 2.6],
      size: [1.5, 7.0],
      form: "plate",
      tone: "ghost",
      does: "Pass the open edge on the street and see straight in.",
    },
    {
      node: "N2",
      name: "Open threshold — a gap, not a door",
      at: [1.9, 2.8],
      size: [0.26, 2.0],
      form: "panel",
      h: 2.3,
      parts: 2,
      does: "Drop in from the street; nothing asks you to commit at the edge.",
    },
    {
      node: "N2",
      name: "",
      at: [1.9, 6.2],
      size: [0.26, 2.0],
      form: "panel",
      h: 2.3,
      parts: 2,
    },
    {
      node: "N3",
      name: "The commons — the shared centre",
      at: [5.0, 3.4],
      size: [5.4, 5.0],
      form: "plate",
      accent: true,
      does: "Settle in the shared centre; come back to it between sessions.",
    },
    {
      name: "Seating in the commons",
      at: [5.9, 4.4],
      size: [3.6, 3.0],
      form: "cluster",
      parts: 9,
      h: 0.42,
      accent: true,
    },
    {
      node: "N4",
      name: "Move bay",
      at: [5.4, 9.0],
      size: [4.4, 2.0],
      form: "plate",
      does: "Join a movement session on the rim, then return to the commons.",
    },
    {
      name: "Move bay platform",
      at: [6.4, 9.3],
      size: [2.4, 1.3],
      form: "block",
      h: 0.3,
    },
    {
      node: "N5",
      name: "Exchange bay",
      at: [11.6, 4.0],
      size: [1.6, 3.2],
      form: "block",
      h: 0.88,
      does: "Join a fan conversation at the exchange bay on the rim.",
    },
    {
      node: "N6",
      name: "Screen — only if screening rights are confirmed",
      at: [6.2, 1.5],
      size: [3.6, 0.26],
      form: "panel",
      h: 2.6,
      tone: "ghost",
      parts: 1,
      does: "Watch, only if screening rights are confirmed. Nothing is assumed.",
    },
    {
      node: "N7",
      name: "Retail, if any — outside the commons boundary",
      at: [12.6, 8.8],
      size: [2.2, 2.4],
      form: "plate",
      tone: "ghost",
      does: "Retail, if there is any, sits outside the commons boundary.",
    },
  ],
  routes: [
    {
      label: "Drop in, gather, take part, return",
      points: [
        [0.8, 5.4],
        [2.8, 5.4],
        [4.8, 5.6],
        [6.6, 6.2],
        [7.8, 8.2],
        [7.6, 9.8],
        [7.8, 7.4],
        [10.2, 6.0],
        [11.4, 5.6],
      ],
    },
  ],
  people: [
    [7.4, 6.6],
    [4.4, 4.0],
    [7.2, 10.0],
    [11.0, 5.4],
  ],
  extent: [0, 0, 15.8, 12.4],
  note: "A circle in the spec, drawn as an open field: nothing here is a wall. Las Vegas is the chosen demonstration market for this hypothetical case, not a client fact.",
};

/* ---------------------------------------------------------------------------
   S01-4 — Season One
   Principle: "A home base, not a showroom."

   The spec asks for two panels — the room in round, and the room between
   rounds with the modules packed and the archive kept. That is what the
   arrangements are, and the archive is the accented element because it is
   the one thing that stays in both.
   ------------------------------------------------------------------------ */

const S01_4_FIXED: Element[] = [
  {
    node: ["W", "L"],
    name: "Welcome — one door",
    at: [1.4, 5.0],
    size: [1.0, 1.0],
    form: "block",
    h: 1.1,
    does: "Arrive at a familiar room through one door, and leave the same way.",
  },
  {
    node: "AR",
    name: "Season archive — beside the entry, kept between rounds",
    at: [1.3, 1.4],
    size: [0.26, 3.0],
    form: "panel",
    h: 2.0,
    parts: 5,
    accent: true,
    does: "Add a note to the season archive, and read what earlier rounds left.",
  },
  {
    name: "Storage — the modules pack into it",
    at: [9.2, 6.2],
    size: [1.3, 1.9],
    form: "block",
    h: 1.2,
  },
];

const S01_4_ROUND: Element[] = [
  ...S01_4_FIXED,
  {
    node: ["G", "F"],
    name: "Social table — the centre of the round",
    at: [4.2, 3.6],
    size: [3.2, 1.5],
    form: "block",
    h: 0.75,
    does: "Gather at the social table; at the end of the season the finale happens here.",
  },
  {
    name: "Seating around the table",
    at: [4.0, 2.9],
    size: [3.6, 3.0],
    form: "cluster",
    parts: 6,
    h: 0.44,
  },
  {
    node: "RK",
    name: "Role and kit — the round's theme, faced by the table",
    at: [4.2, 1.5],
    size: [3.6, 0.26],
    form: "panel",
    h: 2.1,
    parts: 4,
    does: "Explore the round's role and the kit that goes with it.",
  },
  {
    node: "SC",
    name: "Screen — only with confirmed rights",
    at: [8.6, 1.6],
    size: [0.26, 2.2],
    form: "panel",
    h: 2.2,
    tone: "ghost",
    parts: 1,
    does: "Watch together, only where screening rights are confirmed.",
  },
  {
    node: "MV",
    name: "Move mat — opt-in, far side, separable",
    at: [4.0, 6.8],
    size: [3.2, 2.0],
    form: "plate",
    tone: "ghost",
    does: "Optionally join a short movement session with a qualified coach.",
  },
];

const S01_4_PACKED: Element[] = [
  ...S01_4_FIXED,
  {
    name: "Modules packed away",
    at: [9.3, 6.4],
    size: [1.1, 1.5],
    form: "cluster",
    parts: 4,
    h: 0.5,
    z: 0.0,
  },
  {
    name: "The room, as the client uses it between rounds",
    at: [3.6, 2.2],
    size: [5.0, 5.4],
    form: "plate",
    tone: "ghost",
  },
];

export const S01_4_SCENE: Scene = {
  caseId: "s01-4",
  stem: "S01-4",
  principle:
    "One familiar existing room each round; modular social table, role-and-kit wall, season archive and optional movement mat; packed away between rounds; retail outside the room.",
  rooms: [
    {
      name: "An existing room — a store community space or a partner room",
      note: "The client selects it. Extent indicative; retail stays outside.",
      at: [0.6, 0.6],
      size: [10.6, 8.6],
      entry: [0.6, 5.5],
    },
  ],
  elements: S01_4_ROUND,
  routes: [
    {
      label: "One round",
      points: [
        [0.6, 5.5],
        [2.2, 5.4],
        [2.0, 3.0],
        [4.4, 2.6],
        [5.8, 3.3],
        [5.8, 5.4],
        [2.6, 5.9],
      ],
    },
    {
      dashed: true,
      points: [
        [5.6, 5.4],
        [5.6, 6.9],
      ],
    },
  ],
  people: [
    [6.2, 4.0],
    [3.5, 4.6],
    [8.2, 2.9],
  ],
  extent: [0, 0, 12.0, 10.0],
  note: "The same room every round, which is the point: a home base is familiar because it does not move. Speakers, market, staffing and group size are client inputs.",
  arrangements: [
    {
      label: "In round",
      note: "Table, role-and-kit wall, archive and the optional mat.",
      elements: S01_4_ROUND,
    },
    {
      label: "Between rounds",
      note: "The modules pack into storage. The archive stays, which is what makes the next round a return.",
      elements: S01_4_PACKED,
      routes: [],
      people: [[7.0, 4.2]],
    },
  ],
};

/* ---------------------------------------------------------------------------
   S01-5 — Home Straight Austin
   Principle: "Distributed nodes, one gathering."

   THIS ONE IS DRAWN AS SEVERAL ROOMS ON PURPOSE. The owner's brief says
   not to force a distributed experience into a single fictional venue, and
   the Atlas already treats `distributed` as a form rather than a gap. So
   there are four small partner rooms, one finale venue and one circuit
   that nothing connects to — because the approved record states explicitly
   that no circuit access is assumed.

   The partner element comes first at every threshold, which is the
   approved adjacency relation stated as geometry: partner welcome, then
   Nike.
   ------------------------------------------------------------------------ */

function austinNode(
  id: string,
  label: string,
  y: number,
  does: string,
  withLabel: boolean,
): Element[] {
  return [
    {
      node: id,
      name: withLabel ? "Partner welcome first, Nike second" : "",
      at: [0.9, y + 0.5],
      size: [0.24, 1.5],
      form: "panel",
      h: 1.5,
      parts: 2,
      does,
    },
    {
      node: id,
      name: withLabel ? `Session kit — ${label}` : "",
      at: [1.9, y + 0.6],
      size: [1.5, 1.3],
      form: "cluster",
      parts: 4,
      h: 0.5,
    },
  ];
}

export const S01_5_SCENE: Scene = {
  caseId: "s01-5",
  stem: "S01-5",
  principle:
    "Small local nodes in existing spaces feed one temporary city gathering; local partners visible first at every threshold.",
  rooms: [
    { name: "Week 1 node", note: "Venue unknown", at: [0.4, 0.4], size: [3.6, 2.6], entry: [0.4, 1.7] },
    { name: "Week 2 node", at: [0.4, 4.4], size: [3.6, 2.6], entry: [0.4, 5.7] },
    { name: "Week 3 node", at: [0.4, 8.4], size: [3.6, 2.6], entry: [0.4, 9.7] },
    { name: "Week 4 node", at: [0.4, 12.4], size: [3.6, 2.6], entry: [0.4, 13.7] },
    {
      name: "The finale venue",
      note: "To be identified. Away from the circuit.",
      at: [8.0, 4.4],
      size: [8.0, 6.8],
      entry: [8.0, 7.8],
    },
    {
      name: "The circuit",
      note: "Context only. Nothing connects to it.",
      at: [17.6, 0.4],
      size: [4.2, 3.0],
    },
  ],
  elements: [
    ...austinNode("W1", "week 1", 0.4, "Join a session near home in week 1; the partner is visible first.", true),
    ...austinNode("W2", "week 2", 4.4, "Return in week 2, in the same neighbourhood.", false),
    ...austinNode("W3", "week 3", 8.4, "Return in week 3.", false),
    ...austinNode("W4", "week 4", 12.4, "Return in week 4, the last round before the finale.", false),
    {
      node: "F",
      name: "The finale — one city gathering",
      at: [10.2, 6.2],
      size: [4.4, 3.0],
      form: "plate",
      accent: true,
      does: "Meet the other neighbourhoods at one temporary city gathering.",
    },
    {
      name: "Gathering furniture at the finale",
      at: [11.0, 6.0],
      size: [3.0, 2.0],
      form: "cluster",
      parts: 6,
      h: 0.45,
      accent: true,
    },
    {
      name: "The four neighbourhoods, shown together",
      at: [9.2, 4.0],
      size: [6.2, 0.26],
      form: "panel",
      h: 2.0,
      parts: 4,
    },
    {
      node: "S",
      name: "A Nike store community space — only if the client confirms a current store",
      at: [5.2, 12.8],
      size: [2.0, 1.8],
      form: "block",
      tone: "ghost",
      h: 1.0,
      does: "Only if the client confirms a current Nike Austin store; none is confirmed in the reviewed sources.",
    },
    {
      node: "X",
      name: "No access assumed",
      at: [18.4, 1.0],
      size: [2.6, 1.8],
      form: "plate",
      tone: "ghost",
      does: "Nothing in the proposal touches the circuit. No access, marks or venue are assumed.",
    },
  ],
  routes: [
    { label: "Four weeks, one gathering", points: [[4.2, 1.7], [7.0, 4.0], [8.0, 6.8]] },
    { points: [[4.2, 5.7], [7.0, 6.2], [8.0, 7.3]] },
    { points: [[4.2, 9.7], [7.0, 8.8], [8.0, 7.9]] },
    { points: [[4.2, 13.7], [7.0, 11.0], [8.0, 8.5]] },
    { dashed: true, points: [[4.2, 13.7], [5.4, 13.7]] },
  ],
  people: [
    [2.6, 2.2],
    [2.6, 6.2],
    [12.4, 7.8],
    [13.8, 6.0],
    [10.0, 9.4],
  ],
  extent: [0, 0, 22.4, 15.6],
  note: "Six separate extents, not one venue: the case is distributed and drawing it as a single room would invent a place the research does not claim. Community partners, venues and permits are unknown.",
};
