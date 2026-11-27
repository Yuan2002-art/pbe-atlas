import {
  CAPABILITY_LABEL,
  COMMITMENT_LABEL,
  PAID_LABEL,
  PREMIUM_LABEL,
  PRICE_LABEL,
  type StrategyInput,
} from "@/strategy/engine/input";

/* ===========================================================================
   The guided consultation, as data.

   WHAT THIS IS, AND WHAT IT IS EMPHATICALLY NOT

   This is a scripted interview. Every question is written in advance, every
   answer sets a named field of `StrategyInput`, and the sequence is fixed.
   There is no model in the loop, nothing is extracted from free text, and
   nothing is inferred from what the consultant types. The one free-text
   field — the client's own question — is recorded and shown; it is never
   parsed.

   That restraint is a requirement, not a limitation we are apologising for.
   A guided consultation that implied it understood an unrestricted brief
   would be claiming a capability this system does not have, and the first
   time it quietly mapped a sentence onto the wrong objective the entire
   output would be wrong with no visible seam.

   WHY THE QUESTIONS ARE NOT THE FRAMEWORK'S FIELD NAMES

   The framework's own vocabulary — proof capability, commitment level,
   premium intent — is precise and unreadable to anyone who has not read the
   package. Each step therefore carries `question` (what a consultant would
   actually ask) and `plain` (what the term means), and the framework's name
   for the field is shown as an annotation rather than as the prompt. The
   requirement is explicit: nobody should have to learn internal terminology
   before beginning a consultation.

   `src/strategy/engine/input.ts` remains the single definition of what the
   engine reads. This file rearranges those fields into questions; it never
   adds one, and the encoding is untouched.
   =========================================================================== */

export type StepKey =
  | "brief"
  | "brand"
  | "activity"
  | "audience"
  | "market"
  | "objective"
  | "value"
  | "constraints";

export type FieldKind = "text" | "textarea" | "choice" | "objective" | "conditions" | "brand";

export interface StepField {
  /** The `StrategyInput` key this control writes, or `cq` for the client
   *  question, which the engine never sees. */
  name: string;
  kind: FieldKind;
  label: string;
  /** Plain-English explanation of a term the framework uses. */
  plain?: string;
  placeholder?: string;
  /** For `choice`: the options, in the order they should be offered. */
  options?: { value: string; label: string }[];
  optional?: boolean;
}

export interface Step {
  key: StepKey;
  /** The number shown to the consultant. The brief is step 0 — it is the
   *  client's question, not a parameter. */
  number: string;
  /** What a consultant would actually ask. */
  question: string;
  /** Why this is being asked, in one sentence. */
  why: string;
  /** The framework's own name for this group, shown as an annotation. */
  frameworkName: string | null;
  fields: StepField[];
  /** True once this step has an answer. "Unknown" counts as an answer: the
   *  package is explicit that unknown is a state to record, not a blocker. */
  answered: (input: StrategyInput, clientQuestion: string) => boolean;
}

const choices = <T extends string>(labels: Record<T, string>, order: T[]) =>
  order.map((value) => ({ value, label: labels[value] }));

