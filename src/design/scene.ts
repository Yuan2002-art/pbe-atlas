import { iso, type P2, type P3 } from "@/design/projection";

/* ===========================================================================
   One scene, three drawings.

   WHY THIS EXISTS

   The owner asked for a conceptual plan, a conceptual axonometric and an
   illustrated journey on all eleven cases. Drawn separately that is
   thirty-three drawings, and the first time one of them is edited the
   three stop agreeing: a plan with four plinths beside an axonometric with
   three is worse than either on its own, because a reader cannot tell
   which one is the proposal.

   So a case authors ONE scene — what stands on the floor, where, how big,
   and what a visitor does there — and the plan, the axonometric and the
   journey vignettes are all drawn from it. They cannot disagree, in the
   same way the Field Notes day sequence cannot state a panel count the
   drawing contradicts. Rule 10's corollary, applied to a drawing.

   WHAT A SCENE UNIT IS

   Roughly a metre, and deliberately only roughly. Nothing here is
   dimensioned and every drawing says so inside its own viewBox. The unit
   exists so the parts of one drawing relate to each other and so a figure
   can be 1.7 of them tall — which is the only scale reference these
   drawings have, and the one thing `scale.ts` says must be measured.

   WHAT A SCENE MAY AND MAY NOT HOLD

   May: conceptual geometry — arrangement, adjacency, sequence, relative
   size, what is fixed and what moves. The owner authorised exactly this in
   the Phase 2 creative brief.

   May not: a confirmed venue dimension, a site plan, a permission, a
   technical specification or an engineering solution. Where a venue is
   real but its layout is unknown — which is every case here — the room is
   drawn ghost and labelled as an indicative extent, never as a survey.

   THE ROOM IS ALWAYS GHOST. TLR designs what stands on a floor somebody
   else owns. A scene whose room is drawn solid is a scene that has drifted
   into designing the building.
   =========================================================================== */

export type Tone = "base" | "module" | "added" | "ground" | "ghost";

/** What kind of thing it is. The form decides how both renderers draw it,
 *  so a case never says "draw this as a rectangle" — it says what it is. */
export type Form =
  /** A solid at furniture height: plinth, table, bench, platform, tray. */
  | "block"
  /** A standing plane: a reading wall, an exhibition panel, a screen, a
   *  rail. Stands along its longer footprint axis. */
  | "panel"
  /** A flat marking on the floor: a mat, a zone, a protected area. */
  | "plate"
  /** An open frame with nothing enclosed — the mark for fixed
   *  infrastructure in a drawing where everything else can be carried. */
  | "cage"
  /** Several small movable pieces: stools, modules, sample boxes. */
  | "cluster"
  /** A band that bends — HOKA's Motion Loop is "one gentle curve" and
   *  Field Notes' accessible route is "continuous"; neither is a rectangle
   *  and drawing either as one would lose the only thing it states.
   *  Takes `path` as its centre line and `width` across it; `at` and
   *  `size` stay the bounding box, as they are for every other form, so
   *  framing and labelling need no special case. */
  | "ribbon";

