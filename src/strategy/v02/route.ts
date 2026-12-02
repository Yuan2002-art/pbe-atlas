import type { Derivation } from "@/strategy/engine/types";
import type { StrategyInput } from "@/strategy/engine/input";
import type { V02Input } from "@/strategy/v02/input";
import { ROUTE_PLAIN, type FitReading, type OutputStateName } from "@/strategy/v02/package";

/* ===========================================================================
   v0.2 — the two readings, and the routing over them (OD-01, OD-04, DR-7).

   WHAT THIS DOES, AND THE LINE IT WILL NOT CROSS

   The v0.1 Engine answers one question: given this objective and this
   context, what does the approved Framework configure, and in what format.
   v0.2 asks two further questions, and insists they are answered apart:

     Strategic Fit — does the direction serve the objective?
     Readiness     — are the things needed to carry it out documented,
                     supplied, unknown, or not available?

   DR-3 is the rule this file exists to keep: **the two are never merged
   into one score, grade or combined label.** There is no number here, and
   adding one would be the single most damaging change anybody could make
   to this module. Unknown readiness never lowers a Fit Reading, and a
   strong fit never raises a readiness status.

   WHAT A FIT READING IS AND IS NOT, HERE

   In a research run a Fit Reading is a consultant's judgement over
   evidence. The Decision Tool has no evidence — it has a form. So what it
   reads is narrower and is labelled as such: whether the approved
   Framework's own chain holds for the context supplied. That is a reading
   of the inputs, never a research finding, and the screen says so.

   Consultant Review (H2) comes before any output is used with a client,
   whichever state it lands in (DR-7 step 6). Nothing here replaces it.
   =========================================================================== */

export interface ReadinessItem {
  /** Plain words. The client-facing interface never prints R-RIGHTS. */
  requirement: string;
  /** "Supplied" or "Still to be confirmed" — never a score. */
  supplied: boolean;
  /** A, B, C or D. Rendered through ROUTE_PLAIN. */
  route: "A" | "B" | "C" | "D";
  /** Whether the Framework's own chain depends on it materially. */
  central: boolean;
}

export interface V02Reading {
  /** Reading one. */
  fit: FitReading;
  fitBecause: string;
  /** Reading two, kept wholly apart from the first. */
  readiness: ReadinessItem[];
  /** The route DR-7 takes over the two readings. */
  state: OutputStateName;
  stateBecause: string;
  /** Where the state is Further Research, what can still be developed now.
   *  DR-17: a gap is never reported as a bare "further information
   *  required". */
  alternatives: string[];
  /** Conditions that travel with the output whichever state it lands in.
   *
   *  Rights are judged per case (DR-15) and the Decision Tool has no case
   *  file, so it carries the requirement rather than answering it. It is
   *  NOT a gate here: writing unknown rights as a block would be writing
   *  them as a prohibition, which is the thing DR-15 forbids. Experience
   *  Recommendation's own sentence is "We recommend this, under these
   *  stated conditions" — this is one of them. */
  conditions: string[];
  /** Always true in this tool. Printed, never assumed away. */
  pendingConsultantReview: boolean;
}

/* ---------------------------------------------------------------------------
   Readiness — read off the input alone.

   Nothing here looks at the Fit Reading, by construction: this function
   does not receive it.
   ------------------------------------------------------------------------ */

function readiness(
  input: StrategyInput,
  v02: V02Input,
  d: Derivation | null,
): ReadinessItem[] {
  const out: ReadinessItem[] = [];

  const push = (
    requirement: string,
    supplied: boolean,
    route: ReadinessItem["route"],
    central: boolean,
  ) => out.push({ requirement, supplied, route, central });

  push("The brand and what it is known for", !!input.brand.trim(), "B", true);
  push("The activity the experience is about", !!input.activity.trim(), "B", true);
  push("The market it would sit in", !!input.market.trim(), "A", true);
  push(
    "What the experience is for",
    !!input.objective,
    "B",
    true,
  );
  push(
    "How committed the audience is to the activity",
    input.commitment !== "unknown",
    "A",
    false,
  );

  /* Proof is central only where the objective rests on it — which is the
     engine's own reading, not a second opinion. */
  const proofCentral = !!d?.diagnosis?.proofConditional;
  push(
    "Technical substance that could be made operable",
    input.proofCapability !== "unknown",
    "B",
    proofCentral,
  );

  push(
    "The brand's own account of its position",
    !!v02.brandPositioning.trim(),
    "A",
    false,
  );
  push("A documented price point", input.price !== "unknown", "A", false);
  push("Who may take part", v02.accessEligibility !== "unknown", "B", false);
  push("How a place is reserved", v02.accessBooking !== "unknown", "B", false);
  push("Whether it is free or paid", input.paid !== "unknown", "B", false);

  return out;
}

/* ---------------------------------------------------------------------------
   Strategic Fit — read off the Framework's own chain.
   ------------------------------------------------------------------------ */

