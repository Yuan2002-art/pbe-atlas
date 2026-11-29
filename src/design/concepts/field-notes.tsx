import type { ReactNode } from "react";

import { Crowd, Edge, Note, Panel, Plate, Slab } from "@/design/Axon";
import type { P3 } from "@/design/projection";

/* ===========================================================================
   Arc'teryx, Squamish — Field Notes: an architecture that changes.

   WHAT THE OWNER ASKED FOR, AND WHY IT IS HARD

   An exhibition that grows as participants contribute. The easy version of
   that is a wall with more paper on it each day, which is a noticeboard,
   not architecture. The owner's interest is specifically in the physical
   environment changing — so the test every option here has to pass is
   whether the *spatial arrangement* is different on day three, not just
   the content density.

   THREE APPROACHES, AND THE ONE THAT IS DEVELOPED

   A  The Growing Archive    fixed structure, accumulating content
   B  The Growing Landscape  fixed base, modules added and rearranged
   C  The Living Map         knowledge organised by subject, not by day

   The owner asked for B and C to be explored together, and they combine
   well for a reason worth stating: B supplies the mechanism (things move)
   and C supplies the reason (they move toward their subject). B alone is
   rearrangement without meaning; C alone needs the modules B provides.
   The day sequence below is the combination.

   THE SAFETY POSITION, WHICH IS A DESIGN POSITION

   Nothing a participant contributes is structural. The shelter, the deck
   and the bases are fixed, engineered and installed before anyone arrives;
   what changes is panels dropped into prepared slots. Circulation widths,
   a step-free route to every module, weather cover over the working area
   and clear sight lines are design requirements from the first sketch, not
   caveats added at the end. A participant-built structure is not a
   stretch goal here — it is excluded.

   WHAT THE DAY SEQUENCE IS NOT

   A schedule. The three days are illustrative of how accumulation changes
   an arrangement. The 2027 Climb Academy programme is not published and
   none is assumed.

   AND WHAT READ THE WEAR IS

   A supporting educational programme that could run inside this, not the
   experience itself and not an approved concept. It is under creative
   reconsideration by the owner and is named here only in that capacity.
   =========================================================================== */

export interface FNPanelSpec {
  from: P3;
  to: P3;
  /** `module` — installed before the event. `added` — contributed during it. */
  tone: "module" | "added";
}

const H = 2.1;

/* ---- The fixed parts, identical in every drawing on this page ---------- */

function Base() {
  return (
    <>
      <Plate at={[-5.2, -4.0, 0]} w={10.4} depth={8.0} tone="ground" />
      {([
        [-4.3, -3.2],
        [4.3, -3.2],
        [4.3, 3.2],
        [-4.3, 3.2],
      ] as const).map(([x, y], i) => (
        <Edge
          key={i}
          points={[
            [x, y, 0],
            [x, y, 3.5],
          ]}
        />
      ))}
      <Edge
        points={[
          [-4.3, -3.2, 3.5],
          [4.3, -3.2, 3.5],
          [4.3, 3.2, 3.5],
          [-4.3, 3.2, 3.5],
        ]}
        close
      />
      {/* The work table: fixed, engineered, and the one thing in the drawing
          nobody is allowed to move. */}
      <Slab at={[-1.5, -1.0, 0]} size={[3.0, 2.0, 0.62]} tone="base" />
    </>
  );
}

function Panels({ panels }: { panels: FNPanelSpec[] }) {
  return (
    <>
      {panels.map((p, i) => (
        <Panel key={i} from={p.from} to={p.to} h={H} tone={p.tone} lines={4} />
      ))}
    </>
  );
}

/* ---- The three days ------------------------------------------------------
   Panel positions are data, not drawings. That is what makes the sequence
   an actual rearrangement: the same three installed modules appear on all
   three days at different coordinates, and the contributed ones accumulate
   around them. It also means the page can count them rather than claim a
   number. */

const DAY_1: FNPanelSpec[] = [
  { from: [-3.6, -2.2, 0], to: [-3.6, -0.6, 0], tone: "module" },
  { from: [-2.4, 1.6, 0], to: [-0.9, 1.6, 0], tone: "module" },
  { from: [2.6, -2.2, 0], to: [2.6, -0.6, 0], tone: "module" },
];

