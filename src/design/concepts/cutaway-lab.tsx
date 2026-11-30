import {
  Crowd,
  Edge,
  Field,
  Figure,
  Note,
  Panel,
  Plate,
  Shape,
  Slab,
} from "@/design/Axon";
import { EyeView, Existing, Line3, Person, Seated, Sheet, Vol } from "@/design/Eye";
import { offsetAt, ribbon, ribbonEdge, ring, sample, type P3 } from "@/design/projection";
import type { SpatialOption } from "@/design/concepts/types";
import { S02_3 } from "@/scenarios/model-02/s02-3";

/* ===========================================================================
   HOKA — the Cutaway Lab, three spatial proposals.

   THE CORRECTION THIS FILE IS THE RESULT OF

   The first version answered the brief with three buildings: a pavilion of
   floating planes, a spiralling walled route, a terraced landform with a
   canopy. They were coherent and they were the wrong size. TLR designs the
   branded experience inside a venue somebody else owns and has already
   built — so what it designs is a display system, a route through it, the
   surfaces a visitor touches and the light on them.

   The three ideas survived the reduction, which is the useful part:

     A  The Exploded Display   the shoe's layers, as a rig of open trays
     B  The Motion Loop        a route through product interactions
     C  Terrain Modules        display furniture that is also seating

   Each is now assembled from a small kit of repeated parts, sits on a
   floor it does not own, and is drawn twice: once as an axonometric, to
   show how it goes together, and once at eye level, to show what a visitor
   standing in the room actually sees. The venue is ghost in both.

   WHAT IS HELD CONSTANT, DELIBERATELY

   The approved S02-3 journey — Arrival, Cutaway bench, Match wall, the
   optional Try-on, Exit check, Onward — is imported from the case and is
   identical in all three. The strategy is approved; the design is not.

   WHAT NONE OF THEM CLAIMS

   No venue, no footprint, no dimension and no event mark. HOKA's 2027
   partner allocation is unpublished. These are conceptual design
   explorations and every drawing says so inside its own frame.

   THE EARLIER STUDIES ARE KEPT, NOT SHOWN FIRST. Each option carries the
   building-scale drawing it was reduced from, in a disclosure, labelled as
   an earlier exploration. The owner asked for them to survive; they are
   history, not the proposal.
   =========================================================================== */

const JOURNEY = S02_3.journey.nodes;

/* ---------------------------------------------------------------------------
   Shared: the venue nobody here owns.
   ------------------------------------------------------------------------ */

function VenueFloor({ w = 7, d = 5.4 }: { w?: number; d?: number }) {
  return <Plate at={[-w / 2, -d / 2, 0]} w={w} depth={d} tone="ghost" />;
}

function VenueColumn({ at }: { at: readonly [number, number] }) {
  return <Slab at={[at[0], at[1], 0]} size={[0.34, 0.34, 3.2]} tone="ghost" />;
}

/* ---------------------------------------------------------------------------
   OPTION A — The Exploded Display
   ------------------------------------------------------------------------ */

/* The trays step sideways as they rise.

   A four-level rig at human scale is only about one chest deep from the
   lowest tray to the highest, and in an axonometric that vertical gap is
   smaller than a tray — stack them square and the drawing is one blob. So
   each tray steps out from the one below rather than sitting over it,
   which separates them in the drawing and, more to the point, in the room:
   four people can stand at four layers without reaching past each other. */
const TRAYS = [
  { at: [-2.4, 0.2, 0.45], tone: "module" as const, label: "Outsole tray" },
  { at: [-1.45, -0.3, 0.85], tone: "module" as const, label: "Midsole tray" },
  { at: [-0.5, -0.8, 1.25], tone: "added" as const, label: "Plate tray" },
  { at: [0.45, -1.3, 1.62], tone: "module" as const, label: "Upper tray" },
];

const TRAY = [1.8, 0.75, 0.05] as const;

const RIG_POSTS = [
  [-2.5, 0.95],
  [-2.5, 0.25],
  [2.25, -0.65],
  [2.25, -1.35],
] as const;

const AXON_A = (
  <>
    <VenueFloor w={8} d={5.8} />
    <VenueColumn at={[3.4, 1.5]} />

    {RIG_POSTS.map(([x, y], i) => (
      <Edge
        key={i}
        points={[
          [x, y, 0],
          [x, y, 1.85],
        ]}
      />
    ))}

    {TRAYS.map((t) => (
      <Slab key={t.label} at={[t.at[0], t.at[1], t.at[2]]} size={TRAY} tone={t.tone} />
    ))}

    {/* Bench alongside, at seat height, facing the rig. */}
    <Slab at={[-2.4, 1.6, 0]} size={[3.2, 0.5, 0.45]} tone="base" />

    {/* The match graphic, free-standing, no wall behind it. */}
    <Panel from={[2.9, -1.5, 0]} to={[2.9, 0.6, 0]} h={2.0} tone="module" lines={4} />

    <Note at={[-2.4, 0.95, 0.5]} to={[-24, 12]} text="Outsole tray" anchor="end" />
    <Note at={[-0.5, -0.8, 1.3]} to={[-18, -30]} text="Plate tray" anchor="end" accent />
    <Note at={[2.25, -1.3, 1.67]} to={[22, -12]} text="Upper tray" />
    <Note at={[2.9, 0.6, 2.0]} to={[20, 10]} text="Match graphic" />

    <Crowd
      points={[
        [-3.1, 1.0, 0],
        [-0.4, 2.4, 0],
        [1.6, 1.9, 0],
      ]}
    />
  </>
);

const EYE_A = (
  <EyeView floor={{ from: 0.4, to: 13, halfWidth: 8 }} view="-270 -150 540 300">
    <Existing kind="wall" x={-6} y={11.5} w={12} h={3.6} />
    <Existing kind="column" x={3.5} y={7.2} />

    <Sheet at={[2.5, 6.4, 0]} w={1.9} h={2.0} tone="module" lines={5} />
    <Person x={3.4} y={5.6} flip />

    {/* The rig, stepping up and across, drawn back to front. */}
    <Vol at={[2.4, 4.9, 0]} size={[0.06, 0.06, 1.85]} tone="base" />
    <Vol at={[0.7, 4.8, 1.62]} size={[1.8, 0.75, 0.05]} tone="module" />
    <Vol at={[-0.5, 4.3, 1.25]} size={[1.8, 0.75, 0.05]} tone="added" label="plate" />
    <Vol at={[-1.7, 3.8, 0.85]} size={[1.8, 0.75, 0.05]} tone="module" />
    <Vol at={[-2.85, 3.3, 0]} size={[0.06, 0.06, 1.85]} tone="base" />
    <Vol at={[-2.9, 3.3, 0.45]} size={[1.8, 0.75, 0.05]} tone="module" />

    <Person x={-3.9} y={3.1} />
    <Seated x={-1.5} y={2.9} />
    <Vol at={[-3.5, 1.9, 0]} size={[3.2, 0.5, 0.45]} tone="base" />
    <Person x={1.6} y={2.3} flip />
  </EyeView>
);

