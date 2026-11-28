import {
  cardFor,
  layerRuleFor,
  objectiveByKey,
  translationRule,
} from "@/strategy/framework/package";
import type {
  ContextCondition,
  FrameworkPackage,
  LayerName,
  LayerRole,
  ObjectiveFamily,
} from "@/strategy/framework/types";
import {
  CULTURE_MODE_KEYWORDS,
  FORMAT_PREDICATES,
  MANDATORY_REJECTIONS,
  PERMANENCE_BY_LAYER,
  PROOF_LEVEL_BY_OBJECTIVE,
  STRUCTURE_BY_COMMITMENT,
  STRUCTURE_BY_OBJECTIVE,
  partialPredicateFor,
  primaryLayerFromTypical,
  stageNeedsRecurrence,
  type FormatFacts,
} from "@/strategy/engine/bindings";
import { conditionOn, type StrategyInput } from "@/strategy/engine/input";
import {
  COMMERCIAL_SUPPORT_GUARD,
  EXPERIENCE_OBJECTIVE_KEYS,
  NOT_SPECIFIED,
  ownerFormatRuleFor,
} from "@/strategy/engine/owner-rules";
import { REQUIREMENT_PREDICATES } from "@/strategy/engine/requirements";
import {
  PARTICIPATION_STRUCTURES,
  PROOF_LEVELS,
  derived,
  type BaselineItem,
  type Configuration,
  type CultureMode,
  type Derivation,
  type Derived,
  type Diagnosis,
  type FormatChoice,
  type JourneyMoment,
  type Kpi,
  type LayerConfig,
  type MeasurementPlan,
  type ParticipationStructure,
  type ProgrammeElement,
  type ProofLevel,
  type QualityLabel,
  type RationaleRow,
  type RejectedFormat,
  type Unknown,
} from "@/strategy/engine/types";
import { STRATEGIC_QUALITIES } from "@/strategy/public-copy";

/* ===========================================================================
   The engine. Scenario Input in, Derivation out, nothing stored.

   READ THIS BEFORE CHANGING ANYTHING HERE

   Every value this file produces carries the approved sentence that produced
   it. That is not decoration — it is the product. A decision-support system
   whose reasoning is invisible is a black box with better typography, and
   the thesis is the framework, not the interface.

   So the rule for any change: if you cannot point at the sentence in the
   package that justifies a line of this file, the line does not go in. Where
   the framework is silent, the engine says so (`NO_RULE_NOTE`) and the page
   prints that. A plausible default is the one thing that must never be added.

   THE ORDER IS THE PACKAGE'S ORDER

   Diagnosis before configuration, configuration before format, format before
   measurement. The package's own flow record and its twelve diagnosis steps
   fix that sequence, and it is load-bearing: choosing a format before the
   layers are decided is exactly the failure mode "every Brief recommends
   flagship" describes.
   =========================================================================== */

const LAYERS: LayerName[] = ["PROOF", "PARTICIPATION", "CULTURE"];

function proofRank(level: ProofLevel): number {
  return PROOF_LEVELS.indexOf(level);
}

function sortStructures(items: ParticipationStructure[]): ParticipationStructure[] {
  const seen = new Set(items);
  return PARTICIPATION_STRUCTURES.filter((s) => seen.has(s));
}

/* ---------------------------------------------------------------------------
   Which conditions are worth printing for this scenario
   ------------------------------------------------------------------------ */

/** The package ships six conditions; a given scenario is shaped by three or
 *  four of them. The three approved archetypes each list only the ones that
 *  bear on their configuration, and printing all six every time would turn a
 *  set of watch variables into a standing claim about every market. */
function relevantConditions(
  pkg: FrameworkPackage,
  input: StrategyInput,
  facts: { proofLevel: ProofLevel; cultureMode: CultureMode; participation: boolean },
): ContextCondition[] {
  return pkg.contextConditions.filter((c) => {
    if (/community baseline/i.test(c.name)) return facts.participation;
    if (/proof tiering/i.test(c.name)) return facts.proofLevel !== "none";
    if (/participation layering/i.test(c.name))
      return facts.participation || input.commitment !== "unknown";
    if (/culture as a separate layer/i.test(c.name)) return facts.cultureMode !== "none";
    /* Experience Accountability and Value Tension apply to every plan: the
       first because every plan must name a success stage, the second because
       a value position is an input on every Brief. */
    return true;
  });
}

/* ---------------------------------------------------------------------------
   Diagnosis
   ------------------------------------------------------------------------ */

function deriveProofLevel(
  objectives: ObjectiveFamily[],
): { level: ProofLevel; stretch: ProofLevel | null; because: string } {
  let best: ProofLevel = "none";
  let stretch: ProofLevel | null = null;
  let because = "Objective without a technical claim → none.";
  for (const o of objectives) {
    const hit = PROOF_LEVEL_BY_OBJECTIVE[o.key];
    if (!hit) continue;
    if (proofRank(hit.level) > proofRank(best)) {
      best = hit.level;
      stretch = hit.stretch;
      because = `${o.name} → ${hit.level}${hit.stretch ? ` (or ${hit.stretch})` : ""}.`;
    }
  }
  return { level: best, stretch, because };
}

function deriveCultureMode(
  objectives: ObjectiveFamily[],
  input: StrategyInput,
): { mode: CultureMode; because: string } {
  const wantsCulture = objectives.some(
    (o) => o.key === "OBJ-CULTURAL-RELEVANCE" || o.typicalPrimaryLayer?.includes("Culture"),
  );
  if (!wantsCulture) {
    return { mode: "none", because: "No objective requires a culture layer." };
  }
  const role = `${input.culturalRole} ${input.brandRole}`.trim();
  for (const k of CULTURE_MODE_KEYWORDS) {
    if (k.match.test(role)) {
      return {
        mode: k.mode as CultureMode,
        because: `Read from the brand's stated cultural role: “${input.culturalRole || input.brandRole}”.`,
      };
    }
  }
  return {
    mode: "not supplied",
    because:
      "The objective needs a culture layer, but the brand's cultural role is not documented. The package records it unknown rather than selecting a mode on assumption.",
  };
}

