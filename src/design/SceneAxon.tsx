import { Axon, Edge, Figure, Panel, Plate, Shape, Slab } from "@/design/Axon";
import { bandFor, poseForPoint } from "@/design/materials";
import { heightAt, poseAt } from "@/design/people";
import { iso, K, ribbon, type P3 } from "@/design/projection";
import {
  anchorOf,
  backToFront,
  keyOf,
  spread,
  baseOf,
  centreOf,
  clusterPieces,
  cornersOf,
  elementsFor,
  formOf,
  heightOf,
  isoBounds,
  panelRun,
  toneOf,
  type Element,
  type Room,
  type Scene,
} from "@/design/scene";

/* ===========================================================================
   The conceptual axonometric — the same scene, at 30°.

   NOTHING HERE DECIDES ANYTHING. Every box, every panel and every figure
   is a scene element projected by `projection.ts` at the one angle the
   whole site uses, so an axonometric of Case A and an axonometric of Case
   B can be compared because they are literally drawn from the same
   viewpoint. The owner named the HOKA drawing system as the preferred
   reference; this is that system, generalised so eleven cases can use it.

   DRAW ORDER is far to near by x + y, computed in `scene.ts`. Six to
   twelve elements per scene makes that a sort a reader can check by eye,
   which is the only kind of mechanism this project keeps.

   THE ROOM IS GHOST AND THE PEOPLE ARE MEASURED — the two marks that keep
   a drawing of an installation from reading as a drawing of a building.
   The figures take a height in scene units, so they are 1.7 of whatever
   the geometry is authored in, every time.
   =========================================================================== */

export function SceneAxon({
  scene,
  className,
  compact,
  label = null,
  uniform,
}: {
  scene: Scene;
  className?: string;
  /** A thumbnail: no leader labels, so a card-sized drawing is a shape. */
  compact?: boolean;
  label?: string | null;
  /** A shared viewBox size, from `axonExtent` across several scenes. Each
   *  drawing is then centred inside the same box, so five drawings side by
   *  side are at ONE scale and a big arrangement looks big. Without it every
   *  drawing is framed to its own contents and the five are incomparable. */
  uniform?: { w: number; h: number };
}) {
  const view = frameFor(scene, compact, uniform);

  return (
    <Axon view={view} label={label} className={compact ? "ax--thumb" : undefined}>
      {scene.rooms.map((r, i) => (
        <RoomGhost key={i} room={r} />
      ))}

      {scene.routes.map((r, i) => (
        <Edge
          key={`r${i}`}
          points={r.points.map((p) => [p[0], p[1], 0.01] as P3)}
          tone={r.dashed ? "ghost" : "added"}
          dashed={r.dashed}
        />
      ))}

      {backToFront(scene.elements).map((e, i) => (
        <ElementSolid key={`${e.name}-${i}`} el={e} />
      ))}

      {/* The people are doing what the thing they are standing at is
          for — see `poseForPoint`. Nothing is chosen per drawing. */}
      {scene.people.map((p, i) => (
        <Figure
          key={`p${i}`}
          at={[p[0], p[1], 0]}
          flip={i % 2 === 1}
          pose={poseForPoint(scene, p, i)}
          h={1.7 * heightAt(i)}
        />
      ))}

      {!compact &&
        (() => {
          const keyed = keyOf(scene.elements);
          const marks = spread(
            keyed.map((k) => {
              const [sx, sy] = iso(anchorOf(k.el));
              return [sx, sy - 11] as [number, number];
            }),
          );
          return keyed.map((k, i) => (
            <AxonNumber key={k.n} n={k.n} el={k.el} at={marks[i]} />
          ));
        })()}

    </Axon>
  );
}

/* ---- Numbers --------------------------------------------------------------
   The same numbering as the plan, computed from the same list by the same
   function. Drawn in screen space at the element's own anchor, so a number
   sits on the thing it names whatever the projection does to it. */

function AxonNumber({ n, el, at }: { n: number; el: Element; at: readonly [number, number] }) {
  const [sx, sy] = iso(anchorOf(el));
  const [mx, my] = at;
  const moved = Math.abs(my - (sy - 11)) > 1;
  return (
    <g className={`ax__num${el.accent ? " ax__num--on" : ""}`}>
      {moved && (
        <path className="ax__num-lead" d={`M${Math.round(sx)} ${Math.round(sy)} L${Math.round(mx)} ${Math.round(my)}`} />
      )}
      <circle cx={Math.round(mx)} cy={Math.round(my)} r={8} />
      <text x={Math.round(mx)} y={Math.round(my) + 3.6} textAnchor="middle">
        {n}
      </text>
    </g>
  );
}