export interface Element {
  /** The approved journey node(s) this element houses, where it houses
   *  any. The journey vignettes are generated from this link, so a node
   *  with no element is a node with no picture — never a picture invented
   *  for it. A list where one element carries two approved steps: the
   *  Field Notes panels are both where a reviewed note is placed and where
   *  the next morning's visitor reads it. */
  node?: string | string[];
  /** What it is, in the case's own approved words. */
  name: string;
  /** Plan origin — the near-left corner of the footprint, scene units. */
  at: readonly [number, number];
  /** Footprint, scene units: width along x, depth along y. */
  size: readonly [number, number];
  /** Height. Omitted means the form decides: a block is 0.9, a panel 2.1,
   *  a plate 0, a cage 2.4, a cluster 0.45. */
  h?: number;
  /** Base height, where the thing sits on something else. */
  z?: number;
  form?: Form;
  tone?: Tone;
  /** The element the concept turns on. Drawn in Signal Green, and there
   *  should be one or two in a scene, never six. */
  accent?: boolean;
  /** One plain sentence: what a visitor does here. Printed in the key
   *  under the drawing and, where this element houses an approved step, on
   *  that step's journey card. */
  does?: string;
  /** The journey's action label — a verb, where the key's `name` is a
   *  noun. "Explore" happens at the "Discovery Table".
   *
   *  THE TWO VOCABULARIES ARE DELIBERATE. The owner asked for the spatial
   *  key to name things and the journey to name actions, and for their
   *  numbering not to be confused: a key number points at an object in a
   *  drawing, a journey number points at a step in a sequence. The
   *  approved node name stays in the data and is what a handoff cites. */
  act?: string;
  /** A shorter name for the drawing, where the full one is a sentence.
   *  The key under the drawing always prints `name`. */
  short?: string;
  /** cluster: how many pieces. panel: how many ruled lines. */
  parts?: number;
  /** ribbon: the centre line it follows, in scene units. */
  path?: readonly (readonly [number, number])[];
  /** ribbon: how wide the band is, across the path. */
  width?: number;
}

/** A room that already exists. Several where the case is distributed —
 *  S01-5 runs in four neighbourhoods and one finale venue, and forcing
 *  that into a single fictional room would be inventing the thing the
 *  research is careful not to claim. */
export interface Room {
  name: string;
  at: readonly [number, number];
  size: readonly [number, number];
  /** Where a visitor comes in, on the boundary. Drawn as a gap and an
   *  arrow rather than a door, because a door is a building element. */
  entry?: readonly [number, number];
  /** One line under the name — what is known about it, or that nothing is. */
  note?: string;
}

/** A line a visitor walks. `label` names it; `dashed` marks the optional
 *  branch, which the approved journey states and this never invents. */
export interface Route {
  points: readonly (readonly [number, number])[];
  label?: string;
  dashed?: boolean;
}

export interface Scene {
  /** The case this belongs to, so the validator can pair them. */
  caseId: string;
  /** The handoff stem, because an approved journey node's id is
   *  `${stem}-${handoff id}` and an element names the handoff id alone.
   *  `npm run validate` resolves every element's node through this, so a
   *  mistyped id is a failed build rather than a missing picture. */
  stem: string;
  /** The approved spatial principle, in the handoff's own words. */
  principle: string;
  rooms: Room[];
  elements: Element[];
  routes: Route[];
  /** Where visitors stand. The only scale reference in the drawing. */
  people: readonly (readonly [number, number])[];
  /** The frame for the plan, in scene units: [x, y, w, d]. */
  extent: readonly [number, number, number, number];
  /** What this drawing does not state. Printed under both views. */
  note?: string;
  /** Other arrangements of the same room.
   *
   *  THREE APPROVED SPECS ASK FOR THIS AND IT IS NOT A CONVENIENCE. S01-1's
   *  principle diagram is "three variants side by side"; S01-4's is "round
   *  mode vs between rounds"; HOKA's conditions record a compact and an
   *  expanded arrangement, both hypothetical. Drawn as separate scenes they
   *  would drift apart; drawn as arrangements of one scene they share the
   *  room, the scale and the viewpoint, which is the only way a reader can
   *  see what actually changed. */
  arrangements?: Arrangement[];
}

export interface Arrangement {
  label: string;
  /** What is different about it, and what is not claimed. */
  note?: string;
  /** The elements in this arrangement — the whole set, not a patch. A
   *  patch would make the difference between two arrangements a thing a
   *  reader has to reconstruct. */
  elements: Element[];
  routes?: Route[];
  people?: readonly (readonly [number, number])[];
}

/** One arrangement, as a scene the ordinary renderers can draw. */
export function arrangementScene(scene: Scene, a: Arrangement): Scene {
  return {
    ...scene,
    elements: a.elements,
    routes: a.routes ?? scene.routes,
    people: a.people ?? scene.people,
    arrangements: undefined,
  };
}

