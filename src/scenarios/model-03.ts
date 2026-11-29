import { SCALE_BRIEFS } from "@/design/scale";
import type { Slot } from "@/scenarios/case-types";

/* ===========================================================================
   Model 03 — one client, three opportunities.

   WHAT THE MODEL CLAIMS

   Hold the client still and change the opportunity. If the answers still
   differ, the framework is answering the question rather than describing
   the brand — which is the one thing a single developed case can never
   show.

   WHAT THE PHASE 2 BRIEF ADDED

   Names for all three — Wall to Rock, Care & Conditions, Field Notes —
   and one instruction that changes the shape of the model: official event
   sponsorship must not be treated as the only strategic route. So the page
   now carries a four-route structure (official partnership, federation or
   team, individual athlete, independent activation) and asks of each
   opportunity which routes are even available.

   THE FOUR ROUTES ARE A STRUCTURE, NOT A FINDING. They describe what each
   kind of access generally grants and generally forbids. Not one of them
   is asserted to be available to Arc'teryx at any of these three events,
   because the research on Los Angeles brand infrastructure, athlete
   relationships and applicable rights has not arrived. No athlete
   participation, Olympic affiliation or authorisation is claimed anywhere
   on this page.

   THE SQUAMISH CARD IS THE ONE TO BE CAREFUL WITH. An earlier proposal for
   it exists — "Read the Wear" — and the owner has placed it under creative
   reconsideration. An earlier proposal shown without that status reads as
   the approved concept, which is precisely what it is not. So the card
   names it, says what it is, and does not reproduce it.

   WHAT THE ATLAS ACTUALLY HOLDS is a separate matter and is linked as such:
   `arcteryx-echoes` is a researched record of Arc'teryx installations at
   the 2026 Climb Academy. It is evidence. It is not a proposal, and the
   card does not let the two touch.
   =========================================================================== */

export interface Opportunity {
  id: string;
  n: string;
  /** The project name, as the owner names it. */
  name: string;
  /** The event or occasion it responds to. */
  event: string;
  /** Where and roughly when, where the owner's own naming states it. */
  where: string;
  plate: Slot;
  /** A researched Atlas record that bears on this opportunity, if one
   *  exists. Evidence, never a proposal. */
  atlas: { slug: string; label: string; note: string } | null;
  /** The four client-facing fields, each either approved or reserved. */
  fields: { label: string; value: string | null }[];
  /** What the research team still owes this opportunity. */
  pending: string;
  /** The owner's one-line scale brief: what kind of spatial intervention
   *  this is. Not a proposal — see `SCALE_BRIEF_NOTE`. */
  scale?: string;
  /** The status line under the card's action. */
  proposal: { status: "none" | "reconsidering" | "exploring"; note: string };
  /** A design exploration that exists for this opportunity. */
  exploration?: { href: string; label: string };
}

const EMPTY_FIELDS = (): { label: string; value: string | null }[] => [
  { label: "Event context", value: null },
  { label: "Brand access position", value: null },
  { label: "Strategic opportunity", value: null },
  { label: "Experience concept", value: null },
];

export const OPPORTUNITIES: Opportunity[] = [
  {
    id: "m03-la28",
    n: "01",
    name: "Wall to Rock",
    event: "LA28 Olympic climbing",
    where: "Los Angeles · 2028",
    plate: { src: null },
    atlas: null,
    fields: EMPTY_FIELDS(),
    scale: SCALE_BRIEFS["wall-to-rock"].text,
    pending:
      "Updated evidence on Los Angeles climbing stores, the brand's existing infrastructure in the city, athlete relationships and the rights position around a Games period.",
    proposal: {
      status: "none",
      note: "No proposal developed. A strategy proposal is planned for this opportunity.",
    },
  },
  {
    id: "m03-innsbruck",
    n: "02",
    name: "Care & Conditions",
    event: "World Climbing Series",
    where: "Innsbruck · 2027",
    plate: { src: null },
    atlas: null,
    fields: EMPTY_FIELDS(),
    scale: SCALE_BRIEFS["care-and-conditions"].text,
    pending:
      "The local market rationale: why Innsbruck, what the city already has, and what a visiting brand would add rather than duplicate.",
    proposal: {
      status: "none",
      note: "No proposal developed. A strategy proposal is planned for this opportunity.",
    },
  },
  {
    id: "m03-squamish",
    n: "03",
    name: "Field Notes",
    event: "Arc'teryx Climb Academy",
    where: "Squamish, British Columbia · 2027",
    plate: { src: null },
    atlas: {
      slug: "arcteryx-echoes",
      label: "Arc'teryx Echoes",
      note: "A researched record of Arc'teryx installations at the 2026 Climb Academy. Evidence about what the brand has done — not a proposal for 2027, and not the concept below.",
    },
    fields: EMPTY_FIELDS(),
    scale: SCALE_BRIEFS["field-notes"].text,
    pending:
      "The research handoff for the 2027 edition. The spatial exploration below is design work against the owner's creative brief, not a strategy proposal.",
    proposal: {
      status: "reconsidering",
      note: "An earlier proposal — “Read the Wear” — exists and is under creative reconsideration by the owner. It is not the approved concept for this opportunity and is not reproduced here; in the exploration below it appears only as one supporting programme.",
    },
    exploration: {
      href: "/scenarios/exploration/field-notes",
      label: "An installation that accumulates",
    },
  },
];

