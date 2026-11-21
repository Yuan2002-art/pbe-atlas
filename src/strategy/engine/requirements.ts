import type { LayerName } from "@/strategy/framework/types";
import {
  PROOF_LEVELS,
  type CultureMode,
  type ParticipationStructure,
  type ProofLevel,
  type RequirementStatus,
} from "@/strategy/engine/types";

/* ===========================================================================
   Programme requirements — one reading per approved element.

   The package gives each of its twelve programme elements a `required_when`
   sentence. This file turns each sentence into a test, keyed by the element
   name rather than by the sentence, so rewording a condition does not
   silently orphan its reading — `npm run validate` reports any element in the
   package with no reading here, and any reading whose element has gone.

   **This is a programme, not a floor plan.** Every element answers "does the
   experience need this capability", never "where does it go" or "what does
   it look like". Spatial design has not started and the package says so.

   Three statuses, and they are not a scale. "Optional" is not a weak
   "Required": it means the rule permits the element without requiring it,
   and the reason says which clause of the rule that is.

   WHERE THESE READINGS CAME FROM, AND THE TWO THAT STILL DIVERGE

   Each reading was written against the rule and then checked against the
   three approved archetype Briefs, which apply the same rules by hand. Of
   thirty-six element decisions across those three, thirty-four now agree.
   The two that do not are both cases where the archetype's author knew
   something the inputs do not carry:

     · `repair / service point` in the proof-led archetype is Required there
       because that Brief chose visible repair as one of its proof
       mechanisms. Nothing in the inputs says whether repair is part of the
       proof, so the engine leaves it Optional.
     · `product trial` in the culture-led archetype is Not needed there,
       although the rule says "otherwise optional baseline". The engine reads
       the rule.

   Both are recorded rather than patched, because bending a reading to match
   one archetype would make it wrong for every other input. The archetype
   pages render the approved Brief itself, never engine output, so the two
   never contradict each other on screen.

   **The owner confirmed this on 2026-11-20, and it is now a standing rule:**
   repair-as-proof and the culture case's product-trial handling are case and
   scenario assumptions, not readings to be generalised. The engine stays
   faithful to the approved Framework rather than overfitting the test cases,
   and a future divergence is reported by `npm run validate` for the same
   reason — a divergence is information about the framework, and a reading
   quietly adjusted to hide one destroys that information.
   =========================================================================== */

export interface RequirementFacts {
  proofLevel: ProofLevel;
  cultureMode: CultureMode;
  structures: ParticipationStructure[];
  proofRole: string;
  participationRole: string;
  cultureRole: string;
  primaryLayers: LayerName[];
  objectiveKeys: string[];
  /** True where the plan needs consumer-side measurement — the only thing
   *  that makes a feedback point necessary. */
  consumerNeeded: boolean;
  /** True where the measurement plan needs to recognise the same participant
   *  twice. The check-in rule allows a check-in "as opt-in measurement", and
   *  this is what makes that clause fire. */
  identityNeeded: boolean;
}

export interface Verdict {
  status: RequirementStatus;
  why: string;
}

function rank(level: ProofLevel): number {
  return PROOF_LEVELS.indexOf(level);
}

const atLeast = (f: RequirementFacts, level: ProofLevel) => rank(f.proofLevel) >= rank(level);