/* ---- Framing -------------------------------------------------------------
   Computed from the projected corners of everything in the scene, plus a
   margin that is wider where the labels go. An authored viewBox per case
   is eleven numbers to keep in step with eleven scenes, and they would not
   stay in step. */

/** The box one scene needs, before any sharing. Exported so a page can take
 *  the largest across a set and hand it back as `uniform`. */
export function axonExtent(scene: Scene, compact?: boolean): { w: number; h: number } {
  const b = boundsFor(scene);
  const mx = compact ? 16 : 28;
  const my = compact ? 16 : 30;
  return { w: b.w + mx * 2, h: b.h + my * 2 + 16 };
}

function boundsFor(scene: Scene) {
  const pts: P3[] = [];
  for (const r of scene.rooms) {
    const [x, y] = r.at;
    const [w, d] = r.size;
    pts.push([x, y, 0], [x + w, y, 0], [x + w, y + d, 0], [x, y + d, 0], [x, y, 2.4]);
  }
  for (const e of scene.elements) pts.push(...cornersOf(e));
  for (const p of scene.people) pts.push([p[0], p[1], 0], [p[0], p[1], 1.8]);
  if (pts.length === 0) pts.push([0, 0, 0], [1, 1, 1]);

  return isoBounds(pts);
}

function frameFor(
  scene: Scene,
  compact?: boolean,
  uniform?: { w: number; h: number },
): string {
  const b = boundsFor(scene);
  const mx = compact ? 16 : 28;
  const my = compact ? 16 : 30;
  const w = uniform ? uniform.w : b.w + mx * 2;
  const h = uniform ? uniform.h : b.h + my * 2 + 16;
  /* Centred in the shared box rather than padded from one corner, so a
     small arrangement sits in the middle of its column instead of drifting
     to the top left of it. */
  const x = b.x + b.w / 2 - w / 2;
  const y = b.y + b.h / 2 - h / 2;
  return [Math.round(x), Math.round(y), Math.round(w), Math.round(h)].join(" ");
}

/* ---- The existing room ----------------------------------------------------
   A ghost ground plate and a ghost outline, and nothing else: no walls, no
   ceiling, no structure. That one mark carries the whole scale correction
   — a proposal that needs a solid venue is a proposal that has drifted. */

function RoomGhost({ room }: { room: Room }) {
  const [x, y] = room.at;
  const [w, d] = room.size;
  const corners: P3[] = [
    [x, y, 0],
    [x + w, y, 0],
    [x + w, y + d, 0],
    [x, y + d, 0],
  ];
  return (
    <g>
      <Plate at={[x, y, 0]} w={w} depth={d} tone="ground" />
      <Edge points={corners} tone="ghost" dashed close />
    </g>
  );
}

/* ---- The elements --------------------------------------------------------- */

function ElementSolid({ el }: { el: Element }) {
  const form = formOf(el);
  const tone = toneOf(el);
  const h = heightOf(el);
  const z = baseOf(el);
  const [x, y] = el.at;
  const [w, d] = el.size;

  if (form === "panel") {
    const [a, b] = panelRun(el);
    return <Panel from={a} to={b} h={h} tone={tone} lines={el.parts ?? 3} />;
  }

  if (form === "plate") {
    return <Plate at={[x, y, z]} w={w} depth={d} tone={tone} />;
  }

  if (form === "ribbon" && el.path && el.path.length > 1) {
    return (
      <Shape
        d={ribbon(
          el.path.map((p) => [p[0], p[1], z] as P3),
          el.width ?? 1,
        )}
        tone={tone}
        face="top"
      />
    );
  }

  if (form === "cluster") {
    return (
      <g>
        {clusterPieces(el).map((p, i) => (
          <Slab
            key={i}
            at={[p.at[0], p.at[1], z]}
            size={[p.size[0], p.size[1], h]}
            tone={tone}
          />
        ))}
      </g>
    );
  }

  if (form === "cage") {
    const feet: P3[] = [
      [x, y, z],
      [x + w, y, z],
      [x + w, y + d, z],
      [x, y + d, z],
    ];
    return (
      <g>
        {feet.map((f, i) => (
          <Edge key={i} points={[f, [f[0], f[1], f[2] + h]]} tone={tone} />
        ))}
        <Edge points={feet.map((f) => [f[0], f[1], f[2] + h] as P3)} tone={tone} close />
      </g>
    );
  }

  return <Slab at={[x, y, z]} size={[w, d, h]} tone={tone} />;
}

/* ===========================================================================
   The journey vignette.

   One small drawing per approved journey node, cropped to the element that
   node happens at, with a figure beside it and the rest of the scene left
   out. It is generated from the link a case authored — `node` on a scene
   element — so a vignette cannot show a step the programme does not have,
   and a step with no element in the scene gets no picture rather than an
   invented one.

   The figure is placed by the geometry too: 1.1 units in front of the
   element's near face, which is where somebody using it would stand.
   =========================================================================== */

