import type { Material } from "@/design/materials";
import type { Form } from "@/design/scene";

/* ===========================================================================
   The brand material languages.

   WHY A SECOND LAYER AND NOT A SECOND PALETTE

   `materials.ts` specifies the practice: demountable installations inside
   venues TLR does not own, and a palette picked by that constraint rather
   than by a mood. It is right and it is not enough. Run across four
   brands it produced four rooms made of the same six things, and a brand
   whose whole argument is that its product is different ends up in a room
   that is not.

   So the practice's palette stays as the floor — it is what makes the
   proposals one body of work — and each brand gets a language on top of
   it. A language does two things:

     · ADDS MATERIALS the practice's palette does not carry.
     · OVERRIDES FORMS. The form is what an element already is; overriding
       it changes every element of that kind in the room, which is what a
       material language is, and leaves the rest of the palette doing its
       job.

   HOW FAR A LANGUAGE MAY GO IS A DESIGN DECISION, NOT A CHECK. The first
   version of this file allowed exactly one addition and two overrides and
   had `npm run validate` fail past either. The owner's ruling (December
   2026) is that those numbers were an implementation constraint written
   as though it were an approved creative restriction, and that
   differentiation may go further where it genuinely serves the brand's
   identity and the experience concept.

   So the numbers are now DESCRIBED rather than imposed: `validate` prints
   what each language adds and changes, and fails only on the things that
   are actually wrong — a material id that does not resolve, a language
   redefining a palette material the other cases share, a case claimed
   twice, a case that does not exist. The sentence the page prints is
   computed from the language itself (`languageBasis`), so a fifth
   override cannot leave a page claiming there are two. Rule 10's
   corollary: a standing claim about the data comes from the data.

   The restraint the numbers were protecting is still the right instinct —
   the practice's palette has to be visible under every one of these or
   they stop being one body of work. It is now held by judgement and by a
   printed count, which is where a design decision belongs.

   WHERE THE ARGUMENT COMES FROM

   Each one is argued from the approved spatial principle of the cases it
   covers — quoted in `argument` — never from a fact about the brand that
   this project has not researched. A material language is a design
   response to an approved strategy. It is TLR's authorship, stamped as
   that, and it states nothing about what any brand has actually built.

   PRECEDENCE: ghost first (the venue is never ours to specify), then the
   brand's override for that form, then the practice's own exceptions,
   then the palette. The brand wins over the practice's exceptions
   because it is the more specific statement — a HOKA display that is
   handled all day is still a cut section, because the section is the
   entire concept.
   =========================================================================== */

export interface FormOverride {
  form: Form;
  /** A material id, from the palette or this language's own addition. */
  material: string;
  why: string;
}

export interface BrandLanguage {
  id: string;
  /** How the brand is named on the page. */
  brand: string;
  /** The cases it covers. */
  cases: string[];
  /** The material idea, in a phrase. */
  headline: string;
  /** Why it follows from the approved principle, which it quotes. */
  argument: string;
  /** What this language adds to the practice's palette. Usually one —
   *  the thing that makes the room this brand's. */
  additions: Material[];
  /** Which forms it remakes. */
  overrides: FormOverride[];
  light: { temperature: string; character: string; why: string };
  furniture: { posture: string; why: string };
  /** What the room feels like to walk into. The one sentence here that is
   *  atmosphere rather than specification, and it is kept to one. */
  atmosphere: string;
}

