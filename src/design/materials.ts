import type { BrandLanguage } from "@/design/brand-language";
import { poseAt, poseByIndex, type Pose } from "@/design/people";
import { baseOf, formOf, heightOf, toneOf, type Element, type Form, type Scene } from "@/design/scene";

/* ===========================================================================
   Materiality, light and furniture — the specification layer.

   WHY THIS IS A SYSTEM AND NOT ELEVEN SPECIFICATIONS

   The owner asked for the spatial designs to be developed with
   materiality, furniture and lighting. The tempting way to do that is to
   write a material onto every element of every scene: eleven cases, a
   hundred and ten entries, each one a separate invention nobody can check
   and no two of which would agree. The first time a case was edited the
   specification would drift away from the drawing, which is the failure
   this project keeps writing down.

   So the practice specifies once. TLR builds demountable installations
   inside venues it does not own, and that constraint — not a mood — is
   what picks the materials. A material is bound to what a thing has to
   do, and a case gets the materials its own elements call for. Nothing is
   authored per case, so nothing can disagree with a drawing.

   WHAT THIS LAYER IS

   A design proposal by TLR. Not research, not an approved handoff, and
   not a product specification: no supplier, no finish code, no
   performance figure, no price. It says what kind of thing each part is
   made of and why that follows from what the part does. A client reads it
   as an intention; a fabricator would read it as the start of a
   conversation, which is what it is.
   =========================================================================== */

export interface Material {
  id: string;
  /** What a client calls it. */
  name: string;
  /** What it actually is, in one line. */
  is: string;
  /** The finish, where the finish is the point. */
  finish: string;
  /** Why this and not something else — argued from what the part does,
   *  never from how it looks. */
  why: string;
  /** How the swatch is drawn: the mark, not a photograph. A photograph of
   *  a material is a promise about a sample nobody has held. */
  hatch: Hatch;
}

/* The four at the end belong to brand languages rather than to the
   practice’s own palette — see `brand-language.ts`. They live in the same
   union because a swatch is drawn by one component, and a second drawing
   function for “brand materials” is how two swatches on one page end up
   not matching. */
export type Hatch =
  | "grain"
  | "mesh"
  | "mill"
  | "grit"
  | "cast"
  | "none"
  | "strap"
  | "perf"
  | "cut"
  | "worn";


/* The palette is short on purpose. One metal, one timber, one textile,
   one resilient floor, one cast translucent — five, plus the absence of
   material where the venue's own surface stays visible. A sixth would be
   a sixth thing to source in every city the installation travels to. */
export const MATERIALS: Material[] = [
  {
    id: "frame",
    name: "Anodised aluminium frame",
    is: "Extruded section, bolted at every joint, nothing welded.",
    finish: "Clear anodised, mill texture left legible.",
    why:
      "The fixed part of an installation that travels has to come apart and go back together in the next venue without a workshop. Bolted means the joint is the detail, and a bolted joint can be undone by whoever has to undo it at two in the morning.",
    hatch: "mill",
  },
  {
    id: "ply",
    name: "Birch-faced plywood, edge exposed",
    is: "Sheet material cut and edge-finished, laminations showing.",
    finish: "Hardwax oil, matt. Nothing sprayed, nothing wrapped.",
    why:
      "Everything a visitor leans on, sits at or puts a shoe down on. The exposed edge says how the piece is made, which is the right thing for a brand arguing that its product is understandable; and a damaged panel is replaced locally rather than shipped.",
    hatch: "grain",
  },
  {
    id: "steel",
    name: "Powder-coated steel sheet",
    is: "Folded sheet, used where a surface is handled all day.",
    finish: "Fine-texture powder coat, low sheen.",
    why:
      "Display tops and the surfaces products are lifted off. The folded edge takes a knock that a timber arris would not survive a week of, and a low sheen keeps the venue's own lighting off the product.",
    hatch: "grit",
  },
  {
    id: "mesh",
    name: "Tensioned technical textile",
    is: "Open-weave fabric in a tension frame, printed where it carries text.",
    finish: "Woven, not laminated. Light passes through it.",
    why:
      "Every standing panel. A graphic panel inside somebody else's room must not behave like a wall — you have to be able to see the rest of the proposal through it, which is exactly how the eye-level drawing draws it. It also packs flat, which a rigid panel does not.",
    hatch: "mesh",
  },
  {
    id: "mat",
    name: "Recycled rubber mat",
    is: "Resilient sheet laid loose over the venue's own floor.",
    finish: "Matt, dark, slightly tacky underfoot.",
    why:
      "Zones a visitor is meant to notice with their feet rather than read on a sign. It marks a threshold without building one, it protects the floor underneath, and it rolls up.",
    hatch: "grit",
  },
  {
    id: "resin",
    name: "Cast translucent resin",
    is: "Small blocks holding a sample or a component.",
    finish: "Cast, edges polished on the handled faces only.",
    why:
      "The pieces a visitor picks up. A cast block is the one way to hand somebody a cross-section of a product without handing them something that breaks, and it is the only element here that light goes through rather than onto.",
    hatch: "cast",
  },
  {
    id: "venue",
    name: "The venue's own surface",
    is: "Whatever is already there — floor, wall, ceiling, shopfront.",
    finish: "Untouched.",
    why:
      "Named as a material because leaving it alone is a decision, and because a proposal that quietly resurfaces somebody else's room has stopped being an installation. It is drawn ghost in every view for the same reason.",
    hatch: "none",
  },
];