const OPTION_A: SpatialOption = {
  id: "cl-a",
  letter: "A",
  name: "The Exploded Display",
  driver: "Product-driven",
  concept:
    "One freestanding rig of open trays, each tray a layer of the shoe, each at a different height and offset from the one below so nothing hides anything. The lowest is at the height of a seated visitor's hands; the highest is at standing eye level. You can see straight through it, which is why it can stand in the middle of a floor somebody else owns.",
  moves: [
    {
      label: "Separate what is normally bonded",
      body: "A shoe is four materials pressed into one object; you cannot see a midsole because it is glued inside. The rig does what a cutaway does, at the scale of a table: it pulls the layers apart and puts air and light between them.",
    },
    {
      label: "Stagger the trays rather than stacking them",
      body: "Aligned trays make a cabinet with three invisible shelves. Offsetting each one gives every layer its own edge to stand at, and means two people can work at two layers without being in each other's way.",
    },
    {
      label: "Keep it see-through",
      body: "Open frame, no back, no case. An installation inside somebody else's venue has to let the venue carry on existing behind it, and a visitor has to be able to find the rest of the experience over the top of it.",
    },
    {
      label: "Build it from one tray",
      body: "Every tray is the same tray at a different height. Four of them is the full rig; two is the compact version; the frame takes any number up to four without a new part.",
    },
  ],
  axon: AXON_A,
  axonView: "-275 -185 550 330",
  axonReading:
    "Four trays on a light open frame, staggered, with a bench alongside and a free-standing graphic. Nothing is fixed to the venue and nothing reaches the ceiling.",
  eye: EYE_A,
  eyeReading:
    "From the floor: the lowest tray is at a seated visitor's hands, the highest is just below standing eye level, and the venue carries on over the top of it.",
  kit: [
    {
      name: "Tray",
      what: "A shallow open tray with a lipped edge, hung off the frame at any of four heights.",
      role: "Carries one layer of the shoe, laid out as separate handleable parts.",
      count: [2, 4],
    },
    {
      name: "Frame post",
      what: "A slim post with a repeating fixing pattern along its length.",
      role: "Holds the trays and nothing else — no load, no span, no structure.",
      count: [4, 4],
    },
    {
      name: "Bench",
      what: "A plain bench at seat height, facing the rig.",
      role: "Lets a visitor stay at the lowest tray rather than crouch at it.",
      count: [1, 2],
    },
    {
      name: "Graphic fin",
      what: "A free-standing double-sided panel on a weighted foot.",
      role: "Carries the match wall: each part against the function HOKA states for it.",
      count: [1, 3],
    },
  ],
  surfaces: [
    {
      name: "Outsole tray",
      height: "seated",
      what: "Lugs and outsole sections, loose, heavy enough to want two hands.",
    },
    {
      name: "Midsole tray",
      height: "both",
      what: "Foam sections, cut so the two densities are visible on one piece.",
    },
    {
      name: "Plate tray",
      height: "standing",
      what: "The parallel plates, held so they can be flexed and let go.",
    },
    {
      name: "Upper tray",
      height: "standing",
      what: "Upper and collar, opened flat.",
    },
  ],
  access: [
    "Two of the four trays are reachable from a seated position, and the two that are not are duplicated as a loose sample on the lowest tray — nobody has to stand to handle any layer.",
    "The rig is free-standing with clear floor on all four sides, so a visitor can circle it rather than queue at a front.",
    "The graphic fin repeats the match content at seated eye height on its lower half.",
  ],
  organisation: {
    zones: [
      { n: "01", name: "Arrival", at: [10, 80] },
      { n: "02", name: "The rig", at: [42, 50], accent: true },
      { n: "03", name: "Graphic fin", at: [72, 28] },
      { n: "04", name: "Try-on", at: [38, 90], ghost: true },
      { n: "05", name: "Exit check", at: [90, 66] },
      { n: "06", name: "Onward", at: [94, 18] },
    ],
    links: [
      { a: "01", b: "02", kind: "path" },
      { a: "02", b: "03", kind: "path" },
      { a: "03", b: "05", kind: "path" },
      { a: "05", b: "06", kind: "path" },
      { a: "02", b: "04", kind: "path" },
      { a: "04", b: "05", kind: "path" },
      { a: "01", b: "02", kind: "sight" },
    ],
    reading:
      "One object in the middle, everything else around it. The rig is approachable from any side, so arrival is wherever the venue happens to put the door.",
  },
  section: {
    elements: [
      { x: 20, w: 34, base: 0.26, h: 0.04, tone: "module", plane: true, label: "Outsole" },
      { x: 26, w: 34, base: 0.47, h: 0.04, tone: "module", plane: true, label: "Midsole" },
      { x: 18, w: 34, base: 0.68, h: 0.04, tone: "added", plane: true, label: "Plate" },
      { x: 28, w: 34, base: 0.88, h: 0.04, tone: "module", plane: true, label: "Upper" },
      { x: 21, w: 0.8, base: 0, h: 1.15, tone: "base" },
      { x: 58, w: 0.8, base: 0, h: 1.15, tone: "base" },
      { x: 66, w: 16, base: 0, h: 0.26, tone: "base", label: "Bench" },
      { x: 88, w: 1.2, base: 0, h: 1.2, tone: "module", label: "Fin" },
    ],
    people: [12, 46, 78],
    reading:
      "Every tray sits between a seated hand and a standing eye. The tallest thing in the proposal is shorter than the person looking at it.",
  },
  journey: JOURNEY,
  housing: [
    { n: "01", where: "The open floor around the rig — there is no entrance to build." },
    { n: "02", where: "At the rig, one layer per tray, seated or standing." },
    { n: "03", where: "The graphic fin, set a few steps off the rig so reading does not block handling." },
    { n: "04", where: "A loose pair of chairs and a mat beside the bench." },
    { n: "05", where: "At the fin's far face, on the way out." },
    { n: "06", where: "Wherever the venue's own route continues." },
  ],
  adjacency: {
    relations: [
      { a: "02", b: "03", kind: "near", why: "Within sight, a few steps apart: reading and handling should not happen at the same surface." },
      { a: "01", b: "05", kind: "apart", why: "Exit check is at the far face so arrivals do not walk into it." },
      { a: "04", b: "02", kind: "near", why: "Trial sits beside the bench and returns to the sequence." },
    ],
    basis:
      "Design exploration. Sequence relations are derived from the approved S02-3 journey; the three relations above are this option's own proposal and are not approved content.",
  },
  methods: {
    status: "design",
    ids: ["product"],
    note: "Named by the owner in the Phase 2 creative brief: Option A is product-driven. The method is a design method, not an engine input.",
  },
  material: [
    { label: "Trays", body: "Pale, matte, thin-edged, with a soft lip so a part can be put down carelessly and stay put. The tray is a background; the parts are the thing." },
    { label: "Plate tray", body: "The one dark, hard, slightly reflective surface in the rig. It is the layer the product story turns on and the only one the eye should snap to." },
    { label: "Frame", body: "Thin, dark, matte, and deliberately unremarkable — four lines with nothing worth looking at." },
    { label: "Bench", body: "Solid, heavy, unfinished. Something you can drop onto without asking whether you are allowed." },
  ],
  lighting:
    "One downlight per tray, narrow, so each layer is lit and the frame is not. The rig should read as four lit shelves floating in whatever light the venue already has — which is also what stops it competing with the venue's own lighting.",
  atmosphere:
    "Quiet, close, hands-first. Nobody is addressed from a stage; two or three people work around an object the size of a kitchen island.",
  footprints: [
    {
      label: "Compact",
      note: "Two trays — outsole and plate — on the same frame, with the midsole and upper as loose samples on the lower tray. The fin does double duty as the exit check.",
      spec: {
        zones: [
          { n: "01", name: "Arrival", at: [14, 72] },
          { n: "02", name: "The rig", at: [48, 46], accent: true },
          { n: "03", name: "Fin", at: [82, 62] },
          { n: "05", name: "Exit check", at: [90, 26] },
        ],
        links: [
          { a: "01", b: "02", kind: "path" },
          { a: "02", b: "03", kind: "path" },
          { a: "03", b: "05", kind: "path" },
        ],
        reading: "One rig, one fin.",
      },
    },
    {
      label: "Expanded",
      note: "Two rigs side by side — one shoe each — with three fins forming a loose edge and a second bench. Nothing new is designed; there is simply more of the same kit.",
      spec: {
        zones: [
          { n: "01", name: "Arrival", at: [6, 72] },
          { n: "02", name: "Rig 1", at: [30, 46], accent: true },
          { n: "02b", name: "Rig 2", at: [52, 64], accent: true },
          { n: "03", name: "Fins", at: [74, 26] },
          { n: "04", name: "Try-on", at: [32, 92] },
          { n: "05", name: "Exit check", at: [92, 60] },
          { n: "06", name: "Onward", at: [96, 16] },
        ],
        links: [
          { a: "01", b: "02", kind: "path" },
          { a: "02", b: "02b", kind: "path" },
          { a: "02b", b: "03", kind: "path" },
          { a: "03", b: "05", kind: "path" },
          { a: "05", b: "06", kind: "path" },
          { a: "02", b: "04", kind: "path" },
        ],
        reading: "Two rigs, three fins, same parts.",
      },
    },
  ],
  strengths: [
    "The installation states the product argument before anyone speaks: layers, separated, at hand height.",
    "It is one object. It can be built off site, trucked, and put down on any flat floor the partner allocation turns out to provide.",
    "It scales by repetition rather than redesign — two trays or eight, one rig or two.",
  ],
  limits: [
    "A free-standing rig has no back, so it has nowhere to hide stock, bins, chargers or staff bags. That has to be solved somewhere else or it will be solved badly on the day.",
    "Four open trays of loose parts need staffing. Unattended, the lowest tray empties.",
    "It is the most literal of the three. If the shoe's construction story changes, the rig is wrong, where B and C would still work.",
  ],
  earlier: {
    name: "The Exploded Pavilion",
    view: "-320 -250 640 400",
    note: "The building-scale study this was reduced from: four roofs on four posts, read from underneath. The idea survived the reduction; the roof did not.",
    node: null,
  },
};

