import { SCENES } from "../src/design/scenes";
import { DEVELOPED } from "../src/scenarios/developed";
import {
  baseOf,
  centreOf,
  clusterPieces,
  formOf,
  heightOf,
  keyOf,
  nodesOf,
  toneOf,
  type Scene,
} from "../src/design/scene";
import { cameraFor, depthOf } from "../src/design/perspective";
import { BRAND_LANGUAGES, languageFor } from "../src/design/brand-language";
import { MATERIALS, materialFor } from "../src/design/materials";

/* ===========================================================================
   The conceptual-scene check.

   WHAT IT IS FOR

   Eleven cases must each carry a plan, an axonometric and an illustrated
   journey, and all three are drawn from one scene. So the thing worth
   checking is the scene: that one exists for every case, that the steps it
   claims to house are steps the approved journey actually has, and that
   the drawings keep the rules the design layer was written to keep.

   THE SCALE TEST IS CHECKED, NOT ASSERTED

   `scale.ts` says it in one line: the people are taller than the proposal,
   or the proposal is clearly furniture beside them. A drawing can break
   that without looking broken, so it is measured here — against proposed
   elements only, because a venue drawn ghost is the venue being honest
   rather than TLR designing a building.

   2.6 SCENE UNITS IS A REVIEW THRESHOLD, NOT A CEILING. It was a hard
   limit and the owner lifted it: a display wall, an entry feature or an
   exhibition rig can legitimately stand taller than a person, and the
   scope is a branded spatial experience rather than a standalone
   building. So a taller element is reported as something to look at and
   does not fail the build. Elements drawn ghost (the venue's own) and
   open frames are not counted at all.
   =========================================================================== */

const MAX_PROPOSED = 2.6;

function problemsFor(scene: Scene, id: string, warnings: string[]): string[] {
  const out: string[] = [];
  const c = DEVELOPED.find((d) => d.id === id);
  if (!c) {
    out.push(`${id}: a scene exists but no developed case does`);
    return out;
  }

  /* Every node a scene claims must be a node the approved journey has.
     A mistyped id would otherwise show as a missing picture, which looks
     like a gap in the handoff rather than a typo in this repository. */
  const journeyIds = new Set(c.journey.nodes.map((n) => n.id));
  for (const el of scene.elements) {
    for (const n of nodesOf(el)) {
      const full = `${scene.stem}-${n}`;
      if (!journeyIds.has(full)) {
        out.push(`${id}: element "${el.name || "(unnamed)"}" names step ${full}, which the approved journey does not have`);
      }
    }
  }

  if (scene.caseId !== id) out.push(`${id}: scene.caseId is "${scene.caseId}"`);
  if (scene.rooms.length === 0) out.push(`${id}: no room — every proposal stands in a space that already exists`);
  if (scene.people.length < 2) out.push(`${id}: ${scene.people.length} figures; a drawing with no people has no scale`);
  if (keyOf(scene.elements).length < 4) out.push(`${id}: only ${keyOf(scene.elements).length} named elements`);
  if (!scene.principle) out.push(`${id}: no spatial principle`);

  /* The scale test. */
  for (const el of scene.elements) {
    const top = baseOf(el) + heightOf(el);
    if (toneOf(el) === "ghost") continue;
    if (formOf(el) === "cage") continue;
    if (top > MAX_PROPOSED) {
      warnings.push(
        `${id}: "${el.name || "(unnamed)"}" stands ${(top / 1.7).toFixed(1)} figures tall — worth a look at the drawing, but allowed`,
      );
    }
  }

  /* A ribbon with no path draws nothing, silently. */
  for (const el of scene.elements) {
    if (formOf(el) === "ribbon" && (!el.path || el.path.length < 2)) {
      out.push(`${id}: ribbon "${el.name}" has no path`);
    }
    if (formOf(el) === "cluster" && clusterPieces(el).length === 0) {
      out.push(`${id}: cluster "${el.name}" has no pieces`);
    }
  }

  /* Signal Green marks the element a concept turns on. Six of them marks
     nothing — the same drift the activation-logic vocabulary was written
     to stop, in a drawing. */
  const accents = new Set(scene.elements.filter((e) => e.accent && e.name).map((e) => e.name));
  if (accents.size === 0) out.push(`${id}: nothing is marked as the element the concept turns on`);
  if (accents.size > 3) out.push(`${id}: ${accents.size} accented elements; Signal Green on everything marks nothing`);

  /* Arrangements share a room, so they must share its frame too. */
  for (const a of scene.arrangements ?? []) {
    if (a.elements.length === 0) out.push(`${id}: arrangement "${a.label}" is empty`);
  }

  /* ---- The view from inside -------------------------------------------
     The eye-level view is generated, so the thing that can go wrong is
     the standpoint: a viewer placed where most of the proposal is behind
     them draws a picture of an empty floor, and nothing on the page would
     say so. The camera is solved here the same way the renderer solves
     it, and the result is counted. */
  const cam = cameraFor(scene);
  const named = scene.elements.filter((e) => e.name && e.tone !== "ghost");
  const seen = named.filter((e) => {
    const [x, y] = e.at;
    const [w, d] = e.size;
    return (
      Math.max(
        depthOf(cam, [x, y]),
        depthOf(cam, [x + w, y]),
        depthOf(cam, [x + w, y + d]),
        depthOf(cam, [x, y + d]),
      ) > 0.5
    );
  });
  if (named.length > 0 && seen.length / named.length < 0.6) {
    out.push(
      `${id}: the eye-level view shows ${seen.length} of ${named.length} named elements — the viewer is standing in the wrong place`,
    );
  }
  if (scene.people.length > 0 && !scene.people.some((p) => depthOf(cam, p) > 0.9)) {
    out.push(
      `${id}: nobody is in front of the viewer in the eye-level view, so the drawing has no scale reference`,
    );
  }

  return out;
}