export const STEPS: Step[] = [
  {
    key: "brief",
    number: "00",
    question: "What decision are you trying to make?",
    why: "Recorded in the client's own words and shown at the top of the recommendation. It is never parsed, and it never reaches the decision engine.",
    frameworkName: null,
    fields: [
      {
        name: "cq",
        kind: "textarea",
        label: "The client's question",
        plain:
          "Write it as the client asked it. This is a brief field, not a prompt — nothing is extracted from it.",
        placeholder:
          "e.g. Following the launch of our partnership, how can we turn our retail presence into an experience that communicates the relationship between sport, speed and product innovation, rather than simply selling merchandise?",
      },
    ],
    answered: (_i, cq) => cq.trim().length > 0,
  },

  {
    key: "brand",
    number: "01",
    question: "Which brand is this for?",
    why: "Names the scenario and, where the brand is in the Atlas, lets the research records be shown beside the diagnosis as context.",
    frameworkName: "Brand",
    fields: [
      {
        name: "brand",
        kind: "brand",
        label: "Brand or scenario name",
        placeholder: "A specialty running brand",
      },
      {
        name: "brandRole",
        kind: "text",
        label: "What the brand is known for",
        plain: "One line. It appears in the Brief and does not drive a rule.",
        placeholder: "Technical outerwear for alpine conditions",
        optional: true,
      },
      {
        name: "proofCapability",
        kind: "choice",
        label: "Is there documented technical substance?",
        plain:
          "Something specific and public the brand could actually demonstrate in a space — a material, a construction, a fit system, a repair service. If it is not documented, leave it unknown: the framework will not assume it.",
        options: choices(CAPABILITY_LABEL, ["yes", "no", "unknown"]),
      },
    ],
    answered: (i) => i.brand.trim().length > 0,
  },

  {
    key: "activity",
    number: "02",
    question: "What activity is this about?",
    why: "The activity decides which audience the experience has to hold and which proof would read as credible to them.",
    frameworkName: "Activity",
    fields: [
      {
        name: "activity",
        kind: "text",
        label: "Activity",
        placeholder: "Trail running",
      },
    ],
    answered: (i) => i.activity.trim().length > 0,
  },

  {
    key: "audience",
    number: "03",
    question: "Who is the experience for?",
    why: "How far into the activity the audience already is. It changes what counts as proof and what counts as participation.",
    frameworkName: "Commitment level",
    fields: [
      {
        name: "commitment",
        kind: "choice",
        label: "Where the audience sits",
        plain:
          "Onboarding is someone starting out; repeat is someone doing it regularly; core is someone the activity is part of their identity. Unknown is a legitimate answer and is carried through to the Brief.",
        options: choices(COMMITMENT_LABEL, ["onboarding", "repeat", "core", "unknown"]),
      },
    ],
    answered: (i) => i.commitment !== "unknown" || true,
  },

  {
    key: "market",
    number: "04",
    question: "Where would this happen?",
    why: "The market, and anything about it the recommendation should account for.",
    frameworkName: "Market",
    fields: [
      { name: "market", kind: "text", label: "Market", placeholder: "Vancouver" },
      {
        name: "marketNote",
        kind: "textarea",
        label: "Anything specific about this market",
        plain:
          "Constraints, seasonality, an existing footprint, a competitor already there. Recorded and shown; it does not drive a rule, so a constraint written here is never silently applied.",
        optional: true,
      },
    ],
    answered: (i) => i.market.trim().length > 0,
  },

  {
    key: "objective",
    number: "05",
    question: "What should the experience achieve?",
    why: "This is the one answer the system cannot proceed without. It selects which layers lead, which in turn decides the format.",
    frameworkName: "Strategic objective",
    fields: [
      { name: "objective", kind: "objective", label: "Primary objective" },
      {
        name: "objectiveSecondary",
        kind: "objective",
        label: "Secondary objective",
        plain: "Optional. Leave it unset unless a second objective genuinely applies.",
        optional: true,
      },
    ],
    answered: (i) => !!i.objective,
  },

  {
    key: "value",
    number: "06",
    question: "Where does the brand sit on value?",
    why: "Price stance, whether participation is paid, and whether the space is meant to read as premium. These shape permanence and the proof level.",
    frameworkName: "Value position",
    fields: [
      {
        name: "price",
        kind: "choice",
        label: "Price stance",
        options: choices(PRICE_LABEL, ["accessible", "mid", "premium", "unknown"]),
      },
      {
        name: "paid",
        kind: "choice",
        label: "Is participation paid?",
        options: choices(PAID_LABEL, ["free", "paid", "mixed", "unknown"]),
      },
      {
        name: "premiumIntent",
        kind: "choice",
        label: "Is the space intended to read as premium?",
        plain:
          "A separate question from price: a brand can be premium and still want an open, unintimidating space.",
        options: choices(PREMIUM_LABEL, ["yes", "no", "unknown"]),
      },
      {
        name: "culturalRole",
        kind: "text",
        label: "Cultural role, if the brand has one",
        plain:
          "Local scene, global community, a collaboration, an archive, an identity. Free text, and blank is fine.",
        optional: true,
      },
    ],
    answered: () => true,
  },

  {
    key: "constraints",
    number: "07",
    question: "Do any of the framework's standing conditions not apply here?",
    why: "The approved framework ships these as active. Switch one off only where the client's situation genuinely contradicts it — the choice is recorded and shown in the Brief.",
    frameworkName: "Context conditions",
    fields: [{ name: "conditionsOff", kind: "conditions", label: "Standing conditions" }],
    answered: () => true,
  },
];