const DAY_2: FNPanelSpec[] = [
  { from: [-3.6, -2.2, 0], to: [-3.6, -0.6, 0], tone: "module" },
  { from: [-2.9, 1.9, 0], to: [-1.4, 1.9, 0], tone: "module" },
  { from: [2.6, -2.2, 0], to: [2.6, -0.6, 0], tone: "module" },
  { from: [0.4, -2.7, 0], to: [1.9, -2.7, 0], tone: "added" },
  { from: [3.4, 0.3, 0], to: [3.4, 1.9, 0], tone: "added" },
];

const DAY_3: FNPanelSpec[] = [
  /* Conditions — the weather and rock cluster, on the approach side. */
  { from: [-3.8, -2.4, 0], to: [-3.8, -0.8, 0], tone: "module" },
  { from: [-3.8, -0.4, 0], to: [-3.8, 1.2, 0], tone: "added" },
  /* Equipment — along the back, where the table can be read against it. */
  { from: [-2.1, 2.3, 0], to: [-0.6, 2.3, 0], tone: "module" },
  { from: [0.2, 2.3, 0], to: [1.7, 2.3, 0], tone: "added" },
  /* Preparation — the leaving side. */
  { from: [3.2, -2.0, 0], to: [3.2, -0.4, 0], tone: "module" },
  { from: [3.2, 0.1, 0], to: [3.2, 1.7, 0], tone: "added" },
  /* Shared learning — a reading edge that did not exist on day one. */
  { from: [-1.7, -2.8, 0], to: [-0.2, -2.8, 0], tone: "added" },
  { from: [0.6, -2.8, 0], to: [2.1, -2.8, 0], tone: "added" },
];

const CROWD_1: P3[] = [
  [-0.6, 2.9, 0],
  [1.2, 2.6, 0],
  [-2.6, -2.8, 0],
];

const CROWD_2: P3[] = [
  ...CROWD_1,
  [3.0, 2.4, 0],
  [-3.9, 0.6, 0],
];

const CROWD_3: P3[] = [
  ...CROWD_2,
  [0.2, -3.4, 0],
  [2.9, -3.0, 0],
];

export interface FNDay {
  id: string;
  n: string;
  title: string;
  /** What has happened by the end of this day. */
  body: string;
  panels: FNPanelSpec[];
  crowd: P3[];
  /** Named clusters, which only exist once there are enough modules. */
  clusters: string[];
  scene: ReactNode;
}

function dayScene(panels: FNPanelSpec[], crowd: P3[], labels: ReactNode) {
  return (
    <>
      <Base />
      <Panels panels={panels} />
      {labels}
      <Crowd points={crowd} />
    </>
  );
}

export const FN_DAYS: FNDay[] = [
  {
    id: "d1",
    n: "01",
    title: "The starting point",
    body:
      "The shelter, the deck and the work table are installed and will not move again. Three prepared panels stand loose around the table — the brand's own starting material, deliberately sparse. The arrangement has no order yet because there is nothing to order.",
    panels: DAY_1,
    crowd: CROWD_1,
    clusters: [],
    scene: dayScene(
      DAY_1,
      CROWD_1,
      <>
        <Note at={[1.5, 1.0, 0.62]} to={[34, -38]} text="Fixed work table" />
        <Note at={[-3.6, -0.6, 2.1]} to={[-30, -12]} text="Prepared panel" anchor="end" />
      </>,
    ),
  },
  {
    id: "d2",
    n: "02",
    title: "The first contributions",
    body:
      "Two reviewed observations come back from the day's sessions and are mounted as new panels. Two of the prepared panels are moved to make room and to face the paths people are actually walking. The arrangement starts to have a front and a back.",
    panels: DAY_2,
    crowd: CROWD_2,
    clusters: [],
    scene: dayScene(
      DAY_2,
      CROWD_2,
      <>
        <Note at={[1.15, -2.7, 2.1]} to={[20, -26]} text="Contributed today" accent />
        <Note at={[-2.15, 1.9, 2.1]} to={[-32, -20]} text="Moved, to face the path" anchor="end" />
      </>,
    ),
  },
  {
    id: "d3",
    n: "03",
    title: "The knowledge landscape",
    body:
      "Enough has accumulated that it can be organised by subject rather than by date. The panels gather into four edges — conditions on the approach side, equipment behind the table, preparation on the leaving side, and a shared-learning edge at the front that did not exist on day one. The route through the space is different from the one on day one, and nothing structural has changed.",
    panels: DAY_3,
    crowd: CROWD_3,
    clusters: ["Conditions", "Equipment", "Preparation", "Shared learning"],
    scene: dayScene(
      DAY_3,
      CROWD_3,
      <>
        <Note at={[-3.8, 0.4, 2.1]} to={[-30, -22]} text="Conditions" anchor="end" accent />
        <Note at={[0.95, 2.3, 2.1]} to={[26, -30]} text="Equipment" accent />
        <Note at={[3.2, 0.9, 2.1]} to={[30, -8]} text="Preparation" accent />
        <Note at={[0.2, -2.8, 2.1]} to={[10, 34]} text="Shared learning" anchor="middle" accent />
      </>,
    ),
  },
];