/* ---------------------------------------------------------------------------
   OPTION B — The Motion Loop
   ------------------------------------------------------------------------ */

const LOOP: P3[] = sample((t) => {
  const a = Math.PI * 0.2 + t * Math.PI * 1.55;
  const r = 3.3 - 1.5 * t;
  return [Math.cos(a) * r, Math.sin(a) * r * 0.78, 0];
}, 56);

const STATION_AT = [6, 20, 34, 48];

const AXON_B = (
  <>
    <VenueFloor w={8} d={6.2} />
    <VenueColumn at={[3.3, 2.0]} />

    {/* The route is a floor graphic, not a built path: a narrow band of
        vinyl on a floor that belongs to the organiser. It is drawn narrow
        and quiet on purpose — a wide saturated ribbon reads as a built
        surface, which is the thing this option is specifically not. */}
    <Shape d={ribbon(LOOP, 0.55)} tone="ground" face="top" />
    <Edge points={LOOP} tone="added" />

    {/* Four interaction stations along it, all at working height. */}
    {STATION_AT.map((i, n) => {
      const p = offsetAt(LOOP, i, 0.95);
      const accent = n === 2;
      return (
        <Slab
          key={i}
          at={[p[0] - 0.4, p[1] - 0.4, 0]}
          size={accent ? [1.4, 0.8, 0.95] : [0.8, 0.8, 0.95]}
          tone={accent ? "added" : "module"}
        />
      );
    })}

    {/* One totem, at the turn, so the route can be found over people's heads. */}
    <Slab at={[-0.15, -0.15, 0]} size={[0.3, 0.3, 2.2]} tone="base" />

    {/* A perch at the end of the run, not a wall. */}
    <Slab at={[1.9, -2.5, 0]} size={[2.0, 0.42, 0.75]} tone="base" />

    <Note at={offsetAt(LOOP, 34, 0.95)} to={[-20, -34]} text="Cutaway station" anchor="end" accent />
    <Note at={[0, 0, 2.2]} to={[16, -22]} text="Totem" />
    <Note at={[LOOP[0][0], LOOP[0][1], 0]} to={[24, 14]} text="Route graphic" />

    <Crowd
      points={[
        [LOOP[3][0] + 0.6, LOOP[3][1] + 0.4, 0],
        [LOOP[18][0] + 0.7, LOOP[18][1], 0],
        [LOOP[33][0] - 0.9, LOOP[33][1], 0],
        [LOOP[50][0], LOOP[50][1] - 0.7, 0],
      ]}
    />
  </>
);

