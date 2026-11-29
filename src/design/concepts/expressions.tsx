import type { ReactNode } from "react";

import { Crowd, Edge, Panel, Plate, Slab } from "@/design/Axon";
import type { P3 } from "@/design/projection";
import type { MaterialNote } from "@/design/concepts/types";
import { EXPRESSION_ROWS } from "@/scenarios/model-02";

/* ===========================================================================
   Model 02 — three brand expressions, drawn.

   WHY THIS SECTION EXISTS

   The comparison rows say the three experiences differ. They say it in
   words, in a grid, and a reader has to take it on trust. The owner's
   Phase 2 instruction is that the primary presentation should communicate
   the difference through spatial diagrams, material direction, visitor
   behaviour and narrative — so here the three are drawn, and the drawings
   are deliberately not three versions of one diagram.

   A threshold sequence, an indexed wall and a route cut through a section.
   Cover the brand names and you are still looking at three different
   buildings.

   BRAND IDENTITY IS NOT COLOUR AND LOGO, AND THIS IS WHERE THAT SHOWS

   Every drawing here uses the same four tones and the same projection.
   Nothing is tinted to a brand palette and no mark appears anywhere. What
   differs is organisation, enclosure, sequence and what the visitor's body
   is asked to do — which is what a brand's character actually becomes once
   it is built. A page that distinguished three brands by recolouring one
   diagram would be making the opposite argument.

   WHAT THESE ARE, AND ARE NOT

   Design directions named by the owner in the Phase 2 creative brief, and
   drawn here as design explorations. The approved strategy, concept and
   journey for each case are unchanged and live on the case pages. The
   brand-identity handoff and the approved spatial principles still have
   not arrived, and the comparison rows below still say so — a drawing is
   not a substitute for either.
   =========================================================================== */

export interface Expression {
  id: string;
  code: string;
  brand: string;
  href: string;
  /** The design direction, as the owner names it. */
  direction: string;
  /** The architectural idea, in one sentence. */
  idea: string;
  scene: ReactNode;
  view: string;
  /** What the visitor's body is doing. */
  behaviour: string;
  /** The approved experience narrative, quoted from the comparison row. */
  narrative: string;
  material: MaterialNote[];
  /** Why this is an expression of the brand rather than a decoration of it. */
  identity: string;
}

const NARRATIVE = EXPRESSION_ROWS.find((r) => r.key === "narrative")!.values;

/* ---------------------------------------------------------------------------
   Nike ACG — Thresholds of Condition
   ------------------------------------------------------------------------ */

const PORTALS = [
  { x: -5.2, d: 0.5, h: 3.7 },
  { x: -1.8, d: 1.4, h: 3.1 },
  { x: 1.6, d: 2.2, h: 2.5 },
];

const ACG_SCENE = (
  <>
    <Plate at={[-6.6, -2.9, 0]} w={14.4} depth={5.8} tone="ground" />

    {/* The condition underfoot: wet, rough, continuous, and it stops at the
        shelter. The ground is the exhibit, not a picture of one. */}
    <Slab at={[-5.8, -1.6, 0]} size={[9.9, 3.2, 0.07]} tone="base" />

    {/* Three portals, each deeper and lower than the last. Enclosure
        increases along the route; that increase is the whole concept. */}
    {PORTALS.map((p, i) => (
      <g key={i}>
        {[p.x, p.x + p.d].map((x, j) => (
          <Edge
            key={j}
            points={[
              [x, -1.6, 0],
              [x, -1.6, p.h],
              [x, 1.6, p.h],
              [x, 1.6, 0],
            ]}
          />
        ))}
        <Edge
          points={[
            [p.x, -1.6, p.h],
            [p.x + p.d, -1.6, p.h],
          ]}
        />
        <Edge
          points={[
            [p.x, 1.6, p.h],
            [p.x + p.d, 1.6, p.h],
          ]}
        />
      </g>
    ))}

    {/* The destination: sheltered, raised, and the only place you can stop. */}
    <Slab at={[4.8, -1.9, 0]} size={[2.8, 3.8, 0.45]} tone="added" />
    {([
      [4.4, -2.3],
      [8.0, -2.3],
      [8.0, 2.3],
      [4.4, 2.3],
    ] as const).map(([x, y], i) => (
      <Edge
        key={`p${i}`}
        points={[
          [x, y, 0],
          [x, y, 2.6],
        ]}
      />
    ))}
    <Slab at={[4.4, -2.3, 2.6]} size={[3.6, 4.6, 0.12]} tone="module" glass />

    <Crowd
      points={[
        [-4.4, 2.1, 0],
        [-0.8, 2.2, 0],
        [2.8, 2.1, 0],
        [5.5, 2.7, 0],
        [6.9, 2.1, 0],
      ]}
    />
  </>
);