export const STEP_KEYS = STEPS.map((s) => s.key);

export function stepAt(key: string | null | undefined): Step {
  return STEPS.find((s) => s.key === key) ?? STEPS[0];
}

export function nextStep(key: StepKey): StepKey | null {
  const i = STEP_KEYS.indexOf(key);
  return i >= 0 && i < STEPS.length - 1 ? STEPS[i + 1].key : null;
}

export function prevStep(key: StepKey): StepKey | null {
  const i = STEP_KEYS.indexOf(key);
  return i > 0 ? STEPS[i - 1].key : null;
}

/* ---------------------------------------------------------------------------
   The confirmed context

   What the consultation has established so far, in the consultant's reading
   rather than in field names, each row carrying the step it came from so it
   can be edited in place. Unknown is printed as "not supplied" rather than
   omitted: a question that was asked and left open is a different thing from
   a question that was never reached, and the Brief treats them differently.
   ------------------------------------------------------------------------ */

export interface ContextRow {
  step: StepKey;
  label: string;
  value: string;
  supplied: boolean;
}

export function confirmedContext(
  input: StrategyInput,
  clientQuestion: string,
  objectiveName: (key: string | null) => string | null,
): ContextRow[] {
  const row = (
    step: StepKey,
    label: string,
    value: string | null,
    unsupplied = "Not supplied",
  ): ContextRow => ({
    step,
    label,
    value: value && value.trim() ? value : unsupplied,
    supplied: !!(value && value.trim()),
  });

  return [
    row("brief", "Client question", clientQuestion.trim() || null, "Not recorded"),
    row("brand", "Brand", input.brand),
    row("brand", "Known for", input.brandRole),
    row("brand", "Technical substance", CAPABILITY_LABEL[input.proofCapability]),
    row("activity", "Activity", input.activity),
    row("audience", "Audience", COMMITMENT_LABEL[input.commitment]),
    row("market", "Market", input.market),
    row("market", "Market note", input.marketNote),
    row("objective", "Primary objective", objectiveName(input.objective)),
    row("objective", "Secondary objective", objectiveName(input.objectiveSecondary), "None"),
    row("value", "Price stance", PRICE_LABEL[input.price]),
    row("value", "Participation", PAID_LABEL[input.paid]),
    row("value", "Premium intent", PREMIUM_LABEL[input.premiumIntent]),
    row("value", "Cultural role", input.culturalRole),
    row(
      "constraints",
      "Conditions switched off",
      input.conditionsOff.length ? `${input.conditionsOff.length} of the standing conditions` : null,
      "None — all standing conditions apply",
    ),
  ];
}

/* ---------------------------------------------------------------------------
   Re-evaluating downstream answers

   An answer given before an earlier one changed was given on a different
   basis. The consultation records which steps the consultant has explicitly
   passed through, and editing an earlier answer drops every step after it
   from that list: the answers are kept — nothing is thrown away — but the
   transcript marks them as not re-confirmed since the change, and the
   consultant walks forward through them again.

   The alternative, silently carrying them, is the behaviour the brief rules
   out: a client constraint that was answered under one objective must not
   quietly stand under another.
   ------------------------------------------------------------------------ */

/** Steps the consultant has explicitly confirmed, read from the query. */
export function confirmedSteps(raw: string | null | undefined): StepKey[] {
  if (!raw) return [];
  const keys = new Set(STEP_KEYS as readonly string[]);
  return raw
    .split(",")
    .map((k) => k.trim())
    .filter((k): k is StepKey => keys.has(k));
}

/** Everything up to and including `key`, in step order. Used when an earlier
 *  answer changes: what came after it is no longer confirmed. */
export function truncateConfirmed(confirmed: StepKey[], key: StepKey): StepKey[] {
  const cut = STEP_KEYS.indexOf(key);
  return confirmed.filter((k) => STEP_KEYS.indexOf(k) <= cut);
}

/** A step that has an answer but has not been walked through since an
 *  earlier answer changed. */
export function needsReconfirm(
  step: Step,
  input: StrategyInput,
  clientQuestion: string,
  confirmed: StepKey[],
): boolean {
  return step.answered(input, clientQuestion) && !confirmed.includes(step.key);
}

/** The context rows belonging to one step, for the transcript. */
export function rowsForStep(rows: ContextRow[], key: StepKey): ContextRow[] {
  return rows.filter((r) => r.step === key);
}