function deriveDiagnosis(
  pkg: FrameworkPackage,
  input: StrategyInput,
  objectives: ObjectiveFamily[],
): Diagnosis {
  const structureRule =
    translationRule(pkg, "Participation profile → structure") ?? "";
  const proofRule = translationRule(pkg, "Proof need → proof level") ?? "";
  const cultureRule = translationRule(pkg, "Culture need → culture mode") ?? "";
  const baselineRule = translationRule(pkg, "Baseline vs differentiation") ?? "";

  const activityField = pkg.inputFields.find((f) => f.name === "Activity");
  const brandField = pkg.inputFields.find((f) => f.name === "Brand");

  /* --- proof and culture need, which the baseline step then reads -------- */
  const proof = deriveProofLevel(objectives);
  const culture = deriveCultureMode(objectives, input);

  const participationWanted = objectives.some(
    (o) => o.typicalPrimaryLayer?.includes("Participation") ?? false,
  );

  const conditions = relevantConditions(pkg, input, {
    proofLevel: proof.level,
    cultureMode: culture.mode,
    participation: participationWanted,
  }).filter((c) => conditionOn(c, input));

  /* --- participation profile -------------------------------------------- */
  const profile: Derived<string> =
    input.commitment === "unknown"
      ? derived(
          "Profile unknown — no commitment category is forced.",
          activityField?.ifUnknown ??
            "If no activity-level data exist, mark the profile unknown.",
          "Decision Framework, Activity input",
        )
      : derived(
          `${commitmentName(input.commitment)}${input.activity ? ` · ${input.activity}` : ""}`,
          structureRule,
          "Brief System, Participation profile → structure",
        );

  /* --- baseline ---------------------------------------------------------- */
  const baseline: BaselineItem[] = [];
  for (const c of conditions) {
    if (!c.directional) continue;
    if (/community baseline/i.test(c.name)) {
      baseline.push({ what: "Open recurring community programming", because: c.ifOn });
    }
    if (/proof tiering/i.test(c.name)) {
      baseline.push({ what: "Basic try-on and fitting", because: c.ifOn });
    }
  }

  /* --- differentiation --------------------------------------------------- */
  const differentiation: Derived<string>[] = [];
  for (const c of conditions) {
    if (!c.directional) continue;
    if (/community baseline/i.test(c.name) && participationWanted) {
      differentiation.push(
        derived(
          "Structure rather than presence — progression, access, or an activity- or identity-specific programme.",
          c.ifOn,
          `Context condition · ${c.name}`,
        ),
      );
    }
    if (/proof tiering/i.test(c.name) && proof.level !== "none") {
      differentiation.push(
        derived(
          "Proof above the basic tier — operable or specialized, rather than try-on.",
          c.ifOn,
          `Context condition · ${c.name}`,
        ),
      );
    }
    if (/culture as a separate layer/i.test(c.name) && culture.mode !== "none") {
      differentiation.push(
        derived(
          "A culture layer configured on its own terms — dedicated or layered, local or global.",
          c.ifOn,
          `Context condition · ${c.name}`,
        ),
      );
    }
  }

  /* --- participation structure -------------------------------------------
     The package's diagnosis step asks this conditionally: "IF participation
     is needed, which structure fits?" So the structure is derived only where
     a participation layer will exist — because the objective is a
     participation one, because operable proof has to be delivered in guided
     sessions, or because a culture programme is attended. Deriving a
     structure for a layer that is then Not needed produced a Brief that
     recommended a recurring progression for an experience with no
     participation in it. */
  const participationNeeded =
    participationWanted ||
    proofRank(proof.level) >= proofRank("operable") ||
    (culture.mode !== "none" && culture.mode !== "not supplied") ||
    culture.mode === "not supplied";

  const structures: ParticipationStructure[] = [];
  if (participationNeeded) {
    structures.push(...(STRUCTURE_BY_COMMITMENT[input.commitment] ?? []));
    for (const o of objectives) {
      for (const s of STRUCTURE_BY_OBJECTIVE[o.key] ?? []) structures.push(s);
    }
    if (proofRank(proof.level) >= proofRank("operable")) {
      /* Operable proof is delivered in guided sessions; the package's own
         layer rule gives the group element its reason. */
      structures.push("activity-specific");
    }
    if (
      conditions.some((c) => /community baseline/i.test(c.name)) &&
      objectives.some((o) => o.key === "OBJ-COMMUNITY" || o.key === "OBJ-RETENTION")
    ) {
      structures.push("progression-based");
    }
  }

  /* --- proof conditional ------------------------------------------------- */
  let proofConditional: string | null = null;
  if (proof.level !== "none") {
    if (input.proofCapability === "unknown") {
      proofConditional =
        brandField?.ifUnknown ??
        "Proof capability is not documented; it stays unknown and is not assumed.";
    } else if (input.proofCapability === "no") {
      proofConditional = `${
        layerRuleFor(pkg, "PROOF")?.rule ?? ""
      } The input records no documented proof capability, so this level is a requirement the brand does not yet meet.`;
    }
  }

  return {
    participationProfile: profile,
    baseline,
    differentiation,
    proofNeed: derived(proof.level, proof.because || proofRule, "Brief System, Proof need → proof level"),
    proofConditional,
    cultureNeed: derived(culture.mode, culture.because, "Brief System, Culture need → culture mode"),
    cultureDedicated:
      culture.mode !== "none" && culture.mode !== "not supplied"
        ? derived(
            objectives.some((o) => o.key === "OBJ-CULTURAL-RELEVANCE")
              ? "Dedicated, not layered"
              : "Layered onto the primary experience",
            cultureRule,
            "Brief System, Culture need → culture mode",
          )
        : null,
    participationStructure: derived(
      sortStructures(structures),
      structureRule,
      "Brief System, Participation profile → structure",
    ),
    rarityGuard:
      baselineRule ||
      "Dataset rarity (white space) is a hypothesis to test, never a recommendation by itself.",
    conditionsInPlay: conditions.map((c) => c.key),
  };
}

function commitmentName(c: StrategyInput["commitment"]): string {
  return {
    onboarding: "Onboarding / Casual",
    repeat: "Repeat",
    core: "Core / Expert",
    unknown: "Unknown",
  }[c];
}

/* ---------------------------------------------------------------------------
   Configuration
   ------------------------------------------------------------------------ */

