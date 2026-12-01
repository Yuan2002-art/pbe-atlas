import type { PrincipleId } from "@/design/PrincipleMark";
import { SCALE_BRIEFS } from "@/design/scale";
import type { Slot } from "@/scenarios/case-types";
import { CLIENT_OBJECTIVE, clientRead } from "@/scenarios/client-language";
import { entryFor, plain } from "@/scenarios/portfolio";

/* ===========================================================================
   Model 01 — one partnership, five perspectives.

   WHAT THE MODEL CLAIMS

   The same real partnership, read from five different desks. A retail lead
   and a fan-engagement director are not asking one question in two accents:
   they are asking two questions, and the framework returns different answers
   because the objectives genuinely differ.

   ALL FIVE ARE DEVELOPED NOW

   Until the Phase 2 v2 package arrived, four of the five carried a name, a
   concept title and a reserved block where the commission goes. The package
   supplies all five commissions, so every card now has a business question,
   a strategic objective, a one-sentence recommendation and a concept title
   — each quoted from the approved persona card and Layer A, never written
   here. The card reads the export; it does not keep a second copy.

   The five spatial principles are the owner's wording from the Phase 2
   brief, aligned to the five desks in the order the brief lists them.
   =========================================================================== */

export interface Back {
  code: string;
  /** The developed case's id — what the scene register is keyed by. */
  caseId: string;
  href: string;
  question: string;
  objective: string;
  recommendation: string;
  /** Where every line on this back came from. */
  source: string;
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
  /** The creative concept title, as the approved card names it. */
  concept: string;
  principle: PrincipleId;
  /** The owner's one-line scale brief, where one has been given. */
  scale?: string;
  back: Back;
}

/** The desk each case is read from, and the responsibility that goes with
 *  it. The package names the role; this names the job in the portfolio's
 *  own voice, which is what the front of a card leads with. */
const DESK: Record<string, { responsibility: string; principle: PrincipleId; scale?: string }> = {
  "S01-1": {
    responsibility: "What the partnership should mean as an experience, globally.",
    principle: "fixed-core",
  },
  "S01-2": {
    responsibility:
      "Race-week retail that explains the product rather than selling merchandise.",
    principle: "human-first",
  },
  "S01-3": {
    responsibility: "Reaching an audience that arrives for the race, not for the brand.",
    principle: "open-edge",
  },
  "S01-4": {
    responsibility: "An audience the sport is actively building.",
    principle: "home-base",
    scale: SCALE_BRIEFS["season-one"].text,
  },
  "S01-5": {
    responsibility: "What travels to a region, and what has to be built there.",
    principle: "distributed",
  },
};

function perspective(stem: string, n: string): Perspective {
  const e = entryFor(stem);
  if (!e) throw new Error(`model-01.ts: no portfolio entry for ${stem}`);
  const card = e.persona;
  if (!card) throw new Error(`model-01.ts: no approved persona card for ${stem}`);
  const desk = DESK[stem];

  const market =
    stem === "S01-2" ? "Las Vegas" : stem === "S01-3" ? "Las Vegas" : stem === "S01-5" ? "Austin" : null;

  return {
    id: e.caseId,
    n,
    name: card.fictional_client_name,
    role: card.role.replace(/,\s*Nike$/, ""),
    brand: "Nike",
    market,
    responsibility: desk.responsibility,
    portrait: { src: null },
    concept: card.concept_title,
    principle: desk.principle,
    scale: desk.scale,
    back: {
      code: e.code,
      caseId: e.caseId,
      href: `/scenarios/${e.caseId}`,
      question: card.business_question,
      /* The same client reading the case board prints. The card was
         showing the approved sentence with its owner-decision id and its
         Engine distinction inside it. */
      objective:
        CLIENT_OBJECTIVE[e.stem]?.read ??
        clientRead(plain(e.sections.find((x) => x.n === 2)?.body ?? "")).text,
      recommendation: card.one_sentence_recommendation,
      source: `${e.stem} persona card v2 · Layer A v2 §2`,
    },
  };
}

export const PERSPECTIVES: Perspective[] = [
  perspective("S01-1", "01"),
  perspective("S01-2", "02"),
  perspective("S01-3", "03"),
  perspective("S01-4", "04"),
  perspective("S01-5", "05"),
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
  principleNote:
    "The five principles are the owner's own wording from the Phase 2 brief, aligned to the five desks in the order the brief lists them. The drawing beside each is this studio's reading of that wording; no principle was derived from an objective, and none is a plan.",
};