/* ---------------------------------------------------------------------------
   Arc'teryx — Index of Decisions
   ------------------------------------------------------------------------ */

const TRAYS: P3[] = [-4.6, -3.2, -1.8, -0.4, 1.0, 2.4, 3.8].map(
  (x) => [x, 1.4, 0] as P3,
);

const ARC_SCENE = (
  <>
    <Plate at={[-6.0, -3.4, 0]} w={12.0} depth={6.8} tone="ground" />

    {/* One wall, indexed from end to end. The rules are the index: every
        decision has a line, and the wall is as long as the list is. */}
    <Panel from={[-5.6, 2.6, 0]} to={[5.6, 2.6, 0]} h={3.0} tone="module" lines={9} />

    {/* Material samples on a continuous shelf under it, at hand height —
        one of them the decision this case turns on. */}
    <Slab at={[-5.6, 1.3, 0.9]} size={[11.2, 0.55, 0.1]} tone="base" />
    {TRAYS.map((t, i) => (
      <Slab
        key={i}
        at={[t[0], 1.35, 1.0]}
        size={[0.95, 0.45, 0.16]}
        tone={i === 3 ? "added" : "module"}
      />
    ))}

    {/* And one table to argue at. Nothing else is in the room. */}
    <Slab at={[-1.8, -1.9, 0]} size={[3.6, 1.6, 0.78]} tone="base" />
    <Slab at={[-1.1, -1.5, 0.78]} size={[1.0, 0.8, 0.14]} tone="added" />

    <Crowd
      points={[
        [-4.8, 0.5, 0],
        [-2.6, 0.4, 0],
        [0.6, 0.5, 0],
        [3.4, 0.4, 0],
        [-2.2, -2.8, 0],
        [0.6, -2.7, 0],
      ]}
    />
  </>
);

/* ---------------------------------------------------------------------------
   HOKA — Route Through a Section
   ------------------------------------------------------------------------ */

const STRATA: { z: number; h: number; tone: "base" | "module" | "added" }[] = [
  { z: 0, h: 0.55, tone: "base" },
  { z: 0.55, h: 0.75, tone: "module" },
  { z: 1.3, h: 0.3, tone: "added" },
  { z: 1.6, h: 0.85, tone: "module" },
];

const HOKA_SCENE = (
  <>
    <Plate at={[-6.4, -3.6, 0]} w={12.8} depth={7.2} tone="ground" />

    {/* The same four layers on both sides of a cut. A visitor walks in the
        cut, which puts the construction at eye height on both shoulders —
        the one thing a shoe section can never do at shoe size. */}
    {STRATA.map((s, i) => (
      <g key={i}>
        <Slab at={[-5.6, -3.0, s.z]} size={[11.2, 1.9, s.h]} tone={s.tone} />
        <Slab at={[-5.6, 1.1, s.z]} size={[11.2, 1.9, s.h]} tone={s.tone} />
      </g>
    ))}

    {/* The cut itself, marked on the ground. */}
    <Plate at={[-5.6, -1.1, 0.01]} w={11.2} depth={2.2} tone="ground" />

    <Crowd
      points={[
        [-4.2, 0, 0],
        [-1.4, 0.2, 0],
        [1.6, -0.2, 0],
        [4.4, 0.1, 0],
      ]}
    />
  </>
);

/* ------------------------------------------------------------------------ */

