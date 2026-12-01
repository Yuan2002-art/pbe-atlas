import { getFramework, objectiveByKey } from "@/strategy/framework/package";
import { derive } from "@/strategy/engine/derive";
import { isRunnable, missingFields, type StrategyInput } from "@/strategy/engine/input";
import { PROOF_RULE } from "@/studio/v4";

/* ===========================================================================
   What the Decision Tool itself says about a context.

   WHY THIS IS SEPARATE FROM THE SCREEN THAT USUALLY PRINTS IT

   Stage 03 renders the engine's answer as a full board, with a different
   screen for each of the six outcomes. The developed-example pathway needs
   the same answer in two lines, printed inside the case's supporting
   method section — because the owner's instruction is explicit: the actual
   Engine assessment and its missing-information conditions are retained,
   they are simply no longer the headline on a page the user opened to see
   a developed proposal.

   SO THE ENGINE IS CALLED EXACTLY AS IT ALWAYS WAS. `derive()` is
   untouched, the fail-closed behaviour is untouched, and nothing here
   softens a limitation: the same sentences the board prints are the
   sentences this returns. What changes is where they are printed, not what
   they say.
   =========================================================================== */

export interface Assessment {
  /** What the engine returned, in one line. */
  headline: string;
  /** The reason, in the engine's or the framework's own words. */
  body: string;
  /** True where the engine produced a format recommendation. */
  resolved: boolean;
  /** What is still missing, where anything is. */
  missing: string[];
  /** The framework rule the outcome rests on, where one is named. */
  rule?: string;
}

type Framework = ReturnType<typeof getFramework>;

export function assess(pkg: Framework, input: StrategyInput): Assessment {
  if (!isRunnable(input)) {
    return {
      headline: "No recommendation can be derived from what has been supplied.",
      body:
        "A primary objective decides which layers lead, and the layers decide the format — the framework will not choose one on a client's behalf.",
      resolved: false,
      missing: missingFields(input),
    };
  }

  const out = derive(pkg, input);

  if (out.needsExperienceObjective) {
    const g = out.needsExperienceObjective;
    return {
      headline: g.message,
      body: g.explanation,
      resolved: false,
      missing: ["an experience objective"],
    };
  }

  const fmt = out.format;
  const cfg = out.configuration;

  if (!out.ok || !cfg || !fmt || fmt.notSpecified) {
    const ns = fmt?.notSpecified;
    return {
      headline:
        ns?.statement ??
        out.blocked ??
        "The framework does not specify a recommendation for this combination.",
      body: ns
        ? `The decision rule that is missing: ${ns.missingRule}`
        : "The framework was not bent to produce an answer for a combination it does not cover.",
      resolved: false,
      missing: [],
      rule: ns?.missingRule,
    };
  }

  if (out.configurationUnsupported) {
    const u = out.configurationUnsupported;
    return {
      headline: "No supported configuration exists for this context.",
      body: `${u.why} What would resolve it: ${u.resolve}`,
      resolved: false,
      missing: [],
      rule: PROOF_RULE,
    };
  }

  if (fmt.unresolved) {
    const u = fmt.unresolved;
    return {
      headline: "No supported recommendation — the matching rule is only half testable.",
      body: `The rule that matches this configuration states a condition the system cannot evaluate: “${u.untested}”. What it offers is a set of ${fmt.candidates.length} unresolved candidates, not a recommendation.`,
      resolved: false,
      missing: [],
      rule: u.rule,
    };
  }

  const objective = objectiveByKey(pkg, input.objective)?.name ?? "the stated objective";
  return {
    headline: fmt.candidates.length
      ? fmt.candidates.join(" or ")
      : "A derived configuration with no format candidate.",
    body: `Derived from ${objective}, under the configuration the framework matched for this context.`,
    resolved: fmt.candidates.length > 0,
    missing: [],
    rule: fmt.matchedRule ?? undefined,
  };
}

/* ---- Which changes make a brief a different question ----------------------
   Not every edit does. A note about the market, or a field the brief never
   set, leaves the brief's question intact; the brand, the activity, the
   market, the objective and the commitment are what the developed case was
   written about, so changing any of them makes the authored answer an
   answer to something else.

   The list is the keys a brief sets, which is why it is derived rather
   than typed: a brief that sets a new field gets it compared without this
   file being edited. */

export const FIELD_LABEL: Record<string, string> = {
  brand: "the brand",
  brandFromAtlas: "the brand source",
  brandRole: "the brand's role",
  proofCapability: "documented technical substance",
  culturalRole: "the cultural role",
  activity: "the activity",
  commitment: "the audience commitment",
  market: "the market",
  marketNote: "the market note",
  objective: "the primary objective",
  objectiveSecondary: "the secondary objective",
  price: "the price position",
  paid: "paid or free",
  premiumIntent: "the premium intent",
};

/** The fields a brief set that the current input no longer matches. */
export function changedFrom(
  briefInputValues: Partial<StrategyInput>,
  input: StrategyInput,
): string[] {
  return (Object.keys(briefInputValues) as (keyof StrategyInput)[])
    .filter((k) => input[k] !== briefInputValues[k])
    .map((k) => FIELD_LABEL[k] ?? String(k));
}