function deriveConfiguration(
  pkg: FrameworkPackage,
  input: StrategyInput,
  objectives: ObjectiveFamily[],
  diagnosis: Diagnosis,
): Configuration {
  const primary = objectives[0] ?? null;
  const secondary = objectives[1] ?? null;
  const independence = translationRule(pkg, "Layer independence") ?? "";

  const primaryLayers: LayerName[] = [];
  let noPrimaryReason: string | null = null;
  let noPrimaryResolve: string | null = null;

  /* The package's own sentence for an undocumented brand capability, read
     from the installed package rather than restated here. */
  const brandIfUnknown =
    pkg.inputFields.find((f) => f.name === "Brand")?.ifUnknown ??
    "If proof capability or cultural role is not documented, record unknown and do not select that layer as primary on assumption.";

  const resolve = (o: ObjectiveFamily | null): LayerName | null => {
    if (!o) return null;
    const r = primaryLayerFromTypical(o.typicalPrimaryLayer);
    if (r.kind === "layer") {
      /* THE PROOF LAYER RULE IS A CONJUNCTION, AND BOTH HALVES BIND.

         "Primary if the objective is Trial, Product Understanding or
         Technical Credibility AND the brand has substance to make
         operable."

         The objective is only the first half. The second is a fact about
         the brand, and the Brand input field says what to do when it is
         missing: record unknown and DO NOT SELECT THAT LAYER AS PRIMARY ON
         ASSUMPTION. This branch used to read the objective alone, make
         Proof primary, and then attach that same prohibition to the layer
         as a "condition" — which is the engine quoting the rule it had
         just broken.

         So the second half is tested here. Only a documented capability
         selects Proof as the primary layer; "no" fails the rule on its
         face and "unknown" is the case the input field governs. The layer
         can still be Supporting, which the same rule permits, and the
         by-brand-role branch below has always worked this way. */
      if (r.layer === "PROOF" && input.proofCapability !== "yes") {
        noPrimaryReason =
          input.proofCapability === "no"
            ? `${o.name} takes Proof as its primary layer only where the brand has substance that can be made operable. The input records that it does not.`
            : `${o.name} takes Proof as its primary layer only where the brand has substance that can be made operable, and that capability is not documented. ${brandIfUnknown}`;
        noPrimaryResolve =
          "Documented technical substance for the product, or an objective that does not rest on the Proof layer.";
        return null;
      }
      return r.layer;
    }
    if (r.kind === "none") {
      noPrimaryReason = `${o.name}: ${r.why}`;
      noPrimaryResolve = "An experience objective alongside the one supplied.";
      return null;
    }
    if (r.kind === "by-brand-role") {
      /* The package defers this one to the brand. So does the engine: a
         stated cultural role selects Culture, a documented proof capability
         selects Proof, and neither selects nothing. */
      if (input.culturalRole.trim()) return "CULTURE";
      if (input.proofCapability === "yes") return "PROOF";
      noPrimaryReason = `${o.name} takes Culture or Proof by brand role, and neither a cultural role nor a documented proof capability was supplied.`;
      noPrimaryResolve =
        "A documented cultural role for the brand, or documented technical substance for the product.";
      return null;
    }
    return null;
  };

  const p1 = resolve(primary);
  if (p1) primaryLayers.push(p1);
  const p2 = resolve(secondary);
  if (p2 && !primaryLayers.includes(p2)) primaryLayers.push(p2);

  /* The ceiling, enforced rather than assumed. Two objectives can produce at
     most two layers, so three is unreachable by construction — but the rule
     is checked here anyway, because a rule that is only true by accident
     stops being true the moment the shape changes. */
  const maxCo = pkg.layerSelection?.maxCoPrimary ?? 2;
  while (primaryLayers.length > maxCo) primaryLayers.pop();

  const layers: LayerConfig[] = LAYERS.map((layer) => {
    const rule = layerRuleFor(pkg, layer);
    const isPrimary = primaryLayers.includes(layer);
    let role: LayerRole = "Not needed";
    let because = rule?.rule ?? "";
    let conditional: string | null = null;

    if (isPrimary) {
      role = "Primary";
      if (layer === "PROOF" && diagnosis.proofConditional) {
        conditional = diagnosis.proofConditional;
      }
    } else if (layer === "PARTICIPATION") {
      /* "Supporting where a group element serves another objective (e.g.
         small guided sessions for proof)." Operable proof and programmed
         culture are both delivered to groups; shelf-level proof is not. */
      const proofNeedsSessions =
        primaryLayers.includes("PROOF") &&
        proofRank(diagnosis.proofNeed.value) >= proofRank("operable");
      const cultureNeedsAudience = primaryLayers.includes("CULTURE");
      if (proofNeedsSessions || cultureNeedsAudience) {
        role = "Supporting";
        because = rule?.rule ?? "";
      }
    } else if (layer === "PROOF") {
      if (diagnosis.proofNeed.value !== "none") {
        role = "Supporting";
        if (diagnosis.proofConditional) conditional = diagnosis.proofConditional;
      }
    } else if (layer === "CULTURE") {
      if (diagnosis.cultureNeed.value !== "none") role = "Supporting";
    }

    const permanence =
      role === "Not needed"
        ? []
        : PERMANENCE_BY_LAYER[layer].when(
            diagnosis.proofNeed.value,
            diagnosis.cultureDedicated?.value.startsWith("Dedicated") ?? false,
          );

    return { layer, role, because, conditional, permanence };
  });

  return {
    layers,
    primaryLayers,
    coPrimary: primaryLayers.length > 1,
    noPrimaryReason,
    noPrimaryResolve,
    rules: pkg.layerSelection?.rules ?? [independence].filter(Boolean),
  };
}

/* ---------------------------------------------------------------------------
   Format
   ------------------------------------------------------------------------ */

/** The configuration in one line, for naming a missing rule. Written in the
 *  package's own vocabulary so the sentence can be pasted straight into a
 *  request for the next framework version. */
function describeConfiguration(f: FormatFacts): string {
  const parts = [
    f.primaryLayers.length
      ? `${f.primaryLayers.map(titleLayer).join(" + ")} primary`
      : "no layer primary",
    `proof ${f.proofLevel}`,
    `participation ${f.participationRole.toLowerCase()}`,
    `culture ${f.cultureRole.toLowerCase()}`,
    f.permanent ? "permanently sited" : "not permanently sited",
  ];
  return parts.join("; ");
}