/** What a day changed, computed from the panel data rather than written
 *  down beside it. Rule 10's corollary, applied to a drawing. */
export function dayTally(day: FNDay, first: FNDay) {
  const added = day.panels.filter((p) => p.tone === "added").length;
  const installed = day.panels.filter((p) => p.tone === "module").length;
  const moved = day.panels.filter(
    (p) =>
      p.tone === "module" &&
      !first.panels.some(
        (q) => q.from[0] === p.from[0] && q.from[1] === p.from[1] && q.to[0] === p.to[0],
      ),
  ).length;
  return { added, installed, moved, total: day.panels.length };
}

/* ---- The three approaches ------------------------------------------------ */

export interface FNApproach {
  id: string;
  letter: string;
  name: string;
  idea: string;
  mechanism: string;
  /** What this approach is good at, and what it costs. */
  strength: string;
  limit: string;
  scene: ReactNode;
  verdict: string;
}

const ARCHIVE_PANELS: FNPanelSpec[] = [
  { from: [-3.9, 2.6, 0], to: [-2.2, 2.6, 0], tone: "module" },
  { from: [-1.9, 2.6, 0], to: [-0.2, 2.6, 0], tone: "added" },
  { from: [0.1, 2.6, 0], to: [1.8, 2.6, 0], tone: "added" },
  { from: [2.1, 2.6, 0], to: [3.8, 2.6, 0], tone: "added" },
];

const LANDSCAPE_PANELS = DAY_2;
const MAP_PANELS = DAY_3;

export const FN_APPROACHES: FNApproach[] = [
  {
    id: "fn-a",
    letter: "A",
    name: "The Growing Archive",
    idea:
      "One fixed wall. Reviewed observations are mounted onto it in the order they arrive, and by the last day the wall is full.",
    mechanism: "The structure never changes. Only the density of what is on it does.",
    strength:
      "Simplest to build, safest to steward, and the accumulation is unmistakable — an empty wall and a full wall are the same photograph twice.",
    limit:
      "The space on day three is the space on day one. Chronological order also buries the most useful contribution under the most recent one.",
    verdict: "Rejected as the primary approach: it is content growth, not spatial change.",
    scene: (
      <>
        <Base />
        <Panels panels={ARCHIVE_PANELS} />
        <Note at={[0.1, 2.6, 2.1]} to={[20, -34]} text="One wall, filling up" accent />
        <Crowd points={CROWD_2} />
      </>
    ),
  },
  {
    id: "fn-b",
    letter: "B",
    name: "The Growing Landscape",
    idea:
      "A fixed, engineered base — shelter, deck, table — with lightweight non-structural modules that are added and rearranged as contributions come in.",
    mechanism:
      "Prepared slots in the deck take a panel in four orientations. Moving one is a two-person job and changes the route through the space.",
    strength:
      "The arrangement genuinely changes, and the change is reversible, safe and fast. The fixed base carries every load, so nothing a participant does is structural.",
    limit:
      "On its own it is rearrangement without a reason. Who decides where a module goes, and on what grounds?",
    verdict: "Carried forward — it supplies the mechanism.",
    scene: (
      <>
        <Base />
        <Panels panels={LANDSCAPE_PANELS} />
        <Edge
          points={[
            [0.4, -2.7, 0],
            [3.4, -2.7, 0],
            [3.4, 1.9, 0],
          ]}
          tone="added"
          dashed
        />
        <Note at={[3.4, 1.1, 2.1]} to={[26, -18]} text="Moved into place today" accent />
        <Crowd points={CROWD_2} />
      </>
    ),
  },
  {
    id: "fn-c",
    letter: "C",
    name: "The Living Map",
    idea:
      "Accumulated knowledge is organised by subject — conditions, equipment, preparation, shared learning — so the space becomes a map of the subject rather than a record of the week.",
    mechanism:
      "Each contribution is placed in the edge it belongs to. Position carries meaning, so reading the room tells you what the week has learned about rock, or about rain.",
    strength:
      "Information becomes a spatial element: a thick edge means the group has learned a lot about that subject, and a thin one is a visible question.",
    limit:
      "Needs enough material to be worth organising. On day one a map of four subjects with three panels is a diagram of an empty room.",
    verdict: "Carried forward — it supplies the reason.",
    scene: (
      <>
        <Base />
        <Panels panels={MAP_PANELS} />
        <Note at={[-3.8, 0.4, 2.1]} to={[-28, -22]} text="Conditions" anchor="end" accent />
        <Note at={[0.95, 2.3, 2.1]} to={[24, -28]} text="Equipment" accent />
        <Note at={[3.2, 0.9, 2.1]} to={[28, -8]} text="Preparation" accent />
        <Crowd points={CROWD_3} />
      </>
    ),
  },
];

