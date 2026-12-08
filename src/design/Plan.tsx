import {
  backToFront,
  centreOf,
  clusterPieces,
  formOf,
  keyOf,
  spread,
  panelRun,
  toneOf,
  type Element,
  type Room,
  type Route,
  type Scene,
} from "@/design/scene";

/* ===========================================================================
   The conceptual plan — the same scene, seen from above.

   WHAT A PLAN SAYS THAT AN AXONOMETRIC DOES NOT

   Where things are in relation to each other, and how a visitor moves
   between them. An axonometric is persuasive about what a thing looks
   like and vague about how far it is from the next thing; a plan is the
   opposite. The owner asked for both for that reason, and both are drawn
   from one scene so they cannot describe two different proposals.

   WHAT THIS PLAN IS NOT

   A measured drawing. There is no dimension string, no grid, no north
   point and no door swing, because every one of those is a claim about a
   venue nobody has surveyed. The room is a dashed outline, and the
   figure's own caption outside the drawing says it is conceptual.

   THE STAMP INSIDE THE VIEWBOX IS GONE, and that reverses a rule this
   project wrote down. It said a caption can be cropped out of a
   screenshot and a line in the picture cannot. True — and in a proposal
   whose every figure caption already reads "Conceptual plan", it meant
   the word conceptual appeared twice on one drawing and four times on
   one screen. The owner struck them in review (December 2026). The
   caption is the one statement that remains.

   THE PEOPLE ARE THE SCALE. Same rule as the axonometric: a plan with no
   figures in it is a plan of anything at any size.
   =========================================================================== */

/** Screen units per scene unit. One place, so every plan on the site is
 *  drawn at the same size and two cases can be compared. */
const PK = 19;

function px(n: number): number {
  return Math.round(n * PK * 100) / 100;
}

export function Plan({
  scene,
  className,
  compact,
}: {
  scene: Scene;
  className?: string;
  /** A thumbnail: labels off, so a card-sized plan is a shape and not a
   *  wall of five-point type. */
  compact?: boolean;
}) {
  /* A gutter wide enough for the room captions, which sit outside the
     outline: inside it they ran across the first elements. */
  const [ex, ey, ew, ed] = scene.extent;
  const padX = 0.7;
  const padTop = scene.rooms.some((r) => r.note) ? 2.6 : 1.2;
  const padBot = 1.3;
  const vx = Math.round(px(ex - padX));
  const vy = Math.round(px(ey - padTop));
  const vw = Math.round(px(ew + padX * 2));
  const vh = Math.round(px(ed + padTop + padBot));
  const view = [vx, vy, vw, vh].join(" ");
  const keyed = keyOf(scene.elements);
  const marks = spread(keyed.map((k) => [px(centreOf(k.el)[0]), px(centreOf(k.el)[1])] as const).map((p) => [p[0], p[1]]));

  return (
    <svg
      className={`pl${compact ? " pl--thumb" : ""}${className ? ` ${className}` : ""}`}
      viewBox={view}
      role="img"
      xmlns="http://www.w3.org/2000/svg"
    >
      {scene.rooms.map((r, i) => (
        <RoomMark key={i} room={r} compact={compact} />
      ))}

      {scene.routes.map((r, i) => (
        <RouteMark key={i} route={r} idx={i} compact={compact} />
      ))}

      {backToFront(scene.elements)
        .slice()
        .reverse()
        .map((e, i) => (
          <ElementMark key={`${e.name}-${i}`} el={e} />
        ))}

      {!compact &&
        keyed.map((k, i) => (
          <PlanNumber key={`n${k.n}`} n={k.n} el={k.el} at={marks[i]} />
        ))}

    </svg>
  );
}

/* ---- The existing room ---------------------------------------------------
   Dashed, unfilled, and named. The entry is a gap in the outline with a
   short arrow through it rather than a door symbol — a door is a building
   element, and this layer does not design those. */

