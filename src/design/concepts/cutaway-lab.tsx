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
import { offsetAt, ribbon, ribbonEdge, ring, sample, type P3 } from "@/design/projection";
import type { SpatialOption } from "@/design/concepts/types";
import { S02_3 } from "@/scenarios/model-02/s02-3";

/* ===========================================================================
   HOKA — the Cutaway Lab, three architectures.

   THE BRIEF, AND THE ONE CONSTRAINT THAT MAKES IT ANSWERABLE

   The owner asked for three genuinely different conceptual spatial
   proposals, and warned against three variations of one building. The
   surest way to produce three variations of one building is to start from
   the shape. So none of these starts from a shape: each starts from a
   different question about how a person comes to understand a race shoe.

     A  What if the building were built the way the shoe is built?
     B  What if understanding came from moving, not from standing still?
     C  What if the race week itself were the exhibit, and the shoe sat in it?

   Those produce a stack, a loop and a terrain. They are not stylings of
   one plan; they do not share a footprint, a circulation type or a roof.

   WHAT IS HELD CONSTANT, DELIBERATELY

   The approved S02-3 journey — Arrival, Cutaway bench, Match wall, the
   optional Try-on, Exit check, Onward — is imported from the case and is
   identical in all three. The strategy is approved; the architecture is
   not. Each option says where each approved step happens, and that
   `housing` list is the comparison: same six things to do, three ways of
   arranging them.

   WHAT NONE OF THEM CLAIMS

   No venue, no footprint, no dimension, no engineering and no event mark.
   HOKA's 2027 partner allocation is unpublished, which is stated on the
   case page and does not become less true because a drawing exists. These
   are conceptual design explorations and every drawing says so inside its
   own frame.
   =========================================================================== */

const JOURNEY = S02_3.journey.nodes;

/* ---------------------------------------------------------------------------
   OPTION A — The Exploded Pavilion
   ------------------------------------------------------------------------ */

/* The four layers, as data. Each is the same plate at a different height,
   shifted off the one below — which is the whole concept, so it is written
   once and drawn from, rather than four hand-placed rectangles that could
   drift out of alignment with the labels beside them. */
const PW = 5.4;
const PD = 3.9;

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

const AXON_A = (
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

    {/* The alignment void: the one line through all four layers. Stand
        under it and the shoe is reassembled in the air above you. */}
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

    {LAYERS.map((l) =>
      l.side === "l" ? (
        <Note
          key={l.label}
          at={[l.at[0], l.at[1] + PD, l.z + 0.16]}
          to={[-24, 12]}
          text={l.label}
          anchor="end"
          accent={l.tone === "added"}
        />
      ) : (
        <Note
          key={l.label}
          at={[l.at[0] + PW, l.at[1], l.z + 0.16]}
          to={[24, -8]}
          text={l.label}
          accent={l.tone === "added"}
        />
      ),
    )}

    <Note
      at={[0.2, 0.6, 6.3]}
      to={[0, -26]}
      text="The shoe, reassembled"
      anchor="middle"
      accent
    />

    <Crowd
      points={[
        [-1.8, 3.6, 0],
        [0.4, 3.8, 0],
        [2.6, 2.9, 0],
        [-3.4, 2.2, 0],
      ]}
    />
  </>
);