const EYE_B = (
  <EyeView floor={{ from: 0.4, to: 14, halfWidth: 9 }} view="-270 -150 540 300">
    <Existing kind="wall" x={-7} y={12.5} w={14} h={3.6} />
    <Existing kind="column" x={-4.6} y={8.0} />

    <Vol at={[2.8, 9.0, 0]} size={[0.8, 0.8, 0.95]} tone="module" />
    <Person x={3.7} y={8.2} flip />

    {/* The totem: the only tall thing, and it is a sign, not a structure. */}
    <Vol at={[0.9, 6.4, 0]} size={[0.3, 0.3, 2.2]} tone="base" label="totem" />

    <Vol at={[-3.6, 6.0, 0]} size={[0.8, 0.8, 0.95]} tone="module" />
    <Person x={-2.6} y={5.4} />

    {/* The route, on the floor, running away from the viewer. */}
    <Line3
      points={[
        [-2.4, 1.4, 0.01],
        [-1.1, 3.0, 0.01],
        [0.9, 4.4, 0.01],
        [2.6, 6.6, 0.01],
      ]}
      tone="added"
    />

    <Vol at={[-2.2, 3.4, 0]} size={[1.4, 0.8, 0.95]} tone="added" label="cutaway station" />
    <Person x={-3.2} y={2.8} />
    <Seated x={0.2} y={2.9} flip />
    <Vol at={[2.4, 2.4, 0]} size={[2.0, 0.42, 0.75]} tone="base" />
  </EyeView>
);

