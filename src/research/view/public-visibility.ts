import type { CoreMarketEvidence } from "@/research/core/schema";

/* ===========================================================================
   Records that must not render in the public Atlas.

   An owner decision, applied as a rendering filter and nothing else. The
   records stay in canonical Research Core, stay in the snapshot on disk, and
   stay available to anything internal. They simply do not reach a public
   page: not their content, not their excerpts, not their source links, and
   not the Confidential marking one of them describes.

   WHY A FILTER AND NOT A DELETION

   Deleting them would edit the record, which the Atlas does not do. Leaving
   them in and hoping no component prints them is how the owner task ids
   reached a page last time. So there is one list, one function, and pages ask
   for the public set rather than filtering for themselves.

   WHY THE COUNT IS PUBLISHED

   Because rule 10: show the gap, never hide it. A page that quietly renders
   138 of 142 records is a page that has silently edited the dataset. It says
   instead that four records are withheld and why, which costs one sentence
   and keeps the arithmetic honest.
   =========================================================================== */

/** Evidence ids the owner has marked not public-facing, with the reason. */
export const NOT_PUBLIC_FACING: Record<string, string> = {
  "MKT-000031": "thesis-excluded; a public replacement is pending Core maintenance",
  "MKT-000077": "thesis-excluded; the only source is a restricted-distribution report",
  "MKT-000078": "thesis-excluded; the only source is a restricted-distribution report",
  "MKT-000079": "thesis-excluded; the only source is a restricted-distribution report",
};

export interface PublicSet<T> {
  /** What a public page may render. */
  records: T[];
  /** How many were withheld, so the page can say so. */
  withheld: number;
  /** Which ones, for the methodology drawer. */
  withheldIds: string[];
}

/** The public subset of any evidence collection, plus what it left out. */
export function publicOnly<T extends { evidence_id: string }>(records: T[]): PublicSet<T> {
  const withheldIds: string[] = [];
  const kept: T[] = [];
  for (const r of records) {
    if (r.evidence_id in NOT_PUBLIC_FACING) withheldIds.push(r.evidence_id);
    else kept.push(r);
  }
  return { records: kept, withheld: withheldIds.length, withheldIds };
}

/** True for a record a public page must not render. Used by the few places
 *  that hold a single record rather than a collection. */
export function isPublic(e: Pick<CoreMarketEvidence, "evidence_id">): boolean {
  return !(e.evidence_id in NOT_PUBLIC_FACING);
}

/** Evidence ids a Reading cites that are withheld here. The Reading itself is
 *  unaffected — the research package already excludes these records from its
 *  own claims — but a drawer that lists cited ids must not turn into a back
 *  door to a withheld one. */
export function redactIds(ids: string[]): string[] {
  return ids.filter((id) => !(id in NOT_PUBLIC_FACING));
}

/** Matches any of the withheld ids. Built from the table so the two can never
 *  drift apart.
 *
 *  The boundaries are written `\\b` because this is a template literal, where
 *  a bare `\b` is the backspace character and not a word boundary. That exact
 *  slip has now produced two dead regexes in this codebase; it is spelled out
 *  here so it does not produce a third. */
const WITHHELD_RE = new RegExp(
  `\\b(?:${Object.keys(NOT_PUBLIC_FACING).join("|")})\\b`,
);

/**
 * Drop sentences that reference a withheld record.
 *
 * Filtering the records themselves is not quite enough. Other records' notes
 * cross-reference them, and those cross-references reproduce the withheld
 * record's figure and name its source — "Conflicts with OIA 2025 report chart
 * value 48,221 (thousands) for 2024 road running (MKT-000077)". That is the
 * withheld record's content arriving through the back door, and one of the
 * four is withheld precisely because its only source is a
 * restricted-distribution report.
 *
 * So the rule is per sentence, not per word: a sentence that points at a
 * withheld record is not shown, and the rest of the note is. Removing only
 * the id would leave the figure; removing the whole note would delete a
 * limitation the visible record legitimately states.
 *
 * This is deliberately conservative. If the owner decides a cross-reference
 * is the citing record's own content rather than the withheld one's, this is
 * one function to relax.
 */
export function redactWithheldSentences(text: string): string {
  if (!text || !WITHHELD_RE.test(text)) return text;
  return text
    /* Split on sentence ends, keeping the terminator with its sentence. */
    .split(/(?<=[.;])\s+/)
    .filter((sentence) => !WITHHELD_RE.test(sentence))
    .join(" ")
    .replace(/\s{2,}/g, " ")
    .trim();
}