export const BRAND_LANGUAGES: BrandLanguage[] = [
  /* ---------------------------------------------------------------------
     NIKE × FORMULA 1 — all five S01 commissions.

     The five are not alike: one is a repeatable frame with a local edge,
     one is race-week retail, one an open fan commons, one a season room
     "packed away between rounds", one a circuit of four neighbourhood
     nodes. What they share is the condition the sport itself imposes —
     the thing arrives, works for a weekend or a round, and leaves. That
     is the language.
     ------------------------------------------------------------------ */
  {
    id: "nike",
    brand: "Nike × Formula 1",
    cases: ["s01-1", "s01-2", "s01-3", "s01-4", "s01-5"],
    headline: "Everything arrives in a case, and the case is the furniture.",
    argument:
      "Four of the five approved principles describe something that comes and goes: a core that repeats in every city with a different edge around it, a season room that is “packed away between rounds”, a circuit of four neighbourhood nodes, a race week. Nothing here is built in. So the crate is not packaging that gets hidden on the first morning — it opens out and becomes the thing. Strapped ply with aluminium edge protection, stencilled identification on every piece, and no fixing into anything the host owns.",
    additions: [
      {
        id: "case",
        name: "Strapped ply flight case",
        is: "Birch ply box on aluminium edge extrusion, webbing straps, stencilled identification.",
        finish: "Ply oiled, extrusion clear anodised, strap webbing and hardware left raw.",
        why:
          "A piece that must travel, be found in a loading bay and be rebuilt by people who did not build it the first time. The identification is stencilled because a label falls off and a stencil does not, and the strap is visible because the strap is what makes it credible that this leaves on Monday.",
        hatch: "strap",
      },
    ],
    overrides: [
      {
        form: "block",
        material: "case",
        why:
          "Every table, plinth and bench in the five commissions is a case that packs. It is the one decision that makes all five read as one partnership without any of them being the same room.",
      },
      {
        form: "cluster",
        material: "case",
        why:
          "The seating and the session kits are the cases, stacked. One of the five commissions has no fixed furniture at all — four neighbourhood nodes borrowing four existing rooms — so without this the language would specify a kind of element that proposal does not contain.",
      },
    ],
    light: {
      temperature: "Neutral, 4000K, matched to whatever the host already has.",
      character:
        "Clip-on fittings on the case edges, cables visible, nothing recessed and nothing rigged to the host's ceiling.",
      why:
        "Light that is obviously clipped on is light that can be unclipped. It also means none of the five needs a lighting contractor in a venue the client may have for three days.",
    },
    furniture: {
      posture: "Everything has a handle and a stacking position.",
      why:
        "One of the five packs its modules away between rounds; another runs in four different neighbourhoods in the same week. Furniture that cannot be carried by two people is furniture that fails both.",
    },
    atmosphere:
      "A paddock rather than a showroom: assembled this morning, working now, gone on Monday — and visibly so.",
  },

  /* ---------------------------------------------------------------------
     NIKE ACG — S02-1, "Built to Drain."

     The approved principle is thresholds of condition, with wet and dry
     kept apart and the containment drawn rather than assumed. A room
     about water cannot be made of things that hold it.
     ------------------------------------------------------------------ */
  {
    id: "nike-acg",
    brand: "Nike ACG",
    cases: ["s02-1"],
    headline: "Nothing in the room holds water.",
    argument:
      "The approved principle is “thresholds of condition: street, wet, rough, dry gathering … wet and dry kept apart”, and the record is explicit that the containment is drawn rather than assumed. So the language is drainage, stated in the material: everything stands clear of the floor on feet, every horizontal surface is perforated and falls to a tray, and nothing is upholstered, carpeted or closed underneath. A visitor can arrive wet, and the room does not mind.",
    additions: [
      {
        id: "tray",
        name: "Perforated aluminium tray floor",
        is: "Raised perforated sheet on feet, over a shallow collection tray.",
        finish: "Mill aluminium, unsealed. Water goes straight through it.",
        why:
          "The wet zone has to be a surface a person stands on while something drains away underneath, and it has to be visibly that — the proposal's claim is about drainage, and a claim about drainage made on a flat mat is a claim nobody believes.",
        hatch: "perf",
      },
    ],
    overrides: [
      {
        form: "plate",
        material: "tray",
        why:
          "Every zone in this proposal is a condition rather than a room, and the floor is how you know which one you are standing in. A rubber mat marks a zone; a tray that drains makes the threshold real.",
      },
      {
        form: "cluster",
        material: "mesh",
        why:
          "The movable pieces are open baskets rather than cast blocks. A sample that cannot dry is a sample that is wet for the rest of the week.",
      },
    ],
    light: {
      temperature: "Cool, 5000K, and deliberately higher than the venue's own.",
      character:
        "High and even, with no pools and no warm spots. The light of a covered yard rather than a shop.",
      why:
        "The thing being shown is how a garment behaves under water, which needs to be seen from several angles at once. A directional key light would put a reflection on exactly the wet surface a visitor is trying to read.",
    },
    furniture: {
      posture: "Raised on feet, open underneath, wipeable on every face.",
      why:
        "Wet and dry are kept apart by the approved principle, and the one place that separation fails in practice is a closed plinth standing in a puddle.",
    },
    atmosphere:
      "A covered yard with the weather just outside it: hard, bright, slightly cold, and unbothered by anybody arriving soaked.",
  },

  /* ---------------------------------------------------------------------
     HOKA — S02-3, the Cutaway Lab.

     The approved principle is a route through a section, made of
     furniture. The section is not a display technique here: it is the
     entire argument, and it is what the material has to be.
     ------------------------------------------------------------------ */
  {
    id: "hoka",
    brand: "HOKA",
    cases: ["s02-3"],
    headline: "Everything is shown in section, including the furniture.",
    argument:
      "The approved principle is “a route through a section, made of furniture”, and the concept opens a race shoe to show what it is made of. A room that argues for the cut face and is itself made of closed, finished boxes is arguing against itself. So every piece is cut and left cut: cores exposed, laminations unmasked, edges unlaminated, and the inside of the object lit so the section is the brightest thing in it.",
    additions: [
      {
        id: "section",
        name: "Cut section block, lit inside",
        is: "A block opened on one face, its core left exposed and its interior lit.",
        finish: "The cut face is the finish. Nothing is capped, edged or filled.",
        why:
          "The shoe is the subject and the shoe is being opened. The furniture doing the showing has to be made the same way or the room contradicts its own concept — which is the one thing a conceptual proposal cannot afford to do.",
        hatch: "cut",
      },
    ],
    overrides: [
      {
        form: "block",
        material: "section",
        why:
          "Every display along the route is a cut object, including the ones a visitor handles all day. This is where the brand language beats the practice's own rule about handled surfaces: the section is the concept, and a capped edge would be the proposal quietly disagreeing with itself.",
      },
    ],
    light: {
      temperature: "Warm inside the objects, 3000K; the room itself left dim.",
      character:
        "Light comes out of the sections rather than down onto them. No spotlight points at anything.",
      why:
        "A spotlight announces that something is important. An object that glows from the inside is simply where the eye goes — and it is the only way to light a cut face so that the layers read as layers rather than as a printed graphic.",
    },
    furniture: {
      posture: "Low and continuous, at hand height, following one curve.",
      why:
        "The approved principle puts the displays “at hand height along one gentle curve” and the record states the tallest piece is shorter than the people beside it. The furniture is the route; there is nothing else in the room.",
    },
    atmosphere:
      "A laboratory bench after hours: a dim room, a line of lit sections, and nothing else asking for attention.",
  },

  /* ---------------------------------------------------------------------
     ARC'TERYX — S02-2 and the three M03 commissions.

     Three of the four approved principles are about inspection: an index
     of decisions, a working bench at the centre of the room, a published
     method you check your own kit against. The language is the workshop.
     ------------------------------------------------------------------ */
  {
    id: "arcteryx",
    brand: "Arc'teryx",
    cases: ["s02-2", "m03-c1", "m03-c2", "m03-c3"],
    headline: "Serviceable, and allowed to show its wear.",
    argument:
      "The approved principles read as a set: “an index of decisions … a calm, ordered corner”, “the working bench is the centre of the room and gathering forms around the work”, a route kept clear of panels and furniture. All four are about looking closely at something and deciding. So every fixing is visible and reachable, every working face is replaceable on its own, and a scarred top is not a fault to be refinished — it is the evidence that the bench is used, which is the whole argument the brand's repair programme makes about a jacket.",
    additions: [
      {
        id: "worktop",
        name: "Replaceable hardwood work-top",
        is: "A solid top bolted down through visible fixings, over a bolted frame.",
        finish: "Oiled, unsealed, and expected to mark. Replaced rather than refinished.",
        why:
          "A bench that is the centre of the room gets cut, scraped and dripped on, and a lacquered one looks wrong within a week. Bolting the top down means the one surface that wears is the one piece anybody can change, which is the same argument the brand makes about a replaceable component on a garment.",
        hatch: "worn",
      },
    ],
    overrides: [
      {
        form: "block",
        material: "worktop",
        why:
          "The bench, the inspection table, the care station and the conversation table are all working surfaces rather than displays. Making them one serviceable thing is what turns four pieces of furniture into one room.",
      },
      {
        form: "panel",
        material: "frame",
        why:
          "The reading wall and the question rail are indexes, not graphics. An index is a rail with cards hung on it and changed as the method changes; printed fabric would date on the first revision.",
      },
    ],
    light: {
      temperature: "Cool-neutral, 4500K, high colour rendering.",
      character:
        "Even and high, with one adjustable task light over the bench and no decorative sources at all.",
      why:
        "Everything in these four proposals is examined: a seam, a sole, a worn face, your own harness. Inspection light is unflattering on purpose, and the approved programme already carries a task light as an element rather than as a fitting.",
    },
    furniture: {
      posture: "Bench height, one working surface at the centre, seating brought to it.",
      why:
        "Care & Conditions states it outright — the working bench is the centre of the room and gathering forms around the work. Seating is pulled up to the bench rather than arranged facing a display.",
    },
    atmosphere:
      "A workshop you have been allowed into: bright, plain, slightly worn, and visibly somebody's place of work rather than a set.",
  },
];