function fitOf(d: Derivation | null): { fit: FitReading; because: string } {
  if (!d || !d.ok) {
    return {
      fit: "fit-undetermined",
      because:
        "The approved Framework configures nothing for this combination, so whether a direction would serve the objective cannot be read from it.",
    };
  }
  if (d.needsExperienceObjective) {
    return {
      fit: "fit-undetermined",
      because:
        "Commercial Support on its own selects no experience layer, so there is no direction yet to judge. The Framework asks for an experience objective rather than choosing one.",
    };
  }
  if (d.configurationUnsupported) {
    return {
      fit: "fit-undetermined",
      because: d.configurationUnsupported.why,
    };
  }
  if (d.format?.notSpecified) {
    return {
      fit: "fit-undetermined",
      because:
        "No approved rule covers this configuration. The Framework was not bent to produce one.",
    };
  }
  if (d.format?.unresolved) {
    return {
      fit: "fit-conditional",
      because: `The rule that matches states a condition the system cannot evaluate: “${d.format.unresolved.untested}”. What comes back is a set of candidates, not a recommendation.`,
    };
  }
  if (d.diagnosis?.proofConditional) {
    return {
      fit: "fit-conditional",
      because: d.diagnosis.proofConditional,
    };
  }
  if (!d.format?.candidates.length) {
    return {
      fit: "fit-undetermined",
      because: "The configuration resolved, but no approved format rule matches it.",
    };
  }
  return {
    fit: "fit-reasoned",
    because:
      "The chain holds on what was supplied: the objective selects the leading layers, the configuration matches an approved format rule, and nothing in it rests on a value left unknown.",
  };
}

/** Carried with every output. Read per case before anything goes to a
 *  client; never answered from a form. */
const CONDITIONS = [
  "Where this touches an event or a rights-holder, the partnership, the rights scope and the venue conditions are read for this case before anything is proposed. Unknown rights are recorded as unknown — never as permission, and never as a prohibition.",
  "Legal, rights and safety review is unchanged.",
];

/* ---------------------------------------------------------------------------
   DR-7, per element. One element here — the recommendation itself.
   ------------------------------------------------------------------------ */

export function routeV02(
  input: StrategyInput,
  v02: V02Input,
  d: Derivation | null,
): V02Reading {
  const { fit, because } = fitOf(d);
  const rows = readiness(input, v02, d);

  const openCentral = rows.filter((r) => r.central && !r.supplied);
  const closable = openCentral.filter((r) => r.route !== "D");
  const unclosable = openCentral.filter((r) => r.route === "D");

  let state: OutputStateName;
  let stateBecause: string;

  if (fit === "fit-undetermined" || fit === "fit-contradicted") {
    state = "Further Research";
    stateBecause =
      "Strategic fit is not established, so nothing is proposed. What follows is what was read, what is missing, and the directions that can still be developed from what is grounded.";
  } else if (unclosable.length) {
    state = "Further Research";
    stateBecause = `A requirement this rests on has no route open: ${unclosable
      .map((r) => r.requirement.toLowerCase())
      .join("; ")}.`;
  } else if (fit === "fit-conditional" || closable.length) {
    state = "Opportunity Exploration";
    stateBecause = closable.length
      ? `This is a direction worth exploring, and it depends on ${closable.length === 1 ? "one thing" : `${closable.length} things`} still to be confirmed.`
      : "The reasoning depends in a material way on something not yet confirmed, so it is written as a conditional direction rather than a recommendation.";
  } else {
    state = "Experience Recommendation";
    stateBecause =
      "The fit is reasoned from what was supplied and every requirement the chain depends on has an answer. It still goes to Consultant Review before it is used with a client.";
  }

  /* DR-17 and OD-07: Further Research is never only a list of questions.
     Every route out of this state carries what can be developed now, and
     the branch that produced it decides what that is — the objectives that
     would resolve a withheld configuration, the rules that are one fact
     away, the input that would open a withheld lead. If none of those
     apply, the open requirements are listed with the route that closes
     each, which is still a next step rather than a bare refusal. */
  const alternatives: string[] = [];
  if (state === "Further Research") {
    if (d?.needsExperienceObjective) {
      for (const o of d.needsExperienceObjective.offer) {
        alternatives.push(
          `Add ${o.name} beside the business objective, and the configuration follows from it.`,
        );
      }
    }
    if (d?.configurationUnsupported) {
      alternatives.push(d.configurationUnsupported.resolve);
    }
    for (const r of openCentral) {
      alternatives.push(
        `${r.requirement} — closed by ${ROUTE_PLAIN[r.route] ?? "a route the Framework does not currently open"}.`,
      );
    }
    if (d?.format?.nearest?.length) {
      for (const n of d.format.nearest.slice(0, 2)) {
        alternatives.push(
          `One changed fact away: ${n.ifChanged} would match ${n.rule}, which configures ${n.candidates.join(" or ")}.`,
        );
      }
    }
    if (!alternatives.length) {
      alternatives.push(
        "Nothing here can be developed from what was supplied. The first targeted step is a described context: the brand, the activity, the market and what the experience is for.",
      );
    }
  }

  return {
    fit,
    fitBecause: because,
    readiness: rows,
    state,
    stateBecause,
    alternatives,
    conditions: CONDITIONS,
    pendingConsultantReview: true,
  };
}