function deriveFormat(
  pkg: FrameworkPackage,
  configuration: Configuration,
  diagnosis: Diagnosis,
  objectives: ObjectiveFamily[],
  stage: string | null,
): FormatChoice {
  const roleOf = (layer: LayerName) =>
    configuration.layers.find((l) => l.layer === layer)?.role ?? "Not needed";

  const permanent = configuration.layers.some((l) =>
    l.permanence.some((p) => p.startsWith("permanent infrastructure")),
  );

  const facts: FormatFacts = {
    primaryLayers: configuration.primaryLayers,
    proofRole: roleOf("PROOF"),
    participationRole: roleOf("PARTICIPATION"),
    cultureRole: roleOf("CULTURE"),
    proofLevel: diagnosis.proofNeed.value,
    permanent,
    structures: diagnosis.participationStructure.value,
    serviceObjective: objectives.some((o) => o.key === "OBJ-SERVICE-UTILITY"),
  };

  const matched = pkg.formatRules.filter((r) => {
    const p = FORMAT_PREDICATES[r.configuration];
    return p ? p(facts) : false;
  });

  /* An owner addendum is consulted only where the package has nothing. It
     can never override an approved rule, and anything it produces is
     labelled as the owner's decision rather than the Framework's. */
  const owner = matched.length ? null : ownerFormatRuleFor(facts);

  const candidates = owner
    ? owner.branches.map((b) => b.format)
    : Array.from(new Set(matched.flatMap((r) => r.candidateFormats)));

  /* Where nothing matched, say how far away a rule is rather than inventing
     one. Only the two facts the approved rules actually hinge on are tried:
     the proof level and whether the layer is permanently sited. */
  const nearest: FormatChoice["nearest"] = [];
  if (!matched.length && !owner) {
    const variants: { facts: FormatFacts; ifChanged: string }[] = [
      {
        facts: { ...facts, permanent: !facts.permanent },
        ifChanged: facts.permanent
          ? "if the layer were temporary rather than permanently sited"
          : "if the layer were permanently sited",
      },
    ];
    if (diagnosis.proofNeed.value !== "none") {
      for (const level of PROOF_LEVELS) {
        if (level === facts.proofLevel || level === "none") continue;
        variants.push({
          facts: { ...facts, proofLevel: level },
          ifChanged: `if proof were at the ${level} level`,
        });
      }
    }
    for (const v of variants) {
      for (const r of pkg.formatRules) {
        const p = FORMAT_PREDICATES[r.configuration];
        if (p && p(v.facts) && !nearest.some((n) => n.rule === r.configuration)) {
          nearest.push({
            rule: r.configuration,
            ifChanged: v.ifChanged,
            candidates: r.candidateFormats,
          });
        }
      }
    }
  }

  const guard =
    translationRule(pkg, "Configuration → format") ??
    "A format is never chosen because it looks impressive or because it is easier to count.";

  /* --- the mandatory rejections ----------------------------------------- */
  const rejected: RejectedFormat[] = [];
  for (const { question, format } of MANDATORY_REJECTIONS) {
    const chosen = candidates.some((c) => c.toLowerCase().includes(format.split(" /")[0]));
    if (chosen) {
      /* An owner addendum selects by a stated condition, so "not rejected"
         has to name that condition rather than describe a list of
         interchangeable candidates the owner did not write. */
      const branch = owner?.branches.find((b) =>
        b.format.toLowerCase().includes(format.split(" /")[0]),
      );
      rejected.push({
        question,
        format,
        why: branch
          ? `Not rejected. The owner-approved rule selects “${branch.format}” under one stated condition — ${branch.condition} — and that condition is a client input the system does not infer.`
          : `Not rejected. The rule that matches this configuration offers it${
              candidates.length > 1 ? " alongside the other candidate" : ""
            }, and the framework does not choose between the candidates it lists — that choice is a site decision.`,
        rule: owner ? `Owner addendum · ${owner.id}` : (matched[0]?.configuration ?? null),
      });
      continue;
    }

    const owning = pkg.formatRules.filter((r) =>
      r.candidateFormats.some((c) => c.toLowerCase().includes(format.split(" /")[0])),
    );

    const reasons: string[] = [];

    /* An owner addendum that rules a format out says so in its own words,
       and that reason comes first — it is the owner's decision, not a
       deduction from the package. */
    const ruledOut = owner?.rulesOut.find((x) => x.format === format);
    if (ruledOut) reasons.push(ruledOut.why);

    if (format === "flagship / destination" && !ruledOut) {
      reasons.push(
        `The rule that yields a flagship requires Proof primary at operable or specialized level, permanently sited. Proof here is ${roleOf(
          "PROOF",
        ).toLowerCase()} at the ${diagnosis.proofNeed.value} level.`,
      );
    }
    if (format === "recurring programme") {
      reasons.push(
        `The rule that yields a recurring programme requires Participation primary. Participation here is ${roleOf(
          "PARTICIPATION",
        ).toLowerCase()}.`,
      );
    }
    if ((format === "pop-up / temporary activation" || format === "event") && stageNeedsRecurrence(stage)) {
      reasons.push(
        `The intended success stage is “${stage}”, which its measurement card reaches by repeat or delayed follow-up. A format that happens once cannot reach it.`,
      );
    }
    if (owning.length && !reasons.length) {
      reasons.push(
        `The approved rules place it under: ${owning
          .map((r) => `“${r.configuration}”`)
          .join("; ")} — which this configuration does not match.`,
      );
    }
    /* The standing guard is printed once beneath the whole list, not
       appended to every answer. Repeating it four times made each rejection
       twice as long and buried the reason that was actually specific to it. */
    if (!reasons.length) reasons.push(guard);

    rejected.push({
      question,
      format,
      why: reasons.join(" "),
      rule: owning[0]?.configuration ?? null,
    });
  }

  const permanenceRule =
    translationRule(pkg, "Layer → permanence") ??
    "Each selected layer states its need.";

  /* --- fail closed -------------------------------------------------------
     Nothing in the package, nothing in the addenda. The system says so in
     one fixed sentence and then names the decision that is missing, because
     a gap somebody can act on is worth more than a gap somebody has to
     diagnose. It does not guess, and it does not borrow the nearest rule. */
  const notSpecified =
    matched.length || owner
      ? null
      : {
          statement: NOT_SPECIFIED,
          missingRule: `A format rule for: ${describeConfiguration(facts)}.`,
        };

  return {
    candidates,
    nearest,
    ownerRule: owner
      ? {
          id: owner.id,
          approved: owner.approved,
          statedAs: owner.statedAs,
          gap: owner.gap,
          branches: owner.branches,
        }
      : null,
    notSpecified,
    matchedRule: matched.length ? matched.map((r) => r.configuration).join(" + ") : null,
    /* A matched rule whose predicate cannot test every clause it states.
       The candidates stand — what the rule set matches is a fact — but they
       are unresolved, not recommended. */
    unresolved: owner
      ? null
      : (matched
          .map((r) => partialPredicateFor(r.configuration))
          .find((p): p is NonNullable<typeof p> => !!p) ?? null),
    why: matched.length
      ? `The configuration above matches ${
          matched.length === 1 ? "the approved format rule" : "these approved format rules"
        }: ${matched.map((r) => `“${r.configuration}”`).join("; ")}.`
      : owner
        ? owner.statedAs
        : "",
    permanence: derived(
      permanent ? "Permanent or semi-permanent" : "Temporary or in-session",
      permanenceRule,
      "Brief System, Layer → permanence",
    ),
    rejected,
    guard,
  };
}

/* ---------------------------------------------------------------------------
   Journey
   ------------------------------------------------------------------------ */

function deriveJourney(
  pkg: FrameworkPackage,
  configuration: Configuration,
  stage: string | null,
  consumerValidationNeeded: boolean,
): JourneyMoment[] {
  const roleOf = (layer: LayerName) =>
    configuration.layers.find((l) => l.layer === layer)?.role ?? "Not needed";
  const selected = (layer: LayerName) => roleOf(layer) !== "Not needed";

  const out: JourneyMoment[] = [];
  for (const r of pkg.journeyRules) {
    if (r.include === "always") {
      out.push({ moment: r.moment, purpose: r.purpose, because: "Always in the journey." });
      continue;
    }
    const m = r.moment.toUpperCase();
    if (m.startsWith("PROOF")) {
      if (selected("PROOF")) {
        out.push({ moment: r.moment, purpose: r.purpose, because: r.condition });
      }
      continue;
    }
    if (m.startsWith("PARTICIPATION")) {
      if (selected("PARTICIPATION")) {
        out.push({ moment: r.moment, purpose: r.purpose, because: r.condition });
      }
      continue;
    }
    if (m.startsWith("CULTURE")) {
      if (selected("CULTURE")) {
        out.push({ moment: r.moment, purpose: r.purpose, because: r.condition });
      }
      continue;
    }
    if (m.startsWith("RETURN")) {
      if (stageNeedsRecurrence(stage) || consumerValidationNeeded) {
        out.push({
          moment: r.moment,
          purpose: r.purpose,
          because: `${r.condition} — the success stage is “${stage ?? "not set"}”${
            consumerValidationNeeded ? ", and the plan needs a delayed follow-up" : ""
          }.`,
        });
      }
    }
  }
  return out;
}

/* ---------------------------------------------------------------------------
   Measurement
   ------------------------------------------------------------------------ */

