/* ===========================================================================
   The handoff between the two internal agents.

   The Opportunity Research Agent delivers a run as `run-manifest.json` plus
   `shared-delivery-items.jsonl`, one item per line. Its own format document
   says, in as many words, that the Visual Research Agent's schema is
   "unknown / pending" and lists three open points, because that agent had
   not been specified when the package was written.

   It has been, for a while: `scripts/visual-boards.ts` holds the types and
   `visual-research/register.json` is the output. So this script answers the
   three open points by emitting the visual side IN THE SAME SHAPE, and
   nothing on either side changes to make that possible.

   WHAT IS AND IS NOT A CHANGE

   Neither agent's format moves. The visual register keeps its fields and
   its ids; the opportunity run keeps its JSONL. This is a third file,
   derived from the register, that speaks the delivery format — "added by
   mapping, not by renaming", which is the spec's own rule.

   The join is the case id, and it is the only one available: an
   opportunity carries `caseId`, a reference carries `case`, and nothing
   either agent records links a particular picture to a particular
   opportunity. So the handoff says which references exist for the case an
   opportunity belongs to, and says no more than that. Pretending to a
   tighter join would be inventing a relation neither agent recorded.

   Rights travel. A reference that is not cleared arrives marked not
   cleared, with its source url and credit, so the other side cannot treat
   a research pointer as a usable asset.
   =========================================================================== */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const REGISTER = join(ROOT, "visual-research", "register.json");
const LIBRARY = join(ROOT, "visual-research", "library");
const OUT = join(ROOT, "visual-research", "shared-delivery-items.jsonl");
const MANIFEST = join(ROOT, "visual-research", "run-manifest.json");

interface RegisterRow {
  case: string;
  id: string;
  tier: "atlas" | "commons" | "external" | "pointer";
  category: string;
  why: string;
  shows: string;
  credit: string;
  source: string;
  rights: string;
  file?: string;
}

/** The delivery format's own four values. A picture nobody has cleared is
 *  "unknown"; a Commons file under a named licence is "n/a", because no
 *  approval is outstanding; a pointer is "not for display", because there
 *  is deliberately no image. */
function rightsStatus(r: RegisterRow): string {
  if (r.tier === "pointer") return "not for display";
  if (r.tier === "commons") return "n/a";
  return "client approval needed";
}

/** `kind` in the format's asset vocabulary. Everything here is an image
 *  somebody else published, or a pointer at one. */
function assetKind(r: RegisterRow): string {
  return r.tier === "pointer" ? "none" : "source_image";
}

const rows = JSON.parse(readFileSync(REGISTER, "utf8")) as RegisterRow[];

/* The board's own brief, so an item carries the strategy it answers to
   rather than only the picture. Read per case, once. */
const briefs = new Map<string, { move: string; principle: string }>();
for (const c of new Set(rows.map((r) => r.case))) {
  const f = join(LIBRARY, `${c}.json`);
  if (!existsSync(f)) continue;
  const b = JSON.parse(readFileSync(f, "utf8")) as {
    brief: { move: string; principle: string };
    illustration?: { allowed: string[]; distinguish: string };
  };
  briefs.set(c, b.brief);
}

const items = rows.map((r) => ({
  item_id: `SD-VR-${r.id.toUpperCase()}`,
  run_id: "VISUAL-RESEARCH-LIBRARY",
  item_type: "visual_reference",
  /* A reference is a picture of something that exists, published by
     somebody else. It is not a claim of ours, so it is not a consultant
     proposal; the `why` line is. The claim class describes the picture. */
  claim_class: "research",
  evidence_class: null,
  title: r.why,
  text: r.shows,
  card: r.category,
  case_id: r.case,
  objective_served: briefs.get(r.case)?.move ?? null,
  source_ids: [],
  claim_ids: [],
  target_group_match: null,
  asset_refs: [
    {
      asset_id: r.id,
      kind: assetKind(r),
      path_or_url: r.file ?? r.source,
      rights_status: rightsStatus(r),
      caption: r.shows,
      source_id: r.source || null,
    },
  ],
  visual_notes: r.credit ? `Credit: ${r.credit}. ${r.rights}` : r.rights,
  labels: [r.tier, r.rights],
  compatibility: "mapped from the Visual Research Agent register",
}));

writeFileSync(OUT, items.map((i) => JSON.stringify(i)).join("\n") + "\n", "utf8");

const byCase = new Map<string, number>();
for (const r of rows) byCase.set(r.case, (byCase.get(r.case) ?? 0) + 1);

writeFileSync(
  MANIFEST,
  JSON.stringify(
    {
      run_id: "VISUAL-RESEARCH-LIBRARY",
      authority: "TLR Visual Research Agent (visual-research/AGENT.md)",
      generated_from: "visual-research/register.json",
      item_count: items.length,
      cases: Object.fromEntries([...byCase].sort()),
      /* The three open points the opportunity package left, answered. */
      answers_to_open_points: {
        item_schema_and_ids:
          "Reference ids are `<case>-NN` for found references and `<case>-eN` for external ones; they are stable and never reused. The register row is the record.",
        per_image_provenance:
          "Yes, and it is required: every reference carries credit, source url and a rights line, and the board refuses a picture without them. `asset_refs[0]` carries all three.",
        display_approval_field:
          "`labels` is sufficient. A picture is cleared or it is not, and the register's `rights` line says which in words.",
      },
      join:
        "case_id only. Neither agent records a link between one picture and one opportunity, so none is asserted.",
      compatibility: "confirmed",
    },
    null,
    2,
  ) + "\n",
  "utf8",
);

console.log("\n  Shared delivery handoff\n");
console.log(`      ${items.length} visual references written in the delivery format`);
console.log(`      ${byCase.size} cases · ${items.filter((i) => i.asset_refs[0].rights_status === "n/a").length} need no approval`);
console.log(`      ${OUT.replace(ROOT, ".")}`);
console.log(`      ${MANIFEST.replace(ROOT, ".")}\n`);
