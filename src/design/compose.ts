import type { Element, Room, Route, Scene } from "@/design/scene";

/* ===========================================================================
   Several scenes, laid out as one drawing.

   WHY A MODEL NEEDS A PICTURE OF ITSELF

   A model is a claim about difference: one partnership read from five
   desks returns five different briefs, and the five spatial answers are
   the clearest statement of how far apart they are. The picture at the
   head of that model therefore has to be the five, not one of them. Using
   one case's drawing made the model look like that case — the same
   mistake, in a different direction, as using a photograph of the wrong
   race week.

   HOW IT IS DONE, AND WHAT IT IS NOT

   The five scenes are moved, not redrawn. Each one is translated onto a
   cell of a grid in the ground plane and the result is one `Scene` the
   ordinary renderers can draw — so the composite is literally the same
   geometry the case pages show, at the same scale, from the same
   viewpoint, and it cannot drift from them. There is no second copy of
   anything and no drawing code here at all.

   The cells are uniform, sized to the largest extent in the set. That
   wastes space around the smaller scenes and it is the right trade: a
   grid of cells sized to their own contents would show five arrangements
   at five scales, and the one thing this picture is for is comparing
   them.
   =========================================================================== */

type Pt = readonly [number, number];

function shiftPt(p: Pt, dx: number, dy: number): readonly [number, number] {
  return [p[0] + dx, p[1] + dy];
}

function shiftRoom(r: Room, dx: number, dy: number): Room {
  return {
    ...r,
    at: shiftPt(r.at, dx, dy),
    entry: r.entry ? shiftPt(r.entry, dx, dy) : undefined,
  };
}

function shiftElement(e: Element, dx: number, dy: number): Element {
  return {
    ...e,
    at: shiftPt(e.at, dx, dy),
    path: e.path ? e.path.map((p) => shiftPt(p, dx, dy)) : undefined,
  };
}

function shiftRoute(r: Route, dx: number, dy: number): Route {
  return { ...r, points: r.points.map((p) => shiftPt(p, dx, dy)) };
}

/** One scene, moved. Everything that carries a ground coordinate moves;
 *  nothing that carries a height does, because the cells are side by side
 *  and not stacked. */
export function translateScene(scene: Scene, dx: number, dy: number): Scene {
  const [x, y, w, d] = scene.extent;
  return {
    ...scene,
    rooms: scene.rooms.map((r) => shiftRoom(r, dx, dy)),
    elements: scene.elements.map((e) => shiftElement(e, dx, dy)),
    routes: scene.routes.map((r) => shiftRoute(r, dx, dy)),
    people: scene.people.map((p) => shiftPt(p, dx, dy)),
    extent: [x + dx, y + dy, w, d],
    /* Arrangements are alternatives to this scene, and a composite shows
       one arrangement of each. Carrying them through would offer a
       switcher for a drawing that is not switchable. */
    arrangements: undefined,
  };
}

/** Several scenes on a grid, as one scene.
 *
 *  `caseId`, `stem` and `principle` come from the first, and nothing
 *  reads them on a composite — the composite is drawn `compact`, with no
 *  key and no numbers, because a key over five arrangements would number
 *  forty elements and name none of them usefully. */
export function mergeScenes(scenes: Scene[], cols = 3, gap = 3): Scene {
  if (scenes.length === 0) {
    throw new Error("compose.ts: mergeScenes needs at least one scene");
  }
  const cellW = Math.max(...scenes.map((s) => s.extent[2]));
  const cellD = Math.max(...scenes.map((s) => s.extent[3]));

  const rooms: Room[] = [];
  const elements: Element[] = [];
  const routes: Route[] = [];
  const people: Pt[] = [];

  scenes.forEach((s, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    /* Centre each scene in its cell, so a small arrangement sits in the
       middle of its square rather than in the corner of it. */
    const dx = col * (cellW + gap) - s.extent[0] + (cellW - s.extent[2]) / 2;
    const dy = row * (cellD + gap) - s.extent[1] + (cellD - s.extent[3]) / 2;
    const t = translateScene(s, dx, dy);
    rooms.push(...t.rooms);
    elements.push(...t.elements);
    routes.push(...t.routes);
    people.push(...t.people);
  });

  const usedCols = Math.min(cols, scenes.length);
  const rows = Math.ceil(scenes.length / cols);

  return {
    ...scenes[0],
    rooms,
    elements,
    routes,
    people,
    extent: [0, 0, usedCols * cellW + (usedCols - 1) * gap, rows * cellD + (rows - 1) * gap],
    arrangements: undefined,
  };
}