const OPTION_B: SpatialOption = {
  id: "cl-b",
  letter: "B",
  name: "The Motion Loop",
  driver: "Behaviour-driven",
  concept:
    "No built route and no walls: a graphic on the venue's own floor curving between four interaction stations, with one totem tall enough to be found over a crowd. The curve tightens toward the cutaway station, so people slow down where the work is, and opens again on the way out. Everything is movable in an afternoon.",
  moves: [
    {
      label: "Draw the route, do not build it",
      body: "A line on the floor directs as well as a wall does at this scale, costs nothing to change when the allocation moves, and leaves the venue visible — which matters when the venue is the event.",
    },
    {
      label: "Tighten the curve where the attention is",
      body: "The stations come closer together at the cutaway. Narrow spacing slows people down and turns them toward each other; it is the oldest trick in exhibition design and the only one that works without a sign.",
    },
    {
      label: "One tall thing, and it is a sign",
      body: "A single totem at the turn, so the route can be found from across a busy floor. Nothing else in the proposal is above standing height, because anything else that is would be a structure.",
    },
    {
      label: "Make every station the same station",
      body: "One plinth, repeated, with a different top. The cutaway station is the same body at double width. Four of them is the route; two is the compact version.",
    },
  ],
  axon: AXON_B,
  axonView: "-275 -180 550 320",
  axonReading:
    "A floor graphic between four plinths, one totem at the turn, a perch at the end. Nothing is built and nothing is fixed down.",
  eye: EYE_B,
  eyeReading:
    "From the floor: waist-height plinths, a route underfoot, and one totem. The venue is entirely visible over the top of the whole proposal.",
  kit: [
    {
      name: "Station plinth",
      what: "A plain plinth at working height with a removable top.",
      role: "One interaction each: handle, compare, match, check.",
      count: [2, 6],
    },
    {
      name: "Cutaway top",
      what: "A double-width top with a recessed tray and a lip.",
      role: "The one station where the shoe comes apart.",
      count: [1, 1],
    },
    {
      name: "Route graphic",
      what: "Cut vinyl on the venue's own floor, laid to a curve.",
      role: "Directs, sequences and marks the slow stretch. Removable without trace.",
      count: [1, 1],
    },
    {
      name: "Totem",
      what: "A slim double-sided marker, weighted, standing just above head height.",
      role: "Findability across a crowded floor, and the only vertical element.",
      count: [1, 2],
    },
    {
      name: "Perch",
      what: "A long perch at leaning height.",
      role: "Somewhere to stop at the end of the route without sitting down.",
      count: [1, 2],
    },
  ],
  surfaces: [
    { name: "Compare top", height: "standing", what: "Two shoe sections side by side, fixed, turned by hand." },
    { name: "Cutaway top", height: "both", what: "Foam, plates and outsole lifted out of a recessed tray." },
    { name: "Match top", height: "standing", what: "Parts against the function HOKA states for each." },
    { name: "Check top", height: "both", what: "One opt-in question, answered on the way past." },
  ],
  access: [
    "The route graphic is a direction, not a corridor: the floor around every station stays clear, so nobody is committed to a width.",
    "The cutaway station's tray is set into a top reachable from a seated position on its long side, and the station is approachable from three sides.",
    "Nothing in the proposal is a step, a ramp or a level change.",
  ],
  organisation: {
    zones: [
      { n: "01", name: "Arrival", at: [86, 78] },
      { n: "03", name: "Match station", at: [24, 42] },
      { n: "02", name: "Cutaway station", at: [52, 54], accent: true },
      { n: "04", name: "Try-on", at: [92, 20], ghost: true },
      { n: "05", name: "Exit check", at: [66, 88] },
      { n: "06", name: "Onward", at: [94, 48] },
    ],
    links: [
      { a: "01", b: "03", kind: "path" },
      { a: "03", b: "02", kind: "path" },
      { a: "02", b: "05", kind: "path" },
      { a: "05", b: "06", kind: "path" },
      { a: "01", b: "04", kind: "path" },
      { a: "04", b: "05", kind: "path" },
      { a: "02", b: "01", kind: "sight" },
    ],
    reading:
      "A run, not a room. Each station is adjacent only to what comes before and after it — except the cutaway, which is visible from the start across the curve.",
  },
  section: {
    elements: [
      { x: 4, w: 10, base: 0, h: 0.56, tone: "module", label: "Station" },
      { x: 30, w: 16, base: 0, h: 0.56, tone: "added", label: "Cutaway" },
      { x: 56, w: 10, base: 0, h: 0.56, tone: "module" },
      { x: 48, w: 2, base: 0, h: 1.29, tone: "base", label: "Totem" },
      { x: 80, w: 14, base: 0, h: 0.44, tone: "base", label: "Perch" },
      { x: 0, w: 100, base: 0.005, h: 0.01, tone: "added", plane: true, label: "Route graphic" },
    ],
    people: [16, 38, 68, 90],
    reading:
      "Everything except one sign is below the elbow of the person standing next to it. That is the whole difference between this and the study it came from.",
  },
  journey: JOURNEY,
  housing: [
    { n: "01", where: "Wherever the route graphic begins — set on the day to meet the venue's own flow." },
    { n: "02", where: "The double-width station at the tightest part of the curve." },
    { n: "03", where: "The station before it, so reading sets the question the cutaway answers." },
    { n: "04", where: "A pair of seats off the route, rejoining at the exit check." },
    { n: "05", where: "The last station, on the way out rather than as a detour." },
    { n: "06", where: "The perch, at the end of the run." },
  ],
  adjacency: {
    relations: [
      { a: "03", b: "02", kind: "direct", why: "Read then handle: the match sets the question the cutaway answers." },
      { a: "02", b: "01", kind: "near", why: "Visible across the curve, so arrivals can see what they are walking toward." },
      { a: "04", b: "02", kind: "apart", why: "Trial is kept off the route so it cannot interrupt the sequence." },
    ],
    basis:
      "Design exploration. Sequence relations are derived from the approved S02-3 journey; the three relations above are this option's own proposal and are not approved content.",
  },
  methods: {
    status: "design",
    ids: ["behaviour"],
    note: "Named by the owner in the Phase 2 creative brief: Option B is behaviour-driven. The method is a design method, not an engine input.",
  },
  material: [
    { label: "Plinth bodies", body: "One matte colour, deliberately quiet, so the tops and the hands on them are what you see." },
    { label: "Tops", body: "Hard, scratch-tolerant, with a lip. These get handled all week by people in wet shoes." },
    { label: "Route graphic", body: "Cut vinyl, low-sheen, removable. The only thing that touches the venue, and it leaves nothing." },
    { label: "Totem", body: "The one saturated element in the proposal." },
  ],
  lighting:
    "Station tops lit from above, narrow and warm, with nothing on the route between them. The lit tops read as a sequence of bright spots across a dim floor — which is the route, stated again in light.",
  atmosphere:
    "Moving. Nobody stands still for long except at the cutaway, and the pause there is produced by the spacing rather than asked for.",
  footprints: [
    {
      label: "Compact",
      note: "Two stations and the totem, on a short curve. The match content moves onto the cutaway station's own top and the perch is dropped.",
      spec: {
        zones: [
          { n: "01", name: "Arrival", at: [84, 68] },
          { n: "02", name: "Cutaway", at: [40, 48], accent: true },
          { n: "05", name: "Exit check", at: [62, 88] },
        ],
        links: [
          { a: "01", b: "02", kind: "path" },
          { a: "02", b: "05", kind: "path" },
        ],
        reading: "One curve, one station.",
      },
    },
    {
      label: "Expanded",
      note: "Six stations on a longer curve with a gathering perch at the outside of the turn. The route grows at its outer end; the tight part never changes.",
      spec: {
        zones: [
          { n: "01", name: "Arrival", at: [92, 72] },
          { n: "G", name: "Perch", at: [70, 92] },
          { n: "03", name: "Match", at: [26, 46] },
          { n: "02", name: "Cutaway", at: [54, 50], accent: true },
          { n: "04", name: "Try-on", at: [92, 18] },
          { n: "05", name: "Exit check", at: [62, 86] },
          { n: "06", name: "Onward", at: [96, 44] },
        ],
        links: [
          { a: "01", b: "G", kind: "path" },
          { a: "G", b: "03", kind: "path" },
          { a: "03", b: "02", kind: "path" },
          { a: "02", b: "05", kind: "path" },
          { a: "05", b: "06", kind: "path" },
          { a: "01", b: "04", kind: "path" },
        ],
        reading: "A longer run and somewhere to stop.",
      },
    },
  ],
  strengths: [
    "It is the cheapest of the three to change. The allocation moves, the vinyl is cut again, and the plinths are carried to the new floor.",
    "Throughput is designed in without a queue: a directed run handles a race-week crowd and nobody doubles back into the people behind them.",
    "It leaves the venue visible, which is the polite version of a brand presence inside somebody else's event.",
  ],
  limits: [
    "A floor graphic needs a floor that will take it, and a busy one gets scuffed by the second day. The venue's surface is unknown and the permission to mark it is unknown with it.",
    "A route of waist-height plinths disappears in a crowd. The totem is the answer and one totem may not be enough.",
    "One route means one pace. Somebody who wants to stay at the cutaway station holds up the people behind them.",
  ],
  earlier: {
    name: "The Motion Loop, as a walled spiral",
    view: "-320 -210 640 380",
    note: "The building-scale study: a spiralling ribbon with a raised parapet carrying the reading faces. The compression idea survived; the walls were the part that made it a building.",
    node: null,
  },
};

/* ---------------------------------------------------------------------------
   OPTION C — Terrain Modules
   ------------------------------------------------------------------------ */

const MOD = {
  seat: [0.9, 0.9, 0.45] as const,
  perch: [0.9, 0.9, 0.75] as const,
  work: [0.9, 0.9, 0.95] as const,
};

const AXON_C = (
  <>
    <VenueFloor w={8.4} d={6.2} />
    <VenueColumn at={[-3.8, 2.4]} />

    {/* Arrival cluster: three blocks at three heights, read as a slope. */}
    <Slab at={[-3.6, -1.4, 0]} size={MOD.seat} tone="module" />
    <Slab at={[-2.6, -1.4, 0]} size={MOD.perch} tone="module" />
    <Slab at={[-2.6, -0.4, 0]} size={MOD.work} tone="module" />

    {/* Work cluster: the cutaway, two blocks pushed together. */}
    <Slab at={[-0.3, -0.9, 0]} size={[1.8, 0.9, 0.95]} tone="added" />
    <Slab at={[-0.3, 0.1, 0]} size={MOD.seat} tone="module" />

    {/* Gathering cluster: seats facing each other, nothing in the middle. */}
    <Slab at={[2.4, -1.6, 0]} size={MOD.seat} tone="module" />
    <Slab at={[3.5, -1.0, 0]} size={MOD.seat} tone="module" />
    <Slab at={[3.5, 0.2, 0]} size={MOD.seat} tone="module" />
    <Slab at={[2.4, 0.8, 0]} size={MOD.seat} tone="module" />
    <Slab at={[1.3, 0.2, 0]} size={MOD.perch} tone="module" />

    {/* One low display rail along the back of the work cluster. */}
    <Panel from={[-1.4, 1.4, 0]} to={[1.6, 1.4, 0]} h={1.25} tone="module" lines={3} />

    <Note at={[1.5, -0.9, 0.95]} to={[24, -34]} text="Cutaway module" accent />
    <Note at={[-3.6, -0.5, 0.45]} to={[-26, 10]} text="Seat · perch" anchor="end" />
    <Note at={[3.5, 0.8, 0]} to={[28, 18]} text="Gathering" />

    <Crowd
      points={[
        [-1.6, 1.9, 0],
        [0.6, 2.0, 0],
        [2.9, 1.7, 0],
        [-3.9, 0.4, 0],
      ]}
    />
  </>
);