export const REQUIREMENT_PREDICATES: Record<string, (f: RequirementFacts) => Verdict> = {
  "test zone": (f) => {
    if (atLeast(f, "operable")) {
      return { status: "Required", why: `Proof is at the ${f.proofLevel} level.` };
    }
    if (f.proofLevel === "none") {
      return { status: "Not needed", why: "No technical claim is being made." };
    }
    return {
      status: "Optional",
      why: `Proof here is ${f.proofLevel}, below the level the rule requires it at.`,
    };
  },

  /* "Proof at basic trial / fitting level or above" — read as the level at
     which a fitting area is what the proof *is*. Above it the proof is
     something else (a test, a route, a demonstration), and a fitting area is
     then permitted rather than required. */
  "fitting / scan area": (f) => {
    if (f.proofLevel === "basic trial / fitting") {
      return {
        status: "Required",
        why: "Proof at this level is the fitting itself. Scan data need explicit consent.",
      };
    }
    if (atLeast(f, "operable")) {
      return {
        status: "Optional",
        why: "Proof here is operable or specialized; a fitting area is permitted by the rule but is not what the proof rests on.",
      };
    }
    return { status: "Not needed", why: "Proof is not at or above the fitting level." };
  },

  "trial route": (f) => {
    if (atLeast(f, "operable")) {
      return { status: "Required", why: "Operable proof has to be tested in real conditions." };
    }
    return {
      status: "Not needed",
      why: "The rule also covers participation that runs outdoors; the inputs do not state that it does, and the package does not assume it.",
    };
  },

  "repair / service point": (f) => {
    if (f.objectiveKeys.includes("OBJ-SERVICE-UTILITY")) {
      return { status: "Required", why: "The objective is Service / Utility." };
    }
    if (atLeast(f, "operable")) {
      return {
        status: "Optional",
        why: "Repair can serve as visible proof. Whether it does is a design choice the inputs do not carry, so the rule's second clause is left open.",
      };
    }
    return { status: "Not needed", why: "No service objective, and no proof use for it." };
  },

  "briefing / education area": (f) => {
    const explains =
      f.objectiveKeys.includes("OBJ-PRODUCT-UNDERSTANDING") ||
      f.objectiveKeys.includes("OBJ-TECH-CREDIBILITY");
    if (explains) {
      return { status: "Required", why: "The objective rests on a claim that has to be explained." };
    }
    if (f.structures.includes("progression-based")) {
      return {
        status: "Required",
        why: "Progression-based participation needs a briefing at the start of each level.",
      };
    }
    if (f.proofRole !== "Not needed") {
      return { status: "Optional", why: "Proof is present but needs no separate explanation." };
    }
    return { status: "Not needed", why: "Nothing here needs explaining before it is used." };
  },

  /* "Participation Primary or Supporting with a social moment." A primary
     participation layer is a social moment by definition; a culture layer is
     attended collectively, so its supporting participation carries one too.
     Supporting participation under a proof layer is a guided session, which
     the rule's second clause does not automatically cover. */
  "community gathering area": (f) => {
    if (f.primaryLayers.includes("PARTICIPATION")) {
      return { status: "Required", why: "Participation is the primary layer." };
    }
    if (f.cultureRole !== "Not needed") {
      return { status: "Required", why: "A culture moment is attended collectively." };
    }
    if (f.participationRole === "Supporting") {
      return {
        status: "Optional",
        why: "Participation is supporting a proof layer; whether those sessions carry a social moment is a design choice.",
      };
    }
    return { status: "Not needed", why: "Participation is not selected." };
  },

  "workshop zone": (f) => {
    if (f.primaryLayers.includes("CULTURE")) {
      return { status: "Required", why: "Culture is primary and delivered as small-group sessions." };
    }
    if (f.cultureRole !== "Not needed") {
      return { status: "Optional", why: "Culture is supporting; small-group sessions are possible." };
    }
    return { status: "Not needed", why: "No small-group sessions beyond the core experience." };
  },

  "event / performance zone": (f) => {
    if (f.primaryLayers.includes("CULTURE")) {
      return { status: "Required", why: "Culture is primary and carries programmed content." };
    }
    if (f.cultureRole !== "Not needed") {
      return { status: "Optional", why: "Culture is supporting; programmed content is possible." };
    }
    return { status: "Not needed", why: "No programmed culture content." };
  },

  "archive / storytelling zone": (f) => {
    if (
      f.cultureMode === "global brand culture" ||
      f.cultureMode === "art / fashion / music / archive"
    ) {
      return { status: "Required", why: `The culture mode is ${f.cultureMode}.` };
    }
    if (f.primaryLayers.includes("CULTURE")) {
      return {
        status: "Optional",
        why: `The rule requires it for the global brand culture / archive mode; this mode is ${f.cultureMode}, so it is permitted rather than required.`,
      };
    }
    return { status: "Not needed", why: "The culture mode the rule names does not apply." };
  },

  "product trial": (f) => {
    if (f.objectiveKeys.includes("OBJ-TRIAL") || f.primaryLayers.includes("PROOF")) {
      return { status: "Required", why: "The objective or the primary layer is proof-led." };
    }
    return { status: "Optional", why: "Optional baseline, in the rule's own words." };
  },

  "check-in / booking": (f) => {
    if (f.structures.includes("gated / membership") || f.structures.includes("activity-specific")) {
      return {
        status: "Required",
        why: "Capacity or safety requires it for an activity-specific or gated session.",
      };
    }
    if (f.identityNeeded) {
      return {
        status: "Required",
        why: "The measurement plan needs to recognise the same participant twice, so the rule's opt-in measurement clause applies. Opt-in only — it never gates an open format.",
      };
    }
    return {
      status: "Optional",
      why: "Neither capacity nor the measurement plan requires it. It is never a gate on an open format just to make it countable.",
    };
  },

  "post-experience feedback point": (f) =>
    f.consumerNeeded
      ? {
          status: "Required",
          why: "The plan needs consumer-side measures. Opt-in, sampled, never blocking exit.",
        }
      : {
          status: "Optional",
          why: "No consumer-side measure is required by the primary KPI.",
        },
};

/** Elements the package ships that this file has no reading for, and
 *  readings whose element has gone. Reported by `npm run validate`. */
export function unreadRequirements(elements: string[]): string[] {
  const out: string[] = [];
  const configured = new Set(Object.keys(REQUIREMENT_PREDICATES));
  for (const e of elements) {
    if (!configured.has(e)) out.push(`Programme element has no reading: "${e}"`);
    configured.delete(e);
  }
  for (const left of configured) {
    out.push(`Reading has no programme element in the package: "${left}"`);
  }
  return out;
}
