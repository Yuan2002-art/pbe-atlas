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
  /* ---- The three model heroes -------------------------------------------
     One file per model, and `modelPlate` reads these before anything else,
     so each picture appears on the Strategy & Design register, on the
     model's own page and on the Decision Tool's sample card from this one
     line. All four were resized once with the `sharp` already in
     node_modules and written as webp; the originals were a 4.7 MB PNG and
     three webp/PNG files up to 1960px wide. */

  "model-01-hero": {
    src: "/images/supplied/m01-hero.webp",
    alt:
      "Nike and Formula 1's partnership announcement image: an all-white Formula 1 car in profile on black, stamped SAMPLE · PROPERTY OF NIKE · NOT FOR RESALE in the manner of a Nike sample shoe, with the Swoosh and the F1 mark locked up above it.",
    /* DOCUMENTARY, AND THE CAR IS NOT. The distinction matters enough to
       write down: this is a real, dated, first-party publication by the
       two parties, which is the fact the Atlas records. What it depicts
       is a render in a sample-shoe livery, not a car that has raced in
       it, and the credit says so rather than leaving a reader to assume
       a photograph. The project's picture rule covers exactly this case:
       brand-published visuals are used where the brand generated them,
       and the caption carries the distinction. */
    kind: "documentary",
    credit:
      "Nike × Formula 1 announcement artwork, 19 November 2026 — the brands' own render.",
    sourceUrl:
      "https://about.nike.com/newsroom/releases/nike-and-formula-1-join-forces-in-long-term-global-partnership",
  },

  "model-02-hero": {
    src: "/images/supplied/m02-hero.webp",
    alt:
      "A runner reaching the UTMB Mont-Blanc finish arch in Chamonix at the head of the valley, crowds either side, with the Mont Blanc massif and the Bossons glacier behind.",
    /* THE YEAR IS READ OFF THE ARCH, not inferred: the banner says 2025
       on both sides. Model 02 is about the 2027 race week, so this is an
       earlier running of the same race and the caption leads with that
       — the standing compromise the picture rule writes down for every
       event hero on this site. */
    kind: "documentary",
    credit:
      "UTMB Mont-Blanc 2025, Chamonix — an earlier edition. Publisher not established.",
    sourceUrl: "https://montblanc.utmb.world/",
  },

  "model-03-hero": {
    src: "/images/supplied/m03-hero.webp",
    alt:
      "A climber in a red jacket spread across a steep granite slab on a wooded crag, rope running out below, with the Arc'teryx archaeopteryx mark and wordmark set on a black panel at the left.",
    kind: "documentary",
    credit: "Arc'teryx brand artwork — the brand's own climbing imagery, carrying its mark",
    sourceUrl: "https://arcteryx.com/",
  },

  /* ---- Model 02's reference products ------------------------------------
     The column that compares three brands at one race week. Each is a
     picture of the product the proposal is built around, not of the
     proposal. */

  "m02-product-s02-1": {
    src: "/images/supplied/m02-product-s02-1.webp",
    alt:
      "A pair of orange Nike ACG trail shoes on a display plinth, one upright and one tipped to show a studded black outsole, the upper printed “All Conditions Gear” and the ACG mark on the plinth behind.",
    kind: "documentary",
    credit: "Nike ACG trail shoe on a trade display. Publisher not established.",
    sourceUrl: "https://www.nike.com/acg",
  },

  /* ---- The eleven scenario heroes ---------------------------------------
     Supplied by the owner on 9 December 2026, generated outside this
     repository from the production pack `npm run hero-pack` writes. Every
     one is AI-assisted conceptual imagery: none of these spaces exists,
     none of these pictures is a photograph, and the caption under each
     says so. Installed at the sizes supplied — 1774×887 and 1672×941,
     both inside the 2000px limit, so nothing was resized.

     NINE ARE VISUALISATIONS OF THE PROPOSAL. TWO ARE NOT, and that is the
     one distinction this block exists to keep. Wall to Rock and Field
     Notes came as thematic editorial pictures — a climber on a crag, a
     walker writing in a notebook — rather than as drawings of the
     installations those cases propose. They carry `provisional: true`,
     which changes the printed caption to say they are temporary covers
     and not the proposed installation. Replacing either with a real
     visualisation means deleting that one word. */

  /* -- Model 01 · Nike × Formula 1 -------------------------------------- */

  "s01-1-hero": {
    src: "/images/supplied/s01-1-hero.jpg",
    alt:
      "Clear-walled modular display cages in a concrete hall, a racing suit and helmet lit in one of them, garment rails and a glass-topped table in the others, visitors walking between them. A Swoosh and an F1 mark are rendered on the structure above.",
    kind: "conceptual",
  },

  "s01-2-hero": {
    src: "/images/supplied/s01-2-hero.jpg",
    alt:
      "Two visitors and a host handling garments and material samples on a ply flight-case table in a store, printed fabric panels hung either side, shelved retail behind.",
    kind: "conceptual",
  },

  "s01-3-hero": {
    src: "/images/supplied/s01-3-hero.jpg",
    alt:
      "A tall room with a circular overhead screen showing a racing car, people sitting on low concrete benches with red cushions, a display wall of shoes and a racing suit to one side, a pinned wall of photographs to the other.",
    kind: "conceptual",
  },

  "s01-4-hero": {
    src: "/images/supplied/s01-4-hero.jpg",
    alt:
      "Five people seated on ply flight-case stools around a flight-case table strewn with samples, a garment rail and a helmet behind them, a pinned board of photographs along the right-hand wall.",
    kind: "conceptual",
  },

  "s01-5-hero": {
    src: "/images/supplied/s01-5-hero.jpg",
    alt:
      "An outdoor evening setting under tensioned shades with a city skyline behind: a red-walled pavilion with garment rails and a helmet on a plinth, a curved overhead screen showing a racing car, and a tall panel reading HOME STRAIGHT AUSTIN with a Swoosh and an F1 mark.",
    kind: "conceptual",
  },

  /* -- Model 02 · UTMB Mont-Blanc ----------------------------------------- */

  "s02-1-hero": {
    src: "/images/supplied/s02-1-hero.jpg",
    alt:
      "Two people at a stainless drainage bench in a concrete room, one pouring water from a jug through an orange trail shoe the other is holding. Wet-rock photographs hang on frames behind, outsoles are laid out on a low bench, and a window shows a snowy mountain face.",
    kind: "conceptual",
  },

  "s02-2-hero": {
    src: "/images/supplied/s02-2-hero.jpg",
    alt:
      "A corner of a store: a wall-mounted reading wall of mountain photographs with midsole sections on shelves and material swatches below it, a tray of muddy outsoles on a timber worktop in front, and two people at a table with a shoe between them.",
    kind: "conceptual",
  },

  "s02-3-hero": {
    src: "/images/supplied/s02-3-hero.jpg",
    alt:
      "A long curved metal counter lit from within, shoe parts and whole shoes under glass vitrines along it, three visitors examining one at the near end, low planted rocks to the right.",
    kind: "conceptual",
  },

  /* -- Model 03 · Arc’teryx --------------------------------------------- */

  "m03-c1-hero": {
    src: "/images/supplied/m03-c1-hero.jpg",
    alt:
      "A climber in a grey shell bridged between a smooth concrete wall and a rock outcrop, a city skyline and snowy mountains behind.",
    kind: "conceptual",
    /* NOT A PICTURE OF THE PROPOSAL. Wall to Rock proposes an indoor
       educational installation; this is a thematic editorial picture of
       the idea behind it. Temporary, and captioned as temporary. */
    provisional: true,
  },

  "m03-c2-hero": {
    src: "/images/supplied/m03-c2-hero.jpg",
    alt:
      "A repair bench in a daylit room: someone sewing a shell garment at a machine while two visitors lean in to watch, tools on a pegboard wall, crates stacked under the benches, a snowy mountain beyond the glazing.",
    kind: "conceptual",
  },

  "m03-c3-hero": {
    src: "/images/supplied/m03-c3-hero.jpg",
    alt:
      "A walker in a green shell sitting on a mossy rock writing in a notebook, a camera and a folded map beside her, a glacial lake and cloud-covered peaks behind.",
    kind: "conceptual",
    /* NOT A PICTURE OF THE PROPOSAL — see m03-c1-hero. Field Notes
       proposes a shared archive installation; this is the subject, not
       the space. */
    provisional: true,
  },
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