const EYE_C = (
  <EyeView floor={{ from: -1.5, to: 13, halfWidth: 9 }}>
    <Existing kind="wall" x={-7} y={11.5} w={14} h={3.6} />
    <Existing kind="column" x={-4.8} y={7.0} />

    <Sheet at={[-1.5, 7.0, 0]} w={3.0} h={1.25} tone="module" lines={3} />
    <Person x={1.6} y={6.2} flip />

    {/* Gathering cluster, mid-ground. */}
    <Vol at={[2.4, 4.6, 0]} size={[0.9, 0.9, 0.45]} tone="module" />
    <Vol at={[3.6, 3.6, 0]} size={[0.9, 0.9, 0.45]} tone="module" />
    <Person x={3.0} y={4.0} seated />

    {/* Work cluster. */}
    <Vol at={[-1.9, 3.0, 0]} size={[1.8, 0.9, 0.95]} tone="added" label="cutaway module" />
    <Person x={-2.6} y={2.3} />
    <Seated x={0.2} y={2.4} flip />

    {/* Arrival cluster, foreground: the three heights, side by side. */}
    <Vol at={[-4.6, 1.2, 0]} size={[0.9, 0.9, 0.45]} tone="module" />
    <Vol at={[-3.5, 1.2, 0]} size={[0.9, 0.9, 0.75]} tone="module" />
    <Vol at={[2.0, 1.1, 0]} size={[0.9, 0.9, 0.95]} tone="module" />
    <Person x={3.3} y={0.9} flip />
  </EyeView>
);