/* ---- Defaults ------------------------------------------------------------
   Heights by form, so a case file says what a thing is and not how tall it
   is. A case may override any of them; what it may not do is leave a
   height to chance, because an unstated height is how a bench became a
   building the first time round. */

const FORM_HEIGHT: Record<Form, number> = {
  block: 0.9,
  panel: 2.1,
  plate: 0.02,
  cage: 2.4,
  cluster: 0.45,
  ribbon: 0.02,
};

const FORM_TONE: Record<Form, Tone> = {
  block: "module",
  panel: "module",
  plate: "ground",
  cage: "base",
  cluster: "module",
  ribbon: "added",
};

export function formOf(e: Element): Form {
  return e.form ?? "block";
}

export function heightOf(e: Element): number {
  return e.h ?? FORM_HEIGHT[formOf(e)];
}

export function toneOf(e: Element): Tone {
  if (e.accent) return "added";
  return e.tone ?? FORM_TONE[formOf(e)];
}

export function baseOf(e: Element): number {
  return e.z ?? 0;
}

/** The centre of a footprint, in scene units. */
export function centreOf(e: Element): readonly [number, number] {
  return [e.at[0] + e.size[0] / 2, e.at[1] + e.size[1] / 2];
}

/** The point a label or a vignette hangs off: the top of the near corner,
 *  which is where the eye lands on an isometric box. */
export function anchorOf(e: Element): P3 {
  const [cx, cy] = centreOf(e);
  return [cx, cy, baseOf(e) + heightOf(e)];
}

/* ---- Panels --------------------------------------------------------------
   A panel stands along its longer footprint axis. Returning the two ground
   points rather than the footprint means both renderers agree about which
   way a reading wall faces without either of them guessing. */

export function panelRun(e: Element): [P3, P3] {
  const [x, y] = e.at;
  const [w, dp] = e.size;
  const z = baseOf(e);
  return w >= dp
    ? [
        [x, y + dp / 2, z],
        [x + w, y + dp / 2, z],
      ]
    : [
        [x + w / 2, y, z],
        [x + w / 2, y + dp, z],
      ];
}

/* ---- Clusters ------------------------------------------------------------
   Movable pieces are drawn as pieces. A cluster laid out on a grid inside
   its own footprint is the one case where geometry is generated rather
   than authored — and it is generated deterministically from the count and
   the footprint, so the plan and the axonometric place the same stools in
   the same spots. */

export function clusterPieces(e: Element): { at: readonly [number, number]; size: readonly [number, number] }[] {
  const n = Math.max(1, e.parts ?? 4);
  const cols = Math.ceil(Math.sqrt(n));
  const rows = Math.ceil(n / cols);
  const [w, dp] = e.size;
  const cw = w / cols;
  const cd = dp / rows;
  const pad = 0.18;
  const out: { at: readonly [number, number]; size: readonly [number, number] }[] = [];
  for (let i = 0; i < n; i++) {
    const c = i % cols;
    const r = Math.floor(i / cols);
    out.push({
      at: [e.at[0] + c * cw + cw * pad, e.at[1] + r * cd + cd * pad],
      size: [cw * (1 - pad * 2), cd * (1 - pad * 2)],
    });
  }
  return out;
}

/* ---- Draw order ----------------------------------------------------------
   Far to near, by x + y — the depth axis of a 30° isometric. Six to twelve
   elements per scene, so this is a sort a reader can check by eye, which
   is the only kind of mechanism this project keeps. */

export function backToFront(elements: Element[]): Element[] {
  return [...elements].sort((a, b) => {
    const da = a.at[0] + a.size[0] / 2 + (a.at[1] + a.size[1] / 2);
    const db = b.at[0] + b.size[0] / 2 + (b.at[1] + b.size[1] / 2);
    return db - da;
  });
}