/* ---- The combination, stated explicitly ---------------------------------- */

export const FN_COMBINATION: { label: string; body: string }[] = [
  {
    label: "What remains fixed",
    body: "The shelter frame, the deck, the work table, the lighting, the power and every prepared slot. All of it is installed, engineered and signed off before the first participant arrives, and none of it moves during the event.",
  },
  {
    label: "What physically changes",
    body: "The number, position and orientation of lightweight panels, and the route between them. By the third day the walk from the entrance to the table is a different walk.",
  },
  {
    label: "What participants contribute",
    body: "Reviewed observations, questions and learning material — content, mounted by staff into prepared slots. Participants do not build, carry structure or alter anything that holds a load.",
  },
  {
    label: "How information becomes a spatial element",
    body: "Placement is by subject, so the amount known about a subject is the length of the edge devoted to it. A thin edge is a visible gap in the week's knowledge, which is a more useful thing for an exhibition to show than a full wall.",
  },
  {
    label: "How the modules relate",
    body: "Each edge faces the working table, so any panel can be read against what is on the table. Edges never close the perimeter: at least two sides stay open for circulation, and the step-free route reaches every edge.",
  },
  {
    label: "How the end differs from the start",
    body: "Same structure, same footprint, a different room: more panels, grouped rather than scattered, with a front edge that did not exist and a route that no longer passes through the middle.",
  },
];

export const FIELD_NOTES = {
  opportunity: { id: "m03-squamish", name: "Arc'teryx Climb Academy, Squamish", where: "Squamish, British Columbia · 2027" },
  title: "Field Notes",
  headline: "An architecture that accumulates.",
  lede:
    "A basecamp that becomes a participant-made exhibition over the course of an event — and does it by rearranging, not by filling up.",
  status:
    "A working proposal under targeted development, not a finalised recommendation. No research handoff for the 2027 Squamish opportunity has arrived.",
  constraint:
    "Conceptual design exploration. No venue, footprint, dimension, engineering or 2027 programme is proposed or assumed. The three-day sequence is illustrative of a mechanism, not a schedule.",
  readTheWear:
    "“Read the Wear” is an earlier proposal, under creative reconsideration by the owner. It is not the approved concept for this opportunity. Where it appears in this exploration it is a supporting educational programme that could run at the work table — one session among several, not the experience.",
  safety: [
    "Nothing a participant contributes is structural, and no participant-built structure is proposed.",
    "Shelter, deck, slots, power and lighting are installed and signed off before the event.",
    "At least two sides of the arrangement stay open at all times, and the step-free route reaches every module.",
    "The working area stays under cover; panel faces are specified to survive rain, because they will meet it.",
  ],
};
