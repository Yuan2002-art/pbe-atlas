import type { ReactNode } from "react";

import { poseForPoint } from "@/design/materials";
import { heightAt, type Pose } from "@/design/people";
import { Silhouette } from "@/design/Entourage";
import {
  cameraFor,
  depthOf,
  path,
  projector,
  type Camera,
  type Pt2,
  type Pt3,
} from "@/design/perspective";
import {
  baseOf,
  centreOf,
  clusterPieces,
  formOf,
  heightOf,
  panelRun,
  toneOf,
  type Element,
  type Room,
  type Scene,
  type Tone,
} from "@/design/scene";

/* ===========================================================================
   The conceptual eye-level view, generated from a scene.

   WHY A THIRD DRAWING OF THE SAME THING

   A plan says where. An axonometric says how it is put together. Neither
   answers the question a client actually asks in a design review — what
   does this feel like to stand in — and neither can be checked against
   `scale.ts`'s drawing test by eye, because an axonometric of a display
   rig and an axonometric of a building look alike. An eye-level view of
   the two does not: the horizon is at a person's eye by construction, so
   every element in the picture is read against the height of the person
   looking at it without a single dimension appearing anywhere.

   NOTHING HERE DECIDES ANYTHING EITHER. Same scene, same elements, same
   four tones, same stamp. Where the viewer stands is computed from the
   room's own entry and the element the concept turns on — see
   `perspective.ts` — so the standpoint is read off the proposal rather
   than chosen to flatter it.

   WHAT IT IS NOT: a rendering. No materials, no shadows, no light, no
   colour beyond the four tones. The materiality and the lighting are
   stated as a specification, in words and drawn swatches, because a line
   drawing pretending to be a render makes promises about a finish nobody
   has specified.
   =========================================================================== */

export const EYE_STAMP =
  "Conceptual eye-level view · no dimensions · horizon at standing eye height";

export function SceneEye({
  scene,
  compact,
  label = null,
  className,
}: {
  scene: Scene;
  compact?: boolean;
  label?: string | null;
  className?: string;
}) {
  const cam = cameraFor(scene);
  const project = projector(cam);

  /* Anything that has passed behind the viewer is dropped, not clamped.
     Clamping does not rescue geometry behind the camera; it draws it
     somewhere false, which is worse than leaving it out. */
  const visible = scene.elements
    .filter((e) => frontDepth(cam, e) > 0.5)
    .sort((a, b) => depthOf(cam, centreOf(b)) - depthOf(cam, centreOf(a)));

  const people = scene.people.filter((p) => depthOf(cam, p) > 0.9);

  /* PEOPLE AND THINGS ARE SORTED TOGETHER, not drawn in two passes. A
     figure behind a plinth has to be behind it; drawing every person last
     put five of them standing on top of the furniture, which is both
     wrong and the single fastest way to make a perspective stop reading
     as a room. */
  const draw: { depth: number; node: ReactNode }[] = [
    ...visible.map((e, i) => ({
      depth: depthOf(cam, centreOf(e)),
      node: <ElementView key={`e${i}-${e.name}`} el={e} cam={cam} />,
    })),
    ...people.map((p, i) => ({
      depth: depthOf(cam, p),
      node: (
        <Person
          key={`p${i}`}
          at={p}
          cam={cam}
          flip={i % 2 === 1}
          pose={poseForPoint(scene, p, i)}
          tall={1.72 * heightAt(i)}
        />
      ),
    })),
  ].sort((a, b) => b.depth - a.depth);

  /* THE FRAME IS THE PROPOSAL, NOT THE ROOM. An indicative extent is
     usually far wider than what stands in it, and framing to the floor
     made the thing being proposed a small object in the middle of a large
     empty plane. The floor runs out of the picture instead, which is what
     a floor does. */
  const pts: Pt2[] = [];
  for (const e of visible) for (const c of boxCorners(e)) pts.push(project(c));
  for (const p of people) {
    pts.push(project([p[0], p[1], 0]), project([p[0], p[1], 1.72]));
  }

  const { view, transform } = frameFor(pts, compact);
  /* Where y = 0 of the picture ended up in the frame. Read off the same
     transform the geometry uses, so the horizon can never sit somewhere
     the figures disagree with. */
  const horizonY = Number(transform.match(/translate\([-\d.]+ ([-\d.]+)\)/)?.[1] ?? 0);

  return (
    <svg
      className={`ey${className ? ` ${className}` : ""}`}
      viewBox={view}
      role="img"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* THE GEOMETRY IS SCALED INTO A FIXED FRAME, AND THAT IS ABOUT TYPE,
          NOT ABOUT DRAWING. An SVG font-size is in viewBox user units, so
          a drawing whose viewBox came out 440 wide printed its stamp half
          as large again as one that came out 680 wide — the same lesson
          the type migration had to learn about every label inside a
          viewBox. Fixing the frame and scaling the picture into it means
          the stamp is always the same fraction of the drawing.

          The scale is taken about y = 0, so the horizon does not move. */}
      <g transform={transform}>
        {scene.rooms.map((r, i) => (
          <FloorGhost key={i} room={r} cam={cam} />
        ))}

        {scene.routes.map((r, i) => (
          <RouteLine key={`r${i}`} route={r} cam={cam} />
        ))}

        {draw.map((d) => d.node)}
      </g>

      {/* The horizon, at the eye of whoever is looking. It is the line the
          whole drawing is measured against, so it is drawn rather than
          implied — and it is outside the scaled group because it spans the
          frame, not the picture. */}
      <Horizon view={view} y={horizonY} />

      {label && <Stamp view={view} text={label} />}
    </svg>
  );
}