const OPTION_C: SpatialOption = {
  id: "cl-c",
  letter: "C",
  name: "Terrain Modules",
  driver: "Context-driven · Social-driven",
  concept:
    "One module in three heights — sit, lean, work — and nothing else. Grouped tight they are a workbench; spread out they are seating; set facing each other with nothing in the middle they are a place to stand around and talk. The same twenty objects make the whole installation, and the arrangement is what changes between a quiet Tuesday and a race morning.",
  moves: [
    {
      label: "One module, three heights",
      body: "Seat, perch, work. Three heights cover sitting, leaning and handling, and a visitor reads the set as furniture rather than as display — which is what lets somebody stay for twenty minutes.",
    },
    {
      label: "Let the grouping do the programming",
      body: "Pushed together, the modules are a bench. Apart, they are seats. In a ring with an empty middle, they are a conversation. No module changes; the plan does, and it can change during the week.",
    },
    {
      label: "Leave the middle empty",
      body: "The gathering cluster has nothing in it. A gathering place with a display in the centre is a display with people standing around it, and the brand ends up occupying the one spot it should have left alone.",
    },
    {
      label: "Keep the top surface honest",
      body: "The work modules carry product and the seat modules do not. A seat that is secretly a vitrine teaches people not to sit down.",
    },
  ],
  axon: AXON_C,
  axonView: "-275 -180 550 320",
  axonReading:
    "Three clusters of one module: arrival, the cutaway work bench, and a gathering ring with an empty middle. One low display rail behind the work cluster.",
  eye: EYE_C,
  eyeView: "-270 -150 540 290",
  eyeReading:
    "From the floor: everything is bench height or lower, so the venue and the people in it are the tallest things in the room.",
  kit: [
    {
      name: "Module — seat",
      what: "A solid block at seat height, liftable by two people.",
      role: "Seating, and the unit the rest of the kit is measured against.",
      count: [6, 14],
    },
    {
      name: "Module — perch",
      what: "The same block, taller.",
      role: "Leaning, resting a pack, pausing without committing to sit.",
      count: [2, 5],
    },
    {
      name: "Module — work",
      what: "The same block again at working height, with a recessed top.",
      role: "Handling. Two pushed together make the cutaway bench.",
      count: [3, 7],
    },
    {
      name: "Display rail",
      what: "A low free-standing rail at chest height, double-sided.",
      role: "Carries the match content behind the work cluster without becoming a wall.",
      count: [1, 3],
    },
  ],
  surfaces: [
    { name: "Cutaway top", height: "both", what: "Two work modules pushed together, with a recessed tray for the sections." },
    { name: "Match rail", height: "both", what: "Each part against the function HOKA states for it, on both faces." },
    { name: "Sample seat", height: "seated", what: "A single work module at the gathering ring, carrying one shoe in pieces." },
  ],
  access: [
    "No level change anywhere, and no module is fixed down — a route can be opened through the installation in a minute by moving two blocks.",
    "The cutaway bench is reachable from a seated position on its long side, and one work module sits at the gathering ring so the handling is not only at the bench.",
    "The gathering ring is a ring of seats with gaps, not a circle: a wheelchair takes a place in it rather than beside it.",
  ],
  organisation: {
    zones: [
      { n: "01", name: "Arrival cluster", at: [10, 80] },
      { n: "02", name: "Cutaway bench", at: [40, 52], accent: true },
      { n: "03", name: "Match rail", at: [62, 72] },
      { n: "04", name: "Try-on", at: [14, 44], ghost: true },
      { n: "G", name: "Gathering ring", at: [70, 20], accent: true },
      { n: "05", name: "Exit check", at: [92, 52] },
      { n: "06", name: "Onward", at: [94, 86] },
    ],
    links: [
      { a: "01", b: "02", kind: "path" },
      { a: "02", b: "03", kind: "path" },
      { a: "03", b: "G", kind: "path" },
      { a: "G", b: "05", kind: "path" },
      { a: "05", b: "06", kind: "path" },
      { a: "02", b: "04", kind: "path" },
      { a: "01", b: "G", kind: "sight" },
      { a: "02", b: "G", kind: "sight" },
    ],
    reading:
      "Three loose clusters with clear floor between them. Nothing is enclosed, so the arrangement can be rearranged mid-event. The gathering ring is a design addition, not an approved programme item.",
  },
  section: {
    elements: [
      { x: 6, w: 10, base: 0, h: 0.26, tone: "module", label: "Seat" },
      { x: 20, w: 10, base: 0, h: 0.44, tone: "module", label: "Perch" },
      { x: 34, w: 20, base: 0, h: 0.56, tone: "added", label: "Cutaway" },
      { x: 60, w: 1.4, base: 0, h: 0.74, tone: "module", label: "Rail" },
      { x: 74, w: 10, base: 0, h: 0.26, tone: "module" },
      { x: 88, w: 10, base: 0, h: 0.26, tone: "module" },
    ],
    people: [14, 44, 68, 92],
    reading:
      "Three heights and a rail, all of them below the shoulder of the person standing beside them. There is no roof in this section because there is no roof in this proposal.",
  },
  journey: JOURNEY,
  housing: [
    { n: "01", where: "The arrival cluster, placed wherever the venue's own flow arrives from." },
    { n: "02", where: "Two work modules pushed together, with seats on the long side." },
    { n: "03", where: "The display rail behind the bench, readable from either face." },
    { n: "04", where: "A pair of seat modules and a mat, off to one side at the same level." },
    { n: "05", where: "At the gathering ring, where people are already stopping." },
    { n: "06", where: "Wherever the venue's route continues — the installation has no exit to build." },
  ],
  adjacency: {
    relations: [
      { a: "02", b: "03", kind: "direct", why: "The rail a visitor reads is directly behind the bench they are working at." },
      { a: "01", b: "02", kind: "near", why: "One cluster apart, so arrival is already within earshot of the explanation." },
      { a: "04", b: "01", kind: "near", why: "Trial stays beside arrival rather than inside the work cluster." },
    ],
    basis:
      "Design exploration. Sequence relations are derived from the approved S02-3 journey; the three relations above are this option's own proposal and are not approved content.",
  },
  methods: {
    status: "design",
    ids: ["context", "social"],
    note: "Named by the owner in the Phase 2 creative brief: Option C is context-driven and social-driven. Both are design methods, not engine inputs.",
  },
  material: [
    { label: "Module bodies", body: "One material throughout, dense, dark, slightly rough — something that looks better after a week outdoors than it did on day one." },
    { label: "Work tops", body: "The one worked surface: hard, pale, set flush into the module so the block still reads as a block." },
    { label: "Display rail", body: "Thin, matte, and quiet enough to be read past." },
    { label: "The middle of the ring", body: "Nothing. The material of the gathering place is the floor it is already standing on." },
  ],
  lighting:
    "Low and local: the work tops lit, the seats not. In the evening the installation reads as three lit tables in a dark hall rather than as a lit room, and the gathering ring is deliberately the dimmest part of it.",
  atmosphere:
    "Informal and unpoliced. Somebody should be able to sit down with a coffee without feeling they have entered a brand space, and still be two metres from the cutaway bench.",
  footprints: [
    {
      label: "Compact",
      note: "Eleven modules: an arrival pair, the cutaway bench, and a gathering ring of five. The rail goes and its content moves onto the bench's own back edge.",
      spec: {
        zones: [
          { n: "01", name: "Arrival", at: [14, 78] },
          { n: "02", name: "Cutaway bench", at: [46, 50], accent: true },
          { n: "G", name: "Gathering", at: [78, 26], accent: true },
          { n: "05", name: "Exit check", at: [90, 68] },
        ],
        links: [
          { a: "01", b: "02", kind: "path" },
          { a: "02", b: "G", kind: "path" },
          { a: "G", b: "05", kind: "path" },
          { a: "01", b: "G", kind: "sight" },
        ],
        reading: "Two clusters and a bench.",
      },
    },
    {
      label: "Expanded",
      note: "Twenty-six modules in five clusters, with a second gathering ring by the entrance and a shakeout-run meeting point. Nothing new is designed; the same block is reordered.",
      spec: {
        zones: [
          { n: "01", name: "Arrival", at: [8, 86] },
          { n: "04", name: "Try-on", at: [10, 50] },
          { n: "G2", name: "Meeting ring", at: [34, 90] },
          { n: "02", name: "Cutaway bench", at: [36, 56], accent: true },
          { n: "03", name: "Match rail", at: [60, 70] },
          { n: "G", name: "Gathering ring", at: [66, 18], accent: true },
          { n: "05", name: "Exit check", at: [90, 50] },
          { n: "06", name: "Onward", at: [94, 84] },
        ],
        links: [
          { a: "01", b: "G2", kind: "path" },
          { a: "01", b: "02", kind: "path" },
          { a: "02", b: "03", kind: "path" },
          { a: "03", b: "G", kind: "path" },
          { a: "G", b: "05", kind: "path" },
          { a: "05", b: "06", kind: "path" },
          { a: "01", b: "04", kind: "path" },
        ],
        reading: "Five clusters, one module.",
      },
    },
  ],
  strengths: [
    "It is the only one of the three that gives a visitor a reason to stay. The others are things you walk past well; this one is somewhere to sit down.",
    "Modular to the point of being indifferent to the footprint: eleven modules or twenty-six, any shape of floor, rearranged during the event if the week says so.",
    "It handles a crowd and a quiet hour equally well. An empty route looks abandoned; empty seating looks like seating.",
  ],
  limits: [
    "The product explanation is the weakest of the three. Furniture that is comfortable is furniture people use for something other than learning about a shoe.",
    "Loose heavy modules are a stewarding problem: they will be moved by visitors, and the arrangement on day three will not be the one that was drawn.",
    "Seating invites dwell, and dwell at a race week competes with the organiser's own catering and gathering spaces. That is a conversation with the partner, not a design decision.",
  ],
  earlier: {
    name: "The Runner's Terrain",
    view: "-320 -230 640 400",
    note: "The building-scale study: three stepped terraces with a canopy over the middle and a summit deck. The idea that a step can be seating and display at once survived; the made ground did not.",
    node: null,
  },
};

/* ---------------------------------------------------------------------------
   The earlier, building-scale studies.

   Kept because the owner asked for them to be kept. They are attached to
   their options as history and are never the lead drawing.
   ------------------------------------------------------------------------ */

interface Layer {
  z: number;
  at: readonly [number, number];
  tone: "base" | "module" | "added";
  label: string;
  side: "l" | "r";
}

