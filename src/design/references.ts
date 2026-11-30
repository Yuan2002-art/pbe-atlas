import { getCase } from "@/lib/queries";

/* ===========================================================================
   Visual references.

   WHAT THIS IS FOR

   A recommendation page that is only words and line drawings asks a reader
   to picture the thing. A visual reference says: here is something that
   exists, this is what it has to do with the proposal, and here is where it
   came from. It is the cheapest way to make a strategy tangible, and the
   easiest thing on the site to get wrong.

   THREE CLASSES, NEVER MERGED

     documentary   a photograph of something that was actually built, from
                   a researched Atlas record
     inspiration   a design reference. Not evidence, not a precedent, not a
                   claim that anybody built it for this reason
     conceptual    TLR's own drawing of what is proposed

   The classes are drawn differently and labelled on every card, because
   the failure mode here is specific and severe: a photograph of somebody
   else's built space, placed under a TLR recommendation, reads as a
   photograph of the TLR recommendation. Every documentary card therefore
   names the case it came from and links to it, and the section says in its
   own opening that none of these pictures shows a TLR proposal.

   NOTHING IS WRITTEN TWICE

   A reference points at an Atlas record and an index into its images. The
   caption, the credit and the source url come from the Atlas at render
   time — so a picture that is recredited in the data is recredited here,
   and this file cannot drift from it. The usage status is derived from the
   credit rather than typed per reference, for the same reason.

   A VISUAL REFERENCE IS NOT RESEARCH EVIDENCE unless it is a documentary
   card, and a documentary card is evidence only of what the case it links
   to already states. Nothing here changes a recommendation, and nothing
   here is an input to the Decision Tool.
   =========================================================================== */

export type RefKind = "documentary" | "inspiration" | "conceptual";

export const REF_KIND_LABEL: Record<RefKind, string> = {
  documentary: "Documentary evidence",
  inspiration: "Design inspiration",
  conceptual: "Conceptual — TLR's own",
};

export const REF_KIND_MEANING: Record<RefKind, string> = {
  documentary:
    "A photograph of something that was built, from a researched Atlas record. Evidence of what that record states, and of nothing else.",
  inspiration:
    "A design reference. Not evidence, not a precedent, and not a claim that anyone built it for this reason.",
  conceptual: "TLR's own drawing of what is proposed here.",
};

export interface VisualReference {
  id: string;
  /** The category — short, descriptive, from the approved strategy. */
  title: string;
  /** One sentence: why this bears on the recommendation. */
  relevance: string;
  kind: RefKind;
  /** Which Atlas record the picture comes from, and which of its images. */
  atlas: { caseSlug: string; image: number };
}

export interface ResolvedReference extends VisualReference {
  src: string;
  /** The Atlas's own caption for the picture — what it actually shows. */
  caption: string;
  credit: string;
  sourceUrl: string;
  caseTitle: string;
  caseHref: string;
  /** Derived from the credit, never typed per reference. */
  usage: string;
  /** Whether the picture may be reproduced here. Derived the same way. */
  cleared: boolean;
}

const COMMONS_USAGE =
  "Creative Commons via Wikimedia Commons. Reusable with attribution under the licence named in the credit.";

const RESEARCH_USAGE =
  "Brand-, organiser- or agency-published material, held as a research reference. No licence is granted and it is not cleared for republication.";

/** What may be done with a picture, read off the credit the Atlas records.
 *  One rule, so a reference cannot claim a licence the record does not. */
export function usageFor(credit: string): string {
  return clearedForDisplay(credit) ? COMMONS_USAGE : RESEARCH_USAGE;
}

/** Whether the picture itself may be shown on a client-facing page.
 *
 *  THE RULE THE OWNER SET, 30 NOVEMBER 2026: do not publicly display
 *  images without appropriate usage rights. Brand-, organiser- and
 *  agency-published pictures are held here as research references and
 *  carry no licence, so the reference is kept and the picture is not
 *  reproduced — the card says what it shows, who published it, and links
 *  to the Atlas record where it sits in its research context.
 *
 *  Read off the credit for the same reason `usageFor` is: a per-reference
 *  flag is a place for a picture to claim a clearance its record does not
 *  have. */
export function clearedForDisplay(credit: string): boolean {
  return /creative commons|\bCC[ -]|wikimedia/i.test(credit);
}

/** Resolve a reference against the Atlas. Returns null where the record or
 *  the image is not there — a missing picture is a state the page renders,
 *  never a crash and never a substitute picture. */
export function resolveReference(ref: VisualReference): ResolvedReference | null {
  const c = getCase(ref.atlas.caseSlug);
  if (!c) return null;
  const img = c.images?.[ref.atlas.image];
  if (!img) return null;
  return {
    ...ref,
    src: img.src,
    caption: img.caption,
    credit: img.credit,
    sourceUrl: img.sourceUrl,
    caseTitle: c.title,
    caseHref: `/cases/${c.slug}`,
    usage: usageFor(img.credit),
    cleared: clearedForDisplay(img.credit),
  };
}

export function resolveReferences(refs: VisualReference[]): ResolvedReference[] {
  return refs.map(resolveReference).filter((r): r is ResolvedReference => r !== null);
}

/* ---------------------------------------------------------------------------
   The standing caveat. Printed at the head of every references section,
   because the one misreading this component invites is the one that would
   do the most damage.
   ------------------------------------------------------------------------ */

export const REFERENCES_NOTE =
  "None of these photographs shows a TLR proposal. Each is an existing space or object, named and linked to the record it came from, included because of one thing it does that bears on the recommendation.";
