import type { Element, Scene } from "@/design/scene";

/* ===========================================================================
   Model 02 — three brands, one race week, three rooms.

   The model's whole argument is that one question and one objective
   produce three different spaces because the brands differ. A drawing can
   only carry that if the three are drawn the same way, so all three scenes
   below use the same projection, the same tones and the same figure
   height, and differ only where the approved strategies differ.

   The owner's brief is explicit about what that must not become: "Do not
   reduce brand differences to different colours or logos." So none of the
   three carries a colour of its own. What differs is the geometry — a
   sequence of conditions, an ordered wall, a curve of displays — because
   that is what the three approved spatial principles actually say.
   =========================================================================== */

/* ---------------------------------------------------------------------------
   S02-1 — Nike ACG · the Conditions Room
   Principle: thresholds of condition — street, wet, rough, dry gathering;
   wet and dry kept apart.

   The spec asks for three zones separated by two thresholds marked as
   lines, the dry Base Camp drawn as the largest shape, and a floor-
   protection note on the wet one. All three are below, and the wet zone
   carries its containment in the drawing rather than in a caption: the
   bund is a plate with the water column standing inside it.
   ------------------------------------------------------------------------ */

export const S02_1_SCENE: Scene = {
  caseId: "s02-1",
  stem: "M02-ACG",
  principle:
    "Thresholds of condition: street, wet, rough, dry gathering, built from modular, movable pieces; wet and dry kept apart.",
  rooms: [
    {
      name: "A private venue in Chamonix town",
      note: "Venue unknown; temporary, private, non-event-branded. Extent indicative.",
      at: [1.8, 0.6],
      size: [14.4, 8.4],
      entry: [1.8, 5.0],
    },
  ],
  elements: [
    {
      node: "N01",
      name: "Street front — what does water do to a shoe?",
      at: [0.0, 3.0],
      size: [1.6, 4.2],
      form: "plate",
      tone: "ghost",
      does: "Read one question from the street: what does water do to a shoe?",
    },
    /* A THRESHOLD IS A GATE, NOT A WALL. The approved spec says the two
       thresholds are "marked as lines", and the node says what changes at
       one: light, sound and floor. Drawn as a 2.4-unit panel it became a
       black wall across the room — a building element in a set of
       drawings whose whole discipline is that there are none. So it is a
       floor line between two slim posts, which is what a visitor actually
       walks through. */
    {
      node: "N02",
      name: "Threshold — light, sound and floor change",
      at: [2.6, 2.4],
      size: [0.3, 5.0],
      form: "plate",
      tone: "base",
      does: "Cross a threshold where the light, the sound and the floor all change.",
    },
    { name: "", at: [2.62, 2.45], size: [0.16, 0.16], form: "block", tone: "base", h: 2.1 },
    { name: "", at: [2.62, 7.2], size: [0.16, 0.16], form: "block", tone: "base", h: 2.1 },
    {
      node: "N03",
      name: "Contained wet zone — bunded, drained, kept apart from the dry side",
      at: [3.4, 2.2],
      size: [3.2, 4.6],
      form: "plate",
      does: "Run water through an upper and watch where it goes.",
    },
    {
      name: "Water column",
      at: [4.3, 3.6],
      size: [1.2, 1.2],
      form: "block",
      h: 1.65,
      accent: true,
      does: "Run water through an upper and watch where it goes.",
    },
    {
      name: "Second threshold — wet to dry",
      at: [7.0, 2.4],
      size: [0.3, 5.0],
      form: "plate",
      tone: "base",
    },
    { name: "", at: [7.02, 2.45], size: [0.16, 0.16], form: "block", tone: "base", h: 2.1 },
    { name: "", at: [7.02, 7.2], size: [0.16, 0.16], form: "block", tone: "base", h: 2.1 },
    {
      node: "N04",
      name: "Rough — handle outsole grip surfaces",
      at: [7.6, 2.6],
      size: [2.6, 3.8],
      form: "plate",
      does: "Handle the outsole grip surfaces and read ACG's stated design response.",
    },
    {
      name: "Grip bench",
      at: [8.1, 3.4],
      size: [1.7, 0.9],
      form: "block",
      h: 0.95,
    },
    {
      node: "N05",
      name: "Base Camp — dry, the largest shape",
      at: [10.9, 1.4],
      size: [4.6, 6.2],
      form: "plate",
      does: "Gather, talk, add a condition note, and optionally take a fitting.",
    },
    {
      name: "Base Camp table",
      at: [11.8, 3.0],
      size: [2.8, 1.4],
      form: "block",
      h: 0.76,
    },
    {
      name: "Gathering seats",
      at: [11.6, 4.8],
      size: [3.2, 2.0],
      form: "cluster",
      parts: 6,
      h: 0.44,
    },
    {
      name: "Optional fitting, at Base Camp",
      at: [14.2, 1.8],
      size: [1.2, 1.0],
      form: "block",
      tone: "ghost",
      h: 0.5,
    },
    {
      node: "N06",
      name: "Back to the street — where the shoe is sold",
      at: [15.6, 3.6],
      size: [0.9, 1.6],
      form: "block",
      h: 1.1,
      does: "Leave by the street side, where the shoe is sold.",
    },
  ],
  routes: [
    {
      label: "Street · wet · rough · dry",
      points: [
        [0.8, 5.0],
        [2.6, 5.0],
        [4.0, 4.6],
        [5.2, 4.2],
        [7.0, 4.4],
        [8.4, 4.0],
        [10.9, 4.2],
        [12.6, 4.4],
        [15.6, 4.4],
      ],
    },
    {
      dashed: true,
      points: [
        [13.4, 3.4],
        [14.6, 2.4],
      ],
    },
  ],
  people: [
    [5.9, 4.0],
    [9.5, 4.3],
    [13.1, 5.6],
    [12.0, 2.4],
  ],
  extent: [0, 0, 17.2, 9.6],
  note: "Any wet or rough interaction is controlled and subject to safety review; the containment is drawn, not assumed. The ACG plate-description conflict is retained and unresolved.",
};

