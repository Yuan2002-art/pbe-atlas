import { existsSync } from "node:fs";
import { join } from "node:path";

import { DEVELOPED } from "../src/scenarios/developed";
import { PERSPECTIVES } from "../src/scenarios/model-01";
import { COMPARISON } from "../src/scenarios/model-02";
import { MODELS } from "../src/scenarios/models";
import { modelHeroSlot } from "../src/company/imagery";
import { OPPORTUNITIES } from "../src/scenarios/model-03";
import { SUPPLIED, SUPPLIED_DIR } from "../src/scenarios/supplied";
import type { Slot } from "../src/scenarios/case-types";

/* ===========================================================================
   Every picture slot the site has, and which of them are still waiting.

       npm run slots

   WHY THIS IS DERIVED AND NOT A LIST

   The obvious way to hand somebody a brief for twenty-odd pictures is to
   write the twenty-odd down. That list then has to be kept in step with
   the pages by hand, and this project has already watched a written-down
   count rot twice — a footer that told readers to watch for a marking
   that no longer existed, and a note that said "against 5 researched
   cases" after the sixth landed.

   So the inventory is walked out of the same modules the pages render.
   Add a case, add a hypothesis, fill a slot: the list changes with it,
   and there is nothing to remember to update.

   WHAT IT PRINTS

   One line per slot: the id to use in `supplied.ts`, where it appears,
   and what the page itself says the picture must be. A supplied file is
   marked, and a supplied file that is not actually on disk is an error,
   because a typo in a filename is a broken image on a presentation page
   and it will not announce itself.
   =========================================================================== */

interface Row {
  id: string;
  where: string;
  /** What the page already says this picture is specified to be. */
  spec: string;
  /** The reserved slot, before anything supplied. */
  reserved: Slot;
}

function rows(): Row[] {
  const out: Row[] = [];

  for (const c of DEVELOPED) {
    out.push({
      id: `${c.id}-hero`,
      where: `${c.id} · page hero`,
      spec: c.hero.note ?? c.hero.waiting,
      reserved: c.hero.slot,
    });
    for (const s of c.concept?.slots ?? []) {
      out.push({ id: s.id, where: `${c.id} · concept`, spec: s.note ?? s.name, reserved: s.slot });
    }
    for (const s of c.journey.slots ?? []) {
      out.push({ id: s.id, where: `${c.id} · journey`, spec: s.note ?? s.name, reserved: s.slot });
    }
    for (const h of c.hypotheses?.items ?? []) {
      out.push({
        id: `${c.id}-hyp-${h.n}`,
        where: `${c.id} · hypothesis ${h.n}`,
        spec: h.name,
        reserved: h.slot,
      });
    }
  }

  for (const p of PERSPECTIVES) {
    out.push({
      id: `m01-portrait-${p.id}`,
      where: "model-01 · client flashcard",
      /* Said here and nowhere else because the page does not say it: these
         five clients are invented, so the portrait is conceptual by
         definition. A photograph of a real person under an invented name
         and job title is a claim about that person. */
      spec: `${p.name}, ${p.role} — FICTIONAL PERSONA, conceptual portrait only`,
      reserved: p.portrait,
    });
  }

  for (const c of COMPARISON) {
    out.push({
      id: `m02-product-${c.id}`,
      where: "model-02 · comparison column",
      spec: `${c.brand} — the reference product`,
      reserved: c.product,
    });
  }

  /* One hero per model, and it is one slot rather than three because the
     same file has to serve the register, the model's own page and the
     Decision Tool's sample card. A model that got its picture from three
     places would eventually show three different pictures, which is how
     a reader learns that a model is not one thing. */
  for (const m of MODELS) {
    out.push({
      id: modelHeroSlot(m.id),
      where: `${m.id} · overview hero (register · model page · Decision Tool card)`,
      spec: `${m.subject} — the whole model, not one of its commissions`,
      reserved: { src: null },
    });
  }

  return out;
}

/** What a supplied line must carry before it may go on a page. The rules
 *  are the ones `supplied.ts` states; this is where they are enforced. */
function faults(id: string, s: Slot): string[] {
  const out: string[] = [];
  if (!s.src) {
    out.push(`${id}: supplied with no file`);
    return out;
  }
  if (!s.src.startsWith("/")) out.push(`${id}: src must start with "/" — it is a browser path, not a disk path`);
  if (!existsSync(join(process.cwd(), "public", s.src))) {
    out.push(`${id}: no file at public${s.src}`);
  }
  if (!s.alt || s.alt.trim().length < 8) {
    out.push(`${id}: needs alt text saying what the picture shows`);
  }
  if (!s.kind) {
    out.push(
      `${id}: needs kind "conceptual" or "documentary". The caption is assembled from it, so an ` +
        `unlabelled conceptual image is not something a later edit can produce by forgetting.`,
    );
  }
  if (s.kind === "documentary" && !s.credit) {
    out.push(`${id}: a documentary photograph needs a credit — an uncredited photo is an unsourced claim`);
  }
  /* `provisional` changes the caption to say the picture is a temporary
     cover rather than a view of the proposal. It is meaningless on a
     photograph of something that exists, and on one it would read as a
     disclaimer about a real place. */
  if (s.provisional && s.kind !== "conceptual") {
    out.push(
      `${id}: provisional belongs on a conceptual image — it says the picture is not the proposal it stands on`,
    );
  }
  return out;
}

const OPPORTUNITY_PLATES = OPPORTUNITIES.filter((o) => o.plate.src).length;

/* `npm run validate` runs this on every check and does not want thirty
   lines of inventory each time; `npm run slots` is the one that does.
   Same code, same counts, one flag. */
const QUIET = process.argv.includes("--quiet");

function main(): void {
  const all = rows();
  const problems: string[] = [];

  /* A line in the manifest that matches no slot is a typo, and it would
     sit there silently doing nothing. */
  const known = new Set(all.map((r) => r.id));
  for (const id of Object.keys(SUPPLIED)) {
    if (!known.has(id)) problems.push(`supplied.ts has "${id}", which is not a slot on this site`);
    problems.push(...faults(id, SUPPLIED[id]));
  }

  console.log("\n  Picture slots\n");
  if (!QUIET) {
    console.log(`  Drop files in public${SUPPLIED_DIR} and add one line each to src/scenarios/supplied.ts.\n`);
  }

  let waiting = 0;
  let drawn = 0;
  for (const r of all) {
    const own = SUPPLIED[r.id];
    const mark = own ? "supplied" : r.reserved.src ? "drawn   " : "WAITING ";
    if (own) {
      /* counted as filled */
    } else if (r.reserved.src) drawn += 1;
    else waiting += 1;
    if (!QUIET) console.log(`  ${mark}  ${r.id.padEnd(22)} ${r.where.padEnd(30)} ${r.spec}`);
  }

  const filled = all.length - waiting - drawn;
  console.log(
    `\n  ${all.length} owner slots: ${filled} supplied · ${drawn} filled by a drawing · ${waiting} waiting.`,
  );
  /* Model 03's three opportunity plates are deliberately not in that
     list. They are the approved spatial-principle drawings out of the
     handoff, not pictures anybody is being asked for, and offering an
     override for them would offer a way to replace approved content
     with a photograph. */
  console.log(
    `  Model 03's ${OPPORTUNITY_PLATES} opportunity plates are the approved principle drawings, not owner slots.\n`,
  );

  if (problems.length) {
    console.error("  Problems:\n");
    for (const p of problems) console.error(`      ! ${p}`);
    console.error("");
    process.exit(1);
  }
}

main();