export function languageFor(caseId: string): BrandLanguage | null {
  return BRAND_LANGUAGES.find((l) => l.cases.includes(caseId)) ?? null;
}

export function languageById(id: string): BrandLanguage | null {
  return BRAND_LANGUAGES.find((l) => l.id === id) ?? null;
}

const COUNT = ["no", "one", "two", "three", "four", "five", "six", "seven"];

function count(n: number, one: string, many: string): string {
  return `${COUNT[n] ?? n} ${n === 1 ? one : many}`;
}

/** What this language does, in a sentence, counted from the language.
 *
 *  Written down, this sentence said "one material" and "at most two kinds
 *  of element" — true when it was written and a false claim the moment a
 *  language gained a third override. Counted, it cannot go stale, and the
 *  restraint it reports is a real figure a reader can check against the
 *  specification underneath it. */
export function languageBasis(lang: BrandLanguage): string {
  return (
    "A design response by TLR to this case's approved spatial principle, which it quotes. It adds " +
    count(lang.additions.length, "material", "materials") +
    " to the practice's palette and changes what " +
    count(lang.overrides.length, "kind of element is", "kinds of element are") +
    " made of; everything else in the specification below is the practice's, unchanged. It states nothing about what this brand has actually built, and it is not part of any approved handoff."
  );
}
