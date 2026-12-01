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
  /** What is actually being built, at installation scale. */
  scale: string;
}

const NARRATIVE = EXPRESSION_ROWS.find((r) => r.key === "narrative")!.values;

/* ---------------------------------------------------------------------------
   The venue, in every drawing: existing, ghost, not designed here.
   ------------------------------------------------------------------------ */

function Venue({ w = 8, d = 5.6 }: { w?: number; d?: number }) {
  return <Plate at={[-w / 2, -d / 2, 0]} w={w} depth={d} tone="ghost" />;
}

/* ---------------------------------------------------------------------------
   Nike ACG — Thresholds of Condition
   ------------------------------------------------------------------------ */

const GATES = [
  { x: -3.1, d: 0.25, h: 2.5 },
  { x: -1.1, d: 0.6, h: 2.3 },
  { x: 0.9, d: 1.0, h: 2.1 },
];

const ACG_SCENE = (
  <>
    <Venue w={9} d={5.2} />

    {/* The condition underfoot: a conditioned mat laid on the venue's own
        floor. Wet, rough, and it stops where the shelter starts. */}
    <Slab at={[-3.4, -1.1, 0]} size={[5.6, 2.2, 0.06]} tone="base" />

    {/* Three free-standing gates, each deeper and lower than the last.
        Frames on feet, not portals in a wall. */}
    {GATES.map((g, i) => (
      <g key={i}>
        {[g.x, g.x + g.d].map((x, j) => (
          <Edge
            key={j}
            points={[
              [x, -1.1, 0],
              [x, -1.1, g.h],
              [x, 1.1, g.h],
              [x, 1.1, 0],
            ]}
          />
        ))}
        <Edge
          points={[
            [g.x, -1.1, g.h],
            [g.x + g.d, -1.1, g.h],
          ]}
        />
      </g>
    ))}

    {/* The destination: a warm bench under cover the venue already has. */}
    <Slab at={[2.9, -0.9, 0]} size={[1.9, 1.9, 0.45]} tone="added" />
    {([
      [2.5, -1.4],
      [5.0, -1.4],
      [5.0, 1.4],
      [2.5, 1.4],
    ] as const).map(([x, y], i) => (
      <Edge
        key={`p${i}`}
        points={[
          [x, y, 0],
          [x, y, 2.6],
        ]}
        tone="ghost"
        dashed
      />
    ))}
    <Edge
      points={[
        [2.5, -1.4, 2.6],
        [5.0, -1.4, 2.6],
        [5.0, 1.4, 2.6],
        [2.5, 1.4, 2.6],
      ]}
      tone="ghost"
      dashed
      close
    />

    <Crowd
      points={[
        [-3.6, 1.6, 0],
        [-0.6, 1.7, 0],
        [1.8, 1.6, 0],
        [3.6, 1.9, 0],
      ]}
    />
  </>
);

/* ---------------------------------------------------------------------------
   Arc'teryx — Index of Decisions
   ------------------------------------------------------------------------ */

const TRAYS: P3[] = [-2.7, -1.8, -0.9, 0.0, 0.9, 1.8].map((x) => [x, 1.0, 0] as P3);

const ARC_SCENE = (
  <>
    <Venue w={8} d={5.4} />

    {/* One run of panels on feet, indexed end to end. Not a wall: a
        free-standing run that can be carried in and taken away. */}
    <Panel from={[-3.3, 1.9, 0]} to={[3.3, 1.9, 0]} h={2.15} tone="module" lines={8} />

    {/* Material samples on a continuous shelf under it, at hand height —
        one of them the decision this case turns on. */}
    <Slab at={[-3.3, 0.95, 0.95]} size={[6.6, 0.4, 0.08]} tone="base" />
    {TRAYS.map((t, i) => (
      <Slab
        key={i}
        at={[t[0], 1.0, 1.03]}
        size={[0.62, 0.32, 0.12]}
        tone={i === 3 ? "added" : "module"}
      />
    ))}

    {/* And one table to argue at. Nothing else is in the room. */}
    <Slab at={[-1.3, -1.6, 0]} size={[2.6, 1.1, 0.78]} tone="base" />
    <Slab at={[-0.7, -1.3, 0.78]} size={[0.7, 0.5, 0.1]} tone="added" />

    <Crowd
      points={[
        [-2.9, 0.3, 0],
        [-1.2, 0.2, 0],
        [0.9, 0.3, 0],
        [-1.7, -2.5, 0],
        [0.8, -2.4, 0],
      ]}
    />
  </>
);

/* ---------------------------------------------------------------------------
   HOKA — Route Through a Section
   ------------------------------------------------------------------------ */

const STRATA: { z: number; h: number; tone: "base" | "module" | "added" }[] = [
  { z: 0, h: 0.42, tone: "base" },
  { z: 0.42, h: 0.58, tone: "module" },
  { z: 1.0, h: 0.22, tone: "added" },
  { z: 1.22, h: 0.68, tone: "module" },
];