export function Vignette({ scene, node }: { scene: Scene; node: string }) {
  const focus = elementsFor(scene, node);
  if (focus.length === 0) return null;

  /* WHAT GOES IN THE PICTURE, AND WHY IT IS NOT JUST THE ONE ELEMENT.
     Several approved steps happen at a zone rather than at an object —
     the wet zone, Base Camp, the commons — and a zone is a flat plate.
     Drawn alone it is a picture of a floor. So anything standing inside
     a focus element's footprint comes with it: the water column inside
     the wet zone is what the step is, and the plate is what it stands
     on. */
  const inside = scene.elements.filter(
    (e) => !focus.includes(e) && focus.some((f) => contains(f, e)),
  );
  const shown = [...focus, ...inside];

  const b0 = bboxOf(shown);
  const person: P3 = [b0.x1 + 0.9, b0.y1 + 0.9, 0];

  /* Two nearest neighbours as ground footprints, so the step sits
     somewhere in the sequence rather than floating. More than two and the
     vignette becomes a small plan. */
  const near = scene.elements
    .filter((e) => !shown.includes(e) && !!e.name)
    .map((e) => ({ e, d: dist(centreOf(e), [(b0.x0 + b0.x1) / 2, (b0.y0 + b0.y1) / 2]) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 2)
    .map((n) => n.e);

  const pts: P3[] = [];
  for (const e of shown) pts.push(...cornersOf(e));
  pts.push(person, [person[0], person[1], 1.8]);
  const b = isoBounds(pts);
  const m = 22;
  const view = [
    Math.round(b.x - m),
    Math.round(b.y - m),
    Math.round(b.w + m * 2),
    Math.round(b.h + m * 2),
  ].join(" ");

  return (
    <svg className="vg" viewBox={view} role="img" xmlns="http://www.w3.org/2000/svg">
      <g className="vg__near">
        {near.map((e, i) => (
          <ElementGhost key={i} el={e} />
        ))}
      </g>
      {backToFront(shown).map((e, i) => (
        <ElementSolid key={i} el={e} />
      ))}
      {/* Doing what the element this step happens at is for. The
          vignette's whole subject is the step, so a figure standing idle
          beside it would be the one thing in the picture saying nothing. */}
      <Figure at={person} flip pose={poseAt(bandFor(focus[0]).id, formOf(focus[0]))} />
    </svg>
  );
}

/** True where `e` stands inside `f`'s footprint — a table on a zone, a
 *  column in a tray. Centre-in-rectangle, because a conceptual element is
 *  either in a zone or it is not. */
function contains(f: Element, e: Element): boolean {
  const [cx, cy] = centreOf(e);
  return (
    cx >= f.at[0] &&
    cx <= f.at[0] + f.size[0] &&
    cy >= f.at[1] &&
    cy <= f.at[1] + f.size[1]
  );
}

function bboxOf(els: Element[]): { x0: number; y0: number; x1: number; y1: number } {
  return {
    x0: Math.min(...els.map((e) => e.at[0])),
    y0: Math.min(...els.map((e) => e.at[1])),
    x1: Math.max(...els.map((e) => e.at[0] + e.size[0])),
    y1: Math.max(...els.map((e) => e.at[1] + e.size[1])),
  };
}

function ElementGhost({ el }: { el: Element }) {
  return (
    <Edge
      points={[
        [el.at[0], el.at[1], 0],
        [el.at[0] + el.size[0], el.at[1], 0],
        [el.at[0] + el.size[0], el.at[1] + el.size[1], 0],
        [el.at[0], el.at[1] + el.size[1], 0],
      ]}
      tone="ghost"
      dashed
      close
    />
  );
}

function dist(a: readonly [number, number], b: readonly [number, number]): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

/* ---- An eye-level check --------------------------------------------------
   `scale.ts` sets the drawing test: the people are taller than the
   proposal, or it is clearly furniture beside them. An axonometric can
   fail that test without looking wrong, so the number is computed and
   printed rather than judged — the tallest thing in the scene, in figure
   heights. Rule 10's corollary again. */

export function tallestInFigures(scene: Scene): number {
  /* Proposed elements only. An existing climbing wall drawn ghost is not
     something TLR designed, and counting it would fail a drawing for
     showing the venue honestly — which is the opposite of the point. */
  const proposed = scene.elements.filter((e) => toneOf(e) !== "ghost");
  const h = Math.max(0, ...proposed.map((e) => baseOf(e) + heightOf(e)));
  return Math.round((h / 1.7) * 10) / 10;
}

/** The projected height of one figure, for a legend swatch. */
export const FIGURE_PX = Math.round(1.7 * K);

export { iso };