function splitMetrics(text: string): string[] {
  return text
    .split(/;\s*/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** The four quality axes, read off the measurement card's own sentences.
 *
 *  Not computed from the recommendation and never combined: the package is
 *  explicit that there is no quality score, no confidence percentage and no
 *  traffic light. Each label carries the sentence it was read from so the
 *  reading can be checked — and corrected in the plan, which is where these
 *  are finally declared. */
function deriveQuality(card: {
  collectionMethod: string;
  minimumDataNeeded: string;
  consumerSideDataRequired: string;
  coreMetricFamily: string;
}): QualityLabel[] {
  const method = card.collectionMethod;
  const minimum = card.minimumDataNeeded;
  const consumer = /^yes/i.test(card.consumerSideDataRequired);

  const comparative = /compar|pre\s*\/\s*post|exposed|holdout|control/i.test(
    `${method} ${minimum}`,
  );
  const matched = /identity|identifier|matched|match/i.test(`${method} ${minimum}`);

  return [
    {
      axis: "Directness",
      value: "Direct",
      readFrom: `The primary KPI is the construct itself — “${card.coreMetricFamily}”. The KPI rule forbids substituting a proxy for it.`,
    },
    {
      axis: "Source",
      value: consumer ? "Self-reported" : "Observed",
      readFrom: `Consumer-side data required: ${card.consumerSideDataRequired}. Collection method: ${method}`,
    },
    {
      axis: "Linkage",
      value: matched ? "Matched" : "Unmatched",
      readFrom: `Minimum data needed: ${minimum}`,
    },
    {
      axis: "Design",
      value: comparative ? "Comparative" : "None",
      readFrom: comparative
        ? `The card's method requires a comparison: ${method}`
        : `The card's method names no comparison: ${method}`,
    },
  ];
}

function deriveMeasurement(
  pkg: FrameworkPackage,
  input: StrategyInput,
  objectives: ObjectiveFamily[],
  configuration: Configuration,
  diagnosis: Diagnosis,
): MeasurementPlan | null {
  const primary = objectives[0] ?? null;
  if (!primary) return null;
  const card = cardFor(pkg, primary.name);
  const stageDefault = pkg.stageDefaults[primary.name] ?? { stage: null, chain: null };
  const stage = stageDefault.stage ?? primary.defaultSuccessStage;
  const chainName =
    stageDefault.chain === "Proof chain"
      ? ("Proof chain" as const)
      : stageDefault.chain
        ? ("general chain" as const)
        : null;

  const roleOf = (layer: LayerName) =>
    configuration.layers.find((l) => l.layer === layer)?.role ?? "Not needed";

  /* --- KPIs -------------------------------------------------------------- */
  const kpis: Kpi[] = [];
  const consumerRequired = card ? /^yes/i.test(card.consumerSideDataRequired) : false;
  const anyExecuted = pkg.consumerValidation.some((c) => c.executed);
  const plannedPrimary = consumerRequired && !anyExecuted;

  if (card) {
    kpis.push({ slot: "primary", text: card.coreMetricFamily, planned: plannedPrimary });
    const supporting = splitMetrics(card.supportingMetrics);
    /* The rule allows one or two process KPIs and at most one diagnostic;
       the card lists more than that, so the ceiling does the cutting rather
       than the page. */
    supporting.slice(0, 2).forEach((text) => {
      kpis.push({ slot: "process", text, planned: false });
    });
    if (supporting[2]) kpis.push({ slot: "diagnostic", text: supporting[2], planned: false });
  }

  const commercial = objectives.some((o) => o.key === "OBJ-COMMERCIAL-SUPPORT");
  let ladderLevel: string | null = null;
  if (commercial && pkg.commercialLadder) {
    /* Level D is advanced / optional and never a default. The highest level
       in normal scope is the one the ladder marks "commercially associated". */
    const associated = pkg.commercialLadder.levels.filter(
      (l) => l.reporting === "commercially associated",
    );
    ladderLevel = associated[associated.length - 1]?.level ?? null;
    if (ladderLevel) {
      kpis.push({
        slot: "linkage",
        text: `Experience-linked purchase at ${ladderLevel} — reported as commercially associated, never as caused.`,
        planned: false,
      });
    }
  }

  /* --- window ------------------------------------------------------------ */
  let window: Derived<string> | null = null;
  if (pkg.timeWindows) {
    const s = diagnosis.participationStructure.value;
    const key = s.includes("progression-based")
      ? "structured programme"
      : s.includes("recurring")
        ? "weekly recurring community programme"
        : null;
    const value = key ? pkg.timeWindows.defaults[key] : null;
    if (key && value) {
      window = derived(
        value,
        `Default for a ${key}. The package records these as defaults, not research truths.`,
        "Measurement architecture, time window defaults",
      );
    }
  }

  /* --- culture dimensions ------------------------------------------------ */
  const cultureSelected = roleOf("CULTURE") !== "Not needed";
  const participationPresent = roleOf("PARTICIPATION") !== "Not needed";
  const cultureDimensions =
    cultureSelected && pkg.cultureModule
      ? pkg.cultureModule.dimensions.map((d) => {
          if (d.type === "core") {
            return { name: d.name, type: d.type, included: true, why: "Core dimension." };
          }
          if (/local relevance/i.test(d.name)) {
            const on = diagnosis.cultureNeed.value === "local";
            return {
              name: d.name,
              type: d.type,
              included: on,
              why: d.condition ?? "Conditional on the local culture mode.",
            };
          }
          if (/belonging/i.test(d.name)) {
            return {
              name: d.name,
              type: d.type,
              included: participationPresent,
              why: d.condition ?? "Only where group participation exists.",
            };
          }
          return {
            name: d.name,
            type: d.type,
            included: true,
            why: "Diagnostic only — never part of an outcome claim.",
          };
        })
      : [];

  /* --- privacy ----------------------------------------------------------- */
  const scanInPlay = proofRank(diagnosis.proofNeed.value) >= proofRank("basic trial / fitting");
  const privacy = (pkg.privacy?.items ?? []).filter((item) => {
    if (/foot-scan|biometric/i.test(item)) return scanInPlay;
    if (/purchase linkage/i.test(item)) return commercial;
    return true;
  });

  /* --- proof-chain target ------------------------------------------------ */
  let proofStage: string | null = null;
  if (chainName === "Proof chain" && stage) proofStage = stage;

  const used = kpis.length;
  const maxKpis = configuration.coPrimary
    ? (pkg.kpiRule?.ceilingCoPrimary ?? 6)
    : (pkg.kpiRule?.ceiling ?? 5);

  return {
    objective: primary.name,
    stage: derived(
      stage ?? "No default stage — this family is Custom / Exploratory.",
      card?.whyThisStage ?? primary.note ?? "",
      "Measurement architecture, objective → stage defaults",
    ),
    chain: chainName,
    proofStage,
    kpis: kpis.slice(0, maxKpis),
    quality: card ? deriveQuality(card) : [],
    method: card?.collectionMethod ?? "",
    window,
    interpretationLimit: card?.interpretationLimit ?? "",
    wrongProxies: card?.wrongProxies ?? "",
    consumerValidation: {
      required: card?.consumerSideDataRequired ?? "Unknown",
      constructs: pkg.consumerValidation
        .filter((c) => {
          if (chainName === "Proof chain" && stage) return c.construct === stage;
          if (cultureSelected && /cultural relevance/i.test(c.construct)) return true;
          if (primary.key === "OBJ-BRAND-EXPERIENCE" && /brand experience/i.test(c.construct))
            return true;
          return false;
        })
        .map((c) => c.construct),
      status: card?.consumerSideStatus ?? null,
      executed: anyExecuted,
    },
    privacy,
    failureCondition: card
      ? `The “${stage}” stage is not reached — or it is reported as reached on the strength of one of the proxies this card rules out.`
      : "",
    cultureDimensions,
    ladderLevel,
    ceiling: { used, max: maxKpis, coPrimary: configuration.coPrimary },
  };
}

/* ---------------------------------------------------------------------------
   Why this, not that
   ------------------------------------------------------------------------ */

function deriveRationale(
  pkg: FrameworkPackage,
  configuration: Configuration,
  diagnosis: Diagnosis,
  format: FormatChoice,
  measurement: MeasurementPlan | null,
): RationaleRow[] {
  const rows: RationaleRow[] = [];
  const roleOf = (layer: LayerName) =>
    configuration.layers.find((l) => l.layer === layer)?.role ?? "Not needed";

  const notPrimary = LAYERS.filter((l) => !configuration.primaryLayers.includes(l));

  rows.push({
    decision: "Primary layer",
    chosen: configuration.primaryLayers.length
      ? configuration.primaryLayers.map(titleLayer).join(" + ")
      : "None",
    rejected: notPrimary.map(titleLayer).join(" / ") || "—",
    why:
      configuration.noPrimaryReason ??
      (configuration.layers
        .filter((l) => l.role === "Primary")
        .map((l) => l.because)
        .join(" ") ||
        ""),
  });

  const firstRejection = format.rejected.find((r) => !r.why.startsWith("Not rejected"));
  rows.push({
    decision: "Format",
    chosen: format.candidates.length ? format.candidates.join(" or ") : "No rule matched",
    rejected: firstRejection?.format ?? "—",
    why: firstRejection?.why ?? format.why,
  });

  const structures = diagnosis.participationStructure.value;
  const openish = structures.includes("open");
  rows.push({
    decision: "Participation structure",
    chosen: structures.length ? structures.join(" + ") : "None",
    rejected: openish ? "Membership-gated entry" : "Open entry only",
    why: openish
      ? (pkg.failureModes.find((f) => /easily counted/i.test(f.failure))?.guard ??
        "Countability is never a selection reason.")
      : "Capacity and safety set the structure where the session is activity-specific; the check-in rule forbids gating an open format only to count it.",
  });

  rows.push({
    decision: "Proof level",
    chosen: diagnosis.proofNeed.value,
    rejected:
      diagnosis.proofNeed.value === "none"
        ? "Basic trial / fitting"
        : diagnosis.proofNeed.value === "operable"
          ? "Basic trial / fitting"
          : "Operable proof",
    why: diagnosis.proofNeed.because,
  });

  if (measurement) {
    rows.push({
      decision: "Measurement target",
      chosen: `${measurement.stage.value}${measurement.chain ? ` (${measurement.chain})` : ""}`,
      rejected: measurement.wrongProxies.split(";")[0]?.trim() || "—",
      why: `${measurement.stage.because} ${measurement.interpretationLimit}`.trim(),
    });
  }

  /* Access gets its own row wherever an open format is being measured, the
     same way the approved archetype does, because the measurement-convenience
     guard is the one most easily broken in implementation. */
  if (openish) {
    rows.push({
      decision: "Access",
      chosen: "Open entry with opt-in check-in",
      rejected: "Mandatory registration",
      why: "Measurement convenience must never be used as the sole reason to select an experience format.",
    });
  }

  void roleOf;
  return rows;
}

function titleLayer(l: LayerName): string {
  return l.charAt(0) + l.slice(1).toLowerCase();
}

/* ---------------------------------------------------------------------------
   Uncertainty
   ------------------------------------------------------------------------ */

function deriveUnknowns(
  pkg: FrameworkPackage,
  input: StrategyInput,
  objectives: ObjectiveFamily[],
  diagnosis: Diagnosis,
  configuration: Configuration,
  format: FormatChoice,
  measurement: MeasurementPlan | null,
): Unknown[] {
  const out: Unknown[] = [];
  const field = (name: string) => pkg.inputFields.find((f) => f.name === name);

  if (input.commitment === "unknown") {
    out.push({
      what: "The commitment profile for this activity",
      why: field("Activity")?.ifUnknown ?? "No activity-level data were supplied.",
      resolve: "Activity-level participation data for this market.",
    });
  }
  if (!input.market || !input.marketNote) {
    out.push({
      what: "The local baseline in this market",
      why: field("Market")?.ifUnknown ?? "Market context was not supplied.",
      resolve: "A local scan of what competing brands already offer.",
    });
  }
  if (input.price === "unknown" && input.paid === "unknown" && input.premiumIntent === "unknown") {
    out.push({
      what: "The value position",
      why: field("Value Position")?.ifUnknown ?? "Unknown where not supplied; never inferred.",
      resolve: "A stated price / accessibility stance from the brand.",
    });
  }
  if (diagnosis.proofConditional) {
    out.push({
      what: "Whether the brand has technical substance that can be made operable",
      why: diagnosis.proofConditional,
      resolve: "A documented account of the product claim the experience would test.",
    });
  }
  if (diagnosis.cultureNeed.value === "not supplied") {
    out.push({
      what: "Which culture mode applies",
      why: diagnosis.cultureNeed.because,
      resolve: "A stated cultural role for the brand in this market.",
    });
  }
  for (const o of objectives) {
    if (o.thinEvidence) {
      out.push({
        what: `The evidence base for ${o.name}`,
        why: `The research records this family as thin: ${o.evidenceStatus ?? "rarely stated in public records"}.`,
        resolve: "More cases in which brands state this objective and report an outcome.",
      });
    }
    if (!o.isDefault) {
      out.push({
        what: `${o.name} as an objective family`,
        why: `${o.name} is Custom / Exploratory. ${o.note ?? ""} No evidence base exists for typical configurations under it.`.trim(),
        resolve: "Research into how brands configure and measure it.",
      });
    }
  }
  if (!format.candidates.length) {
    out.push({
      what: "A format for this configuration",
      why: "No approved format rule matches the configuration above.",
      resolve: "A format rule covering this combination in a later framework version.",
    });
  }
  if (configuration.noPrimaryReason) {
    out.push({
      what: "Which layer leads",
      why: configuration.noPrimaryReason,
      resolve:
        configuration.noPrimaryResolve ??
        "An experience objective alongside the one supplied.",
    });
  }
  if (measurement && !measurement.consumerValidation.executed) {
    const planned = measurement.kpis.some((k) => k.planned);
    if (planned) {
      out.push({
        what: "The primary outcome, as a measurement",
        why: `${measurement.consumerValidation.status ?? "Consumer-side validation is required for this construct."} Consumer validation is planned, not executed, so the primary KPI stays “${pkg.kpiRule?.unmeasurablePrimary ?? "planned — not yet measurable"}”. It is never replaced by attendance or another proxy.`,
        resolve: "The consumer-side validation plan being run.",
      });
    }
  }
  return out;
}

function deriveWhatCouldChange(
  pkg: FrameworkPackage,
  input: StrategyInput,
  diagnosis: Diagnosis,
): string[] {
  const out: string[] = [];
  for (const c of pkg.contextConditions) {
    if (!c.directional) {
      out.push(`${c.name}: ${c.invariant}`);
      continue;
    }
    if (conditionOn(c, input)) {
      if (/community baseline/i.test(c.name) && diagnosis.participationStructure.value.length) {
        out.push(`If ${c.name} does not hold locally: ${c.ifOff}`);
      }
      if (/proof tiering/i.test(c.name) && diagnosis.proofNeed.value !== "none") {
        out.push(`If ${c.name} does not hold locally: ${c.ifOff}`);
      }
      if (/culture as a separate layer/i.test(c.name) && diagnosis.cultureNeed.value !== "none") {
        out.push(`If ${c.name} does not hold locally: ${c.ifOff}`);
      }
    } else {
      out.push(`${c.name} is switched off for this scenario: ${c.ifOff}`);
    }
  }
  out.push(
    pkg.invariants.find((i) => /unknown/i.test(i)) ??
      "Absence in public records ≠ absence; unknown ≠ zero.",
  );
  return out;
}

/* ---------------------------------------------------------------------------
   Design handoff
   ------------------------------------------------------------------------ */

function deriveDesignHandoff(
  pkg: FrameworkPackage,
  configuration: Configuration,
  diagnosis: Diagnosis,
  journey: JourneyMoment[],
  programme: ProgrammeElement[],
  format: FormatChoice,
  measurement: MeasurementPlan | null,
): Derivation["designHandoff"] {
  const chain = measurement?.chain === "Proof chain" ? pkg.proofChain : pkg.generalChain;
  const stage = measurement?.stage.value ?? null;
  const idx = chain && stage ? chain.stages.indexOf(stage) : -1;
  const before = idx > 0 ? chain!.stages[idx - 1] : null;

  const principle =
    stage && before
      ? `The experience has to reach “${stage}”, not stop at “${before}”.`
      : stage
        ? `The experience has to reach “${stage}”.`
        : "The experience has to name the stage it intends to reach.";

  const supporting = configuration.layers
    .filter((l) => l.role === "Supporting")
    .map((l) => titleLayer(l.layer));

  const enable = [
    ...programme.filter((p) => p.status === "Required").map((p) => `Space for the ${p.element}`),
    ...journey
      .filter((m) => m.because !== "Always in the journey.")
      .map((m) => m.purpose),
  ];

  const avoid: string[] = [];
  for (const r of format.rejected) {
    if (!r.why.startsWith("Not rejected")) avoid.push(`A ${r.format} as the answer to this objective`);
  }
  for (const f of pkg.failureModes) {
    if (/aesthetic/i.test(f.failure)) avoid.push(f.guard);
    if (/easily counted|countab/i.test(f.failure)) avoid.push(f.guard);
  }
  if (measurement?.kpis.some((k) => k.planned)) {
    avoid.push(
      "Replacing the primary outcome with attendance because the real one cannot be measured yet.",
    );
  }

  /* Atmosphere is strategic qualities only — no colours, materials,
     furniture or style language, and every quality names the approved
     sentence it came from. */
  const Q = STRATEGIC_QUALITIES;
  const atmosphere: string[] = [];
  const structures = diagnosis.participationStructure.value;
  if (structures.includes("open")) atmosphere.push(Q.lowBarrier.quality);
  if (structures.includes("recurring") || structures.includes("progression-based")) {
    atmosphere.push(Q.continuity.quality);
  }
  if (structures.includes("activity-specific")) atmosphere.push(Q.activitySpecific.quality);
  if (proofRank(diagnosis.proofNeed.value) >= proofRank("basic trial / fitting")) {
    atmosphere.push(Q.testable.quality);
  }
  if (proofRank(diagnosis.proofNeed.value) >= proofRank("operable")) {
    atmosphere.push(Q.repeatable.quality);
  }
  if (diagnosis.cultureNeed.value === "local") atmosphere.push(Q.localAuthorship.quality);
  if (configuration.primaryLayers.includes("CULTURE")) atmosphere.push(Q.separableCulture.quality);
  if (structures.includes("open")) atmosphere.push(Q.countableWithoutGating.quality);
  if (measurement?.objective === "Service / Utility") atmosphere.push(Q.serviceCompletion.quality);

  return {
    principle,
    primary: configuration.primaryLayers.map(titleLayer).join(" + ") || "None",
    supporting: supporting.join(" + ") || "None",
    enable: Array.from(new Set(enable)),
    avoid: Array.from(new Set(avoid)),
    atmosphere: Array.from(new Set(atmosphere)),
  };
}

/* ---------------------------------------------------------------------------
   The one entry point
   ------------------------------------------------------------------------ */

/* ---------------------------------------------------------------------------
   The experience strategy statement
   ------------------------------------------------------------------------ */

/** Assembled from four parts the package names, in the package's own order.
 *
 *  "Brief becomes generic agency language" is a listed failure mode, and the
 *  guard is that the statement must carry the audience, the objective, the
 *  mechanism and the thing it rejects. Writing it from those four parts
 *  rather than composing prose means it cannot say anything the diagnosis
 *  did not already say — and it cannot be made to sound better by saying
 *  less. */
function deriveStrategyStatement(
  input: StrategyInput,
  objectives: ObjectiveFamily[],
  diagnosis: Diagnosis,
  configuration: Configuration,
  format: FormatChoice,
  measurement: MeasurementPlan | null,
): string {
  const audience = diagnosis.participationProfile.value.toLowerCase().startsWith("profile unknown")
    ? input.activity
      ? `participants in ${input.activity}`
      : "the target audience"
    : diagnosis.participationProfile.value.toLowerCase();

  const where = input.market ? ` in ${input.market}` : "";
  /* The format names come from the package's working list and are written as
     bare nouns ("recurring programme", "training base"). The statement needs
     an article in front of one, and only when the name does not already
     carry one. */
  const article = (s: string) => (/^(a |an |the )/i.test(s) ? s : `a ${s}`);
  const thing = format.candidates.length
    ? article(format.candidates[0])
    : `an experience configured ${configuration.primaryLayers.length ? `around ${configuration.primaryLayers.map(titleLayer).join(" and ")}` : "without a leading layer"}`;

  const objective = objectives[0]?.name ?? "the objective";

  const mechanism =
    diagnosis.differentiation[0]?.value.replace(/\.$/, "").toLowerCase() ??
    `working at the ${diagnosis.proofNeed.value} proof level`;

  const rejected =
    format.rejected.find((r) => !r.why.startsWith("Not rejected"))?.format ??
    measurement?.wrongProxies.split(";")[0]?.trim() ??
    "the obvious alternative";

  return `For ${audience}${where}, build ${thing} that works toward ${objective} through ${mechanism} — rather than ${rejected}.`;
}

const BLOCKED: Derivation = {
  ok: false,
  blocked: null,
  configurationUnsupported: null,
  objectiveName: null,
  secondaryName: null,
  exploratory: false,
  thinEvidence: null,
  experienceStrategy: null,
  needsExperienceObjective: null,
  diagnosis: null,
  configuration: null,
  format: null,
  journey: [],
  programme: [],
  measurement: null,
  rationale: [],
  unknowns: [],
  whatCouldChange: [],
  designHandoff: null,
};

export function derive(pkg: FrameworkPackage, input: StrategyInput): Derivation {
  if (pkg.state.kind !== "ok") {
    return { ...BLOCKED, blocked: "The approved Framework package is not readable here." };
  }
  const primary = objectiveByKey(pkg, input.objective);
  if (!primary) {
    return { ...BLOCKED, blocked: "No primary strategic objective has been chosen yet." };
  }
  const secondary = objectiveByKey(pkg, input.objectiveSecondary);
  const objectives = secondary && secondary.key !== primary.key ? [primary, secondary] : [primary];

  const diagnosis = deriveDiagnosis(pkg, input, objectives);

  /* --- the guard: nothing here can select a layer ------------------------
     Commercial Support's own record says it "never selects a layer by
     itself". Where every objective supplied is of that kind, there is no
     configuration to derive, and the system stops rather than choosing an
     experience mechanism nobody asked for.

     Service / Utility is deliberately not caught by this. Its typical layer
     is also "none" — but the package carries a format rule for exactly that
     state ("Service / Utility objective; no layer primary"), so it is a
     configuration the framework covers, not a gap. */
  const cannotSelect = objectives.every(
    (o) => primaryLayerFromTypical(o.typicalPrimaryLayer).kind === "none",
  );
  const hasServiceObjective = objectives.some((o) => o.key === "OBJ-SERVICE-UTILITY");
  if (cannotSelect && !hasServiceObjective) {
    return {
      ...BLOCKED,
      ok: true,
      objectiveName: primary.name,
      secondaryName: secondary?.name ?? null,
      exploratory: !primary.isDefault,
      thinEvidence: objectives.find((o) => o.thinEvidence)?.evidenceStatus ?? null,
      diagnosis,
      needsExperienceObjective: {
        message: COMMERCIAL_SUPPORT_GUARD.message,
        explanation: COMMERCIAL_SUPPORT_GUARD.explanation,
        offer: EXPERIENCE_OBJECTIVE_KEYS.map((key) => objectiveByKey(pkg, key))
          .filter((o): o is ObjectiveFamily => !!o)
          .map((o) => ({ key: o.key, name: o.name })),
      },
      unknowns: [
        {
          what: "Which experience mechanism this business objective runs on",
          why: COMMERCIAL_SUPPORT_GUARD.explanation,
          resolve: "An experience objective supplied alongside it.",
        },
      ],
      whatCouldChange: deriveWhatCouldChange(pkg, input, diagnosis),
    };
  }

  const configuration = deriveConfiguration(pkg, input, objectives, diagnosis);
  const measurement = deriveMeasurement(pkg, input, objectives, configuration, diagnosis);
  const stage = measurement?.stage.value ?? null;
  const format = deriveFormat(pkg, configuration, diagnosis, objectives, stage);

  /* A format arrived for a configuration with no leading layer. One approved
     rule contemplates exactly that — its own configuration string says "no
     layer primary" — and where that rule matched, the result stands. Where a
     different rule matched, the lead was withheld for a missing input and the
     format is a match on the remaining facts rather than a recommendation.
     The flag says which, and the pages decide what to print. */
  const contemplatesNoPrimary = /no layer primary/i.test(format.matchedRule ?? "");
  const configurationUnsupported =
    configuration.primaryLayers.length === 0 &&
    configuration.noPrimaryReason &&
    !contemplatesNoPrimary
      ? {
          why: configuration.noPrimaryReason,
          resolve:
            configuration.noPrimaryResolve ??
            "An experience objective alongside the one supplied.",
        }
      : null;
  const consumerNeeded = measurement
    ? /^yes/i.test(measurement.consumerValidation.required)
    : false;
  const journey = deriveJourney(pkg, configuration, stage, consumerNeeded);
  /* The check-in rule fires on measurement need as well as on capacity, so
     the programme step has to know whether the plan is matched — which is
     the Linkage axis the measurement step has already read. */
  const identityNeeded =
    measurement?.quality.some((q) => q.axis === "Linkage" && q.value === "Matched") ?? false;
  const programme = deriveProgramme(
    pkg,
    configuration,
    diagnosis,
    objectives,
    consumerNeeded,
    identityNeeded,
  );
  const rationale = deriveRationale(pkg, configuration, diagnosis, format, measurement);
  const unknowns = deriveUnknowns(
    pkg,
    input,
    objectives,
    diagnosis,
    configuration,
    format,
    measurement,
  );
  const whatCouldChange = deriveWhatCouldChange(pkg, input, diagnosis);
  const designHandoff = deriveDesignHandoff(
    pkg,
    configuration,
    diagnosis,
    journey,
    programme,
    format,
    measurement,
  );

  return {
    ok: true,
    blocked: null,
    configurationUnsupported,
    objectiveName: primary.name,
    secondaryName: secondary?.name ?? null,
    exploratory: !primary.isDefault,
    thinEvidence: objectives.find((o) => o.thinEvidence)?.evidenceStatus ?? null,
    needsExperienceObjective: null,
    experienceStrategy: deriveStrategyStatement(
      input,
      objectives,
      diagnosis,
      configuration,
      format,
      measurement,
    ),
    diagnosis,
    configuration,
    format,
    journey,
    programme,
    measurement,
    rationale,
    unknowns,
    whatCouldChange,
    designHandoff,
  };
}

/* ---------------------------------------------------------------------------
   Programme requirements — kept last because it reads everything above
   ------------------------------------------------------------------------ */

function deriveProgramme(
  pkg: FrameworkPackage,
  configuration: Configuration,
  diagnosis: Diagnosis,
  objectives: ObjectiveFamily[],
  consumerNeeded: boolean,
  identityNeeded: boolean,
): ProgrammeElement[] {
  const roleOf = (layer: LayerName) =>
    configuration.layers.find((l) => l.layer === layer)?.role ?? "Not needed";

  return pkg.requirementRules.map((rule) => {
    const predicate = REQUIREMENT_PREDICATES[rule.element];
    if (!predicate) {
      return {
        element: rule.element,
        status: "Optional" as const,
        why: `${rule.requiredWhen} — this build has no reading of that condition, so the element is left open rather than decided.`,
      };
    }
    const verdict = predicate({
      proofLevel: diagnosis.proofNeed.value,
      cultureMode: diagnosis.cultureNeed.value,
      structures: diagnosis.participationStructure.value,
      proofRole: roleOf("PROOF"),
      participationRole: roleOf("PARTICIPATION"),
      cultureRole: roleOf("CULTURE"),
      primaryLayers: configuration.primaryLayers,
      objectiveKeys: objectives.map((o) => o.key),
      consumerNeeded,
      identityNeeded,
    });
    return {
      element: rule.element,
      status: verdict.status,
      why: `${rule.requiredWhen}. ${verdict.why}`,
    };
  });
}
