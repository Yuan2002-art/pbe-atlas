import type { FrameworkPackage, LayerName } from "@/strategy/framework/types";
import type { ParticipationStructure, ProofLevel } from "@/strategy/engine/types";

/* ===========================================================================
   Bindings — the machine form of the package's prose rules.

   WHY THIS FILE EXISTS, AND WHY IT IS THE ONLY ONE OF ITS KIND

   Most of the approved framework is already structured: objective families
   carry a `typical_primary_layer`, stage defaults carry a stage, requirement
   rules carry a `required_when`. The engine reads those directly and this
   file never touches them.

   A handful of rules are written as sentences, because that is how a person
   reads them:

     "Technical Credibility → operable or specialized (basic trial is
      becoming standard under the Proof Tiering condition)."

   A sentence cannot be executed. Something has to turn it into a lookup, and
   the dangerous version of that is doing it silently in five different
   places. So every such translation lives here, once, next to the exact
   fragment of approved text it claims to represent.

   THE CHECK THAT KEEPS IT HONEST

   Each binding carries `bindsTo`: a fragment that must still appear in the
   named rule's text. `npm run validate` reads the package and asserts every
   fragment is still there. If a later package rewords a rule, the build
   complains instead of quietly executing the old reading of it.

   WHAT THIS FILE MAY NOT CONTAIN

   Any rule the package does not state. If the engine needs a decision the
   framework has not made, the answer is to say so on the page — not to add
   a plausible line here.
   =========================================================================== */

export interface Binding {
  /** The `rule` field of the translation rule, or the record it comes from. */
  rule: string;
  /** Text that must still be present in that rule. Checked by validate. */
  bindsTo: string[];
}

/* ---------------------------------------------------------------------------
   Objective → primary layer
   ------------------------------------------------------------------------ */

/** Read from `objective_family.typical_primary_layer`, which is structured
 *  and needs no binding — except for the two wordings that are not a layer
 *  name. Both are recognised here so a third wording in a later package
 *  falls through to "unresolved" rather than being misread as a layer. */
export function primaryLayerFromTypical(
  typical: string | null,
): { kind: "layer"; layer: LayerName } | { kind: "none"; why: string } | { kind: "by-brand-role" } | { kind: "unresolved" } {
  if (!typical) return { kind: "unresolved" };
  const t = typical.toLowerCase();
  if (t.startsWith("none")) return { kind: "none", why: typical };
  /* "Culture or Proof by brand role" — the package defers to the brand, so
     the engine does too, and asks the input rather than picking. */
  if (t.includes(" or ") && t.includes("brand role")) return { kind: "by-brand-role" };
  if (t.includes("participation")) return { kind: "layer", layer: "PARTICIPATION" };
  if (t.includes("culture")) return { kind: "layer", layer: "CULTURE" };
  if (t.includes("proof")) return { kind: "layer", layer: "PROOF" };
  return { kind: "unresolved" };
}

/* ---------------------------------------------------------------------------
   Objective → proof level
   ------------------------------------------------------------------------ */

export const PROOF_LEVEL_BINDING: Binding = {
  rule: "Proof need → proof level",
  bindsTo: [
    "Technical Credibility → operable or specialized",
    "Trial → basic trial / fitting or operable",
    "Product Understanding → informational or basic",
    "Objective without a technical claim → none",
  ],
};

/** The rule names two levels for each proof objective. The engine takes the
 *  lower as the recommendation and carries the higher as the stretch, because
 *  recommending the more expensive of two permitted levels by default is the
 *  kind of quiet escalation the package's own failure modes warn about. */
export const PROOF_LEVEL_BY_OBJECTIVE: Record<
  string,
  { level: ProofLevel; stretch: ProofLevel | null }
> = {
  "OBJ-TECH-CREDIBILITY": { level: "operable", stretch: "specialized / destination" },
  "OBJ-TRIAL": { level: "basic trial / fitting", stretch: "operable" },
  "OBJ-PRODUCT-UNDERSTANDING": { level: "informational", stretch: "basic trial / fitting" },
};

/* ---------------------------------------------------------------------------
   Culture need → culture mode
   ------------------------------------------------------------------------ */

export const CULTURE_MODE_BINDING: Binding = {
  rule: "Culture need → culture mode",
  bindsTo: [
    "Cultural Relevance → local, collaboration or identity mode, dedicated rather than layered",
    "Culture as Supporting → layered onto another experience",
    "Belonging only where a participation / group context exists",
  ],
};

/** The modes the rule permits for a Culture-primary configuration. The brand's
 *  stated cultural role chooses between them; where nothing is stated the mode
 *  stays unsupplied, because the package forbids selecting a layer's content
 *  on assumption. */