function RoomMark({ room, compact }: { room: Room; compact?: boolean }) {
  const [x, y] = room.at;
  const [w, d] = room.size;
  /* The caption wraps to the room it belongs to. SVG text does not wrap,
     and the first version ran a sentence straight off the edge of the
     drawing — which on a plan reads as a drawing that does not fit. */
  const noteLines = room.note ? wrap(room.note, Math.max(24, Math.floor(px(w) / 5.1))) : [];
  return (
    <g className="pl-ghost">
      <rect
        className="pl__room"
        x={px(x)}
        y={px(y)}
        width={px(w)}
        height={px(d)}
        rx={4}
      />
      {room.entry && <EntryMark room={room} />}
      {!compact && (
        <>
          <text
            className="pl__room-name"
            x={px(x)}
            y={px(y) - 7 - noteLines.length * 11}
          >
            {room.name}
          </text>
          {noteLines.map((line, i) => (
            <text
              key={i}
              className="pl__room-note"
              x={px(x)}
              y={px(y) - 6 - (noteLines.length - 1 - i) * 11}
            >
              {line}
            </text>
          ))}
        </>
      )}
    </g>
  );
}

/** Greedy wrap at a character count, which is close enough for a
 *  monospaced caption and does not need the browser to measure anything. */
function wrap(text: string, chars: number): string[] {
  const out: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    if (line && (line + " " + word).length > chars) {
      out.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) out.push(line);
  return out;
}

function EntryMark({ room }: { room: Room }) {
  const [ex, ey] = room.entry as readonly [number, number];
  const [x, y] = room.at;
  const [w, d] = room.size;
  /* Which wall it sits on decides which way the arrow points in. Computed
     rather than authored, so moving an entry cannot leave an arrow facing
     out of the room. */
  const dLeft = Math.abs(ex - x);
  const dRight = Math.abs(ex - (x + w));
  const dTop = Math.abs(ey - y);
  const dBot = Math.abs(ey - (y + d));
  const min = Math.min(dLeft, dRight, dTop, dBot);
  const v: readonly [number, number] =
    min === dLeft ? [1, 0] : min === dRight ? [-1, 0] : min === dTop ? [0, 1] : [0, -1];
  const x1 = px(ex) + v[0] * 22;
  const y1 = px(ey) + v[1] * 22;
  return (
    <g className="pl__entry">
      <circle cx={px(ex)} cy={px(ey)} r={3.4} />
      <path d={`M${px(ex)} ${px(ey)} L${x1} ${y1}`} />
      <path
        d={`M${x1} ${y1} l${-v[0] * 6 - v[1] * 4} ${-v[1] * 6 - v[0] * 4} M${x1} ${y1} l${
          -v[0] * 6 + v[1] * 4
        } ${-v[1] * 6 + v[0] * 4}`}
      />
    </g>
  );
}

/* ---- The elements ---------------------------------------------------------
   Each form draws as what it is. A block is a filled rectangle; a panel is
   a heavy line on the side it stands, because a panel seen from above is a
   line and drawing it as a box would make a 40mm board look like a wall; a
   cluster is its pieces; a cage is four corner ticks, which is what an
   open frame leaves on a floor. */