const OPTION_A: SpatialOption = {
  id: "cl-a",
  letter: "A",
  name: "The Exploded Pavilion",
  driver: "Product-driven",
  concept:
    "The building is assembled the way the shoe is assembled. Four horizontal planes — outsole, midsole, plate, upper — float one above another, each carrying the layer it is named for, each shifted off the one below so that none of them hides the others. The visitor walks underneath and between them. Over one spot all four line up, and looking up from there is the only place the shoe is whole.",
  moves: [
    {
      label: "Separate what is normally bonded",
      body: "A shoe is four materials pressed into one object; you cannot see a midsole because it is glued inside. The pavilion does what a cutaway does, at building size: it pulls the layers apart and puts air between them.",
    },
    {
      label: "Shift each plane off the one below",
      body: "Stacking them aligned would make a tower with three invisible floors. Offsetting each plane means every layer has its own edge to stand under and read from below — the exhibit is the underside, which is the face you never see on a shoe.",
    },
    {
      label: "Keep one line of alignment",
      body: "A single point where all four planes overlap, marked on the ground. It is the only place the four layers read as one shoe, and it is where the sequence ends rather than begins.",
    },
    {
      label: "Hold the structure to four posts",
      body: "The planes are the architecture; the structure should disappear. Four slender posts and no walls, so the pavilion reads as layers in the air rather than a building with a display inside it.",
    },
  ],
  axon: AXON_A,
  axonView: "-320 -250 640 400",
  axonReading:
    "Four planes, offset, on four posts. The dashed line is the alignment void — not a structural element, a sight line.",
  organisation: {
    zones: [
      { n: "01", name: "Arrival", at: [8, 78] },
      { n: "02", name: "Cutaway bench", at: [30, 52], accent: true },
      { n: "03", name: "Match wall", at: [55, 30] },
      { n: "04", name: "Try-on", at: [40, 88], ghost: true },
      { n: "A", name: "Alignment void", at: [78, 54], accent: true },
      { n: "05", name: "Exit check", at: [92, 80] },
      { n: "06", name: "Onward", at: [96, 20] },
    ],
    links: [
      { a: "01", b: "02", kind: "path" },
      { a: "02", b: "03", kind: "path" },
      { a: "03", b: "A", kind: "path" },
      { a: "A", b: "05", kind: "path" },
      { a: "05", b: "06", kind: "path" },
      { a: "02", b: "04", kind: "path" },
      { a: "04", b: "05", kind: "path" },
      { a: "01", b: "A", kind: "sight" },
      { a: "02", b: "06", kind: "apart" },
    ],
    reading:
      "A climb. Each step happens one level up from the last, so the sequence is read as vertical movement rather than as a route across a floor. The alignment void is a design addition, not an approved programme item.",
  },
  section: {
    elements: [
      { x: 6, w: 88, base: 0.72, h: 0.08, tone: "base", plane: true, label: "Outsole plane" },
      { x: 18, w: 76, base: 1.5, h: 0.08, tone: "module", plane: true, label: "Midsole plane" },
      { x: 10, w: 70, base: 2.2, h: 0.08, tone: "added", plane: true, label: "Plate plane" },
      { x: 24, w: 68, base: 2.9, h: 0.08, tone: "module", plane: true, label: "Upper plane" },
      { x: 62, w: 0.6, base: 0, h: 3.3, tone: "ghost" },
      { x: 30, w: 10, base: 0, h: 0.5, tone: "base", label: "Bench" },
    ],
    people: [16, 40, 68, 84],
    reading:
      "Low and close under the first plane; the ceiling lifts with each layer. At the void the stack opens overhead and the compression releases — the section is the argument.",
  },
  journey: JOURNEY,
  housing: [
    { n: "01", where: "On the ground, under the lowest plane — the lowest ceiling in the pavilion." },
    { n: "02", where: "At the outsole level, where the lugs are at eye height for someone seated." },
    { n: "03", where: "Along the underside of the midsole and plate planes, read from below." },
    { n: "04", where: "A floor-level spur outside the posts, so trying on does not block the climb." },
    { n: "05", where: "At the alignment void, where the visitor has just seen the shoe whole." },
    { n: "06", where: "Past the last post, at the edge of the footprint." },
  ],
  adjacency: {
    relations: [
      { a: "02", b: "03", kind: "direct", why: "One layer up: the bench's parts are read against the plane above it." },
      { a: "01", b: "05", kind: "apart", why: "Entry and exit check are at opposite ends of the climb." },
      { a: "04", b: "02", kind: "near", why: "The try-on spur leaves from the bench and returns to the sequence." },
    ],
    basis:
      "Design exploration. Sequence relations are derived from the approved S02-3 journey; the three relations above are this option's own spatial proposal and are not approved content.",
  },
  methods: {
    status: "design",
    ids: ["product"],
    note: "Named by the owner in the Phase 2 creative brief: Option A is product-driven. The method is a design method, not an engine input.",
  },
  material: [
    { label: "Planes", body: "Pale, matte, thin-edged sheet — read as material samples at building scale rather than as floors. Underside finished, because the underside is the exhibit." },
    { label: "Plate level", body: "The one dark, hard, reflective surface in the pavilion. It is the layer the product story turns on and the only one the eye should snap to." },
    { label: "Structure", body: "Thin, dark, matte. Deliberately unremarkable: four lines, no detail worth looking at." },
    { label: "Ground", body: "Loose, unfinished, event-surface. The pavilion does not bring its own floor." },
  ],
  atmosphere:
    "Overhead light only, washing down each plane's underside, so the layers glow and the structure disappears. Quiet, low-ceilinged, close — a workshop stacked four deep rather than a hall.",
  footprints: [
    {
      label: "Compact",
      note: "Two planes instead of four: outsole and plate. The alignment void survives because it is the idea; the midsole and upper levels fold into the bench as handled samples.",
      spec: {
        zones: [
          { n: "01", name: "Arrival", at: [12, 72] },
          { n: "02", name: "Cutaway bench", at: [44, 46], accent: true },
          { n: "A", name: "Alignment void", at: [78, 62], accent: true },
          { n: "05", name: "Exit check", at: [94, 30] },
        ],
        links: [
          { a: "01", b: "02", kind: "path" },
          { a: "02", b: "A", kind: "path" },
          { a: "A", b: "05", kind: "path" },
        ],
        reading: "Two levels, one void, one bench.",
      },
    },
    {
      label: "Expanded",
      note: "Four planes plus a fifth at ground level for the try-on spur, and the match wall doubles as the pavilion's weather edge on the windward side.",
      spec: {
        zones: [
          { n: "01", name: "Arrival", at: [6, 70] },
          { n: "02", name: "Bench", at: [26, 46], accent: true },
          { n: "03", name: "Match wall", at: [48, 22] },
          { n: "04", name: "Try-on", at: [34, 90] },
          { n: "A", name: "Void", at: [72, 50], accent: true },
          { n: "05", name: "Exit", at: [92, 74] },
          { n: "06", name: "Onward", at: [96, 16] },
        ],
        links: [
          { a: "01", b: "02", kind: "path" },
          { a: "02", b: "03", kind: "path" },
          { a: "03", b: "A", kind: "path" },
          { a: "A", b: "05", kind: "path" },
          { a: "05", b: "06", kind: "path" },
          { a: "02", b: "04", kind: "path" },
        ],
        reading: "Four levels, a ground-level spur, and a weather edge.",
      },
    },
  ],
  strengths: [
    "The architecture states the product argument before anyone has spoken: layers, separated, legible from below.",
    "It photographs. Four offset planes with light between them is a strong image from almost any angle, which matters for a partner site in a crowded week.",
    "It scales down without losing the idea — two planes and a void still say the same thing.",
  ],
  limits: [
    "Vertical circulation is the whole experience, which makes step-free access a design problem from the first sketch rather than a late fix. Any built version needs a level route to every reading position.",
    "Four raised planes outdoors are four wind surfaces. Structure that looks this light is unlikely to be this light.",
    "It is the most literal of the three. If the shoe's construction story changes, the building is wrong, where B and C would still work.",
  ],
};

