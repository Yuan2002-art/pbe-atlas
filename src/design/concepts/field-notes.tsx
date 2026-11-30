import type { ReactNode } from "react";

import { Crowd, Edge, Note, Panel, Plate, Slab } from "@/design/Axon";
import { EyeView, Existing, Person, Seated, Sheet, Vol } from "@/design/Eye";
import type { OrgSpec } from "@/design/Organisation";
import type { VisualReference } from "@/design/references";
import type { P3 } from "@/design/projection";

/* ===========================================================================
   Arc'teryx, Squamish — Field Notes: an installation that accumulates.

   WHAT THE OWNER ASKED FOR, AND WHY IT IS HARD

   An exhibition that grows as participants contribute. The easy version of
   that is a wall with more paper on it each day, which is a noticeboard,
   not design. The owner's interest is specifically in the physical
   arrangement changing — so the test every option here has to pass is
   whether the *arrangement* is different on day three, not just whether
   there is more on display.

   THE SCALE CORRECTION

   The first version drew a basecamp: a shelter frame, a deck, a structure.
   TLR is not designing the basecamp. The shelter, the deck, the power and
   the weather cover are the client's or the venue's, they already exist,
   and they are drawn ghost here — subject to confirmation, because nothing
   about the 2027 venue has been supplied. What TLR designs is what stands
   on that floor: a worktable, a review station, a set of movable panels
   and the Read the Wear station.

   THREE APPROACHES, AND THE ONE THAT IS DEVELOPED

   A  The Growing Archive    fixed panel run, accumulating content
   B  The Growing Landscape  movable panels, added and rearranged
   C  The Living Map         panels grouped by subject, not by day

   The owner asked for B and C to be explored together, and they combine
   well for a reason worth stating: B supplies the mechanism (things move)
   and C supplies the reason (they move toward their subject).

   WHAT PARTICIPANTS CONTRIBUTE

   Cards. Reviewed observations, questions and learning material, written
   on cards and mounted by staff onto panels. Participants do not build,
   carry structure, or alter anything that holds a load. Nothing in this
   proposal is participant-built.

   WHAT THE NUMBERS ARE

   Illustrative design quantities — how many panels a day's arrangement
   uses. They are not an attendance forecast, a contribution forecast or a
   target, and the page says so where they appear.

   WHAT THE DAY SEQUENCE IS NOT: a schedule. The 2027 Climb Academy
   programme is not published and none is assumed.

   AND WHAT READ THE WEAR IS: a supporting educational programme that could
   run at one station inside this, not the experience itself and not an
   approved concept. It is under creative reconsideration by the owner and
   is named here only in that capacity.
   =========================================================================== */

export interface FNPanelSpec {
  from: P3;
  to: P3;
  /** `module` — installed before the event. `added` — carrying cards
   *  contributed during it. */
  tone: "module" | "added";
}

const H = 1.85;

/* ---- The parts ------------------------------------------------------------
   Ghost is the venue: shelter, deck, cover — existing or client-provided,
   and not designed here. Solid is what TLR puts on the floor. */

function Venue() {
  return (
    <>
      <Plate at={[-4.6, -3.4, 0]} w={9.2} depth={6.8} tone="ghost" />
      {([
        [-3.9, -2.8],
        [3.9, -2.8],
        [3.9, 2.8],
        [-3.9, 2.8],
      ] as const).map(([x, y], i) => (
        <Edge
          key={i}
          points={[
            [x, y, 0],
            [x, y, 2.9],
          ]}
          tone="ghost"
          dashed
        />
      ))}
      <Edge
        points={[
          [-3.9, -2.8, 2.9],
          [3.9, -2.8, 2.9],
          [3.9, 2.8, 2.9],
          [-3.9, 2.8, 2.9],
        ]}
        tone="ghost"
        dashed
        close
      />
    </>
  );
}