/* ---------------------------------------------------------------------------
   S02-2 — Arc'teryx · the Decision Room
   Principle: an index of decisions — a calm, ordered corner; reading runs
   down a wall-mounted reading wall and ends at a conversation table that
   opens onto the store floor.

   THE DESCENT IS A WALL, NOT A BUILDING. The approved record says so in
   its own words, and the drawing has to say it too: the reading wall is a
   single standing panel with three ruled bands, 2.4 units tall, with
   people beside it. That is the one misreading this case can produce, and
   the geometry is the place to prevent it.
   ------------------------------------------------------------------------ */

export const S02_2_SCENE: Scene = {
  caseId: "s02-2",
  stem: "M02-ARCTERYX",
  principle:
    "An index of decisions: a calm, ordered corner; reading runs down a wall-mounted reading wall and ends at a conversation table that opens onto the store floor.",
  rooms: [
    {
      name: "An existing Arc'teryx store — the corner only",
      note: "Store layout unknown. Furniture, wall-mounted display and graphics only; no building works.",
      at: [0.6, 0.6],
      size: [12.2, 8.8],
      entry: [0.6, 6.4],
    },
  ],
  elements: [
    {
      node: "N01",
      name: "Doorway graphic — one question about rough ground",
      at: [1.8, 5.2],
      size: [0.24, 2.4],
      form: "panel",
      h: 2.2,
      parts: 1,
      does: "Meet one question about rough ground on the way in.",
    },
    {
      node: "N02",
      name: "Question rail — choose a terrain card",
      at: [3.2, 2.0],
      size: [0.24, 3.2],
      form: "panel",
      h: 1.35,
      parts: 3,
      does: "Choose a terrain card — the question you want answered.",
    },
    {
      node: "N03",
      name: "Reading wall — three layers, wall-mounted, not building floors",
      at: [4.6, 1.2],
      size: [4.8, 0.24],
      form: "panel",
      h: 2.4,
      parts: 2,
      accent: true,
      does: "Follow your card down three layers and read the brand's stated answer.",
    },
    {
      name: "Material samples at the foot of the wall",
      at: [5.0, 1.6],
      size: [4.0, 0.6],
      form: "cluster",
      parts: 4,
      h: 0.32,
      accent: true,
    },
    {
      node: "N04",
      name: "Mud tray — spaced and close lugs, side by side",
      at: [10.0, 1.6],
      size: [1.5, 1.2],
      form: "block",
      h: 0.86,
      does: "Compare spaced and close lugs in the mud tray.",
    },
    {
      node: "N05",
      name: "Conversation table — opens onto the store floor",
      at: [5.4, 4.4],
      size: [3.0, 1.4],
      form: "block",
      h: 0.74,
      does: "Talk it through with staff, clinic-style, at the table.",
    },
    {
      name: "Seating at the table",
      at: [5.2, 3.7],
      size: [3.4, 2.8],
      form: "cluster",
      parts: 6,
      h: 0.42,
    },
    {
      node: "N06",
      name: "Store floor — range on sale as normal",
      at: [1.4, 7.0],
      size: [10.6, 2.0],
      form: "plate",
      tone: "ghost",
      does: "Return to the store floor, where the range is on sale as normal.",
    },
    {
      name: "Optional fitting, near the store floor",
      at: [10.4, 6.6],
      size: [1.4, 1.2],
      form: "block",
      tone: "ghost",
      h: 0.6,
    },
  ],
  routes: [
    {
      label: "Choose · read · compare · ask",
      points: [
        [0.6, 6.4],
        [2.4, 6.2],
        [3.4, 4.0],
        [4.8, 2.6],
        [7.0, 2.4],
        [9.4, 2.4],
        [10.6, 3.2],
        [8.2, 4.4],
        [6.6, 6.0],
        [6.6, 7.6],
      ],
    },
    {
      dashed: true,
      points: [
        [9.0, 7.6],
        [10.8, 7.2],
      ],
    },
  ],
  people: [
    [6.4, 2.6],
    [8.6, 2.5],
    [7.1, 5.4],
    [4.3, 3.4],
  ],
  extent: [0, 0, 13.6, 10.0],
  note: "A corner of a store that already exists, drawn ghost around the intervention. The original feasibility-led Arc'teryx recommendation stays on the record; HOKA is the owner's current priority for spatial exploration.",
};