export function materialById(id: string): Material {
  const m = MATERIALS.find((x) => x.id === id);
  if (!m) throw new Error(`materials.ts: no material "${id}"`);
  return m;
}

/* ---- What each part is made of -------------------------------------------
   Bound to the form, which is what the element already says it is. A
   block is something you lean on; a panel is something you read through;
   a plate is a zone underfoot. The scene says which, so the material
   follows without a case file naming one — and a case that changes a
   bench into a panel gets the panel's material, automatically, which is
   the whole reason this is derived. */

const BY_FORM: Record<Form, string> = {
  block: "ply",
  panel: "mesh",
  plate: "mat",
  cage: "frame",
  cluster: "resin",
  ribbon: "mat",
};

/* THREE EXCEPTIONS, EACH STATED, RATHER THAN A SECOND TABLE OF
   OVERRIDES. Each one is a case where the form alone is not enough to
   say what the thing is, and in each the missing information is the
   height — which the scene already carries. None of them is a per-case
   override, so none of them can drift away from a drawing.

   They were found by reading the schedules: a cluster of stools was
   coming out as cast resin, and a comparison rail as tensioned fabric.
   Both were the mapping being right about the form and wrong about the
   object. */
export function materialFor(e: Element, lang?: BrandLanguage | null): Material {
  if (toneOf(e) === "ghost") return materialById("venue");

  const form = formOf(e);
  const top = baseOf(e) + heightOf(e);

  /* THE BRAND LANGUAGE, IF THERE IS ONE, AND BEFORE THE EXCEPTIONS BELOW.
     It is the more specific statement: a HOKA display that is handled all
     day is still a cut section, because the section is the whole concept.
     A language may change at most two forms and add at most one material,
     so what follows still does the work everywhere it is silent. */
  if (lang) {
    const o = lang.overrides.find((x) => x.form === form);
    if (o) return resolve(o.material, lang);
  }

  /* The element the concept turns on is the one being handled all day,
     so its top is the sheet steel rather than the ply. */
  if (e.accent && form === "block") return materialById("steel");

  /* A cluster at seat height is stools, not sample blocks. Small cast
     pieces live on a surface; things you sit on do not. */
  if (form === "cluster" && top <= 0.82) return materialById("ply");

  /* A standing plane you look OVER is a rail; one you look AT is a
     screen. Eye height is where the one becomes the other, which is the
     same line the eye-level drawing is built around. */
  if (form === "panel" && top <= 1.62) return materialById("frame");

  return materialById(BY_FORM[form]);
}