/* ---- The four access routes ----------------------------------------------
   The owner's instruction, turned into a structure. Each route is a
   different relationship with an event, and each one makes a different
   kind of experience possible — which is the point: a brand that assumes
   official partnership is the only route has one option and three
   blind spots. */

export interface AccessRoute {
  id: string;
  n: string;
  name: string;
  /** What this relationship is, in one line. */
  what: string;
  /** What it generally makes possible. */
  opens: string;
  /** What it generally does not permit. */
  closes: string;
  /** The kind of experience it suits. */
  experience: string;
}

export const ACCESS_ROUTES: AccessRoute[] = [
  {
    id: "official",
    n: "01",
    name: "Official event partnership",
    what: "A commercial agreement with the organiser, usually by category and usually exclusive within it.",
    opens: "Named presence, a site inside the perimeter, use of the event's marks within the agreed scope, and access to the audience at the moment it is most attentive.",
    closes: "Almost nothing on site — and almost everything about cost, timing and category availability. A category already sold is closed for the term of the agreement.",
    experience: "The experience that has to be inside the event to work: a space on the route, in the village, at the finish.",
  },
  {
    id: "federation",
    n: "02",
    name: "National federation or team partnership",
    what: "An agreement with a governing body or a team rather than with the event.",
    opens: "A relationship with athletes and staff that travels between events, team spaces, and a credible technical story told through people who use the product under judgement.",
    closes: "Event marks, event sites and any implication of event endorsement. A team partner is a guest at the event like anyone else.",
    experience: "The experience built around preparation and expertise rather than around the competition itself.",
  },
  {
    id: "athlete",
    n: "03",
    name: "Individual athlete sponsorship",
    what: "A direct agreement with one athlete, within whatever their federation and the event permit.",
    opens: "The most specific and most personal story available to a brand: one person, their equipment and their decisions, in their own words.",
    closes: "Everything institutional. It grants no event access, no team space and no right to imply either, and it is constrained by the athlete's own obligations.",
    experience: "The experience that is a conversation, a session or a workshop — small, led by a person, sited wherever the brand can legally be.",
  },
  {
    id: "independent",
    n: "04",
    name: "Independent brand and community activation",
    what: "No agreement with anybody. The brand operates in the city during an event period on its own account.",
    opens: "Complete control of the idea, the site, the timing and the audience, and the lowest cost of the four. It is the only route that works when every other one is closed.",
    closes: "Any use of the event's name or marks, any site inside its perimeter, and any claim of association. Local rules on ambush marketing, venue agreements and city permissions apply and vary by jurisdiction.",
    experience: "The experience that belongs to the place rather than to the event: a store, a gym, a crag, a room in the city.",
  },
];

export const ROUTES_CAVEAT =
  "A structure, not a finding. Which of these four is available to Arc'teryx at any of the three opportunities is unresearched: no agreement, athlete participation, federation relationship, Olympic affiliation or authorisation is asserted here. Any independent activity during an event period is subject to legal, venue and marketing-rights review in its own jurisdiction.";

export const M03 = {
  code: "Model 03",
  pattern: "One Client, Multiple Opportunities",
  subject: "Arc'teryx",
  headline: "One client. Three opportunities.",
  href: "/scenarios/model-03",
  client: {
    label: "The client",
    value: "Brand Experience Director, Arc'teryx",
    note: "A hypothetical client, held constant across all three opportunities. That is the model's control: the brand, the budget holder and the decision-maker do not change.",
  },
  objective: {
    label: "Shared strategic objective",
    /** Null until a handoff states it. The three objectives may well differ
     *  — that would itself be a finding — and writing one in now would
     *  decide that question by accident. */
    value: null as string | null,
    needs:
      "No shared strategic objective has been approved for Model 03. Whether the three opportunities share one is part of what the model is meant to show, so it is not assumed here.",
  },
  realWorld:
    "Arc'teryx is a real brand and the Atlas holds researched records of its activations, including the 2026 Climb Academy in Squamish. The director, the commissions and any strategy built on them are hypothetical.",
  disclosure:
    "Three opportunities named by the owner, all three under targeted development. The research handoffs that would fill them have not arrived, so every strategic field below is reserved rather than written.",
};