/* ---------------------------------------------------------------------------
   S02-3 — HOKA · the Cutaway Lab
   Principle: a route through a section, made of furniture — displays at
   hand height along one gentle curve, ending in low gathering platforms.

   THE SELECTED DIRECTION IS DRAWN AS THE PROPOSAL. The owner's decision of
   30 November 2026 is that the Exploded Display and the Motion Loop lead
   together and the Terrain Modules support them; so the curve is the
   accented element, the displays sit on it in the approved order, and the
   modules are a gathering group set slightly off the route — which is what
   the approved spec says and where the decision puts them.

   Two arrangements, both hypothetical, because the 2027 footprint is
   unpublished and the approved conditions say so in those words.
   ------------------------------------------------------------------------ */

function hokaRoute(tight: boolean): readonly (readonly [number, number])[] {
  return tight
    ? [
        [1.6, 6.6],
        [3.2, 6.2],
        [4.8, 5.2],
        [6.4, 4.4],
        [8.0, 4.2],
        [9.4, 4.8],
      ]
    : [
        [1.8, 7.6],
        [3.6, 7.0],
        [5.6, 5.6],
        [7.8, 4.4],
        [10.0, 3.8],
        [12.0, 4.4],
        [13.4, 5.4],
      ];
}

function hokaElements(tight: boolean): Element[] {
  const s = tight ? 0.62 : 1;
  const ox = tight ? 0.2 : 0;
  const at = (x: number, y: number): readonly [number, number] => [ox + x * s, 0.8 + (y - 0.8) * s];

  return [
    {
      node: "N01",
      name: "Arrival object — the closed shoe",
      at: at(1.4, 7.0),
      size: [0.9, 0.9],
      form: "block",
      h: 1.25,
      does: "Meet the closed shoe and one question: what is inside a race shoe?",
    },
    {
      name: "Motion Loop — one gentle curve, one direction",
      at: at(1.6, 3.4),
      size: [12.0, 4.8],
      form: "ribbon",
      path: hokaRoute(tight),
      width: tight ? 1.0 : 1.3,
      accent: true,
    },
    {
      node: "N02",
      name: "Ground display — outsole samples on their own tray",
      at: at(3.4, 5.4),
      size: [2.2, 0.9],
      form: "block",
      h: 0.95,
      does: "Handle the outsole samples, first on the curve.",
    },
    {
      name: "Exploded parts, spaced along the top",
      at: at(3.6, 5.6),
      size: [1.8, 0.5],
      form: "cluster",
      parts: 4,
      h: 0.2,
      z: 0.95,
    },
    {
      node: "N03",
      name: "Midsole display — foam, plates and rocker in order",
      at: at(6.6, 3.0),
      size: [2.6, 0.9],
      form: "block",
      h: 0.95,
      accent: true,
      does: "Trace the rocker curve and read HOKA's stated function beside each named part.",
    },
    {
      name: "Exploded midsole parts",
      at: at(6.8, 3.2),
      size: [2.2, 0.5],
      form: "cluster",
      parts: 5,
      h: 0.22,
      z: 0.95,
      accent: true,
    },
    {
      name: "Detail bench and host station",
      at: at(6.8, 4.4),
      size: [2.0, 0.8],
      form: "block",
      h: 0.72,
    },
    {
      node: "N04",
      name: "Fit display — collar and upper, last on the curve",
      at: at(9.8, 2.4),
      size: [2.2, 0.9],
      form: "block",
      h: 0.95,
      does: "Handle the collar and the upper at the last display.",
    },
    {
      node: "N05",
      name: "Terrain Modules — gathering, just off the route",
      at: at(12.2, 4.6),
      size: [2.6, 2.8],
      form: "cluster",
      parts: 4,
      h: 0.42,
      does: "Sit and talk with a host at the end of the line; optional match beat; exit check.",
    },
    {
      name: "Bench at the gathering",
      at: at(12.4, 7.8),
      size: [2.2, 0.6],
      form: "block",
      h: 0.44,
    },
    {
      name: "Optional try-on seating — only if HOKA offers loans in 2027",
      at: at(14.9, 2.6),
      size: [1.4, 1.4],
      form: "cluster",
      parts: 2,
      tone: "ghost",
      h: 0.44,
    },
    {
      node: "N06",
      name: "Onward — where to find the shoe",
      at: at(15.0, 5.6),
      size: [0.9, 1.4],
      form: "block",
      h: 1.1,
      does: "Leave knowing where to find the shoe.",
    },
  ];
}

