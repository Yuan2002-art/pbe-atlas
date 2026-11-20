import type { ContextCondition, FrameworkPackage } from "@/strategy/framework/types";

/* ===========================================================================
   Scenario Input — what the user supplied, and nothing else.

   WHY IT LIVES IN THE URL

   The Atlas has no database, no CMS and no state library, and this flow is
   not a reason to add one. The whole input is encoded in the query string,
   which buys four things that a store would not:

     1. Every step of the flow is a server component. The framework records,
        the engine and the derivation never cross to the client.
     2. A diagnosis is a link. It can be sent to a colleague, pasted into a
        thesis, or reopened in six months and produce the same output.
     3. Going back is going back. The browser's own history is the flow's
        history, and `BackLink` already works.
     4. Nothing is stored about anyone. There is no session and no record of
        who asked what.

   WHAT AN INPUT IS NOT

   A Scenario Input is not evidence and it is not a finding. Where a brand is
   picked from the Atlas, its records are shown beside the diagnosis as
   context and never feed a rule — the engine sees only the fields below.
   =========================================================================== */

export type Commitment = "onboarding" | "repeat" | "core" | "unknown";
export type PriceStance = "accessible" | "mid" | "premium" | "unknown";
export type PaidStance = "free" | "paid" | "mixed" | "unknown";
export type PremiumIntent = "yes" | "no" | "unknown";
export type Capability = "yes" | "no" | "unknown";

export interface StrategyInput {
  /** An Atlas brand slug, or a free-typed scenario name. `brandFromAtlas`
   *  says which — the engine treats both identically and only the Diagnosis
   *  page uses the distinction, to show evidence context. */
  brand: string;
  brandFromAtlas: boolean;
  brandRole: string;
  /** Does the brand have technical substance that could be made operable?
   *  The package is explicit that an undocumented capability stays unknown
   *  and is never assumed into a Primary layer. */
  proofCapability: Capability;
  /** Local / global / collaboration / archive / identity, free text, or
   *  blank for unknown. */
  culturalRole: string;

  activity: string;
  commitment: Commitment;

  market: string;
  marketNote: string;

  objective: string | null;
  objectiveSecondary: string | null;

  price: PriceStance;
  paid: PaidStance;
  premiumIntent: PremiumIntent;

  /** Conditions the user has switched OFF. Everything the package ships is
   *  on by default, because the package's own `status` calls five of them
   *  accepted; Value Tension has no directional state at all and is never in
   *  this set because turning it off would mean nothing. */
  conditionsOff: string[];
}

export const EMPTY_INPUT: StrategyInput = {
  brand: "",
  brandFromAtlas: false,
  brandRole: "",
  proofCapability: "unknown",
  culturalRole: "",
  activity: "",
  commitment: "unknown",
  market: "",
  marketNote: "",
  objective: null,
  objectiveSecondary: null,
  price: "unknown",
  paid: "unknown",
  premiumIntent: "unknown",
  conditionsOff: [],
};

export const COMMITMENT_LABEL: Record<Commitment, string> = {
  onboarding: "Onboarding / Casual",
  repeat: "Repeat",
  core: "Core / Expert",
  unknown: "Unknown / activity-specific",
};

export const PRICE_LABEL: Record<PriceStance, string> = {
  accessible: "Accessible",
  mid: "Mid",
  premium: "Premium",
  unknown: "Unknown / not supplied",
};

export const PAID_LABEL: Record<PaidStance, string> = {
  free: "Free participation",
  paid: "Paid participation",
  mixed: "Mixed",
  unknown: "Unknown / not supplied",
};

export const PREMIUM_LABEL: Record<PremiumIntent, string> = {
  yes: "Premium space intended",
  no: "No premium-space intent",
  unknown: "Unknown / not supplied",
};

export const CAPABILITY_LABEL: Record<Capability, string> = {
  yes: "Documented",
  no: "None documented",
  unknown: "Unknown / not supplied",
};

/* ---------------------------------------------------------------------------
   Encode / decode
   ------------------------------------------------------------------------ */

/** Short keys, because the whole input travels in a link and a link that
 *  wraps across four lines in an email stops being shareable. They stay
 *  readable on purpose: a researcher should be able to edit one by hand. */
const KEYS = {
  brand: "brand",
  brandFromAtlas: "ab",
  brandRole: "role",
  proofCapability: "proof",
  culturalRole: "culture",
  activity: "act",
  commitment: "commit",
  market: "mkt",
  marketNote: "mktnote",
  objective: "obj",
  objectiveSecondary: "obj2",
  price: "price",
  paid: "paid",
  premiumIntent: "space",
  conditionsOff: "off",
} as const;

function one(params: URLSearchParams | SearchParams, key: string): string {
  if (params instanceof URLSearchParams) return params.get(key) ?? "";
  const v = params[key];
  if (Array.isArray(v)) return v[0] ?? "";
  return typeof v === "string" ? v : "";
}

/** What a Next.js page receives. Kept structural so the decoder works for
 *  both a resolved `searchParams` object and a real `URLSearchParams`. */
export type SearchParams = Record<string, string | string[] | undefined>;