export const BRAND_EXPRESSIONS: Expression[] = [
  {
    id: "s02-1",
    code: "S02-1",
    brand: "Nike ACG",
    href: "/scenarios/s02-1",
    direction: "Thresholds of Condition",
    scene: ACG_SCENE,
    idea: "A route through three portals, each deeper and lower than the last, over ground that stays wet and rough the whole way — ending at the one place that is sheltered, raised and warm.",
    view: "-340 -220 680 390",
    behaviour:
      "Walking, and getting the conditions underfoot. The visitor is not shown a drainage story; they cross one, and arrive somewhere dry because they crossed it.",
    narrative: NARRATIVE[0] ?? "",
    material: [
      { label: "Ground", body: "Loose, wet, graded aggregate running the full length. The one surface that is continuous, and the one that is uncomfortable." },
      { label: "Portals", body: "Bare structural frames, increasing in depth: an edge, then a short tunnel, then a passage. No cladding, so enclosure is made by depth rather than by surface." },
      { label: "Shelter", body: "A single translucent plane and a raised warm deck. It is the only soft thing in the project." },
    ],
    identity: "ACG is a sub-brand defined by conditions rather than by a look. Expressing it as a sequence of thresholds puts the condition in the visitor's shoes, which is where ACG's argument has always been.",
  },
  {
    id: "s02-2",
    code: "S02-2",
    brand: "Arc'teryx",
    href: "/scenarios/s02-2",
    direction: "Index of Decisions",
    scene: ARC_SCENE,
    idea: "One wall, indexed end to end — every design decision a line on it — a continuous shelf of material samples at hand height beneath, and a single table in the middle of an otherwise empty room.",
    view: "-340 -230 680 400",
    behaviour:
      "Reading along, stopping, picking something up, and then arguing about it at a table. The room has no route: it has a wall, and a place to disagree.",
    narrative: NARRATIVE[1] ?? "",
    material: [
      { label: "Wall", body: "One uninterrupted indexed surface, precisely ruled, lit evenly. Its length is the content: a short wall would say the decisions were few." },
      { label: "Shelf and samples", body: "A continuous hard shelf carrying loose material pieces, unmounted, meant to be handled and put back wrong." },
      { label: "Table", body: "One heavy table, central, with nothing on it but the thing being discussed." },
      { label: "Everything else", body: "Nothing. The empty floor is the design decision that makes the wall legible." },
    ],
    identity: "Arc'teryx's character is precision and disclosure — showing the reasoning rather than the result. An index is the building form of that, and it is the opposite of a brand world.",
  },
  {
    id: "s02-3",
    code: "S02-3",
    brand: "HOKA",
    href: "/scenarios/s02-3",
    direction: "Route Through a Section",
    scene: HOKA_SCENE,
    idea: "The shoe's layered construction becomes two walls, and the visitor walks in the cut between them — so the section is at eye height on both shoulders for the whole length of the route.",
    view: "-340 -240 680 400",
    behaviour:
      "Walking down a slot and looking sideways. Nobody bends over a vitrine: the construction is at the height of a face, and it is on both sides at once.",
    narrative: NARRATIVE[2] ?? "",
    material: [
      { label: "Strata", body: "Four horizontal bands in four materials — dense and dark at the base, thick and pale above it, one thin hard band, one pale band again. The walls are built the way the shoe is." },
      { label: "The cut", body: "A single straight slot, the width of two people passing. It does not bend, because the point is to see the whole section at once." },
      { label: "The thin band", body: "The one hard, dark, precise layer. In the shoe it is the plate; in the wall it is the line your eye follows from one end to the other." },
    ],
    identity: "HOKA's product story is literally stratigraphic — layers of foam and plate. Making the visitor walk inside the section is the one move that turns a technical diagram into something a body can be inside.",
  },
];

export const EXPRESSIONS_NOTE =
  "Design directions named by the owner in the Phase 2 creative brief and drawn here as design explorations. They are conceptual: no venue, footprint, dimension or engineering is proposed, and none of the three replaces the approved strategy on its case page. The approved brand-identity handoff and the approved spatial principles have still not arrived.";
