import { DEVELOPED } from "@/scenarios/developed";
import { OPPORTUNITIES } from "@/scenarios/model-03";
import type { Model, ScenarioCase } from "@/scenarios/models";

/* ===========================================================================
   One commission, as one card.

   WHAT THIS REPLACED, AND WHY IT HAD TO GO

   The register used to print each model twice: a list of candidate
   decision-makers, and then a list of their commissions — with the role
   and the market repeated in both. Five clients became ten entries, the
   page ran long, and in a live presentation the two lists had to be read
   against each other to work out which person asked which question.

   A client and their commission are one thing. So they are one card.

   THE RULE THE CARD FOLLOWS

   Each model holds one thing constant and varies another — that is the
   premise printed at the head of the page, and it is also the only rule
   this file needs. **What is held constant is stated once, above the
   cards. What varies is what each card leads with.**

     Model 01  five people, five questions, five objectives. The PERSON
               varies, so the card leads with the person.
     Model 02  one question, one role, one town, three brands with three
               different access positions. The BRAND varies, so the card
               leads with the brand and the question is stated once.
     Model 03  one client, one role, one question, one objective, three
               cities. The MARKET varies, so the card leads with the city
               and everything about the client is stated once.

   None of that is written down per model. It is computed by comparing the
   cases: a field every case states identically is shared, and a field
   that differs stays on the card. Add a fourth case to a model, or change
   one objective so it no longer matches its neighbours, and the page
   re-sorts itself — which is the only way a layout rule this strong can
   be safe to apply.

   NOTHING IS SUMMARISED. Every string here is the case's own approved
   text, read off `DevelopedCase`, which reads it off the handoff. The
   card decides where a sentence goes and never what it says.
   =========================================================================== */

export interface CommissionCard {
  id: string;
  code: string;
  href: string;
  /** The slot id for this client's portrait, where the model has them. */
  portraitId: string | null;
  brand: string;
  name: string;
  role: string;
  market: string | null;
  /** What this desk is responsible for, in the portfolio's own words. */
  focus: string;
  question: string | null;
  objective: string | null;
  /** The occasion the commission answers, where the model records one.
   *  Only Model 03 does — its three opportunities each name an event and
   *  a year, because the whole model is one client choosing between
   *  occasions. The other two models hold the occasion still, so there
   *  is nothing per-card to say. */
  occasion: string | null;
  /** The proposal: its concept title and the sentence under it. */
  title: string;
  concept: string | null;
}

/** A field every case in the model states the same way. Printed once,
 *  above the cards, and left off the cards themselves. */
export interface Held {
  client: string | null;
  role: string | null;
  market: string | null;
  question: string | null;
  objective: string | null;
}

export interface ModelCommissions {
  cards: CommissionCard[];
  held: Held;
  /** What the card leads with: the thing that varies. */
  leads: "person" | "brand" | "market";
  /** The heading above the cards, built from the counts rather than
   *  written down — "Five clients. Five commissions." is a claim about
   *  how many there are. */
  heading: string;
}

const BY_ID = new Map(DEVELOPED.map((d) => [d.id, d]));
const OCCASION = new Map(OPPORTUNITIES.map((o) => [o.id, `${o.event} · ${o.where}`]));

/** A value shared by every case, or null. One case is never "shared" —
 *  with nothing to compare it to, holding something constant is not a
 *  statement about the model. */
function sharedOf(values: (string | null)[]): string | null {
  if (values.length < 2) return null;
  const first = values[0];
  if (!first) return null;
  return values.every((v) => v === first) ? first : null;
}

const COUNT = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];

function count(n: number): string {
  return COUNT[n] ?? String(n);
}

export function commissionsFor(model: Model): ModelCommissions {
  const cases = model.cases;

  const cards: CommissionCard[] = cases.map((c: ScenarioCase) => {
    const d = BY_ID.get(c.id);
    return {
      id: c.id,
      code: c.code,
      href: `/scenarios/${c.id}`,
      /* Only Model 01 has portraits; the others would show five empty
         frames for no gain. The id is the one `npm run slots` prints. */
      portraitId: model.id === "model-01" ? `m01-portrait-${c.id}` : null,
      brand: c.persona.brand,
      name: c.persona.name,
      role: c.persona.role,
      market: c.persona.market,
      focus: c.persona.focus,
      occasion: OCCASION.get(c.id) ?? null,
      /* The frame's question is the approved one; `case.question` is the
         same sentence on the generated cases and the hand-authored one
         carries its own. Preferring the frame keeps one source. */
      question: d?.frame?.question.text ?? c.question,
      objective: d?.frame?.objective.text ?? null,
      title: d?.title.text ?? c.title,
      concept: d?.subtitle.text ?? null,
    };
  });

  const held: Held = {
    client: sharedOf(cards.map((c) => c.name)),
    role: sharedOf(cards.map((c) => c.role)),
    market: sharedOf(cards.map((c) => c.market)),
    question: sharedOf(cards.map((c) => c.question)),
    objective: sharedOf(cards.map((c) => c.objective)),
  };

  /* What varies, asked in a fixed order, because more than one thing
     varies in every model and only the first one is the subject.

     Model 02 varies both the brand and the person — three directors,
     one each — and it is a model about the brands; the directors are
     how the brands are asked. So the brand is asked about first. Only
     where the brand is held does the person become the subject, which
     is Model 01: one brand, five desks. And only where both are held is
     the city what is left, which is Model 03. */
  const brandVaries = sharedOf(cards.map((c) => c.brand)) === null;
  const leads: ModelCommissions["leads"] = brandVaries
    ? "brand"
    : !held.client
      ? "person"
      : "market";

  /* Model 03 states every desk's responsibility AS the objective —
     “Technical Credibility (held constant)” — so once the objective is
     printed above the cards, the focus line is the same sentence again
     on all three. Dropped where it matches, kept where it does not. */
  for (const card of cards) {
    if (held.objective && card.focus === held.objective) card.focus = "";
  }

  const n = cards.length;
  const brands = new Set(cards.map((c) => c.brand)).size;
  const heading =
    leads === "person"
      ? `${count(n)} clients. ${count(n)} commissions.`
      : leads === "brand"
        ? `${count(brands)} brands. ${count(n)} responses.`
        : `One client. ${count(n)} opportunities.`;

  return { cards, held, leads, heading };
}
