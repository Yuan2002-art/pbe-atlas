import type { Slot } from "@/scenarios/case-types";
import {
  OBJECTIVE,
  QUESTION,
  RECOMMENDATION_HEAD,
  TITLE,
} from "@/scenarios/s01-2";

/* ===========================================================================
   Model 01 — one partnership, five perspectives.

   WHAT THE MODEL CLAIMS

   The same real partnership, read from five different desks. A retail lead
   and a fan-engagement director are not asking one question in two accents:
   they are asking two questions, and the framework returns different answers
   because the objectives genuinely differ. One developed case is not enough
   to show that, which is exactly why the other four are present as
   structures rather than absent.

   FOUR OF THE FIVE ARE EMPTY, AND THEY STAY EMPTY

   S01-2 carries approved content — every line on its card is a sentence from
   the approved handoff, quoted, with its id. The other four have roles and
   responsibilities (published on the portfolio page since v0.1) and nothing
   else. No question has been approved for them, no objective, no
   recommendation and no concept, so their cards carry the reserved state and
   not a plausible fill. Phase 2's instruction is explicit: build the card
   structures, wait for the research handoff.

   THE PERSONA NAMES ARE PART OF THE MISSING CONTENT. Daniel Okafor was named
   in an approved handoff. Naming four more here would be inventing the
   client half of four commissions, one sentence at a time.
   =========================================================================== */

export interface DevelopedBack {
  status: "developed";
  code: string;
  href: string;
  question: string;
  objective: string;
  recommendation: string;
  concept: string;
  /** The handoff ids the four lines above are quoted from. */
  ids: string;
}

export interface AwaitingBack {
  status: "awaiting";
  needs: string;
}

export interface Perspective {
  id: string;
  n: string;
  /** Null where no approved handoff has named the persona. */
  name: string | null;
  role: string;
  brand: string;
  market: string | null;
  /** What this desk is responsible for — the portfolio's own wording. */
  responsibility: string;
  portrait: Slot;
  back: DevelopedBack | AwaitingBack;
}

const AWAITING =
  "The complete Model 01 research handoff: the business question, the strategic objective, the recommendation and the experience concept for this desk.";

export const PERSPECTIVES: Perspective[] = [
  {
    id: "m01-global",
    n: "01",
    name: null,
    role: "Global Brand Experience Director",
    brand: "Nike",
    market: null,
    responsibility:
      "What the partnership should mean as an experience, globally.",
    portrait: { src: null },
    back: { status: "awaiting", needs: AWAITING },
  },
  {
    id: "s01-2",
    n: "02",
    name: "Daniel Okafor",
    role: "Retail Experience Lead",
    brand: "Nike",
    market: "Las Vegas",
    responsibility:
      "Race-week retail that explains the product rather than selling merchandise.",
    portrait: { src: null },
    back: {
      status: "developed",
      code: "S01-2",
      href: "/scenarios/s01-2",
      question: QUESTION.text,
      objective: OBJECTIVE.text,
      recommendation: RECOMMENDATION_HEAD,
      concept: TITLE.text,
      ids: `${QUESTION.id} · ${OBJECTIVE.id} · OP-019 · ${TITLE.id}`,
    },
  },
  {
    id: "m01-fan",
    n: "03",
    name: null,
    role: "Fan Engagement Director",
    brand: "Nike",
    market: null,
    responsibility:
      "Reaching an audience that arrives for the race, not for the brand.",
    portrait: { src: null },
    back: { status: "awaiting", needs: AWAITING },
  },
  {
    id: "m01-academy",
    n: "04",
    name: null,
    role: "Women's Marketing / F1 ACADEMY Experience Lead",
    brand: "Nike",
    market: null,
    responsibility: "An audience the sport is actively building.",
    portrait: { src: null },
    back: { status: "awaiting", needs: AWAITING },
  },
  {
    id: "m01-regional",
    n: "05",
    name: null,
    role: "Regional Marketing Director",
    brand: "Nike",
    market: null,
    responsibility: "What travels to a region, and what has to be built there.",
    portrait: { src: null },
    back: { status: "awaiting", needs: AWAITING },
  },
];

export const M01 = {
  code: "Model 01",
  pattern: "One Partnership, Multiple Perspectives",
  subject: "Nike × Formula 1",
  headline: "One partnership. Five perspectives.",
  href: "/scenarios/model-01",
  realWorld:
    "The Nike × Formula 1 partnership is real and was announced by both parties in November 2026. The frozen Research Core holds no Formula 1 records, which describes the Core's scope and says nothing about whether the partnership exists — every research statement in this model is client-specific intelligence, sourced separately.",
  disclosure:
    "Five hypothetical commissions inside one real partnership. The clients and their briefs are invented for demonstration; the partnership, the race week and the store are real.",
};