export const CULTURE_MODE_KEYWORDS: { mode: string; match: RegExp }[] = [
  { mode: "local", match: /\blocal\b/i },
  { mode: "collaboration", match: /\bcollab/i },
  { mode: "identity / belonging", match: /\bidentity\b|\bbelonging\b/i },
  { mode: "art / fashion / music / archive", match: /\bart\b|\bfashion\b|\bmusic\b|\barchive\b/i },
  { mode: "global brand culture", match: /\bglobal\b|\bheritage\b/i },
];

/* ---------------------------------------------------------------------------
   Participation profile → structure
   ------------------------------------------------------------------------ */

export const STRUCTURE_BINDING: Binding = {
  rule: "Participation profile → structure",
  bindsTo: [
    "Onboarding / Casual → open entry or low-barrier booked entry",
    "Repeat → recurring + progression",
    "Core / Expert → activity-specific",
    "If activity data are unknown, no category is forced and structure follows the objective",
  ],
};

export const STRUCTURE_BY_COMMITMENT: Record<string, ParticipationStructure[]> = {
  onboarding: ["open"],
  repeat: ["recurring", "progression-based"],
  core: ["activity-specific"],
  /* Deliberately empty. The rule says no category is forced where activity
     data are unknown, and the structure then follows the objective — which
     the engine applies as the overlay below. */
  unknown: [],
};

/** What the objective itself requires of the structure, independent of who
 *  the audience is. Read from the objective's own success stage: a stage of
 *  `repeated` cannot be reached by a format that happens once. */
export const STRUCTURE_BY_OBJECTIVE: Record<string, ParticipationStructure[]> = {
  "OBJ-COMMUNITY": ["recurring"],
  "OBJ-RETENTION": ["recurring"],
  "OBJ-PARTICIPATION": ["open"],
  "OBJ-CULTURAL-RELEVANCE": ["recurring", "one-time"],
};

/* ---------------------------------------------------------------------------
   Layer → permanence
   ------------------------------------------------------------------------ */

export const PERMANENCE_BINDING: Binding = {
  rule: "Layer → permanence",
  bindsTo: [
    "permanent infrastructure / temporary activation / in-session element / outdoor route",
  ],
};

/** The four permanence needs the rule names, chosen per layer by what that
 *  layer has to do. Operable proof needs somewhere to put the equipment;
 *  a group session does not. */
export const PERMANENCE_BY_LAYER: Record<
  LayerName,
  { when: (level: ProofLevel, dedicated: boolean) => string[] }
> = {
  PROOF: {
    when: (level) =>
      level === "operable" || level === "specialized / destination"
        ? ["permanent infrastructure", "outdoor route where the claim must be tested in real conditions"]
        : level === "none"
          ? []
          : ["in-session element"],
  },
  PARTICIPATION: { when: () => ["in-session element"] },
  CULTURE: {
    when: (_level, dedicated) =>
      dedicated
        ? ["permanent infrastructure", "temporary activation for each edition"]
        : ["temporary activation"],
  },
};

/* ---------------------------------------------------------------------------
   Success stage → whether the experience must recur
   ------------------------------------------------------------------------ */

/** Not a judgement about formats: a reading of what the measurement cards
 *  themselves require. A stage whose collection method is repeat identity
 *  matching or delayed follow-up cannot be reached by something that happens
 *  once, so the format has to recur. The stages below are the ones whose
 *  cards say so. */
export const RECURRING_STAGES = [
  "repeated",
  "valued / trusted",
  "commercially linked",
  "Believed",
  "Valued",
];

export function stageNeedsRecurrence(stage: string | null): boolean {
  if (!stage) return false;
  return RECURRING_STAGES.includes(stage);
}

/* ---------------------------------------------------------------------------
   Format rules → predicates
   ------------------------------------------------------------------------ */

/** The shape a format rule is tested against. */
export interface FormatFacts {
  primaryLayers: LayerName[];
  proofRole: string;
  participationRole: string;
  cultureRole: string;
  proofLevel: ProofLevel;
  permanent: boolean;
  structures: ParticipationStructure[];
  serviceObjective: boolean;
}

/** One predicate per approved `format_rule`, keyed by that rule's own
 *  `configuration` string.
 *
 *  Keying on the exact string is the point: a rule the package adds, or
 *  rewords, has no predicate and is reported as unmatched rather than being
 *  approximated by a neighbour. `npm run validate` lists any rule without a
 *  predicate, and any predicate whose rule has gone. */