/** The horizon spans the frame, and it sits wherever the scaled picture
 *  puts it. It is drawn outside the scaled group so that its stroke and
 *  its label are the same on every drawing, and positioned by the same
 *  transform so it cannot drift off the geometry it belongs to. */
function Horizon({ view, y }: { view: string; y: number }) {
  const [vx, , vw] = view.split(" ").map(Number);
  return (
    <>
      <path className="ey__horizon" d={`M${vx} ${y} L${vx + vw} ${y}`} />
      <text className="ey__horizon-label" x={vx + vw - 6} y={y - 7} textAnchor="end">
        eye level
      </text>
    </>
  );
}

function Stamp({ view, text }: { view: string; text: string }) {
  const [vx, vy, , vh] = view.split(" ").map(Number);
  return (
    <text className="ax__stamp" x={vx + 8} y={vy + vh - 10}>
      {text}
    </text>
  );
}

/* ---- The existing venue ---------------------------------------------------
   The floor, ghost, and nothing else: no walls, no ceiling, no structure.
   A proposal that needs a solid venue is a proposal that has drifted. The
   floor is clipped to what is in front of the viewer, because the half of
   the room behind them is not in the picture. */

function FloorGhost({ room, cam }: { room: Room; cam: Camera }) {
  const project = projector(cam);
  const corners = floorCorners(room, cam);
  if (corners.length < 3) return null;
  return (
    <g className="ax-ghost">
      <path className="ax__f ax__f--top" d={path(corners.map(project))} />
    </g>
  );
}

/** A room's floor, clipped to the half-plane in front of the viewer. A
 *  quad clipped against one line is still convex, so the four-to-five
 *  point result needs no general clipper. */
function floorCorners(room: Room, cam: Camera): Pt3[] {
  const [x, y] = room.at;
  const [w, d] = room.size;
  const quad: Pt3[] = [
    [x, y, 0],
    [x + w, y, 0],
    [x + w, y + d, 0],
    [x, y + d, 0],
  ];
  const keep = 0.6;
  const out: Pt3[] = [];
  for (let i = 0; i < quad.length; i++) {
    const a = quad[i];
    const b = quad[(i + 1) % quad.length];
    const da = depthOf(cam, a) - keep;
    const db = depthOf(cam, b) - keep;
    if (da >= 0) out.push(a);
    if (da >= 0 !== db >= 0) {
      const t = da / (da - db);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, 0]);
    }
  }
  return out;
}