function Fixtures() {
  return (
    <>
      {/* The shared worktable — the one thing nobody moves. */}
      <Slab at={[-1.4, -0.5, 0]} size={[2.8, 1.1, 0.78]} tone="base" />
      {/* The review and contribution station: where a card is written and
          where it is checked before it goes up. */}
      <Slab at={[2.0, -1.0, 0]} size={[1.1, 0.7, 0.95]} tone="base" />
      {/* The Read the Wear station — one station, not the experience. */}
      <Slab at={[-3.2, -0.3, 0]} size={[0.9, 0.9, 0.78]} tone="module" />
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
   an actual rearrangement: the same three installed panels appear on all
   three days at different coordinates, and the contributed ones accumulate
   around them. It also means the page can count them rather than claim a
   number. */

const DAY_1: FNPanelSpec[] = [
  { from: [-3.0, -2.2, 0], to: [-3.0, -0.9, 0], tone: "module" },
  { from: [-1.2, 1.9, 0], to: [0.1, 1.9, 0], tone: "module" },
  { from: [2.6, -2.2, 0], to: [2.6, -0.9, 0], tone: "module" },
];

const DAY_2: FNPanelSpec[] = [
  { from: [-3.0, -2.2, 0], to: [-3.0, -0.9, 0], tone: "module" },
  { from: [-1.8, 2.2, 0], to: [-0.5, 2.2, 0], tone: "module" },
  { from: [2.6, -2.2, 0], to: [2.6, -0.9, 0], tone: "module" },
  { from: [0.4, -2.4, 0], to: [1.7, -2.4, 0], tone: "added" },
  { from: [3.2, 0.4, 0], to: [3.2, 1.7, 0], tone: "added" },
];

const DAY_3: FNPanelSpec[] = [
  /* Conditions — the weather and rock cluster, on the approach side. */
  { from: [-3.2, -2.3, 0], to: [-3.2, -1.0, 0], tone: "module" },
  { from: [-3.2, -0.6, 0], to: [-3.2, 0.7, 0], tone: "added" },
  /* Equipment — along the back, where the table can be read against it. */
  { from: [-1.6, 2.2, 0], to: [-0.3, 2.2, 0], tone: "module" },
  { from: [0.2, 2.2, 0], to: [1.5, 2.2, 0], tone: "added" },
  /* Preparation — the leaving side. */
  { from: [3.0, -1.9, 0], to: [3.0, -0.6, 0], tone: "module" },
  { from: [3.0, -0.2, 0], to: [3.0, 1.1, 0], tone: "added" },
  /* Shared learning — a reading edge that did not exist on day one. */
  { from: [-1.5, -2.5, 0], to: [-0.2, -2.5, 0], tone: "added" },
  { from: [0.3, -2.5, 0], to: [1.6, -2.5, 0], tone: "added" },
];

const CROWD_1: P3[] = [
  [-0.4, 1.2, 0],
  [1.0, 0.9, 0],
  [-2.2, -1.9, 0],
];

const CROWD_2: P3[] = [...CROWD_1, [2.9, 1.9, 0], [-3.6, 0.9, 0]];

const CROWD_3: P3[] = [...CROWD_2, [0.0, -3.1, 0], [2.2, -3.0, 0]];

export interface FNDay {
  id: string;
  n: string;
  title: string;
  /** What has happened by the end of this day. */
  body: string;
  panels: FNPanelSpec[];
  crowd: P3[];
  /** Named clusters, which only exist once there are enough cards. */
  clusters: string[];
  scene: ReactNode;
}

function dayScene(panels: FNPanelSpec[], crowd: P3[], labels: ReactNode) {
  return (
    <>
      <Venue />
      <Fixtures />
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
      "The venue's own shelter and floor are already there. TLR's part arrives on a pallet: one worktable, one review station, the Read the Wear station and three prepared panels, set loose around the table. The arrangement has no order yet because there is nothing to order.",
    panels: DAY_1,
    crowd: CROWD_1,
    clusters: [],
    scene: dayScene(
      DAY_1,
      CROWD_1,
      <>
        <Note at={[1.4, 0.6, 0.78]} to={[30, -30]} text="Shared worktable" />
        <Note at={[2.0, -1.0, 0.95]} to={[20, 22]} text="Review station" />
        <Note at={[-3.2, 0.6, 0.78]} to={[-26, 8]} text="Read the Wear" anchor="end" />
        <Note at={[-3.0, -0.9, 1.85]} to={[-26, -16]} text="Prepared panel" anchor="end" />
      </>,
    ),
  },
  {
    id: "d2",
    n: "02",
    title: "The first cards go up",
    body:
      "Observations come back from the day's sessions, are written on cards, are checked at the review station and go up on two new panels. Two of the prepared panels are carried to new positions so they face the paths people are actually walking. The arrangement starts to have a front and a back.",
    panels: DAY_2,
    crowd: CROWD_2,
    clusters: [],
    scene: dayScene(
      DAY_2,
      CROWD_2,
      <>
        <Note at={[1.05, -2.4, 1.85]} to={[20, -24]} text="Cards from today" accent />
        <Note at={[-1.15, 2.2, 1.85]} to={[-30, -18]} text="Carried, to face the path" anchor="end" />
      </>,
    ),
  },
  {
    id: "d3",
    n: "03",
    title: "The knowledge map",
    body:
      "Enough cards have accumulated that they can be grouped by subject rather than by date. The panels gather into four edges — conditions on the approach side, equipment behind the table, preparation on the leaving side, and a shared-learning edge at the front that did not exist on day one. The walk from the entrance to the table is a different walk, and nothing structural has changed.",
    panels: DAY_3,
    crowd: CROWD_3,
    clusters: ["Conditions", "Equipment", "Preparation", "Shared learning"],
    scene: dayScene(
      DAY_3,
      CROWD_3,
      <>
        <Note at={[-3.2, 0.05, 1.85]} to={[-26, -20]} text="Conditions" anchor="end" accent />
        <Note at={[0.85, 2.2, 1.85]} to={[24, -26]} text="Equipment" accent />
        <Note at={[3.0, 0.25, 1.85]} to={[26, -6]} text="Preparation" accent />
        <Note at={[0.05, -2.5, 1.85]} to={[8, 30]} text="Shared learning" anchor="middle" accent />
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

/* ---- What a visitor sees on the third day -------------------------------- */

export const FN_EYE = (
  <EyeView floor={{ from: 0.4, to: 13, halfWidth: 8 }} view="-270 -150 540 300">
    <Existing kind="wall" x={-6.5} y={11.5} w={13} h={3.4} />
    <Existing kind="column" x={-4.2} y={7.4} />
    <Existing kind="column" x={4.0} y={7.4} />

    {/* Theme edges, back to front. */}
    <Sheet at={[-4.4, 7.0, 0]} w={1.6} h={1.85} tone="added" lines={4} />
    <Sheet at={[-2.4, 7.0, 0]} w={1.6} h={1.85} tone="module" lines={4} />
    <Sheet at={[1.0, 6.6, 0]} w={1.6} h={1.85} tone="added" lines={4} />
    <Sheet at={[3.0, 6.6, 0]} w={1.6} h={1.85} tone="added" lines={4} />
    <Person x={-1.2} y={5.8} />
    <Person x={2.3} y={5.6} flip />

    {/* The review station. */}
    <Vol at={[3.0, 4.4, 0]} size={[1.1, 0.7, 0.95]} tone="base" label="review" />
    <Person x={3.9} y={3.9} flip />

    {/* The shared worktable. */}
    <Vol at={[-1.8, 2.6, 0]} size={[2.8, 1.1, 0.78]} tone="base" label="shared worktable" />
    <Person x={-2.7} y={2.1} />
    <Seated x={0.9} y={2.2} flip />

    {/* Read the Wear, one station among several. */}
    <Vol at={[-4.4, 3.4, 0]} size={[0.9, 0.9, 0.78]} tone="module" label="read the wear" />
  </EyeView>
);

export const FN_EYE_READING =
  "Day three, from the floor: four panel edges around a worktable, everything at or below standing height, and the venue's own shelter dashed because it is not ours.";

/* ---- The knowledge map, as a relational diagram -------------------------- */

export const FN_MAP: OrgSpec = {
  zones: [
    { n: "C", name: "Conditions", at: [12, 34], accent: true },
    { n: "E", name: "Equipment", at: [48, 14], accent: true },
    { n: "P", name: "Preparation", at: [84, 40], accent: true },
    { n: "S", name: "Shared learning", at: [50, 84], accent: true },
    { n: "T", name: "Worktable", at: [48, 48] },
  ],
  links: [
    { a: "C", b: "T", kind: "path" },
    { a: "E", b: "T", kind: "path" },
    { a: "P", b: "T", kind: "path" },
    { a: "S", b: "T", kind: "path" },
    { a: "C", b: "E", kind: "sight" },
    { a: "E", b: "P", kind: "sight" },
    { a: "P", b: "S", kind: "sight" },
    { a: "S", b: "C", kind: "sight" },
  ],
  reading:
    "Four subjects around one table, each readable against what is on it. The subjects are the owner's four; which cards land in which is decided at the review station during the event, not here.",
};

/* ---- The three approaches ------------------------------------------------ */

export interface FNApproach {
  id: string;
  letter: string;
  name: string;
  idea: string;
  mechanism: string;
  strength: string;
  limit: string;
  scene: ReactNode;
  verdict: string;
}

const ARCHIVE_PANELS: FNPanelSpec[] = [
  { from: [-3.4, 2.4, 0], to: [-2.0, 2.4, 0], tone: "module" },
  { from: [-1.7, 2.4, 0], to: [-0.3, 2.4, 0], tone: "added" },
  { from: [0.0, 2.4, 0], to: [1.4, 2.4, 0], tone: "added" },
  { from: [1.7, 2.4, 0], to: [3.1, 2.4, 0], tone: "added" },
];

export const FN_APPROACHES: FNApproach[] = [
  {
    id: "fn-a",
    letter: "A",
    name: "The Growing Archive",
    idea:
      "One fixed run of panels along a wall. Reviewed cards are mounted onto it in the order they arrive, and by the last day the run is full.",
    mechanism: "The arrangement never changes. Only the density of what is on it does.",
    strength:
      "Simplest to install, safest to steward, and the accumulation is unmistakable — an empty run and a full run are the same photograph twice.",
    limit:
      "The space on day three is the space on day one. Chronological order also buries the most useful card under the most recent one.",
    verdict: "Rejected as the primary approach: it is content growth, not spatial change.",
    scene: (
      <>
        <Venue />
        <Fixtures />
        <Panels panels={ARCHIVE_PANELS} />
        <Note at={[0.0, 2.4, 1.85]} to={[18, -30]} text="One run, filling up" accent />
        <Crowd points={CROWD_2} />
      </>
    ),
  },
  {
    id: "fn-b",
    letter: "B",
    name: "The Growing Landscape",
    idea:
      "Lightweight panels on weighted feet that are added and carried to new positions as cards come in. The venue, the table and the review station stay where they are.",
    mechanism:
      "A panel is a two-person lift and takes a minute to reposition. Moving one changes the route through the space.",
    strength:
      "The arrangement genuinely changes, and the change is reversible, safe and fast. Nothing a participant does is structural, and nothing is fixed to the venue.",
    limit:
      "On its own it is rearrangement without a reason. Who decides where a panel goes, and on what grounds?",
    verdict: "Carried forward — it supplies the mechanism.",
    scene: (
      <>
        <Venue />
        <Fixtures />
        <Panels panels={DAY_2} />
        <Edge
          points={[
            [0.4, -2.4, 0],
            [3.2, -2.4, 0],
            [3.2, 1.7, 0],
          ]}
          tone="added"
          dashed
        />
        <Note at={[3.2, 1.1, 1.85]} to={[24, -16]} text="Carried today" accent />
        <Crowd points={CROWD_2} />
      </>
    ),
  },
  {
    id: "fn-c",
    letter: "C",
    name: "The Living Map",
    idea:
      "Cards are grouped by subject — conditions, equipment, preparation, shared learning — so the arrangement becomes a map of what the week has learned rather than a record of when it learned it.",
    mechanism:
      "Each card is placed in the edge it belongs to at the review station. Position carries meaning: reading the room tells you what the group has worked out about rock, or about rain.",
    strength:
      "Information becomes a spatial element: a thick edge means a lot has been learned about that subject, and a thin one is a visible question.",
    limit:
      "Needs enough material to be worth organising. On day one a map of four subjects with three panels is a diagram of an empty room.",
    verdict: "Carried forward — it supplies the reason.",
    scene: (
      <>
        <Venue />
        <Fixtures />
        <Panels panels={DAY_3} />
        <Note at={[-3.2, 0.05, 1.85]} to={[-26, -20]} text="Conditions" anchor="end" accent />
        <Note at={[0.85, 2.2, 1.85]} to={[24, -26]} text="Equipment" accent />
        <Note at={[3.0, 0.25, 1.85]} to={[26, -6]} text="Preparation" accent />
        <Crowd points={CROWD_3} />
      </>
    ),
  },
];

/* ---- The combination, stated explicitly ---------------------------------- */

export const FN_COMBINATION: { label: string; body: string }[] = [
  {
    label: "What remains fixed",
    body: "The venue's shelter, floor, power and weather cover — existing or client-provided, and not designed here — together with TLR's own worktable, review station and Read the Wear station, which are set on day one and stay put.",
  },
  {
    label: "What physically changes",
    body: "The number, position and orientation of the movable panels, and the route between them. By the third day the walk from the entrance to the table is a different walk.",
  },
  {
    label: "What participants contribute",
    body: "Cards. Reviewed observations, questions and learning material, written at the review station and mounted by staff. Participants do not build, carry structure or alter anything that holds a load.",
  },
  {
    label: "How information becomes a spatial element",
    body: "Placement is by subject, so the amount known about a subject is the length of the edge given to it. A thin edge is a visible gap in the week's knowledge, which is a more useful thing for an exhibition to show than a full wall.",
  },
  {
    label: "How the panels relate",
    body: "Every edge faces the worktable, so any panel can be read against what is on the table. Edges never close the perimeter: at least two sides stay open, and the step-free route reaches every panel and both stations.",
  },
  {
    label: "How the end differs from the start",
    body: "Same venue, same table, a different room: more panels, grouped rather than scattered, with a front edge that did not exist and a route that no longer passes through the middle.",
  },
];

export const FIELD_NOTES = {
  opportunity: {
    id: "m03-squamish",
    name: "Arc'teryx Climb Academy, Squamish",
    where: "Squamish, British Columbia · 2027",
  },
  title: "Field Notes",
  headline: "An installation that accumulates.",
  lede:
    "A worktable, a review station and a set of movable panels inside a space the client already has — rearranged across an event until the room is a map of what the week has learned.",
  status:
    "A design exploration answering an approved case, not a finalised recommendation. The approved Phase 2 v2 handoff for this opportunity has arrived and the case it answers is published at /scenarios/m03-c3 — the owner’s selected combination, the Growing Landscape with the Living Map, is the one developed here.",
  constraint:
    "Conceptual design exploration at installation scale. The shelter, floor and services are treated as existing or client-provided and are subject to confirmation — none has been specified and nothing about the 2027 venue has been supplied. No footprint, dimension or engineering is proposed, and the three-day sequence is illustrative of a mechanism, not a schedule.",
  counts:
    "Panel counts are illustrative design quantities — how many panels an arrangement uses. They are not an attendance forecast, a contribution forecast or a target.",
  readTheWear:
    "“Read the Wear” is a supporting module in the approved case, not the experience itself: the handoff lists it among the fixed elements, marked supporting, beside the worktable and the review station. This exploration draws it that way — one station a participant visits to check their own equipment, inside a room whose subject is the week’s accumulated notes.",
  safety: [
    "Participants contribute cards, not structures. No participant-built element is proposed.",
    "The shelter, floor, power and lighting are the venue's or the client's, existing before the event and subject to confirmation.",
    "Panels stand on weighted feet, are a two-person lift, and are never fixed to the venue.",
    "At least two sides of the arrangement stay open at all times, and the step-free route reaches every panel and both stations.",
  ],
};

/* ---------------------------------------------------------------------------
   Visual references.

   Four categories, and deliberately a mix of classes: two photographs of
   things that were built, two pages from a brand's own journal that are
   references for a mechanism rather than evidence of a space. The
   difference is on the cards, because it is the difference between "this
   exists" and "this is an idea we are borrowing".
   ------------------------------------------------------------------------ */

export const FIELD_NOTES_REFERENCES: VisualReference[] = [
  {
    id: "fn-ref-archive",
    title: "Modular archive",
    relevance:
      "An open grid of cells, each holding one different thing, readable all at once — the form the accumulated cards would take on a panel.",
    kind: "documentary",
    atlas: { caseSlug: "hoka-outpost-coffeebar-2025", image: 0 },
  },
  {
    id: "fn-ref-contributions",
    title: "Field contributions",
    relevance:
      "Named contributors set out as equals on one spread: the proposal's position that a contribution carries the name of whoever made it.",
    kind: "inspiration",
    atlas: { caseSlug: "arcteryx-echoes", image: 2 },
  },
  {
    id: "fn-ref-map",
    title: "Knowledge map",
    relevance:
      "Four named themes placed around a centre rather than listed in order — the same move the third day makes when the cards stop being chronological.",
    kind: "inspiration",
    atlas: { caseSlug: "arcteryx-echoes", image: 0 },
  },
  {
    id: "fn-ref-worktable",
    title: "Shared worktable",
    relevance:
      "People standing around one plywood table covered in the work itself, with nobody at the head of it: the social shape the worktable is for.",
    kind: "documentary",
    atlas: { caseSlug: "i-run-home-of-mountains", image: 1 },
  },
];

export const FIELD_NOTES_REF_INTRO =
  "Four things this installation has to do, each answered by something that exists — two built spaces, and two pages from Arc'teryx's own journal that are references for a mechanism rather than evidence of a space.";

export const FIELD_NOTES_KEYWORDS = {
  concept:
    "A worktable, a review station and movable panels that accumulate contributed cards",
  elements: [
    "shared worktable",
    "movable exhibition panel",
    "pinned index cards",
    "open shelving grid",
  ],
  setting: ["workshop interior", "community exhibition"],
};