const HOKA_EXPANDED = hokaElements(false);
const HOKA_COMPACT = hokaElements(true);

export const S02_3_SCENE: Scene = {
  caseId: "s02-3",
  stem: "M02-HOKA",
  principle:
    "A route through a section, made of furniture: displays at hand height along one gentle curve, ending in low gathering platforms.",
  rooms: [
    {
      name: "A race-week partner footprint",
      note: "2027 footprint, programme and title-rights scope are unpublished. Extent indicative.",
      at: [0.6, 0.8],
      size: [16.0, 9.0],
      entry: [0.6, 7.6],
    },
  ],
  elements: HOKA_EXPANDED,
  routes: [
    { label: "Ground · midsole · fit · gather", points: hokaRoute(false) },
    {
      dashed: true,
      points: [
        [13.0, 4.0],
        [14.4, 3.2],
      ],
    },
  ],
  people: [
    [4.6, 6.4],
    [8.4, 3.6],
    [10.8, 2.6],
    [13.4, 6.4],
    [12.4, 6.9],
  ],
  extent: [0, 0, 17.6, 10.6],
  note: "No building, pavilion, tall stack or vertical circulation: every piece here is furniture, and the tallest thing in the drawing is shorter than the people beside it.",
  arrangements: [
    {
      label: "Expanded arrangement",
      note: "The curve opens out; the displays sit further apart and the gathering has its own ground.",
      elements: HOKA_EXPANDED,
      routes: [{ points: hokaRoute(false) }],
    },
    {
      label: "Compact arrangement",
      note: "The same six steps in a tighter footprint. Both arrangements are hypothetical — the 2027 footprint is unpublished.",
      elements: HOKA_COMPACT,
      routes: [{ points: hokaRoute(true) }],
      people: [
        [3.6, 6.0],
        [6.0, 4.4],
        [8.6, 4.6],
      ],
    },
  ],
};