/* ---------------------------------------------------------------------------
   OPTION B — The Motion Loop
   ------------------------------------------------------------------------ */

/* Three-quarters of a turn, spiralling inward, and deliberately not a full
   revolution: a path that crosses itself in plan is a path a visitor can
   take twice, which is the one thing a single directed route may not be. */
const LOOP: P3[] = sample((t) => {
  const a = Math.PI * 0.18 + t * Math.PI * 1.62;
  const r = 4.7 - 2.5 * t;
  return [Math.cos(a) * r, Math.sin(a) * r * 0.8, 0];
}, 64);

/** Wide at the entrance, shoulder-width at the bench, released at the end.
 *  The compression is in this function and nowhere else. */
const LOOP_W = (t: number) => 3.5 - 2.5 * Math.exp(-(((t - 0.66) / 0.19) ** 2));

const BENCH_AT = 42;
const BENCH = LOOP[BENCH_AT];

const SPUR: P3[] = sample(
  (t) => [LOOP[0][0] + t * 2.1, LOOP[0][1] - t * 2.6, 0],
  10,
);

const WALL_A = offsetAt(LOOP, 10, 1.9);
const WALL_B = offsetAt(LOOP, 22, 1.9);
const WALL_C = offsetAt(LOOP, 30, 1.6);