export const FORMAT_PREDICATES: Record<string, (f: FormatFacts) => boolean> = {
  "Participation primary; Proof none or supporting basic; Culture none or supporting": (f) =>
    f.primaryLayers.length === 1 &&
    f.primaryLayers[0] === "PARTICIPATION" &&
    f.proofRole !== "Primary" &&
    f.cultureRole !== "Primary" &&
    (f.proofLevel === "none" ||
      f.proofLevel === "informational" ||
      f.proofLevel === "basic trial / fitting"),

  "Proof primary at operable / specialized level, permanent; Participation supporting": (f) =>
    f.primaryLayers.includes("PROOF") &&
    (f.proofLevel === "operable" || f.proofLevel === "specialized / destination") &&
    f.permanent,

  "Proof primary, specialized, temporary; Culture supporting": (f) =>
    f.primaryLayers.includes("PROOF") &&
    f.proofLevel === "specialized / destination" &&
    !f.permanent,

  "Proof at informational level; Participation class-based": (f) =>
    f.proofLevel === "informational" && f.proofRole !== "Not needed",

  "Culture primary; Proof none; Participation one-time or class": (f) =>
    f.primaryLayers.includes("CULTURE") && f.proofRole === "Not needed",

  "Service / Utility objective; no layer primary": (f) =>
    f.serviceObjective && f.primaryLayers.length === 0,

  "Basic proof inside recurring participation": (f) =>
    f.primaryLayers.includes("PARTICIPATION") &&
    f.proofRole === "Supporting" &&
    f.proofLevel === "basic trial / fitting" &&
    f.structures.includes("recurring"),
};

/* ---------------------------------------------------------------------------
   KNOWN LIMITATION — a rule clause with no predicate

   One approved format rule names a condition the system cannot test. Its
   configuration string is "Proof at informational level; Participation
   class-based", and the second clause has no corresponding value in the
   package's own participation-structure vocabulary: the seven values are
   open, recurring, progression-based, gated / membership,
   activity-specific, identity-specific and one-time. None of them is
   "class-based".

   The predicate therefore tests the first clause only, and a configuration
   can match it on proof level alone while the participation half is
   unknown. That is not a rule to reinterpret and not a vocabulary value to
   invent — both would be writing framework, which this layer may not do.
   It is recorded here as a limitation and carried through the derivation,
   so a format matched this way is offered as an UNRESOLVED CANDIDATE and
   never as the answer.
   ------------------------------------------------------------------------ */

export interface PartialPredicate {
  /** The rule's own configuration string. */
  rule: string;
  /** The clause the predicate does not test. */
  untested: string;
  why: string;
}

export const PARTIAL_PREDICATES: PartialPredicate[] = [
  {
    rule: "Proof at informational level; Participation class-based",
    untested: "Participation class-based",
    why:
      "The approved participation-structure vocabulary has no value corresponding to \u201cclass-based\u201d, so this half of the rule cannot be tested. The rule is not reinterpreted and no vocabulary value is added; a format matched on the remaining clause is an unresolved candidate.",
  },
];

export function partialPredicateFor(rule: string | null): PartialPredicate | null {
  if (!rule) return null;
  return PARTIAL_PREDICATES.find((p) => rule.includes(p.rule)) ?? null;
}

/* ---------------------------------------------------------------------------
   The formats a Brief must always argue against
   ------------------------------------------------------------------------ */

/** "Why not a flagship?" is mandatory in every Brief — the package lists
 *  "every Brief recommends flagship" as a failure mode and makes the question
 *  compulsory. The other three are the obvious alternatives the Brief system
 *  names. */
export const MANDATORY_REJECTIONS = [
  { question: "Why not a flagship?", format: "flagship / destination" },
  { question: "Why not a run club?", format: "recurring programme" },
  { question: "Why not a pop-up?", format: "pop-up / temporary activation" },
  { question: "Why not event-only?", format: "event" },
] as const;

/* ---------------------------------------------------------------------------
   The whole binding set, for the validator
   ------------------------------------------------------------------------ */

export const ALL_BINDINGS: Binding[] = [
  PROOF_LEVEL_BINDING,
  CULTURE_MODE_BINDING,
  STRUCTURE_BINDING,
  PERMANENCE_BINDING,
];

/** Every binding fragment that must still appear in the package, with the
 *  rule it belongs to. Returns the ones that have gone missing. */
export function brokenBindings(pkg: FrameworkPackage): string[] {
  const out: string[] = [];
  for (const b of ALL_BINDINGS) {
    const rule = pkg.translationRules.find((r) => r.rule === b.rule);
    if (!rule) {
      out.push(`Translation rule "${b.rule}" is not in the package; its binding cannot be checked.`);
      continue;
    }
    for (const fragment of b.bindsTo) {
      if (!rule.text.includes(fragment)) {
        out.push(`Rule "${b.rule}" no longer contains: "${fragment}"`);
      }
    }
  }
  const configured = new Set(Object.keys(FORMAT_PREDICATES));
  for (const r of pkg.formatRules) {
    if (!configured.has(r.configuration)) {
      out.push(`Format rule has no predicate: "${r.configuration}"`);
    }
    configured.delete(r.configuration);
  }
  for (const left of configured) {
    out.push(`Predicate has no format rule in the package: "${left}"`);
  }
  return out;
}
