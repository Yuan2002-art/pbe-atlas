import type { SearchParams } from "@/strategy/engine/input";

/* ===========================================================================
   v0.2 — Brand Positioning, Price Point, Experience Access (OD-02).

   WHY THERE IS A SECOND INPUT TYPE RATHER THAN THREE MORE FIELDS ON THE
   FIRST ONE

   `strategy/engine/input.ts` belongs to the frozen v0.1 Engine. OD-12 is
   explicit: v0.1 is kept as history and is not edited; a change is a new
   record. So the three v0.2 inputs live here, travel in the same query
   string under their own keys, and are read by the v0.2 layer only. The
   Engine never sees them and its behaviour is unchanged.

   WHAT OPTION B ACTUALLY CHANGED

   v0.1 had one question called Value Position, answered by three fields
   that behaved like alternatives. v0.2 splits it into three things that are
   asked separately and are all optional:

     Brand Positioning — how the brand describes its own position. Taken
       from existing research or an agent run where possible; the client is
       not asked again. Quoted as the brand's own statement, never inferred
       from store design, Proof or Culture.
     Price Point — v0.1's `price`, kept where it was. A documented price,
       or unknown. No price is assumed for an undisclosed product.
     Experience Access — three parts that COMBINE rather than exclude:
       who may take part, how a place is reserved, and whether it is free
       or paid. Free entry with optional booked slots is an ordinary
       answer, and the old single-select could not express it.

   The free/paid part is v0.1's `paid`, which already existed and already
   round-trips. Only eligibility and reservation are new.
   =========================================================================== */

export type Eligibility = "open" | "member" | "invited" | "qualified" | "unknown";
export type Booking = "walk-up" | "booked" | "both" | "unknown";

export interface V02Input {
  /** The brand's own words about its position, or blank. Never inferred. */
  brandPositioning: string;
  /** Who may take part. */
  accessEligibility: Eligibility;
  /** How a place is reserved. */
  accessBooking: Booking;
}

export const EMPTY_V02: V02Input = {
  brandPositioning: "",
  accessEligibility: "unknown",
  accessBooking: "unknown",
};

export const ELIGIBILITY_LABEL: Record<Eligibility, string> = {
  open: "Open to anyone",
  member: "Members or customers",
  invited: "Invited guests",
  qualified: "People who qualify for the activity",
  unknown: "Unknown / not supplied",
};

export const BOOKING_LABEL: Record<Booking, string> = {
  "walk-up": "Walk up, no reservation",
  booked: "Reserved in advance",
  both: "Both — walk up, or reserve a slot",
  unknown: "Unknown / not supplied",
};

/** The three public names, in the order the methodology lists them. Used by
 *  the form and the recommendation screen so the wording cannot drift. */
export const PUBLIC_FIELD_NAMES = [
  "Brand Positioning",
  "Price Point",
  "Experience Access",
] as const;

const KEYS = {
  brandPositioning: "pos",
  accessEligibility: "elig",
  accessBooking: "book",
} as const;

function one(params: URLSearchParams | SearchParams, key: string): string {
  if (params instanceof URLSearchParams) return params.get(key) ?? "";
  const v = params[key];
  if (Array.isArray(v)) return v[0] ?? "";
  return typeof v === "string" ? v : "";
}

function oneOf<T extends string>(value: string, allowed: readonly T[], fallback: T): T {
  return (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
}

export function decodeV02(params: URLSearchParams | SearchParams): V02Input {
  return {
    brandPositioning: one(params, KEYS.brandPositioning).trim(),
    accessEligibility: oneOf(
      one(params, KEYS.accessEligibility),
      ["open", "member", "invited", "qualified", "unknown"] as const,
      "unknown",
    ),
    accessBooking: oneOf(
      one(params, KEYS.accessBooking),
      ["walk-up", "booked", "both", "unknown"] as const,
      "unknown",
    ),
  };
}

/** Only non-default values are written, so a link for a brief that answers
 *  none of the three is byte-identical to the link it was before v0.2. That
 *  is what keeps every approved example's URL working. */
export function encodeV02(v: V02Input): Record<string, string> {
  const q: Record<string, string> = {};
  if (v.brandPositioning.trim()) q[KEYS.brandPositioning] = v.brandPositioning.trim();
  if (v.accessEligibility !== "unknown") q[KEYS.accessEligibility] = v.accessEligibility;
  if (v.accessBooking !== "unknown") q[KEYS.accessBooking] = v.accessBooking;
  return q;
}

export const V02_FIELD_LABEL: Record<keyof V02Input, string> = {
  brandPositioning: "the brand's stated positioning",
  accessEligibility: "who may take part",
  accessBooking: "how a place is reserved",
};

/** Which of the three are strategically material.
 *
 *  All three are. Brand Positioning is the brand's own account of what it
 *  is for; eligibility and reservation decide who is in the room. Changing
 *  any of them on an approved brief makes the authored answer an answer to
 *  a different question, which is the rule the Decision Tool already
 *  applies to the v0.1 fields. */
export const V02_MATERIAL: (keyof V02Input)[] = [
  "brandPositioning",
  "accessEligibility",
  "accessBooking",
];
