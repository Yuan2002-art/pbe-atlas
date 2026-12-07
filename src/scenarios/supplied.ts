import type { Slot } from "@/scenarios/case-types";

/* ===========================================================================
   Owner-supplied pictures — the one file to edit.

   WHAT THIS IS FOR

   Every picture slot on the site is already built: the frame, the aspect
   ratio, the caption line and the label that says what kind of image it
   is. What is missing is the files. Until now the only way to supply one
   was to find the right case module among a dozen and edit a `Slot`
   literal inside it, which is a TypeScript edit in a file full of
   approved handoff text — the worst possible place to ask anybody to put
   a filename.

   So this is the one file. Drop the picture in `public/images/supplied/`,
   add one line here, reload. Nothing else changes, and nothing in a case
   module is touched.

       `npm run slots`

   prints every slot the site has, which are filled, which are waiting,
   and what each one is specified to show. That list is derived from the
   pages themselves, so it cannot drift from them; this file deliberately
   holds no copy of it.

   WHAT A LINE MUST CARRY, AND WHY IT IS NOT OPTIONAL

   `src`   the file, as the browser asks for it: `/images/supplied/<name>`.
   `alt`   what the picture shows, for a reader who cannot see it.
   `kind`  conceptual or documentary. The caption is ASSEMBLED from this,
           so a conceptual image cannot go up unlabelled by somebody
           forgetting to label it — and an unlabelled conceptual image of
           a brand space is the single most misleading thing this site
           could publish.
   `credit` + `sourceUrl`  required on a documentary photograph. An
           uncredited photograph is the same problem as an unsourced
           claim.

   `npm run validate` refuses a line that is missing any of those, and
   refuses one whose file is not actually in `public/`. A typo in a
   filename would otherwise be a broken image on a presentation page.

   TWO THINGS NOT TO DO HERE

   A fictional persona takes a conceptual portrait, never a photograph of
   a real person. The five Model 01 clients do not exist, and a real
   face under an invented name and job title is a claim about that
   person.

   And a conceptual image of a proposal is not a photograph of one. None
   of these spaces has been built. Where a picture could be read as
   documentation of a real activation, it is `conceptual` and the caption
   says so.
   =========================================================================== */

/** Slot id → the supplied picture. Add a line; delete a line to go back
 *  to the reserved frame. The ids are the ones `npm run slots` prints. */
export const SUPPLIED: Record<string, Slot> = {
  /* Example of the shape, kept commented so the first real entry has
     something to copy. Delete it once two or three are in.

  "s01-2-hero": {
    src: "/images/supplied/s01-2-hero.jpg",
    alt: "A long low case, open, with garments laid out across its lid.",
    kind: "conceptual",
  },

  "m01-portrait-s01-2": {
    src: "/images/supplied/m01-portrait-s01-2.jpg",
    alt: "An abstract portrait mark standing in for a fictional client.",
    kind: "conceptual",
  },

  */
};

/** The picture for a slot, if one has been supplied, and the reserved
 *  frame otherwise. Every renderer goes through this, so there is exactly
 *  one answer to "where does a picture come from". */
export function supplied(id: string, reserved: Slot): Slot {
  return SUPPLIED[id] ?? reserved;
}

/** The folder the files live in. Named once so the check, the README and
 *  the prose cannot disagree about it. */
export const SUPPLIED_DIR = "/images/supplied/";