/* ---- Framing -------------------------------------------------------------
   A vignette crops to one element. The viewBox is computed from the
   projected corners of that element plus a margin, so a tall panel and a
   low bench both arrive at a sensible frame without a per-node viewBox in
   eleven case files. */

export function isoBounds(points: readonly P3[], k?: number): { x: number; y: number; w: number; h: number } {
  const ps: P2[] = points.map((p) => iso(p, k));
  const xs = ps.map((p) => p[0]);
  const ys = ps.map((p) => p[1]);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
}

export function cornersOf(e: Element): P3[] {
  const [x, y] = e.at;
  const [w, dp] = e.size;
  const z0 = baseOf(e);
  const z1 = z0 + heightOf(e);
  const out: P3[] = [];
  for (const zz of [z0, z1]) {
    out.push([x, y, zz], [x + w, y, zz], [x + w, y + dp, zz], [x, y + dp, zz]);
  }
  return out;
}

export function nodesOf(e: Element): string[] {
  return e.node === undefined ? [] : Array.isArray(e.node) ? e.node : [e.node];
}

/* ---- The key -------------------------------------------------------------
   AN ANNOTATED PLAN IS A PLAN NOBODY CAN READ. The first version hung a
   leader and a sentence off every element, and on a drawing with ten
   elements the sentences crossed each other and the room note. So the
   drawing carries numbers and the names go in a key underneath — which is
   how an architectural drawing has always solved this, and which has the
   side effect that the plan and the axonometric can share one numbering
   and be read against each other.

   Numbered in authored order, and only where the element has a name: the
   fourth stool in a cluster is not a thing to number. */

export interface Keyed {
  n: number;
  el: Element;
}

export function keyOf(elements: Element[]): Keyed[] {
  let n = 0;
  const out: Keyed[] = [];
  for (const el of elements) {
    if (!el.name) continue;
    n += 1;
    out.push({ n, el });
  }
  return out;
}

/* Two elements can share a centre — a table inside a zone, a bench on a
   platform — and two numbers on the same spot is one number nobody can
   read. So a later number is pushed clear of an earlier one, the same way
   `card.ts` spreads map pins that share a coordinate. Deterministic, and
   in screen units because that is where the collision happens. */
export function spread(points: P2[], gap = 19): P2[] {
  const out: P2[] = [];
  for (const p of points) {
    let [x, y] = p;
    let guard = 0;
    while (out.some((q) => Math.hypot(q[0] - x, q[1] - y) < gap) && guard < 12) {
      y += gap;
      guard += 1;
    }
    out.push([x, y]);
  }
  return out;
}

export function numberOf(elements: Element[], el: Element): number | null {
  return keyOf(elements).find((k) => k.el === el)?.n ?? null;
}

/** Elements that house a given approved journey node. `node` may be the
 *  handoff's own id (`N3`) or the full journey id (`S01-1-N3`). */
export function elementsFor(scene: Scene, node: string): Element[] {
  const bare = node.startsWith(`${scene.stem}-`) ? node.slice(scene.stem.length + 1) : node;
  return scene.elements.filter((e) => nodesOf(e).includes(bare));
}

/** Every approved node this scene houses, as full journey ids. */
export function housedNodes(scene: Scene): string[] {
  return Array.from(
    new Set(scene.elements.flatMap((e) => nodesOf(e).map((n) => `${scene.stem}-${n}`))),
  );
}

/* ---- The stamps ----------------------------------------------------------
   Inside the viewBox on every drawing, for the reason the design layer
   already records: a caption can be cropped out of a screenshot and a line
   in the picture cannot. */

export const PLAN_STAMP = "Conceptual layout · not to scale";
export const AXON_STAMP = "Conceptual · not to scale";
export const SCENE_STAMP = "Conceptual · no dimensions";

export const SCENE_BASIS =
  "Drawn by TLR from the approved programme, adjacency and spatial principle. The arrangement, the geometry and the relative sizes are design proposals, not research findings; the venue is drawn as an indicative extent because its real layout is not documented.";