function RouteLine({ route, cam }: { route: Scene["routes"][number]; cam: Camera }) {
  const project = projector(cam);
  const pts = route.points.filter((p) => depthOf(cam, p) > 0.6);
  if (pts.length < 2) return null;
  return (
    <g className={route.dashed ? "ax-ghost" : "ax-added"}>
      <path
        className={`ax__edge${route.dashed ? " ax__edge--dash" : ""}`}
        d={path(
          pts.map((p) => project([p[0], p[1], 0.01])),
          false,
        )}
      />
    </g>
  );
}

/* ---- The elements ---------------------------------------------------------
   One box renderer for every solid form, because in perspective a bench, a
   plinth and a module differ only in their dimensions. Which faces are
   visible is decided by where the viewer is standing, not by a rule about
   which way the drawing faces — that is the whole difference between this
   and a fixed camera. */

function ElementView({ el, cam }: { el: Element; cam: Camera }) {
  const form = formOf(el);
  const tone = toneOf(el);
  const h = heightOf(el);
  const z = baseOf(el);
  const [x, y] = el.at;
  const [w, d] = el.size;

  if (form === "panel") {
    const [a, b] = panelRun(el);
    return <Sheet from={a} to={b} h={h} tone={tone} cam={cam} lines={el.parts ?? 3} />;
  }

  if (form === "ribbon" && el.path && el.path.length > 1) {
    return <Band el={el} tone={tone} cam={cam} />;
  }

  if (form === "plate" || form === "ribbon") {
    return <Flat el={el} tone={tone} cam={cam} />;
  }

  if (form === "cluster") {
    return (
      <g>
        {clusterPieces(el).map((p, i) => (
          <Box
            key={i}
            at={[p.at[0], p.at[1], z]}
            size={[p.size[0], p.size[1], h]}
            tone={tone}
            cam={cam}
          />
        ))}
      </g>
    );
  }

  if (form === "cage") {
    return <CageView at={[x, y, z]} size={[w, d, h]} cam={cam} tone={tone} />;
  }

  return <Box at={[x, y, z]} size={[w, d, h]} tone={tone} cam={cam} />;
}

/** An axis-aligned box. Three faces at most, and which three depends on
 *  where the viewer stands: the top only while the box is below their eye,
 *  and the flank on the side they happen to be standing on. */
function Box({
  at,
  size,
  tone,
  cam,
}: {
  at: Pt3;
  size: Pt3;
  tone: Tone;
  cam: Camera;
}) {
  const project = projector(cam);
  const [x0, y0, z0] = at;
  const [w, d, h] = size;
  const x1 = x0 + w;
  const y1 = y0 + d;
  const z1 = z0 + h;
  const [cx, cy] = cam.at;

  const faces: { cls: string; pts: Pt3[] }[] = [];

  const fx = cx < x0 ? x0 : cx > x1 ? x1 : null;
  if (fx !== null) {
    faces.push({
      cls: "ax__f ax__f--right",
      pts: [
        [fx, y0, z0],
        [fx, y1, z0],
        [fx, y1, z1],
        [fx, y0, z1],
      ],
    });
  }

  const fy = cy < y0 ? y0 : cy > y1 ? y1 : null;
  if (fy !== null) {
    faces.push({
      cls: "ax__f ax__f--panel",
      pts: [
        [x0, fy, z0],
        [x1, fy, z0],
        [x1, fy, z1],
        [x0, fy, z1],
      ],
    });
  }

  /* The top, only while it is below the viewer's eye. Above it, the
     underside is what faces them, and an underside drawn as a top is the
     quickest way to make a conceptual drawing read as wrong without a
     reader being able to say why. */
  if (z1 < 1.62) {
    faces.push({
      cls: "ax__f ax__f--top",
      pts: [
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y1, z1],
        [x0, y1, z1],
      ],
    });
  }

  if (faces.length === 0) return null;

  return (
    <g className={`ax-${tone}`}>
      {faces.map((f, i) => (
        <path key={i} className={f.cls} d={path(f.pts.map(project))} />
      ))}
    </g>
  );
}

