/* ===========================================================================
   Build the local visual pool.

   WHAT THIS IS FOR

   Before any image provider, before any API key, before any rights
   question, this project already holds a few hundred pictures that are
   captioned, credited and traced to a source — because every Atlas record
   had to be. They are the best visual research material available to TLR
   and the cheapest: no licence to clear that has not already been looked
   at, no hotlink to expire, no request to leave the building.

   So the Visual Research Agent searches here FIRST. This script writes the
   index it searches: one row per picture, with everything a reference card
   needs and the fields the agent matches on — brand, event, spatial form,
   tags, place and year.

   It reads through `lib/queries.ts`, so it cannot drift from the Atlas and
   cannot see anything the Atlas has not validated.

   Run: npx tsx scripts/visual-index.ts
   ======================================================================== */

import fs from "node:fs";
import path from "node:path";

import { getAtlas } from "../src/lib/queries";

export interface PoolImage {
  src: string;
  caption: string;
  credit: string;
  sourceUrl: string;
  /** Which kind of record it came from. */
  kind: "case" | "event" | "brand";
  owner: string;
  ownerSlug: string;
  brand?: string;
  event?: string;
  /** Primary + secondary spatial form, joined. */
  spatial?: string;
  tags?: string[];
  place?: string;
  year?: string;
  /** Index of this picture inside its record — what a reference points at. */
  i: number;
}

const OUT = path.join(process.cwd(), "visual-research", "sources", "atlas-images.json");

function build(): PoolImage[] {
  const a = getAtlas();
  const rows: PoolImage[] = [];

  for (const c of a.cases) {
    c.images.forEach((im, i) =>
      rows.push({
        ...im,
        i,
        kind: "case",
        owner: c.title,
        ownerSlug: c.slug,
        brand: c.brand,
        event: c.relatedEvent ?? "",
        spatial: [c.primarySpatialType, c.secondarySpatialType].filter(Boolean).join("+"),
        tags: c.tags,
        place: [c.location?.city, c.location?.country].filter(Boolean).join(", "),
        year: c.date.start.slice(0, 4),
      }),
    );
  }
  for (const e of a.events) {
    if (!e.hero) continue;
    rows.push({
      ...e.hero,
      i: 0,
      kind: "event",
      owner: e.name,
      ownerSlug: e.slug,
      place: [e.location?.city, e.location?.country].filter(Boolean).join(", "),
      year: (e.startDate ?? "").slice(0, 4),
    });
  }
  for (const b of a.brands) {
    if (!b.logo) continue;
    rows.push({ ...b.logo, i: 0, kind: "brand", owner: b.name, ownerSlug: b.slug });
  }
  return rows;
}

function main() {
  const rows = build();
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(rows, null, 1));

  const cases = rows.filter((r) => r.kind === "case").length;
  const uncredited = rows.filter((r) => /^TBD$/i.test(r.credit)).length;
  const unsourced = rows.filter((r) => !r.sourceUrl).length;

  console.log("\n  Local visual pool\n");
  console.log(`      ${rows.length} pictures · ${cases} on cases`);
  console.log(`      ${uncredited} uncredited · ${unsourced} with no source url`);
  console.log(`      written to visual-research/sources/atlas-images.json\n`);
}

main();