/** The materials this proposal actually calls for, in palette order.
 *  Computed from the scene, so the board under a drawing can never list a
 *  material the drawing does not contain. */
export function materialsIn(scene: Scene, lang?: BrandLanguage | null): Material[] {
  const used = new Set(scene.elements.map((e) => materialFor(e, lang).id));
  if (scene.rooms.length > 0) used.add("venue");
  const palette = MATERIALS.filter((m) => used.has(m.id));
  /* The brand’s own material goes first when the proposal uses it: it is
     the thing that makes this room that brand’s, and burying it at
     position four of a palette listed in the practice’s order would be
     the page quietly disagreeing with the argument above it. */
  const added = (lang?.additions ?? []).filter((m) => used.has(m.id));
  return [...added, ...palette];
}

/** A material id, looked up in the brand’s addition first and then in the
 *  practice’s palette. Ordered that way so a language can only ever add to
 *  the palette, never quietly redefine a material the other ten cases use. */
function resolve(id: string, lang?: BrandLanguage | null): Material {
  const own = lang?.additions.find((m) => m.id === id);
  if (own) return own;
  return materialById(id);
}

/* ---- Height bands ---------------------------------------------------------
   A furniture schedule is mostly a statement about heights, and the
   heights are already in the scene. Naming the bands rather than printing
   the numbers is deliberate: the numbers are conceptual and printing them
   would make them look surveyed, which is the one thing every drawing on
   this site says they are not. */

export interface Band {
  id: string;
  label: string;
  /** Upper bound, in scene units. */
  max: number;
  /** What a body does at this height. */
  use: string;
}

export const BANDS: Band[] = [
  { id: "floor", label: "Underfoot", max: 0.08, use: "Walked on. Marks a zone without building a threshold." },
  { id: "seat", label: "Seat height", max: 0.52, use: "Sat on, or reached down to from standing." },
  { id: "table", label: "Table height", max: 0.82, use: "Worked at seated; reached across from standing." },
  { id: "counter", label: "Counter height", max: 1.3, use: "Handled standing, without stooping. Where products are picked up." },
  { id: "below-eye", label: "Below eye", max: 1.62, use: "Read standing, over the top of it. Does not divide the room." },
  { id: "above-eye", label: "Above eye", max: Infinity, use: "Seen across the room. Divides sightlines, so it is drawn through." },
];

export function bandFor(e: Element): Band {
  const top = baseOf(e) + heightOf(e);
  return BANDS.find((b) => top <= b.max) ?? BANDS[BANDS.length - 1];
}

/* ---- What the people in a drawing are doing -------------------------------
   The entourage is not decoration and it is not only scale: a figure
   sitting at a bench says the bench is for sitting at. So the pose is
   read off the nearest element — its height band and its form — rather
   than chosen per drawing. The drawing therefore cannot show somebody
   sitting at a counter it drew at standing height, which is the same
   discipline the schedule and the lighting already follow.

   "Nearest" is measured to the element's own footprint rather than to its
   centre, because a person standing at the end of a four-unit bench is at
   the bench. Past `REACH` from everything, nobody is attending to
   anything and the figure walks. */

const REACH = 1.4;

function distanceTo(e: Element, [x, y]: readonly [number, number]): number {
  const dx = Math.max(e.at[0] - x, 0, x - (e.at[0] + e.size[0]));
  const dy = Math.max(e.at[1] - y, 0, y - (e.at[1] + e.size[1]));
  return Math.hypot(dx, dy);
}

/** The pose for a person standing at this point in this scene. */
export function poseForPoint(
  scene: Scene,
  at: readonly [number, number],
  i = 0,
): Pose {
  let best: Element | null = null;
  let bestD = REACH;
  for (const e of scene.elements) {
    if (!e.name || toneOf(e) === "ghost") continue;
    const d = distanceTo(e, at);
    if (d < bestD) {
      bestD = d;
      best = e;
    }
  }
  if (!best) return poseByIndex(i);
  return poseAt(bandFor(best).id, formOf(best));
}

