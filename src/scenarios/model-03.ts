import type { Slot } from "@/scenarios/case-types";

/* ===========================================================================
   Model 03 — one client, three opportunities.

   WHAT THE MODEL CLAIMS

   Hold the client still and change the opportunity. If the answers still
   differ, the framework is answering the question rather than describing
   the brand — which is the one thing a single developed case can never
   show.

   WHAT IS ON THIS PAGE TODAY

   Three named opportunities and nothing else. The owner named them; no
   research handoff for any of the three has arrived, so no card carries an
   event context, an access position, a strategic opportunity or an
   experience concept. All three will receive developed proposals. None has
   one now, and none is given a provisional one here.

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
  /** The opportunity, as the owner names it. */
  name: string;
  /** Where and roughly when, where the owner's own naming states it. */
  where: string;
  plate: Slot;
  /** A researched Atlas record that bears on this opportunity, if one
   *  exists. Evidence, never a proposal. */
  atlas: { slug: string; label: string; note: string } | null;
  /** The four client-facing fields, each either approved or reserved. */
  fields: { label: string; value: string | null }[];
  /** The status line under the card's action. */
  proposal: { status: "none" | "reconsidering"; note: string };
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
    name: "LA28 Olympic Climbing",
    where: "Los Angeles · 2028",
    plate: { src: null },
    atlas: null,
    fields: EMPTY_FIELDS(),
    proposal: {
      status: "none",
      note: "No proposal developed. A strategy proposal is planned for this opportunity.",
    },
  },
  {
    id: "m03-innsbruck",
    n: "02",
    name: "World Climbing Series, Innsbruck",
    where: "Innsbruck · 2027",
    plate: { src: null },
    atlas: null,
    fields: EMPTY_FIELDS(),
    proposal: {
      status: "none",
      note: "No proposal developed. A strategy proposal is planned for this opportunity.",
    },
  },
  {
    id: "m03-squamish",
    n: "03",
    name: "Arc'teryx Climb Academy, Squamish",
    where: "Squamish, British Columbia · 2027",
    plate: { src: null },
    atlas: {
      slug: "arcteryx-echoes",
      label: "Arc'teryx Echoes",
      note: "A researched record of Arc'teryx installations at the 2026 Climb Academy. Evidence about what the brand has done — not a proposal for 2027, and not the concept below.",
    },
    fields: EMPTY_FIELDS(),
    proposal: {
      status: "reconsidering",
      note: "An earlier proposal — “Read the Wear” — exists and is under creative reconsideration by the owner. It is not the approved concept for this opportunity and is not reproduced here.",
    },
  },
];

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
    "Three opportunities named by the owner. The research handoffs that would fill them have not arrived, so every field below is reserved rather than written.",
};