/** A standing plane with no thickness — a reading wall, a screen, a
 *  graphic. Ruled like a sheet of notes so a blank panel reads as
 *  something with content on it rather than as a blank wall. */
function Sheet({
  from,
  to,
  h,
  tone,
  cam,
  lines,
}: {
  from: Pt3;
  to: Pt3;
  h: number;
  tone: Tone;
  cam: Camera;
  lines: number;
}) {
  const project = projector(cam);
  const z0 = from[2];
  const quad: Pt3[] = [
    [from[0], from[1], z0],
    [to[0], to[1], z0],
    [to[0], to[1], z0 + h],
    [from[0], from[1], z0 + h],
  ];
  const rules: string[] = [];
  for (let i = 1; i <= lines; i++) {
    const z = z0 + (h * i) / (lines + 1);
    rules.push(path([project([from[0], from[1], z]), project([to[0], to[1], z])], false));
  }
  /* DRAWN THROUGH, NOT DRAWN SOLID. A standing panel is the one element
     that can hide the whole proposal behind it at eye level, and three
     drawings were nothing but the backs of panels before this. The plane
     is still there and still reads as a plane; a graphic panel is not a
     wall, so it does not get to behave like one. */
  return (
    <g className={`ax-${tone}`}>
      <path className="ax__f ax__f--panel ey__sheet" d={path(quad.map(project))} />
      {rules.map((p, i) => (
        <path key={i} className="ax__rule" d={p} />
      ))}
    </g>
  );
}

/** A band that bends — the Motion Loop is one gentle curve and the Field
 *  Notes route is continuous; drawing either as its bounding rectangle
 *  loses the only thing it states. The centre line is offset
 *  perpendicular in the ground plane, exactly as `projection.ribbon`
 *  does it for the axonometric, and then projected. */
function Band({ el, tone, cam }: { el: Element; tone: Tone; cam: Camera }) {
  const project = projector(cam);
  const centre = el.path ?? [];
  const z = baseOf(el) + 0.005;
  const half = (el.width ?? 1) / 2;
  const left: Pt3[] = [];
  const right: Pt3[] = [];

  centre.forEach((p, i) => {
    const prev = centre[Math.max(0, i - 1)];
    const next = centre[Math.min(centre.length - 1, i + 1)];
    const tx = next[0] - prev[0];
    const ty = next[1] - prev[1];
    const len = Math.hypot(tx, ty) || 1;
    const nx = -ty / len;
    const ny = tx / len;
    left.push([p[0] + nx * half, p[1] + ny * half, z]);
    right.push([p[0] - nx * half, p[1] - ny * half, z]);
  });

  const ring = [...left, ...right.reverse()];
  if (ring.some((p) => depthOf(cam, p) < 0.5)) return null;
  return (
    <g className={`ax-${tone}`}>
      <path className="ax__f ax__f--top" d={path(ring.map(project))} />
    </g>
  );
}

/** A marking on the floor — a mat, a zone, a protected area. */
function Flat({ el, tone, cam }: { el: Element; tone: Tone; cam: Camera }) {
  const project = projector(cam);
  const z = baseOf(el) + 0.005;
  const [x, y] = el.at;
  const [w, d] = el.size;
  const quad: Pt3[] = [
    [x, y, z],
    [x + w, y, z],
    [x + w, y + d, z],
    [x, y + d, z],
  ];
  if (quad.some((p) => depthOf(cam, p) < 0.5)) return null;
  return (
    <g className={`ax-${tone}`}>
      <path className="ax__f ax__f--top" d={path(quad.map(project))} />
    </g>
  );
}

/** The open frame: four posts and a top rectangle, nothing enclosed. */
function CageView({
  at,
  size,
  cam,
  tone,
}: {
  at: Pt3;
  size: Pt3;
  cam: Camera;
  tone: Tone;
}) {
  const project = projector(cam);
  const [x, y, z] = at;
  const [w, d, h] = size;
  const feet: Pt3[] = [
    [x, y, z],
    [x + w, y, z],
    [x + w, y + d, z],
    [x, y + d, z],
  ];
  return (
    <g className={`ax-${tone}`}>
      {feet.map((f, i) => (
        <path
          key={i}
          className="ax__edge"
          d={path([project(f), project([f[0], f[1], f[2] + h])], false)}
        />
      ))}
      <path className="ax__edge" d={path(feet.map((f) => project([f[0], f[1], f[2] + h])))} />
    </g>
  );
}