/** The furniture schedule for one scene: every named element, what it is,
 *  how tall, what it is made of and what somebody does there. Entirely
 *  derived — there is no second place any of it is written. */
export interface Piece {
  n: number;
  el: Element;
  form: Form;
  band: Band;
  material: Material;
  /** Footprint in scene units, as a conceptual proportion. */
  footprint: string;
}

export function scheduleFor(scene: Scene, lang?: BrandLanguage | null): Piece[] {
  let n = 0;
  const out: Piece[] = [];
  for (const el of scene.elements) {
    if (!el.name) continue;
    n += 1;
    out.push({
      n,
      el,
      form: formOf(el),
      band: bandFor(el),
      material: materialFor(el, lang),
      footprint: `${fmt(el.size[0])} × ${fmt(el.size[1])}`,
    });
  }
  return out;
}

function fmt(n: number): string {
  return n >= 10 ? n.toFixed(0) : n.toFixed(1);
}

/* ---- Light ----------------------------------------------------------------
   THREE CONDITIONS, AND THE FIRST ONE IS DOING NOTHING.

   A lighting design for an installation inside somebody else's room is
   mostly a decision about what not to touch. The venue has a lighting
   scheme, it is usually bright, flat and not ours, and the proposal works
   with it rather than fighting it — a brand that relights a host's shop
   has not made an installation, it has made a refit.

   So there are three, in order of how much is being done: borrow, aim,
   and light from within. Which elements fall under which is derived from
   the scene, the same way the materials are. */

export interface LightCondition {
  id: string;
  label: string;
  what: string;
  why: string;
  /** A concise intended level. No illuminance has been measured anywhere in
   *  this project, so anything numeric here is a PROPOSED target and the
   *  page prints it as one. Where no number is meaningful — the venue's own
   *  light is whatever it is — the target is relative. */
  target: string;
}

export const LIGHT: LightCondition[] = [
  {
    id: "borrowed",
    label: "Borrowed",
    what: "The venue's own light, unchanged. Nothing is added, nothing is switched off.",
    why:
      "It is the host's room and their lighting is part of their brand, not a background to ours. It also means the installation works on the first morning, in whatever light the venue happens to have, rather than depending on a rig somebody has to commission.",
    target: "Venue level, as found. No target set.",
  },
  {
    id: "task",
    label: "Aimed at the hand",
    what:
      "Low-level task light on the surfaces a visitor handles something at — counter and table height, aimed down, never across.",
    why:
      "The one thing venue lighting reliably fails to do is light a small object in somebody's hands without putting a reflection across it. Aimed down and kept under eye height, it lights the work and never the person looking at it.",
    target: "Proposed 300–500 lux at the handled surface.",
  },
  {
    id: "internal",
    label: "Lit from within",
    what:
      "The element the concept turns on is lit internally, so it is the brightest thing in the room without a spotlight pointing at it.",
    why:
      "A spotlight announces that something is important; an object that glows is simply the thing your eye goes to. It is also the only way to light a translucent cast block, which is lit through rather than onto.",
    target: "Proposed two to three times the surrounding surface brightness.",
  },
];

/** Which elements each condition applies to, read off the scene. */
export function lightingFor(scene: Scene): { condition: LightCondition; elements: string[] }[] {
  const named = scene.elements.filter((e) => e.name);
  return [
    {
      condition: LIGHT[0],
      elements: scene.rooms.map((r) => r.name),
    },
    {
      condition: LIGHT[1],
      elements: named
        .filter((e) => {
          const b = bandFor(e).id;
          return (b === "table" || b === "counter") && toneOf(e) !== "ghost";
        })
        .map((e) => e.name),
    },
    {
      condition: LIGHT[2],
      elements: named.filter((e) => e.accent).map((e) => e.name),
    },
  ].filter((row) => row.elements.length > 0);
}

export const SPEC_BASIS =
  "A design proposal by TLR, derived from the scene above: every material, height band and lighting condition follows from what an element is and what it has to do, so nothing here can describe an arrangement the drawings do not have. It names no supplier, no finish code and no performance figure, and it is not an approved handoff.";