function ElementMark({ el }: { el: Element }) {
  const tone = toneOf(el);
  const form = formOf(el);
  const [x, y] = el.at;
  const [w, d] = el.size;

  if (form === "panel") {
    const [a, b] = panelRun(el);
    return (
      <g className={`pl-${tone}`}>
        <path className="pl__panel" d={`M${px(a[0])} ${px(a[1])} L${px(b[0])} ${px(b[1])}`} />
      </g>
    );
  }

  if (form === "ribbon" && el.path && el.path.length > 1) {
    /* A band, drawn as a stroke of its own width. The one element in this
       kit whose plan mark is literally its width, because a route that
       bends is the thing some of these proposals turn on. */
    const dStr = el.path.map((p, i) => `${i === 0 ? "M" : "L"}${px(p[0])} ${px(p[1])}`).join(" ");
    return (
      <g className={`pl-${tone}`}>
        <path
          className="pl__ribbon"
          d={dStr}
          strokeWidth={px(el.width ?? 1)}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  if (form === "cluster") {
    return (
      <g className={`pl-${tone}`}>
        {clusterPieces(el).map((p, i) => (
          <rect
            key={i}
            className="pl__piece"
            x={px(p.at[0])}
            y={px(p.at[1])}
            width={px(p.size[0])}
            height={px(p.size[1])}
            rx={2}
          />
        ))}
      </g>
    );
  }

  if (form === "cage") {
    const t = 7;
    const c: [number, number][] = [
      [px(x), px(y)],
      [px(x + w), px(y)],
      [px(x + w), px(y + d)],
      [px(x), px(y + d)],
    ];
    return (
      <g className={`pl-${tone}`}>
        <rect className="pl__cage" x={px(x)} y={px(y)} width={px(w)} height={px(d)} />
        {c.map(([cx, cy], i) => {
          const sx = i === 0 || i === 3 ? 1 : -1;
          const sy = i === 0 || i === 1 ? 1 : -1;
          return (
            <path
              key={i}
              className="pl__tick"
              d={`M${cx} ${cy} l${sx * t} 0 M${cx} ${cy} l0 ${sy * t}`}
            />
          );
        })}
      </g>
    );
  }

  return (
    <g className={`pl-${tone}`}>
      <rect
        className={form === "plate" ? "pl__plate" : "pl__block"}
        x={px(x)}
        y={px(y)}
        width={px(w)}
        height={px(d)}
        rx={form === "plate" ? 6 : 2}
      />
    </g>
  );
}

/* ---- Numbers --------------------------------------------------------------
   One mark per named element, and the names are listed beneath the
   drawing. See `keyOf` in `scene.ts` for why this replaced leaders and
   sentences. The axonometric uses the same numbering, so the two drawings
   can be read against each other. */

function PlanNumber({ n, el, at }: { n: number; el: Element; at: readonly [number, number] }) {
  const [cx, cy] = centreOf(el);
  const [mx, my] = at;
  const moved = Math.abs(my - px(cy)) > 1;
  return (
    <g className={`pl__num${el.accent ? " pl__num--on" : ""}`}>
      {moved && <path className="pl__num-lead" d={`M${px(cx)} ${px(cy)} L${mx} ${my}`} />}
      <circle cx={mx} cy={my} r={8} />
      <text x={mx} y={my + 3.6} textAnchor="middle">
        {n}
      </text>
    </g>
  );
}

/* ---- Circulation ----------------------------------------------------------
   One line through the approved sequence, with an arrowhead at every turn
   so direction reads without an animation. A dashed route is the optional
   branch the case's own journey states; nothing here decides that a branch
   exists. */

function RouteMark({ route, idx, compact }: { route: Route; idx: number; compact?: boolean }) {
  const pts = route.points;
  if (pts.length < 2) return null;
  const dStr = pts.map((p, i) => `${i === 0 ? "M" : "L"}${px(p[0])} ${px(p[1])}`).join(" ");

  const heads = [];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const mx = (px(a[0]) + px(b[0])) / 2;
    const my = (px(a[1]) + px(b[1])) / 2;
    const ang = (Math.atan2(px(b[1]) - px(a[1]), px(b[0]) - px(a[0])) * 180) / Math.PI;
    heads.push(
      <path
        key={i}
        className="pl__head"
        d="M-5 -4 L2 0 L-5 4"
        transform={`translate(${mx} ${my}) rotate(${Math.round(ang)})`}
      />,
    );
  }

  return (
    <g className={`pl__route${route.dashed ? " pl__route--opt" : ""}`}>
      <path className="pl__path" d={dStr} />
      {heads}

      {idx === 0 && <circle className="pl__start" cx={px(pts[0][0])} cy={px(pts[0][1])} r={4} />}
    </g>
  );
}

/* ---- People, and why they are not here -----------------------------------
   THE PLAN HAS NO FIGURES. The top view of a person is a head and a pair
   of shoulders, and at the size these drawings print that reads as an eye
   rather than as a person — which is what the owner saw, and it is a fair
   reading. A symbol that has to be explained is not a scale reference.

   So the figures stay where they are legible: the axonometric and the
   journey vignettes, both of which draw a person at a measured 1.7 scene
   units. The scene still carries `people`, because that is where the
   positions live and the axonometric reads them. A top view of a specific
   interaction, if one is ever needed, needs a symbol designed for it. */
