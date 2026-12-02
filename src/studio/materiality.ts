import { EMPTY_INPUT, type StrategyInput } from "@/strategy/engine/input";
import {
  EMPTY_V02,
  V02_FIELD_LABEL,
  V02_MATERIAL,
  type V02Input,
} from "@/strategy/v02/input";

/* ===========================================================================
   What counts as a departure from an approved brief.

   WHY THIS IS ITS OWN FILE

   Two screens have to agree about it. Refine decides, on every keystroke,
   whether the button still says "Review & analyse example"; Discover
   decides, on arrival, whether to lead with the developed proposal or run
   the engine. If those two answers can differ, a user presses a button
   that promises one thing and gets the other. They read the same rule
   here. Refine is a client component, so this file may not reach the
   framework package — it imports the engine's input shape and nothing
   else.

   THE FIRST VERSION COMPARED ONLY THE FIELDS THE BRIEF SET, AND THAT WAS
   A HOLE

   A brief that leaves a field empty is not indifferent to it: the approved
   answer was written for a context in which that field was blank. S01-4
   states no market, because the room is the client's to choose — but a
   user who types "Miami" into it has supplied a strategically material
   value the developed answer was never written about, and the tool went
   on handing them the developed answer anyway. An unset field is now
   compared against empty like any other.

   SO THE EXEMPTION IS EXPLICIT, NOT IMPLIED BY ABSENCE

   Two fields cannot change the reading and are named below. Everything
   else is material, including a field no brief has ever set — a new field
   is material until someone decides otherwise, which is the safe
   direction for this list to fail in.
   =========================================================================== */

/** Fields a change to which is a presentation choice, never a strategic
 *  one. Each is listed with why, because an unexplained exemption here is
 *  indistinguishable from an oversight. */
export const PRESENTATION_ONLY: (keyof StrategyInput)[] = [
  /** Whether the brand name came from the Atlas register or was typed.
   *  It changes how the name is rendered, never what is derived from it. */
  "brandFromAtlas",
  /** The free-text note beside the market. The engine reads it only to
   *  decide whether to list the local baseline as an open question; it
   *  enters no decision rule and changes no recommendation. */
  "marketNote",
];

/** Derived from the engine's own input shape rather than typed out, so a
 *  field added to the engine is compared without this file being edited. */
export const MATERIAL_FIELDS = (
  Object.keys(EMPTY_INPUT) as (keyof StrategyInput)[]
).filter((k) => !PRESENTATION_ONLY.includes(k));

/** Equality that survives a list. `conditionsOff` is an array, and two
 *  arrays with the same contents are never `===`, so comparing it by
 *  identity would report a departure on every render. */
export function sameValue(
  a: StrategyInput[keyof StrategyInput],
  b: StrategyInput[keyof StrategyInput],
): boolean {
  if (Array.isArray(a) || Array.isArray(b)) {
    const x = [...(Array.isArray(a) ? a : [])].sort();
    const y = [...(Array.isArray(b) ? b : [])].sort();
    return x.length === y.length && x.every((v, i) => v === y[i]);
  }
  return a === b;
}

/** The material fields on which an input differs from a complete brief. */
export function departures(
  brief: StrategyInput,
  input: StrategyInput,
): (keyof StrategyInput)[] {
  return MATERIAL_FIELDS.filter((k) => !sameValue(input[k], brief[k]));
}

/* ---------------------------------------------------------------------------
   The same rule, over the v0.2 inputs.

   Framework v0.2 split Value Position into Brand Positioning, Price Point
   and Experience Access (OD-02). Price Point is v0.1's `price` and is
   already compared above; the other two are new fields that live in
   `strategy/v02/input.ts`, because the v0.1 Engine is frozen.

   No approved brief sets either of them, so every brief's v0.2 half is
   empty and every brief's link is byte-identical to the one it had before
   v0.2 existed. Supplying one is therefore a departure — which is the
   same answer the rule above gives for any other field a brief left blank,
   and for the same reason: the approved answer was written for a context
   in which nobody had said who may take part.
   ------------------------------------------------------------------------ */

/** The material v0.2 fields on which an input differs from a brief's. */
export function departuresV02(
  brief: V02Input,
  input: V02Input,
): (keyof V02Input)[] {
  return V02_MATERIAL.filter((k) => input[k] !== brief[k]);
}

/** A brief sets none of them. Kept as a function so a brief that one day
 *  does set one needs no change at the call sites. */
export function briefV02(): V02Input {
  return { ...EMPTY_V02 };
}

export { V02_FIELD_LABEL };