/* ---- People ---------------------------------------------------------------
   In perspective a figure at the back is smaller than one at the front by
   construction, and a standing figure's eyes land on the horizon wherever
   they stand. That is what makes the view readable as a room, and it is
   what makes `scale.ts`'s drawing test checkable by eye. */

function Person({
  at,
  cam,
  flip,
  pose = "stand",
  /* This person's own standing height in scene units. Not a style: a row
     of figures all drawn at one height reads as one figure repeated. */
  tall: standing = 1.72,
}: {
  at: Pt2;
  cam: Camera;
  flip?: boolean;
  pose?: Pose;
  tall?: number;
}) {
  const project = projector(cam);
  const [fx, fy] = project([at[0], at[1], 0]);
  const [, hy] = project([at[0], at[1], standing]);
  const tall = fy - hy;
  if (tall < 7) return null;
  const r = (n: number) => Math.round(n * 100) / 100;
  return <Silhouette x={fx} y={r(fy)} h={tall} pose={pose} flip={flip} />;
}

/* ---- Framing -------------------------------------------------------------- */

/* THE FRAME IS FIXED IN BOTH DIRECTIONS, AND THE PICTURE IS SCALED INTO
   IT. Two things made that necessary, and only the first is obvious.

   An SVG font-size is in viewBox user units, so a drawing whose viewBox
   came out 440 wide printed its stamp half as large again as one that
   came out 680 wide — the same lesson the type work had to learn about
   every label inside a viewBox.

   The second is composition. While the frame took its height from the
   content, the tallest thing in a scene filled the frame top to bottom by
   construction, however far back the viewer stood: stepping back shrank
   the panel and shrank the frame with it. Three cases drew as flat
   rectangles because of it. A fixed frame means stepping back actually
   buys air, which is what stepping back is for. */
const FRAME_W = 680;
const FRAME_H = 340;

function frameFor(
  pts: Pt2[],
  compact?: boolean,
): { view: string; transform: string } {
  const m = compact ? 14 : 26;
  const h = compact ? 240 : FRAME_H;
  const view = `${-FRAME_W / 2} ${-h / 2} ${FRAME_W} ${h}`;
  if (pts.length === 0) return { view, transform: "" };

  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  /* The horizon is part of the picture even where nothing in the scene
     reaches it, so 0 is always inside what gets fitted. A perspective
     whose horizon is outside the frame is a perspective nobody can
     read. */
  const y0 = Math.min(...ys, 0);
  const y1 = Math.max(...ys, 0);

  const k = Math.min(
    (FRAME_W - m * 2) / Math.max(x1 - x0, 1),
    (h - m * 2 - (compact ? 0 : 14)) / Math.max(y1 - y0, 1),
  );
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  return {
    view,
    transform: `translate(${round(-cx * k)} ${round(-cy * k)}) scale(${round(k)})`,
  };
}

function round(n: number): number {
  return Math.round(n * 1000) / 1000;
}

/* ---- Helpers --------------------------------------------------------------- */

function boxCorners(e: Element): Pt3[] {
  const [x, y] = e.at;
  const [w, d] = e.size;
  const z0 = baseOf(e);
  const z1 = z0 + heightOf(e);
  const out: Pt3[] = [];
  for (const z of [z0, z1]) {
    out.push([x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]);
  }
  return out;
}

/** The nearest corner's depth. An element is in the picture if any part of
 *  it is in front of the viewer, not only its centre. */
function frontDepth(cam: Camera, e: Element): number {
  const [x, y] = e.at;
  const [w, d] = e.size;
  return Math.max(
    depthOf(cam, [x, y]),
    depthOf(cam, [x + w, y]),
    depthOf(cam, [x + w, y + d]),
    depthOf(cam, [x, y + d]),
  );
}
