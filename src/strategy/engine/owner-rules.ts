import type { FormatFacts } from "@/strategy/engine/bindings";

/* ===========================================================================
   Owner addenda to the approved Framework.

   WHY THIS FILE IS SEPARATE FROM EVERYTHING ELSE IN THE ENGINE

   Framework v0.1 arrived as a package and the engine reads it. These are
   decisions the owner made *afterwards*, in answer to gaps the engine found
   by running — and if they were merged into the package's own rules the
   Atlas would be claiming the framework says something it does not.

   So every addendum here carries three things: the date it was approved,
   the wording the owner gave, and the gap it closes. The interface prints
   "Owner-approved rule" beside anything derived from this file and never
   calls it a Framework rule. When a later package absorbs one of these, the
   entry is deleted, not kept as a second copy — two sources for one decision
   is how a framework stops being one.

   THE BAR FOR ADDING ONE

   The same bar as the engine itself: an owner decision stated in the owner's
   own words, covering a combination the package leaves unspecified. Not a
   plausible extrapolation, not a reading of what the framework "would" say,
   and never a rule invented to stop a page looking empty. Where there is no
   addendum and no package rule, the system fails closed and says which
   decision is missing.
   =========================================================================== */

export interface OwnerFormatBranch {
  /** The condition that selects this branch, in the owner's words. */
  condition: string;
  format: string;
}

export interface OwnerFormatRule {
  id: string;
  /** When the owner approved it. */
  approved: string;
  /** What the package left unspecified. */
  gap: string;
  /** The test. Narrow on purpose — an addendum that fires on a combination
   *  the owner did not name would be an invention with a date on it. */
  when: (f: FormatFacts) => boolean;
  /** Printed above the branches, in the owner's words. */
  statedAs: string;
  branches: OwnerFormatBranch[];
  /** Formats this rule explicitly rules out, with the owner's reason. */
  rulesOut: { format: string; why: string }[];
}

export const OWNER_FORMAT_RULES: OwnerFormatRule[] = [
  {
    id: "trial-basic-proof",
    approved: "2026-11-20",
    gap: "Framework v0.1 has no format rule for Proof primary at the basic trial / fitting level standing on its own: its rules cover operable or specialized proof, informational proof, and basic proof inside recurring participation.",
    when: (f) =>
      f.primaryLayers.length === 1 &&
      f.primaryLayers[0] === "PROOF" &&
      f.proofLevel === "basic trial / fitting" &&
      f.participationRole === "Not needed" &&
      f.cultureRole === "Not needed",
    statedAs:
      "Format selection for Trial at the basic trial / fitting level follows the siting condition, not the proof layer's primacy.",
    branches: [
      {
        condition: "Permanent / existing retail footprint",
        format: "standard retail",
      },
      {
        condition: "Temporary / launch / market-test condition",
        format: "pop-up / temporary activation",
      },
      {
        condition: "Explicit event condition",
        format: "hybrid retail / event",
      },
    ],
    rulesOut: [
      {
        format: "flagship / destination",
        why: "A flagship is not chosen simply because Proof is Primary. Flagship / destination remains appropriate only where the approved Framework's conditions for higher proof intensity and permanence justify it, and basic trial / fitting is not one of them.",
      },
    ],
  },
];

export function ownerFormatRuleFor(facts: FormatFacts): OwnerFormatRule | null {
  return OWNER_FORMAT_RULES.find((r) => r.when(facts)) ?? null;
}

/* ---------------------------------------------------------------------------
   Commercial Support on its own
   ------------------------------------------------------------------------ */

/** The objective families that can select a layer, offered when Commercial
 *  Support is the only objective supplied. Listed by the owner; the engine
 *  presents them and chooses none, because choosing one would be the
 *  invention the guard exists to stop. */
export const EXPERIENCE_OBJECTIVE_KEYS = [
  "OBJ-TRIAL",
  "OBJ-PRODUCT-UNDERSTANDING",
  "OBJ-PARTICIPATION",
  "OBJ-COMMUNITY",
  "OBJ-CULTURAL-RELEVANCE",
  "OBJ-SERVICE-UTILITY",
  "OBJ-BRAND-EXPERIENCE",
  "OBJ-TECH-CREDIBILITY",
  "OBJ-RETENTION",
] as const;

export const COMMERCIAL_SUPPORT_GUARD = {
  approved: "2026-11-20",
  /** The diagnosis state, in the owner's words. */
  message:
    "A supporting experience objective is required before an experience configuration can be generated.",
  explanation:
    "Commercial Support does not select Proof, Participation or Culture by itself. It may remain the primary business objective, but it needs an experience mechanism alongside it — and the system will not pick one for you, because picking one would be inventing the recommendation rather than deriving it.",
};

/* ---------------------------------------------------------------------------
   Fail closed
   ------------------------------------------------------------------------ */

/** The standing sentence for any combination the Framework does not cover.
 *
 *  It is one sentence and it is always followed by a statement of which
 *  decision is missing, because "no rule" on its own is a dead end and
 *  "which rule is missing" is the thing that gets the framework extended. */
export const NOT_SPECIFIED =
  "The current Framework does not specify a recommendation for this combination.";