const LAYERS: Layer[] = [
  { z: 0.55, at: [-3.9, -1.1], tone: "base", label: "01 Outsole level", side: "l" },
  { z: 1.95, at: [-1.3, -3.0], tone: "module", label: "02 Midsole level", side: "r" },
  { z: 3.25, at: [-4.4, 0.5], tone: "added", label: "03 Plate level", side: "l" },
  { z: 4.55, at: [-0.9, -1.5], tone: "module", label: "04 Upper and collar", side: "r" },
];

const PW = 5.4;
const PD = 3.9;

const EARLIER_A = (
  <>
    <Plate at={[-5.2, -3.6, 0]} w={10.4} depth={9.0} tone="ghost" />
    {([
      [-3.1, -1.6],
      [3.5, -1.6],
      [3.5, 2.8],
      [-3.1, 2.8],
    ] as const).map(([x, y], i) => (
      <Edge
        key={i}
        points={[
          [x, y, 0],
          [x, y, 5.4],
        ]}
      />
    ))}
    <Edge
      points={[
        [0.2, 0.6, 0],
        [0.2, 0.6, 6.3],
      ]}
      tone="added"
      dashed
    />
    {LAYERS.map((l) => (
      <Slab key={l.label} at={[l.at[0], l.at[1], l.z]} size={[PW, PD, 0.16]} tone={l.tone} />
    ))}
    <Crowd
      points={[
        [-1.8, 3.6, 0],
        [0.4, 3.8, 0],
        [2.6, 2.9, 0],
      ]}
    />
  </>
);

const OLD_LOOP: P3[] = sample((t) => {
  const a = Math.PI * 0.18 + t * Math.PI * 1.62;
  const r = 4.7 - 2.5 * t;
  return [Math.cos(a) * r, Math.sin(a) * r * 0.8, 0];
}, 64);

const OLD_LOOP_W = (t: number) => 3.5 - 2.5 * Math.exp(-(((t - 0.66) / 0.19) ** 2));
const OLD_BENCH = OLD_LOOP[42];

const EARLIER_B = (
  <>
    <Shape d={ribbon(OLD_LOOP, OLD_LOOP_W)} tone="module" face="top" />
    <Shape d={ribbonEdge(OLD_LOOP, OLD_LOOP_W, 0.75)} tone="base" face="panel" />
    <Slab at={[OLD_BENCH[0] - 0.75, OLD_BENCH[1] - 0.5, 0]} size={[1.5, 1.0, 0.6]} tone="added" />
    <Panel from={offsetAt(OLD_LOOP, 10, 1.9)} to={offsetAt(OLD_LOOP, 22, 1.9)} h={1.9} tone="module" lines={4} />
    <Crowd
      points={[
        [OLD_LOOP[2][0], OLD_LOOP[2][1] + 0.6, 0],
        [OLD_LOOP[30][0] + 0.4, OLD_LOOP[30][1], 0],
        [OLD_BENCH[0] + 1.2, OLD_BENCH[1] + 0.3, 0],
      ]}
    />
  </>
);

const T1 = ring(0, 0, 5.4, 4.0, 0, 40, 3.2);
const T2 = ring(0.3, -0.2, 4.0, 2.9, 0.5, 40, 3.0);
const T3 = ring(0.7, -0.4, 2.4, 1.7, 1.0, 40, 2.8);

const EARLIER_C = (
  <>
    <Field points={T1} tone="ground" />
    <Edge points={T1} close />
    <Field points={T2} tone="module" />
    <Edge points={T2} close />
    <Field points={T3} tone="base" />
    <Slab at={[-3.6, 1.4, 0]} size={[2.2, 0.8, 0.5]} tone="added" />
    <Slab at={[1.6, 1.9, 0]} size={[2.0, 0.8, 0.5]} tone="added" />
    {([
      [-2.6, -1.8],
      [3.2, -1.8],
      [3.2, 1.9],
      [-2.6, 1.9],
    ] as const).map(([x, y], i) => (
      <Edge
        key={i}
        points={[
          [x, y, 0.5],
          [x, y, 3.3],
        ]}
      />
    ))}
    <Slab at={[-3.0, -2.2, 3.3]} size={[6.6, 4.5, 0.1]} tone="module" glass />
    <Crowd
      points={[
        [-4.2, 2.6, 0],
        [-1.6, 3.3, 0],
        [2.6, 2.5, 0],
        [0.6, -0.9, 1.0],
      ]}
    />
  </>
);

OPTION_A.earlier!.node = EARLIER_A;
OPTION_B.earlier!.node = EARLIER_B;
OPTION_C.earlier!.node = EARLIER_C;

/* ------------------------------------------------------------------------ */

export const CUTAWAY_LAB_OPTIONS: SpatialOption[] = [OPTION_A, OPTION_B, OPTION_C];

export const CUTAWAY_LAB = {
  case: { id: "s02-3", code: "S02-3", href: "/scenarios/s02-3", brand: "HOKA" },
  title: "Open the Race Shoe.",
  concept: "Cutaway Lab",
  headline: "One recommendation. One selected direction.",
  lede:
    "The strategy is approved and it does not change here: the Cutaway Lab, built as a modular installation — Exploded Displays lay the shoe’s named parts out in order, a curved display line carries visitors past them, and low Terrain Modules at the end give a place to sit and gather. Three ways of building that inside a venue the brand does not own were studied; the owner selected two of them to lead and the third to support, and that is the proposal below.",
  constraint:
    "All three are conceptual design explorations at installation scale. The venue is drawn ghost because it already exists and belongs to somebody else. No venue, footprint, dimension or engineering is proposed, no UTMB allocation is assumed, and nothing here is approved content. HOKA's 2027 footprint and the scope of its title rights are unpublished.",
  /* THE DECISION IS MADE, AND THE PAGE SAYS SO.

     This block held a reserved state for months because no combination
     had been recorded. One has: owner decision t168u item 8, 30 November
     2026 — "A+B 為主，C 作聚集家具輔". A resolved decision shown as an open
     question is as misleading as an unresolved one shown as settled, so
     the three options are now a selected pair and a supporting third,
     and the studies behind them stay as studies. */
  combination: {
    decided: "Owner decision, 30 November 2026",
    lead: ["cl-a", "cl-b"],
    supporting: "cl-c",
    statement:
      "A and B lead — the Exploded Display and the Motion Loop together are the experience. C supports them: the Terrain Modules are gathering furniture at the end of the line, not a third alternative.",
    reading:
      "The two leading moves are separable, which is why they combine: the rig is what a visitor reads and the loop is how a visitor is carried past it. The modules close the sequence with somewhere to sit, which is the one thing neither of the other two offers.",
  },
};
