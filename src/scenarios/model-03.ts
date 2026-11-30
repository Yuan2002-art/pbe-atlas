import type { Slot } from "@/scenarios/case-types";
import { entryFor, listingTitle, plain, questionFor } from "@/scenarios/portfolio";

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
  /** The project name, as the handoff names it. */
  name: string;
  /** The event or occasion it responds to. */
  event: string;
  where: string;
  plate: Slot;
  /** A researched Atlas record that bears on this opportunity, if one
   *  exists. Evidence, never a proposal. */
  atlas: { slug: string; label: string; note: string } | null;
  /** The four client-facing fields, now supplied by the v2 handoff. */
  fields: { label: string; value: string | null }[];
  /** The route to the case page. */
  href: string;
  /** A design exploration that exists for this opportunity. */
  exploration?: { href: string; label: string };
}

/** The approved spatial-principle drawing for a case, where one exists. */
function principleDrawing(stem: string): Slot | null {
  const e = entryFor(stem);
  const svgs = (e?.renderedDiagrams ?? []).filter((f) => f.toLowerCase().endsWith(".svg"));
  /* The principle drawing where there is one; Field Notes has none, and
     its day-three drawing is the arrangement the whole case is about. */
  const file =
    svgs.find((f) => /principle/i.test(f)) ?? svgs.find((f) => /day3/i.test(f)) ?? svgs[0];
  return file
    ? {
        src: `/images/portfolio/${stem}/${file}`,
        alt: `Approved spatial-principle diagram for ${stem}`,
        kind: "conceptual",
      }
    : null;
}

function sec(stem: string, n: number): string {
  const e = entryFor(stem);
  return e ? plain(e.sections.find((x) => x.n === n)?.body ?? "") : "";
}

function opportunity(
  stem: string,
  n: string,
  event: string,
  where: string,
  extras: Partial<Opportunity> = {},
): Opportunity {
  const e = entryFor(stem);
  if (!e) throw new Error(`model-03.ts: no portfolio entry for ${stem}`);
  const title = listingTitle(e).split(" — ")[0];
  return {
    id: e.caseId,
    n,
    name: title,
    event,
    where,
    /* The card's picture is the case's own approved principle drawing,
       where the handoff supplied one. A reserved "image slot" beside a
       published drawing two clicks away was the one place on this site
       where approved content existed and was not shown. */
    plate: principleDrawing(e.stem) ?? { src: null },
    atlas: null,
    href: `/scenarios/${e.caseId}`,
    /* The question and the objective are the model's control and are
       stated once, at the top. Repeating them inside all three cards
       printed the same two paragraphs six times. */
    fields: [
      { label: "Experience concept", value: conceptOf(stem) },
      { label: "Brand access position", value: accessOf(stem) },
    ],
    ...extras,
  };
}

/** The concept, in the case's own words: the recommendation sentence the
 *  handoff set in bold, which is the shortest true summary of it. */
function conceptOf(stem: string): string {
  const e = entryFor(stem);
  if (!e) return "";
  const raw = e.sections.find((x) => x.n === 5)?.body ?? "";
  /* The required activation sentence is a standing condition, not this
     case's concept, and three of these cases put it first. */
  const body = raw
    .replace(
      "Official event activation is not recommended under the currently documented access conditions.",
      "",
    )
    .trim();
  const bold = body.match(/\*\*(.+?)\*\*/s);
  const italic = body.match(/(?<!\*)\*(?!\*)([^*]+?)(?<!\*)\*(?!\*)/s);
  const name = italic ? plain(italic[1]) : "";
  const line = bold ? plain(bold[1]) : plain(body).split(/\.\s/)[0] + ".";
  return name && !line.startsWith(name) ? `${name} — ${line}` : line;
}

/** The access position each case states in its own section 5 or 8 — the
 *  sentence that says what the brand may and may not do there. */
function accessOf(stem: string): string {
  const e = entryFor(stem);
  if (!e) return "";
  const s5 = plain(e.sections.find((x) => x.n === 5)?.body ?? "");
  const required =
    "Official event activation is not recommended under the currently documented access conditions.";
  if (s5.includes(required)) return required;
  const s8 = plain(e.sections.find((x) => x.n === 8)?.body ?? "");
  return s8.includes(required) ? required : "Stated in the case's own conditions.";
}

export const OPPORTUNITIES: Opportunity[] = [
  opportunity("M03-C1", "01", "LA28 Olympic climbing", "Los Angeles · 2028"),
  opportunity("M03-C2", "02", "World Climbing Series", "Innsbruck · 2027"),
  opportunity("M03-C3", "03", "Arc'teryx Climb Academy", "Squamish, British Columbia · 2027", {
    atlas: {
      slug: "arcteryx-echoes",
      label: "Arc'teryx Echoes",
      note: "A researched record of Arc'teryx installations at the 2026 Climb Academy. Evidence about what the brand has done — not a proposal for 2027.",
    },
    exploration: {
      href: "/scenarios/exploration/field-notes",
      label: "An installation that accumulates",
    },
  }),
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

/* ---- Where each case stands on those four routes ---------------------------
   This used to be reserved. The v2 handoff states a position for each case
   — Wall to Rock by the owner's own decision (A as the base, B and C as
   conditional extensions), the other two by the required sentence that
   applies wherever no organiser partnership is documented. */

export const ROUTE_POSITIONS = [
  {
    id: "m03-c1",
    name: "Wall to Rock — Los Angeles",
    position:
      "Route A, independent brand and community activation, is the base: year-round climbing education inside the documented Abbot Kinney store and, by agreement, the Long Beach Rising residency. B (city-based sessions) and C (athlete-led sessions) are conditional extensions; D is not available. Official event activation is not recommended under the currently documented access conditions.",
  },
  {
    id: "m03-c2",
    name: "Care & Conditions — Innsbruck",
    position:
      "Route A only. The federation owns event rights, apparel is an exclusive category and no authorisation is documented, so the programme stays independent and is scheduled away from the Series week. Official event activation is not recommended under the currently documented access conditions.",
  },
  {
    id: "m03-c3",
    name: "Field Notes — Squamish",
    position:
      "None of the four applies: the Climb Academy is the brand's own event, so the question is permissions rather than access — 2027 dates, hub and park permits, qualified supervision, and the Sḵwx̱wú7mesh Nation's own referral process, sought first.",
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
    /* The handoff answers the question this field was reserved for: all
       three cases state the same objective, held constant on purpose. That
       is the model's finding, not an assumption. */
    value: "Technical Credibility — held constant across all three opportunities." as string | null,
    needs: "",
  },
  realWorld:
    "Arc'teryx is a real brand and the Atlas holds researched records of its activations, including the 2026 Climb Academy in Squamish. The director, the commissions and any strategy built on them are hypothetical.",
  disclosure:
    "Three developed proposals for one hypothetical client. Every field below is quoted from the approved Phase 2 v2 handoff; the client, the commissions and the strategy built on them remain hypothetical.",
};