const AXON_B = (
  <>
    {/* No footprint rectangle. A loop needs no boundary to be read, and a
        drawn boundary is the quickest way for a conceptual diagram to start
        looking like a site plan. */}
    <Shape d={ribbon(SPUR, 1.4)} tone="ghost" face="top" />
    <Shape d={ribbon(LOOP, LOOP_W)} tone="module" face="top" />
    {/* The outer edge, raised: a parapet that carries the reading faces and
        closes the route where it narrows. */}
    <Shape d={ribbonEdge(LOOP, LOOP_W, 0.75)} tone="base" face="panel" />

    {/* The tightest turn is the quietest place, and the bench is in it. */}
    <Slab at={[BENCH[0] - 0.75, BENCH[1] - 0.5, 0]} size={[1.5, 1.0, 0.6]} tone="added" />

    {/* Reading faces on the outer face of the widest bend. */}
    <Panel from={WALL_A} to={WALL_B} h={1.9} tone="module" lines={4} />
    <Panel from={WALL_B} to={WALL_C} h={1.9} tone="module" lines={4} />

    <Note
      at={[BENCH[0], BENCH[1], 0.6]}
      to={[-10, -46]}
      text="02 Cutaway bench — the tight turn"
      anchor="end"
      accent
    />
    <Note at={WALL_B} to={[-28, -34]} text="03 Match wall" anchor="end" />
    <Note at={SPUR[SPUR.length - 1]} to={[22, 16]} text="04 Try-on spur" />
    <Note at={[LOOP[0][0], LOOP[0][1], 0.75]} to={[30, -14]} text="01 Arrival — widest" />
    <Note at={[LOOP[63][0], LOOP[63][1], 0]} to={[-44, 34]} text="05 Exit check" anchor="end" />

    <Crowd
      points={[
        [LOOP[2][0], LOOP[2][1] + 0.6, 0],
        [LOOP[16][0], LOOP[16][1] + 0.5, 0],
        [LOOP[30][0] + 0.4, LOOP[30][1], 0],
        [BENCH[0] + 1.2, BENCH[1] + 0.3, 0],
        [LOOP[56][0], LOOP[56][1] + 0.4, 0],
      ]}
    />
    <Figure at={[BENCH[0] - 1.3, BENCH[1] + 0.2, 0]} />
  </>
);