function oneOf<T extends string>(value: string, allowed: readonly T[], fallback: T): T {
  return (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
}

export function decodeInput(params: URLSearchParams | SearchParams): StrategyInput {
  const off = one(params, KEYS.conditionsOff)
    .split(/[,;]/)
    .map((s) => s.trim())
    .filter(Boolean);

  const objective = one(params, KEYS.objective).trim();
  const secondary = one(params, KEYS.objectiveSecondary).trim();

  return {
    brand: one(params, KEYS.brand).trim(),
    brandFromAtlas: one(params, KEYS.brandFromAtlas) === "1",
    brandRole: one(params, KEYS.brandRole).trim(),
    proofCapability: oneOf(
      one(params, KEYS.proofCapability),
      ["yes", "no", "unknown"] as const,
      "unknown",
    ),
    culturalRole: one(params, KEYS.culturalRole).trim(),
    activity: one(params, KEYS.activity).trim(),
    commitment: oneOf(
      one(params, KEYS.commitment),
      ["onboarding", "repeat", "core", "unknown"] as const,
      "unknown",
    ),
    market: one(params, KEYS.market).trim(),
    marketNote: one(params, KEYS.marketNote).trim(),
    objective: objective || null,
    objectiveSecondary: secondary || null,
    price: oneOf(
      one(params, KEYS.price),
      ["accessible", "mid", "premium", "unknown"] as const,
      "unknown",
    ),
    paid: oneOf(
      one(params, KEYS.paid),
      ["free", "paid", "mixed", "unknown"] as const,
      "unknown",
    ),
    premiumIntent: oneOf(
      one(params, KEYS.premiumIntent),
      ["yes", "no", "unknown"] as const,
      "unknown",
    ),
    conditionsOff: off,
  };
}

export function encodeInput(input: StrategyInput): string {
  const p = new URLSearchParams();
  const set = (key: string, value: string) => {
    if (value) p.set(key, value);
  };
  set(KEYS.brand, input.brand);
  if (input.brandFromAtlas) p.set(KEYS.brandFromAtlas, "1");
  set(KEYS.brandRole, input.brandRole);
  if (input.proofCapability !== "unknown") p.set(KEYS.proofCapability, input.proofCapability);
  set(KEYS.culturalRole, input.culturalRole);
  set(KEYS.activity, input.activity);
  if (input.commitment !== "unknown") p.set(KEYS.commitment, input.commitment);
  set(KEYS.market, input.market);
  set(KEYS.marketNote, input.marketNote);
  if (input.objective) p.set(KEYS.objective, input.objective);
  if (input.objectiveSecondary) p.set(KEYS.objectiveSecondary, input.objectiveSecondary);
  if (input.price !== "unknown") p.set(KEYS.price, input.price);
  if (input.paid !== "unknown") p.set(KEYS.paid, input.paid);
  if (input.premiumIntent !== "unknown") p.set(KEYS.premiumIntent, input.premiumIntent);
  if (input.conditionsOff.length) p.set(KEYS.conditionsOff, input.conditionsOff.join(","));
  return p.toString();
}

/** True once the system has enough to derive anything at all. Everything
 *  else may be unknown — the package is explicit that unknown is a state to
 *  record, not a blocker. */
export function isRunnable(input: StrategyInput): boolean {
  return !!input.objective;
}

/** What is still missing, in the user's words rather than field names. Shown
 *  rather than enforced: a diagnosis with three unknowns is a legitimate
 *  output and the Brief carries them into 09 Uncertainty. */
export function missingFields(input: StrategyInput): string[] {
  const out: string[] = [];
  if (!input.objective) out.push("a primary strategic objective");
  if (!input.brand) out.push("a brand or scenario name");
  if (!input.activity) out.push("an activity");
  if (!input.market) out.push("a market");
  return out;
}

/* ---------------------------------------------------------------------------
   Conditions
   ------------------------------------------------------------------------ */

/** Whether a condition is being treated as active for this scenario.
 *
 *  A non-directional condition — the package marks Value Tension "weak /
 *  open" — is never "on": it has no direction to be on in. Asking this
 *  question of it returns false, and the interface prints its invariant
 *  instead of a state. */
export function conditionOn(
  condition: ContextCondition,
  input: StrategyInput,
): boolean {
  if (!condition.directional) return false;
  return !input.conditionsOff.includes(condition.key);
}

export function activeConditions(
  pkg: FrameworkPackage,
  input: StrategyInput,
): ContextCondition[] {
  return pkg.contextConditions.filter((c) => conditionOn(c, input));
}

/* ---------------------------------------------------------------------------
   Links between the steps
   ------------------------------------------------------------------------ */

export const STRATEGY_STEPS = [
  { href: "/strategy/new", label: "Context", short: "Context" },
  { href: "/strategy/diagnosis", label: "Diagnosis", short: "Diagnosis" },
  { href: "/strategy/configuration", label: "Configuration", short: "Configuration" },
  { href: "/strategy/measurement", label: "Measurement", short: "Measurement" },
  { href: "/strategy/brief", label: "Brief", short: "Brief" },
] as const;

export function stepHref(href: string, input: StrategyInput): string {
  const q = encodeInput(input);
  return q ? `${href}?${q}` : href;
}
