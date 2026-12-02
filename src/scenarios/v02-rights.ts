import { RETIRED_SENTENCE, runs } from "@/strategy/v02/package";

/* ===========================================================================
   DR-15 — rights judged per case, and the standing sentence retired.

   WHAT WAS WRONG

   Nine of the eleven developed proposals carried the same sentence:

     "Official event activation is not recommended under the currently
      documented access conditions."

   It was a required line under v0.1. Framework v0.2 retires it, and the
   reason is worth keeping in front of whoever reads this next: **unknown
   rights are not a prohibition.** Writing one standing restriction across
   nine unrelated cases said something definite about access that no source
   says for most of them — and in the Nike cases it said the opposite of
   what the research found, because Nike is a documented Formula 1 partner.
   Declaring a real relationship forbidden is the mirror image of the error
   the Atlas's first rule exists to prevent.

   WHAT REPLACES IT

   Nothing, in most cases — because the case's own conditions already say
   the case-specific thing. M03-C1 already states the Olympic-period rules
   and the no-marks limit; M03-C2 already states that the federation owns
   event rights and the programme sits outside the Series week; S02-1 and
   S02-2 already state that brand premises do not make venue and municipal
   permissions unnecessary. Removing the standing line leaves those
   standing, which is exactly what "concise and case-specific" means.

   The five Nike cases are the exception. Taking the line out would leave
   them with no rights reading at all, and the v0.2 Nike run produced one.
   So they get the run's own finding, in the run's own terms.

   WHAT IS NOT TOUCHED

   `src/data/portfolio-v2.json` is the committed export of a frozen
   handoff and is history. It is not rewritten here. This is a render-time
   overlay, the same shape as `strategy/engine/owner-rules.ts`: a later
   decision applied over an earlier record, with the decision named.
   =========================================================================== */

export { RETIRED_SENTENCE };

interface RightsReading {
  /** The case-specific condition that replaces the standing sentence, or
   *  null where the case's own conditions already carry the reading. */
  replacement: string | null;
  /** Which v0.2 run judged it, for the note under the conditions. */
  run: string | null;
  /** Why this case reads the way it does. Shown on the case page. */
  because: string;
}

const NIKE_F1: RightsReading = {
  replacement:
    "Nike is a documented Formula 1 partner and its apparel and uniform supplier from 2027. The terms — use of F1 marks, references to staff roles, imagery, and any race-week activity — are unpublished, so they are unknown: neither permitted nor prohibited. Anything that depends on them stays conditional until the client supplies the scope.",
  run: "RUN-01-NIKE-F1",
  because:
    "Official activation is not excluded on access grounds here, because the partnership is documented. What is missing is its scope, and a missing scope is recorded as unknown.",
};

const ALREADY_SPECIFIC = (because: string, run: string | null): RightsReading => ({
  replacement: null,
  run,
  because,
});

export const V02_RIGHTS: Record<string, RightsReading> = {
  "s01-1": NIKE_F1,
  "s01-2": NIKE_F1,
  "s01-3": NIKE_F1,
  "s01-4": NIKE_F1,
  "s01-5": NIKE_F1,
  "s02-1": ALREADY_SPECIFIC(
    "No event or rights-holder is engaged by this proposal, and the case already states that brand-controlled premises do not make venue or municipal permissions unnecessary. A restriction applies only where it is documented for the case.",
    null,
  ),
  "s02-2": ALREADY_SPECIFIC(
    "Brand premises. Model 03's limits are not carried into this case, and the case already states that the partnership with the organiser is unknown rather than none, and that brand premises do not make venue or municipal permissions unnecessary.",
    "RUN-03-ARCTERYX-TC",
  ),
  "m03-c1": ALREADY_SPECIFIC(
    "The case already carries its own reading: Olympic-period rules apply to any activity involving U.S. athletes, no Olympic, LA28 or national-team marks are used, and any event-period timing goes to legal and rights review.",
    "RUN-03-ARCTERYX-TC",
  ),
  "m03-c2": ALREADY_SPECIFIC(
    "The case already carries its own reading: the federation owns the event rights and restricts same-sector local sponsors, so the programme sits outside the Series week, away from the event site, and uses no federation marks.",
    "RUN-03-ARCTERYX-TC",
  ),
};

/** True where the sentence is in a string at all. */
export function hasRetired(text: string): boolean {
  return text.includes(RETIRED_SENTENCE);
}

/** Take the retired sentence out of a run of prose, leaving the sentences
 *  around it intact and the spacing clean. It is only ever removed — never
 *  reworded in place, because a sentence edited inside a paragraph is a
 *  change to the approved text, and the approved text is history. */
export function stripRetired(text: string): string {
  if (!text.includes(RETIRED_SENTENCE)) return text;
  return text
    .split(RETIRED_SENTENCE)
    .join("")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\s+([.;,])/g, "$1")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** The case's conditions, with the standing sentence replaced by this
 *  case's own reading — or simply dropped where its neighbours already
 *  carry one. Order is preserved: the replacement takes the slot the
 *  retired line held. */
export function conditionsV02(caseId: string, conditions: string[]): string[] {
  const reading = V02_RIGHTS[caseId];
  const out: string[] = [];
  for (const c of conditions) {
    if (!hasRetired(c)) {
      out.push(c);
      continue;
    }
    const rest = stripRetired(c);
    if (rest) out.push(rest);
    if (reading?.replacement) out.push(reading.replacement);
  }
  return out;
}

/** The note printed under a case's conditions where v0.2 changed the
 *  reading. Null where the case never carried the sentence. */
export function rightsNoteV02(caseId: string): {
  because: string;
  run: string | null;
  runContext: string | null;
} | null {
  const r = V02_RIGHTS[caseId];
  if (!r) return null;
  const run = r.run ? runs().find((x) => x.id === r.run) : undefined;
  return {
    because: r.because,
    run: r.run,
    runContext: run ? `${run.brand} · ${run.context}` : null,
  };
}