/* ---- The brand material languages -----------------------------------------
   HOW FAR A LANGUAGE GOES IS NOT CHECKED HERE ANY MORE. This check used
   to fail a language that added a second material or changed a third kind
   of element. The owner's ruling (December 2026) is that those numbers
   were an implementation constraint, not an approved creative
   restriction, and that differentiation may go further where it serves
   the brand's identity. The counts are printed at the foot of this
   script instead, and the sentence each case page prints is computed from
   the language — so growth is visible without being forbidden.

   What stays a failure is what is actually wrong: an override naming a
   material that does not resolve (a typo would otherwise throw at render
   time on one case page, which is the worst place to find out), a
   language redefining a palette material the other cases share, a case
   that does not exist, and a case claimed by two languages. */
function languageProblems(): string[] {
  const out: string[] = [];
  const seen = new Map<string, string>();

  for (const lang of BRAND_LANGUAGES) {
    const known = new Set([...MATERIALS.map((m) => m.id), ...lang.additions.map((a) => a.id)]);
    for (const o of lang.overrides) {
      if (!known.has(o.material)) {
        out.push(`${lang.id}: override for "${o.form}" names material "${o.material}", which does not exist`);
      }
    }
    for (const a of lang.additions) {
      if (MATERIALS.some((m) => m.id === a.id)) {
        out.push(
          `${lang.id}: adds a material with the id "${a.id}", which the practice's own palette ` +
            `already uses. A language may add to the palette, never redefine a material the other cases share.`,
        );
      }
    }
    const ids = lang.additions.map((a) => a.id);
    if (new Set(ids).size !== ids.length) {
      out.push(`${lang.id}: two of its added materials share an id`);
    }

    for (const id of lang.cases) {
      if (!SCENES[id]) out.push(`${lang.id}: claims case "${id}", which has no conceptual scene`);
      const other = seen.get(id);
      if (other) out.push(`${id} is claimed by two languages, ${other} and ${lang.id}`);
      seen.set(id, lang.id);
    }
  }
  return out;
}

function main(): void {
  console.log("\n  Conceptual scenes\n");
  const problems: string[] = [];
  problems.push(...languageProblems());

  for (const c of DEVELOPED) {
    if (!SCENES[c.id]) {
      problems.push(`${c.id}: no conceptual scene. Every case carries a plan, an axonometric and an illustrated journey.`);
    }
  }

  const warnings: string[] = [];
  for (const [id, scene] of Object.entries(SCENES)) {
    problems.push(...problemsFor(scene, id, warnings));
  }

  /* What the eleven actually hold, printed rather than written down —
     this file would otherwise become another count that can rot. */
  for (const c of DEVELOPED) {
    const s = SCENES[c.id];
    if (!s) continue;
    const housed = new Set(
      s.elements.flatMap((e) => nodesOf(e).map((n) => `${s.stem}-${n}`)),
    );
    const steps = c.journey.nodes.length;
    const drawn = c.journey.nodes.filter((n) => housed.has(n.id)).length;
    const tallest = Math.max(
      0,
      ...s.elements.filter((e) => toneOf(e) !== "ghost").map((e) => baseOf(e) + heightOf(e)),
    );
    const cam = cameraFor(s);
    const inView = s.elements.filter(
      (e) => e.name && e.tone !== "ghost" && depthOf(cam, centreOf(e)) > 0.5,
    ).length;
    console.log(
      `      ${c.id.padEnd(7)} ${String(keyOf(s.elements).length).padStart(2)} elements · ` +
        `${drawn}/${steps} steps drawn · ${(s.arrangements?.length ?? 1)} arrangement(s) · ` +
        `tallest ${(tallest / 1.7).toFixed(1)} figures · ` +
        `${inView} in the eye-level view`,
    );
  }

  /* What the languages actually do to the eleven, counted from the scenes
     rather than stated. A language that changes nothing on a case is a
     language that is not earning its block on that page. */
  console.log("\n  Brand material languages\n");
  for (const lang of BRAND_LANGUAGES) {
    const touched = lang.cases.map((id) => {
      const s = SCENES[id];
      if (!s) return `${id} ?`;
      const n = s.elements.filter(
        (e) => e.name && materialFor(e, lang).id !== materialFor(e, null).id,
      ).length;
      return `${id} ${n}`;
    });
    console.log(
      `      ${lang.id.padEnd(10)} +${lang.additions.length} material(s) \u00b7 ` +
        `${lang.overrides.length} form(s) \u00b7 ` +
        `pieces changed: ${touched.join(" \u00b7 ")}`,
    );
  }
  const unlanguaged = Object.keys(SCENES).filter((id) => !languageFor(id));
  if (unlanguaged.length) {
    console.log(`\n      No language yet: ${unlanguaged.join(" \u00b7 ")}`);
  }

  if (problems.length) {
    console.error("\n  Problems:\n");
    for (const p of problems) console.error(`      ! ${p}`);
    console.error("");
    process.exit(1);
  }

  console.log(`\n  ${Object.keys(SCENES).length} conceptual scenes: all checks pass.\n`);
}

main();