const OPTION_B: SpatialOption = {
  id: "cl-b",
  letter: "B",
  name: "The Motion Loop",
  driver: "Behaviour-driven",
  concept:
    "There are no rooms. One continuous path turns inward on itself, and everything happens on it. The path is wide and open where the visitor arrives, narrows as it turns, and is at its tightest where the shoe is taken apart — so attention is produced by the geometry rather than asked for by a sign. The loop then releases and returns, which means the exit check is on the way out rather than a detour.",
  moves: [
    {
      label: "One path, no doors",
      body: "A running experience with rooms in it is a shop. A single route means a visitor never chooses where to go, only how fast — which is the behaviour the brand is actually about.",
    },
    {
      label: "Compress at the moment that matters",
      body: "The path narrows to roughly a shoulder-width at the bench. Narrow slows people down and turns them toward each other; it is the oldest trick in exhibition design and the only one that works without a queue.",
    },
    {
      label: "Put the reading surface on the inside of the curve",
      body: "Walking a spiral inward, the wall on your inside shoulder is the one permanently in view and the one you turn toward at every step. The match wall runs along it, so reading happens without anyone being asked to turn around.",
    },
    {
      label: "Spur, not branch",
      body: "The optional try-on leaves the loop and returns to it at the exit, so a visitor who takes it is never behind the ones who did not.",
    },
  ],
  axon: AXON_B,
  axonView: "-320 -210 640 380",
  axonReading:
    "One ribbon, spiralling in. The raised inner face carries the reading surfaces; the green block is the bench at the tightest turn. The dashed spur is the optional try-on.",
  organisation: {
    zones: [
      { n: "01", name: "Arrival", at: [88, 76] },
      { n: "03", name: "Match wall", at: [22, 40] },
      { n: "02", name: "Cutaway bench", at: [52, 52], accent: true },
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
      "A spiral. Every zone is a stretch of one path, so nothing is adjacent to anything except what comes before and after it — except the bench, which is visible from the entrance across the turn.",
  },
  section: {
    elements: [
      { x: 2, w: 26, base: 0, h: 0.28, tone: "module", label: "Wide" },
      { x: 28, w: 18, base: 0, h: 0.28, tone: "module" },
      { x: 46, w: 12, base: 0, h: 0.5, tone: "added", label: "Bench" },
      { x: 58, w: 16, base: 0, h: 0.28, tone: "module" },
      { x: 74, w: 24, base: 0, h: 0.28, tone: "module", label: "Released" },
      { x: 4, w: 22, base: 2.5, h: 0.08, tone: "ghost", plane: true, label: "Open" },
      { x: 40, w: 24, base: 1.45, h: 0.08, tone: "base", plane: true, label: "Low" },
      { x: 76, w: 22, base: 2.5, h: 0.08, tone: "ghost", plane: true, label: "Open" },
      { x: 40, w: 0.7, base: 0, h: 1.45, tone: "base" },
      { x: 63, w: 0.7, base: 0, h: 1.45, tone: "base" },
    ],
    people: [12, 34, 52, 68, 88],
    reading:
      "Open sky at the ends, a low ceiling over the middle. The one covered stretch is the one where the visitor has to look down at a bench, and it is low on purpose.",
  },
  journey: JOURNEY,
  housing: [
    { n: "01", where: "The widest, most open stretch of the loop, straight off the site path." },
    { n: "02", where: "At the tightest turn, under the one low ceiling." },
    { n: "03", where: "Along the outer face of the widest bend, before the turn." },
    { n: "04", where: "A spur leaving the outside of the loop, rejoining at the exit." },
    { n: "05", where: "On the return stretch, where the loop releases." },
    { n: "06", where: "The loop's end, back beside its own entrance." },
  ],
  adjacency: {
    relations: [
      { a: "03", b: "02", kind: "direct", why: "Read then handle: the wall sets the question the bench answers." },
      { a: "02", b: "01", kind: "near", why: "Visible across the turn, so arrivals can see what they are walking toward." },
      { a: "04", b: "02", kind: "apart", why: "Trial is kept off the loop so it cannot interrupt the sequence." },
    ],
    basis:
      "Design exploration. Sequence relations are derived from the approved S02-3 journey; the three relations above are this option's own spatial proposal and are not approved content.",
  },
  methods: {
    status: "design",
    ids: ["behaviour"],
    note: "Named by the owner in the Phase 2 creative brief: Option B is behaviour-driven. The method is a design method, not an engine input.",
  },
  material: [
    { label: "Path surface", body: "One continuous poured or rolled surface, slightly resilient underfoot, changing texture only at the bench. The floor is the only material that goes everywhere." },
    { label: "Outer edge", body: "A low dark parapet, waist height, carrying the reading faces. Solid where the path compresses, open where it releases." },
    { label: "Bench", body: "The single saturated element in an otherwise monochrome route." },
    { label: "Cover", body: "A light tensioned canopy over the compressed stretch only. Everywhere else is open to the weather, which is the point." },
  ],
  atmosphere:
    "Daylight for most of the route, one deliberately darker, quieter stretch in the middle. Sound drops where the path narrows, which does more for attention than any graphic.",
  footprints: [
    {
      label: "Compact",
      note: "A half-loop rather than a spiral: arrival, compression, release. The match wall moves onto the inside face of the parapet, and the try-on spur is dropped.",
      spec: {
        zones: [
          { n: "01", name: "Arrival", at: [88, 70] },
          { n: "03", name: "Match wall", at: [54, 30] },
          { n: "02", name: "Bench", at: [26, 58], accent: true },
          { n: "05", name: "Exit check", at: [62, 90] },
        ],
        links: [
          { a: "01", b: "03", kind: "path" },
          { a: "03", b: "02", kind: "path" },
          { a: "02", b: "05", kind: "path" },
        ],
        reading: "One bend, one compression, one release.",
      },
    },
    {
      label: "Expanded",
      note: "A second, outer turn carrying a shakeout-run start and a gathering stretch, feeding the same inner spiral. The loop grows at its outside, never at its centre.",
      spec: {
        zones: [
          { n: "01", name: "Arrival", at: [92, 72] },
          { n: "G", name: "Gathering", at: [70, 92] },
          { n: "03", name: "Match wall", at: [26, 46] },
          { n: "02", name: "Bench", at: [54, 50], accent: true },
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
        reading: "Two turns: an outer social one, an inner explanatory one.",
      },
    },
  ],
  strengths: [
    "Throughput is designed in. A single directed route handles a race-week crowd without stewarding, and nobody doubles back into the people behind them.",
    "The explanation is carried by the body rather than by signage, which is the only version of this that works across languages.",
    "It is the most adaptable to an irregular allocated footprint: a loop can be stretched, bent or flattened and still be a loop.",
  ],
  limits: [
    "One path means one pace. A visitor who wants to stay at the bench holds up everyone behind them, and the compression that creates attention also creates the queue.",
    "A single route is a single point of failure for accessibility: if the compressed stretch is too narrow for a wheelchair, the design has excluded someone from the whole experience, not from one part of it.",
    "The idea is almost invisible from outside. Unlike A, it gives the partner site no silhouette.",
  ],
};

/* ---------------------------------------------------------------------------
   OPTION C — The Runner's Terrain
   ------------------------------------------------------------------------ */

const T1 = ring(0, 0, 5.4, 4.0, 0, 40, 3.2);
const T2 = ring(0.3, -0.2, 4.0, 2.9, 0.5, 40, 3.0);
const T3 = ring(0.7, -0.4, 2.4, 1.7, 1.0, 40, 2.8);

const AXON_C = (
  <>
    <Field points={T1} tone="ground" />
    <Edge points={T1} close />
    <Field points={T2} tone="module" />
    <Edge points={T2} close />
    <Field points={T3} tone="base" />

    {/* Benches set into the terrace edges: seating on one side, display on
        the other. The terrain is the furniture. */}
    <Slab at={[-3.6, 1.4, 0]} size={[2.2, 0.8, 0.5]} tone="added" />
    <Slab at={[1.6, 1.9, 0]} size={[2.0, 0.8, 0.5]} tone="added" />
    <Slab at={[-1.1, -2.6, 0.5]} size={[2.4, 0.8, 0.5]} tone="added" />

    {/* One canopy, over the middle terrace only. */}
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

    <Note at={[0.7, -0.4, 1.0]} to={[4, -58]} text="Summit deck" anchor="middle" accent />
    <Note at={[-3.6, 2.2, 0.5]} to={[-26, 10]} text="02 Cutaway benches" anchor="end" />
    <Note at={[5.4, 0, 0]} to={[26, 16]} text="01 Arrival terrace" />
    <Note at={[3.0, -2.2, 3.4]} to={[24, -20]} text="Canopy, middle only" />

    <Crowd
      points={[
        [-4.2, 2.6, 0],
        [-1.6, 3.3, 0],
        [2.6, 2.5, 0],
        [-2.2, 0.6, 0.5],
        [2.0, 0.8, 0.5],
        [0.6, -0.9, 1.0],
        [1.5, -0.2, 1.0],
      ]}
    />
  </>
);

const OPTION_C: SpatialOption = {
  id: "cl-c",
  letter: "C",
  name: "The Runner's Terrain",
  driver: "Context-driven · Social-driven",
  concept:
    "Not a pavilion on the ground but a piece of made ground. Three stepped terraces rise out of the site; the cutaway benches are set into their edges, so the same step is a seat on one side and a display on the other. One canopy covers the middle terrace. The top is left open and empty — a place to stand with other people and look out at the valley the race runs through, which is the only part of the design the brand does not supply.",
  moves: [
    {
      label: "Make ground, not a building",
      body: "A race week is already full of structures. A stepped landform reads as terrain at a trail event rather than as another branded box, and it has no front — people arrive from wherever they are coming from.",
    },
    {
      label: "Use the step twice",
      body: "Every terrace edge is a seat facing out and a working surface facing in. That is what lets an explanation happen without building a room for it, and it is the move that makes the whole thing modular.",
    },
    {
      label: "Cover the middle, not the top",
      body: "Shelter where the work is done — handling parts in the rain is the failure mode. The summit stays open, because a gathering place with a roof is a tent and a gathering place without one is a viewpoint.",
    },
    {
      label: "Build it from staging decks",
      body: "Standard event decking at three heights. No bespoke structure, no engineering claim, and a footprint that can lose or gain a terrace without redesign.",
    },
  ],
  axon: AXON_C,
  axonView: "-320 -230 640 400",
  axonReading:
    "Three terraces, benches cut into their edges, one canopy over the middle. The top deck is empty by design.",
  organisation: {
    zones: [
      { n: "01", name: "Arrival", at: [10, 86] },
      { n: "02", name: "Cutaway benches", at: [34, 58], accent: true },
      { n: "03", name: "Match wall", at: [60, 70] },
      { n: "04", name: "Try-on", at: [14, 44], ghost: true },
      { n: "S", name: "Summit deck", at: [62, 18], accent: true },
      { n: "05", name: "Exit check", at: [88, 54] },
      { n: "06", name: "Onward", at: [92, 88] },
    ],
    links: [
      { a: "01", b: "02", kind: "path" },
      { a: "02", b: "03", kind: "path" },
      { a: "03", b: "S", kind: "path" },
      { a: "S", b: "05", kind: "path" },
      { a: "05", b: "06", kind: "path" },
      { a: "02", b: "04", kind: "path" },
      { a: "01", b: "S", kind: "sight" },
      { a: "02", b: "S", kind: "sight" },
    ],
    reading:
      "Concentric. Everything faces the summit and the summit faces outward, so a visitor low on the terrain can always see where the sequence ends. The summit deck is a design addition, not an approved programme item.",
  },
  section: {
    elements: [
      { x: 0, w: 100, base: 0, h: 0.34, tone: "ground" },
      { x: 14, w: 72, base: 0.34, h: 0.34, tone: "module" },
      { x: 34, w: 34, base: 0.68, h: 0.34, tone: "base", label: "Summit" },
      { x: 16, w: 8, base: 0.34, h: 0.4, tone: "added", label: "Bench" },
      { x: 76, w: 8, base: 0.34, h: 0.4, tone: "added" },
      { x: 18, w: 64, base: 2.3, h: 0.08, tone: "module", plane: true, label: "Canopy" },
      { x: 18, w: 0.7, base: 0.68, h: 1.62, tone: "base" },
      { x: 81, w: 0.7, base: 0.68, h: 1.62, tone: "base" },
    ],
    people: [8, 26, 48, 58, 90],
    reading:
      "The section is a hill with a roof over its waist. Nobody is ever more than one step above or below the next person, which is what keeps a gathering place from becoming a stage.",
  },
  journey: JOURNEY,
  housing: [
    { n: "01", where: "The lowest terrace, on whichever side the visitor arrives from — there is no front." },
    { n: "02", where: "Benches cut into the first and second terrace edges, sheltered by the canopy." },
    { n: "03", where: "The riser of the second terrace, read while seated on the first." },
    { n: "04", where: "A flat bay off the lowest terrace, level with the site path." },
    { n: "05", where: "At the step down from the summit, where people are already pausing." },
    { n: "06", where: "The outer edge, at any point around the terrain." },
  ],
  adjacency: {
    relations: [
      { a: "02", b: "03", kind: "direct", why: "The riser a visitor reads is the back of the bench they sit at." },
      { a: "01", b: "02", kind: "near", why: "One step apart, so arrival is already within earshot of the explanation." },
      { a: "04", b: "01", kind: "near", why: "Trial stays at ground level, next to arrival rather than above it." },
    ],
    basis:
      "Design exploration. Sequence relations are derived from the approved S02-3 journey; the three relations above are this option's own spatial proposal and are not approved content.",
  },
  methods: {
    status: "design",
    ids: ["context", "social"],
    note: "Named by the owner in the Phase 2 creative brief: Option C is context-driven and social-driven. Both are design methods, not engine inputs.",
  },
  material: [
    { label: "Terraces", body: "Standard event staging deck, dark and unfinished, with its edge profile left visible. It should look assembled, not built." },
    { label: "Bench inserts", body: "The one worked element: a hard pale surface set flush into the deck, lit from above." },
    { label: "Canopy", body: "A single translucent plane, flat rather than peaked, so it reads as cover and not as a marquee." },
    { label: "Summit", body: "Nothing. No surface, no graphic, no structure — the material of the summit is the view." },
  ],
  atmosphere:
    "Open, weather-exposed, loud at the edges and quiet in the covered middle. In the evening the canopy is the only lit element and the terrain reads as a lit shelf on a dark hillside.",
  footprints: [
    {
      label: "Compact",
      note: "Two terraces, no canopy, benches on the lower edge only. The summit becomes the upper terrace itself, so the gathering idea survives even at the smallest size.",
      spec: {
        zones: [
          { n: "01", name: "Arrival", at: [12, 80] },
          { n: "02", name: "Benches", at: [44, 52], accent: true },
          { n: "S", name: "Upper deck", at: [76, 26], accent: true },
          { n: "05", name: "Exit check", at: [90, 70] },
        ],
        links: [
          { a: "01", b: "02", kind: "path" },
          { a: "02", b: "S", kind: "path" },
          { a: "S", b: "05", kind: "path" },
          { a: "01", b: "S", kind: "sight" },
        ],
        reading: "Two steps and a view.",
      },
    },
    {
      label: "Expanded",
      note: "A fourth terrace at the base carrying the try-on bay and a shakeout-run gathering edge, and a second canopy. The terrain grows downward and outward, never upward.",
      spec: {
        zones: [
          { n: "01", name: "Arrival", at: [8, 88] },
          { n: "04", name: "Try-on", at: [10, 50] },
          { n: "G", name: "Shakeout edge", at: [34, 92] },
          { n: "02", name: "Benches", at: [36, 58], accent: true },
          { n: "03", name: "Match wall", at: [60, 72] },
          { n: "S", name: "Summit", at: [64, 16], accent: true },
          { n: "05", name: "Exit check", at: [90, 50] },
          { n: "06", name: "Onward", at: [94, 86] },
        ],
        links: [
          { a: "01", b: "G", kind: "path" },
          { a: "01", b: "02", kind: "path" },
          { a: "02", b: "03", kind: "path" },
          { a: "03", b: "S", kind: "path" },
          { a: "S", b: "05", kind: "path" },
          { a: "05", b: "06", kind: "path" },
          { a: "01", b: "04", kind: "path" },
        ],
        reading: "A base terrace for gathering, three above it for explanation.",
      },
    },
  ],
  strengths: [
    "It is the only one of the three that gives the brand something at race week that is not about the brand — a place to stand and watch, which is what people at a trail event actually want.",
    "Modular by construction. Terraces can be added or removed to suit whatever footprint the partner allocation turns out to be, without changing the idea.",
    "It handles a crowd and a quiet hour equally well. An empty loop looks abandoned; an empty hillside looks like a hillside.",
  ],
  limits: [
    "Stepped ground is the hardest of the three to make step-free, and a ramped route around a small terrain eats most of the footprint. This is the option most likely to need a redesign once access is taken seriously.",
    "The product explanation is the weakest of the three — it is a landscape with benches in it, and the shoe has to work harder to hold attention against a view.",
    "It depends on the site. On a flat, enclosed, viewless allocation the central idea loses most of its force, and nothing about the 2027 allocation is published.",
  ],
};

export const CUTAWAY_LAB_OPTIONS: SpatialOption[] = [OPTION_A, OPTION_B, OPTION_C];

export const CUTAWAY_LAB = {
  case: { id: "s02-3", code: "S02-3", href: "/scenarios/s02-3", brand: "HOKA" },
  title: "Open the Race Shoe.",
  concept: "Cutaway Lab",
  headline: "One recommendation. Three architectures.",
  lede:
    "The strategy is approved and it does not change here: turn HOKA's race-week site into a cutaway lab, where visitors take one race shoe apart and match each part to what HOKA says it does. What follows is three different ways to build that — a stack, a loop and a terrain — each housing the same six-step journey.",
  constraint:
    "All three are conceptual design explorations. No venue, footprint, dimension or engineering is proposed, no UTMB venue allocation is assumed, and nothing here is approved content. HOKA's 2027 footprint and the scope of its title rights are unpublished.",
};