const HOKA_SCENE = (
  <>
    <Venue w={8.6} d={5.6} />

    {/* Two display walls on feet, built up in the same four bands as the
        shoe, with a gap between them wide enough for two people. They are
        furniture: chest-and-a-half high, five paces long, carried in. */}
    {STRATA.map((st, i) => (
      <g key={i}>
        <Slab at={[-2.6, -1.6, st.z]} size={[5.2, 0.5, st.h]} tone={st.tone} />
        <Slab at={[-2.6, 1.1, st.z]} size={[5.2, 0.5, st.h]} tone={st.tone} />
      </g>
    ))}

    <Crowd
      points={[
        [-1.9, 0.0, 0],
        [-0.3, 0.2, 0],
        [1.4, -0.2, 0],
        [3.1, 0.1, 0],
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
    idea: "Three free-standing gates, each deeper and lower than the last, set on a conditioned mat that stays wet and rough the whole way — ending at a warm bench under cover the venue already has.",
    view: "-280 -180 560 320",
    behaviour:
      "Walking, and getting the conditions underfoot. The visitor is not shown a drainage story; they cross one, and arrive somewhere dry because they crossed it.",
    scale: "Three gates and a mat, inside a venue that supplies the floor and the cover.",
    narrative: NARRATIVE[0] ?? "",
    material: [
      { label: "Mat", body: "A laid, drained, deliberately uncomfortable mat on the venue's own floor. The one surface that runs the whole length, and the only thing that touches the building." },
      { label: "Gates", body: "Bare frames on weighted feet, increasing in depth: an edge, then a short pass, then a passage. No cladding, so the sense of enclosure is made by depth rather than by surface." },
      { label: "Bench", body: "A warm, soft, raised bench under cover the venue already provides. It is the only soft thing in the project, and the only place the mat stops." },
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
    idea: "One free-standing run of panels, indexed end to end — every design decision a line on it — a continuous shelf of material samples at hand height beneath, and a single table in the middle of an otherwise empty floor.",
    view: "-280 -180 560 320",
    behaviour:
      "Reading along, stopping, picking something up, and then arguing about it at a table. The installation has no route: it has a run to read, and a place to disagree.",
    scale: "A panel run, a shelf and one table, set down inside the brand's existing store.",
    narrative: NARRATIVE[1] ?? "",
    material: [
      { label: "Panel run", body: "One uninterrupted indexed surface on feet, precisely ruled, lit evenly. Its length is the content: a short run would say the decisions were few." },
      { label: "Shelf and samples", body: "A continuous hard shelf carrying loose material pieces, unmounted, meant to be handled and put back wrong." },
      { label: "Table", body: "One heavy table, central, with nothing on it but the thing being discussed." },
      { label: "Everything else", body: "Nothing. The empty floor — the venue's own — is the design decision that makes the run legible." },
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
    idea: "The shoe's layered construction becomes two free-standing display walls, and the visitor walks in the gap between them — so the section is at eye height on both shoulders for the whole length of the walk.",
    view: "-280 -180 560 320",
    behaviour:
      "Walking between two walls and looking sideways. Nobody bends over a vitrine: the construction is at the height of a face, and it is on both sides at once.",
    scale: "Two display walls on feet, carried into a partner site and taken away again.",
    narrative: NARRATIVE[2] ?? "",
    material: [
      { label: "Strata", body: "Four horizontal bands in four materials — dense and dark at the base, thick and pale above it, one thin hard band, one pale band again. The display walls are built the way the shoe is, and they are built on feet." },
      { label: "The gap", body: "A single straight gap, the width of two people passing. It does not bend, because the point is to see the whole section at once." },
      { label: "The thin band", body: "The one hard, dark, precise layer. In the shoe it is the plate; in the wall it is the line your eye follows from one end to the other." },
    ],
    identity: "HOKA's product story is literally stratigraphic — layers of foam and plate. Making the visitor walk between two sections is the one move that turns a technical diagram into something a body can be inside.",
  },
];

/* THE STALE HALF OF THIS NOTE IS GONE. It said the brand-identity handoff
   and the spatial principles had not arrived; the Phase 2 v2 package
   supplies both, for all three, and a standing claim that outlives what it
   described is the failure rule 10's corollary exists to catch. What
   remains is what is still true: these are design explorations, and the
   approved proposal is what leads each card. */
export const EXPRESSIONS_NOTE =
  "Each card leads with the approved proposal for that case — its spatial principle, its conceptual plan and its axonometric, all drawn at one projection and one graphic scale so the three can be read against each other. The expression study kept under each one is an earlier design exploration in the owner's named direction; it is conceptual, it proposes no venue, footprint, dimension or engineering, and it does not replace the approved strategy on its case page.";
