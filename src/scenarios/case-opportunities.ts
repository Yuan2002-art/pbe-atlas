/* ===========================================================================
   The v0.2 opportunities, sorted into the three places they belong.

   An opportunity research run returns more than one direction per case, and
   they are not all the same kind of thing. Three branches, and the whole
   mechanism is these three sentences:

   1. An opportunity whose card is one of the case's own design hypothesis
      cards is a SUB-DIRECTION of that card. It goes on the card.
   2. An opportunity the run marks as the selected, carried concept IS the
      proposal the page already shows. It is not printed a second time.
   3. An opportunity whose card names the case's DISPLAY SYSTEM is content
      for the experience itself — what the space shows — so it sits with
      the proposal rather than under it.
   4. Everything else is a SEPARATE direction: an alternative, a conditional
      programme, an adjacent service, a later extension. It goes in its own
      section under the proposal, saying plainly that it is not part of it.

   Nothing here derives anything. The state, the conditions, the
   alternatives and what each one is waiting on are the run's own, and the
   plain-language words for them are the maps in `strategy/v02/package.ts`.
   =========================================================================== */

import {
  opportunitiesFor,
  READINESS_PLAIN,
  ROUTE_PLAIN,
  STATE_PLAIN,
  type Opportunity,
} from "@/strategy/v02/package";

/** The run writes the carried concept's title with this in it. It is the
 *  case the page is already showing, so repeating it below the proposal
 *  would read as a second, lesser version of the same thing. */
const CARRIED = /\(selected concept, carried\)/i;

/** A trailing "(alternative)", "(conditional)", "(adjacent)" and the like.
 *  It is a useful word and a bad title ending, so it is lifted off and
 *  shown as its own small label. */
const KIND = /\s*\(([^)]+)\)\s*$/;

/** A card named "… (display system)" is what the experience shows, not a
 *  direction to weigh against it. */
const DISPLAY = /\(display system\)/i;

export interface CaseOpportunity {
  id: string;
  /** The title with the parenthetical kind removed. */
  title: string;
  /** "alternative", "conditional", "adjacent" — or null. */
  kind: string | null;
  description: string;
  /** "We recommend this" · "We propose to explore this" · "Not enough yet". */
  state: string;
  conditions: string[];
  alternatives: string[];
  /** One plain sentence per central thing that is not yet documented, with
   *  the route that would close it. No table, no codes, no gap ids. */
  waitingOn: string[];
}

function shape(o: Opportunity): CaseOpportunity {
  const m = KIND.exec(o.title);
  return {
    id: o.id,
    title: (m ? o.title.slice(0, m.index) : o.title).trim(),
    /* The run writes "(alternative, developed this run)". The first part
       is what the direction IS; the rest is how the run produced it, which
       is agent procedure and does not go on a client page. */
    kind: m ? m[1].split(",")[0].trim() : null,
    description: o.description,
    state: STATE_PLAIN[o.outputState] ?? o.outputState,
    conditions: o.conditions,
    alternatives: o.alternatives,
    waitingOn: o.readiness
      .filter((r) => r.central && r.status !== "documented")
      .map((r) => {
        const status = (READINESS_PLAIN[r.status] ?? r.status).toLowerCase();
        const route = r.closureRoute ? ROUTE_PLAIN[r.closureRoute] : null;
        return route
          ? `${r.requirement} — ${status}, and it would take ${route}.`
          : `${r.requirement} — ${status}.`;
      }),
  };
}

/** Branch 1: the sub-directions belonging to one design hypothesis card,
 *  looked up by the card's own name.
 *
 *  The run writes each title with its card in front — "Comfort / Heat &
 *  Sweat: zoned for effort" — because the map is read on its own. On the
 *  card it is read under a heading that already says Comfort, so the
 *  prefix is taken off and what is left is the sub-direction's own name.
 *  Nothing else is changed. */
export function subDirectionsFor(caseId: string, card: string): CaseOpportunity[] {
  const literal = card.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const prefix = new RegExp(`^${literal}\\s*[:/]\\s*`, "i");
  return opportunitiesFor(caseId)
    .filter((o) => o.card === card)
    .map((o) => {
      const sub = shape(o);
      const short = sub.title.replace(prefix, "").trim();
      if (!short) return sub;
      return { ...sub, title: short.charAt(0).toUpperCase() + short.slice(1) };
    });
}

/** Branch 3: content for the experience itself. */
export function displayContent(caseId: string): CaseOpportunity[] {
  return opportunitiesFor(caseId)
    .filter((o) => DISPLAY.test(o.card))
    .map(shape);
}

/** Branch 4: everything that is a direction of its own. */
export function separateOpportunities(caseId: string, cards: string[]): CaseOpportunity[] {
  const own = new Set(cards);
  return opportunitiesFor(caseId)
    .filter((o) => !own.has(o.card) && !DISPLAY.test(o.card) && !CARRIED.test(o.title))
    .map(shape);
}

/** Branch 2 made visible: the opportunity the page is already showing, so a
 *  reader can see the run and the proposal are the same thing. Null where
 *  the run named no carried concept for this case. */
export function carriedConcept(caseId: string): CaseOpportunity | null {
  const o = opportunitiesFor(caseId).find((x) => CARRIED.test(x.title));
  return o ? shape(o) : null;
}
