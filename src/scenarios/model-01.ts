import type { PrincipleId } from "@/design/PrincipleMark";
import { SCALE_BRIEFS } from "@/design/scale";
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

   WHAT THE PHASE 2 CREATIVE BRIEF SUPPLIED, AND WHAT IT DID NOT

   It named all five clients, all five creative concepts and all five
   spatial principles. That is the owner's own wording and it is quoted
   here; the mapping of principle to desk follows the order the brief
   lists them in, which is the order the clients are listed in, and the
   page says so rather than leaving a reader to assume it was derived.

   It did not supply the business question, the strategic objective or the
   recommendation for any desk but Daniel Okafor's, which was already
   approved. So four cards carry a name, a role, a responsibility, a
   concept title and a principle — and a reserved block where the
   commission goes. A concept title is not a proposal, and the card does
   not let the two be mistaken for one another.

   S01-4, Sofia Brandt's, is further marked under refinement: the brief
   lists it among the cases still in targeted development.
   =========================================================================== */

export interface DevelopedBack {
  status: "developed";
  code: string;
  href: string;
  question: string;
  objective: string;
  recommendation: string;
  /** The handoff ids the lines above are quoted from. */
  ids: string;
}

export interface AwaitingBack {
  status: "awaiting";
  /** Named in the brief but not yet developed, or still being reworked. */
  stage: "named" | "refining";
  needs: string;
}

export interface Perspective {
  id: string;
  n: string;
  name: string;
  role: string;
  brand: string;
  market: string | null;
  /** What this desk is responsible for — the portfolio's own wording. */
  responsibility: string;
  portrait: Slot;
  /** The creative concept title. Owner-named for all five; only one has a
   *  proposal behind it. */
  concept: string;
  principle: PrincipleId;
  /** The owner's one-line scale brief, where one has been given. */
  scale?: string;
  back: DevelopedBack | AwaitingBack;
}

const AWAITING =
  "The business question, the strategic objective and the recommendation for this desk. The creative concept title and the spatial principle are the owner's; the commission behind them has not been supplied.";

const REFINING =
  "S01-4 is in targeted development — female F1 audience intelligence and motorsport-related experience strategy. The concept title is the owner's; the proposal is being reworked and is not reproduced in draft.";

export const PERSPECTIVES: Perspective[] = [
  {
    id: "m01-global",
    n: "01",
    name: "Elena Marsh",
    role: "Global Brand Experience Director",
    brand: "Nike",
    market: null,
    responsibility:
      "What the partnership should mean as an experience, globally.",
    portrait: { src: null },
    concept: "One Frame, Many Doors.",
    principle: "fixed-core",
    back: { status: "awaiting", stage: "named", needs: AWAITING },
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
    concept: TITLE.text,
    principle: "human-first",
    back: {
      status: "developed",
      code: "S01-2",
      href: "/scenarios/s01-2",
      question: QUESTION.text,
      objective: OBJECTIVE.text,
      recommendation: RECOMMENDATION_HEAD,
      ids: `${QUESTION.id} · ${OBJECTIVE.id} · OP-019 · ${TITLE.id}`,
    },
  },
  {
    id: "m01-fan",
    n: "03",
    name: "Priya Raman",
    role: "Fan Engagement Director",
    brand: "Nike",
    market: null,
    responsibility:
      "Reaching an audience that arrives for the race, not for the brand.",
    portrait: { src: null },
    concept: "The Fan Commons.",
    principle: "open-edge",
    back: { status: "awaiting", stage: "named", needs: AWAITING },
  },
  {
    id: "m01-academy",
    n: "04",
    name: "Sofia Brandt",
    role: "Women's Marketing / F1 ACADEMY Experience Lead",
    brand: "Nike",
    market: null,
    responsibility: "An audience the sport is actively building.",
    portrait: { src: null },
    concept: "Season One.",
    principle: "home-base",
    scale: SCALE_BRIEFS["season-one"].text,
    back: { status: "awaiting", stage: "refining", needs: REFINING },
  },
  {
    id: "m01-regional",
    n: "05",
    name: "Marco Ventura",
    role: "Regional Marketing Director",
    brand: "Nike",
    market: "Austin",
    responsibility: "What travels to a region, and what has to be built there.",
    portrait: { src: null },
    concept: "Home Straight Austin.",
    principle: "distributed",
    back: { status: "awaiting", stage: "named", needs: AWAITING },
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
  /* Said once, where the principles are compared, because the mapping is
     the one thing on this page that was read rather than stated. */
  principleNote:
    "The five principles are the owner's own wording from the Phase 2 brief, aligned to the five desks in the order the brief lists them. The drawing beside each is this studio's reading of that wording; no principle was derived from an objective, and none is a plan.",
};
