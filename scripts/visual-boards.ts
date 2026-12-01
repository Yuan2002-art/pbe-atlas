/* ===========================================================================
   Render the visual research boards, and check them.

   WHY A BOARD IS A FILE AND NOT A PAGE

   The brief says not to build a public-facing agent section, and it is
   right: a research board is working material. It is also the thing that
   has to be LOOKED at — a list of urls is not visual research, and a
   caption written without seeing the picture is the exact failure this
   project keeps guarding against. So the boards are static HTML written
   into `visual-research/boards/`, opened in a browser, screenshotted into
   a review, and never deployed.

   THREE TIERS, AND THE RIGHTS FOLLOW THE TIER

     atlas     a picture already in this repository. Captioned, credited
               and sourced by the research that put it there. Shown.
     commons   Wikimedia Commons, CC or public domain. Shown, with the
               licence and the author printed on the card.
     pointer   a brand, agency or press page. NOT shown — recorded with
               its url and why it matters. No licence is granted for these
               and hotlinking one would be both a rights problem and a
               broken image in a month.

   The tier is the rights statement. A card cannot be drawn without one,
   and the checks below refuse a library file that leaves it out.

   WHAT THIS REFUSES TO DO

   It does not download anything, it does not call an image API, and it
   does not invent a caption. Every atlas caption is read from the Atlas at
   render time, the same discipline `design/references.ts` keeps for the
   published grids: a picture recredited in the data is recredited here.

   Run: npx tsx scripts/visual-boards.ts
   ======================================================================== */

import fs from "node:fs";
import path from "node:path";

import type { PoolImage } from "./visual-index";

const ROOT = process.cwd();
const DIR = path.join(ROOT, "visual-research");
const LIB = path.join(DIR, "library");
const BOARDS = path.join(DIR, "boards");
const POOL = path.join(DIR, "sources", "atlas-images.json");

/* ---- The shapes a library file may hold --------------------------------- */

export const CATEGORIES = [
  "hero",
  "product",
  "hypothesis",
  "layout",
  "installation",
  "materiality",
  "journey",
  "artdirection",
  "render",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_LABEL: Record<Category, string> = {
  hero: "Case hero imagery",
  product: "Product visualisation",
  hypothesis: "Design hypotheses",
  layout: "Spatial layout",
  installation: "Installation design",
  materiality: "Materiality",
  journey: "Experience journey",
  artdirection: "Art direction",
  render: "Conceptual render",
};

export interface Reference {
  id: string;
  category: Category;
  /** One sentence: what this is useful for on this case. */
  why: string;
  atlas?: { case: string; image: number };
  commons?: { file: string; licence: string; author: string; shows: string };
  pointer?: { url: string; publisher: string; title: string; shows: string };
  /** Set where a reference was found and deliberately NOT adopted. The
   *  reason is the research, so it is kept rather than dropped. */
  rejected?: string;
}

export interface Board {
  case: string;
  title: string;
  model: string;
  /** The strategy the research was carried out against, in the case's own
   *  words. Copied, never paraphrased — it is what the board answers to. */
  brief: { move: string; principle: string; looking_for: string[] };
  references: Reference[];
}

/* ---- Rights, derived from the tier -------------------------------------- */

const COMMONS_RIGHTS =
  "Licensed for reuse under the licence named on the card, with attribution to the author and a link to the file page.";
const POINTER_RIGHTS =
  "Not cleared. Brand-, agency- or press-published material held as an internal research pointer. Nothing is reproduced here.";

/** What the Atlas's own credit says may be done with a local picture. The
 *  rule is the one `design/references.ts` already applies on the site, so
 *  the research board and the published grid cannot disagree. */
function atlasRights(credit: string): { text: string; cleared: boolean } {
  if (/wikimedia|creative commons|CC BY|CC0|public domain/i.test(credit)) {
    return {
      text: "Creative Commons via Wikimedia Commons. Reusable with attribution under the licence in the credit.",
      cleared: true,
    };
  }
  return {
    text: "Brand-, organiser- or agency-published material held as a research reference. No licence is granted and it is not cleared for republication.",
    cleared: false,
  };
}

/* ---- Load ---------------------------------------------------------------- */

function loadPool(): PoolImage[] {
  if (!fs.existsSync(POOL)) {
    console.error("\n  visual-research/sources/atlas-images.json is missing.");
    console.error("  Run: npx tsx scripts/visual-index.ts\n");
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(POOL, "utf8")) as PoolImage[];
}

function loadBoards(): Board[] {
  if (!fs.existsSync(LIB)) return [];
  return fs
    .readdirSync(LIB)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => JSON.parse(fs.readFileSync(path.join(LIB, f), "utf8")) as Board);
}

/* ---- Resolve ------------------------------------------------------------- */

interface Card {
  ref: Reference;
  tier: "atlas" | "commons" | "pointer";
  /** Where the picture can be seen. Empty for a pointer, which is not shown. */
  thumb: string;
  /** What the picture shows — the Atlas's own words where it has them. */
  shows: string;
  credit: string;
  source: string;
  rights: string;
  cleared: boolean;
  from: string;
}

const commonsThumb = (file: string) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=480`;
const commonsPage = (file: string) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replace(/ /g, "_"))}`;

function resolve(ref: Reference, pool: PoolImage[], problems: string[], board: Board): Card | null {
  const tiers = [ref.atlas && "atlas", ref.commons && "commons", ref.pointer && "pointer"].filter(
    Boolean,
  );
  if (tiers.length !== 1) {
    problems.push(`${board.case}/${ref.id}: a reference needs exactly one tier, found ${tiers.length}`);
    return null;
  }

  if (ref.atlas) {
    const im = pool.find((p) => p.ownerSlug === ref.atlas!.case && p.i === ref.atlas!.image);
    if (!im) {
      problems.push(
        `${board.case}/${ref.id}: no picture ${ref.atlas.image} on Atlas record "${ref.atlas.case}"`,
      );
      return null;
    }
    const r = atlasRights(im.credit);
    return {
      ref,
      tier: "atlas",
      /* Boards sit two levels down, so the local file is reached from there. */
      thumb: `../../public${im.src}`,
      shows: im.caption,
      credit: im.credit,
      source: im.sourceUrl,
      rights: r.text,
      cleared: r.cleared,
      from: `Atlas · ${im.owner}`,
    };
  }

  if (ref.commons) {
    const c = ref.commons;
    if (!c.licence || !c.author) {
      problems.push(`${board.case}/${ref.id}: a Commons reference needs a licence and an author`);
      return null;
    }
    return {
      ref,
      tier: "commons",
      thumb: commonsThumb(c.file),
      shows: c.shows,
      credit: `${c.author} · ${c.licence} via Wikimedia Commons`,
      source: commonsPage(c.file),
      rights: COMMONS_RIGHTS,
      cleared: true,
      from: "Wikimedia Commons",
    };
  }

  const p = ref.pointer!;
  if (!p.url || !p.publisher) {
    problems.push(`${board.case}/${ref.id}: a pointer needs a url and a publisher`);
    return null;
  }
  return {
    ref,
    tier: "pointer",
    thumb: "",
    shows: p.shows,
    credit: p.publisher,
    source: p.url,
    rights: POINTER_RIGHTS,
    cleared: false,
    from: p.publisher,
  };
}

/* ---- Render -------------------------------------------------------------- */

const esc = (s: string) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const CSS = `
:root{--paper:#f4f3ef;--ink:#171716;--pencil:#6f6e6a;--rule:#d9d7d1;--signal:#c6ff2e}
*{box-sizing:border-box}
body{margin:0;background:var(--paper);color:var(--ink);
 font:15px/1.5 ui-sans-serif,-apple-system,"Segoe UI",Roboto,sans-serif}
.wrap{max-width:1400px;margin:0 auto;padding:28px 24px 80px}
h1{font-size:34px;line-height:1.05;letter-spacing:-.03em;margin:.2em 0 .1em;font-weight:500}
.eyebrow,.mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;
 letter-spacing:.16em;text-transform:uppercase;color:var(--pencil)}
.brief{max-width:72ch;border-left:3px solid var(--signal);padding-left:14px;margin:18px 0 6px}
.brief p{margin:.35em 0}
.look{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0;padding:0;list-style:none}
.look li{font-size:12px;border:1px solid var(--rule);border-radius:2px;padding:3px 8px;background:#fff}
h2{font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-family:ui-monospace,monospace;
 color:var(--pencil);margin:40px 0 12px;border-top:1px solid var(--rule);padding-top:12px;font-weight:500}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:16px}
.card{background:#fff;border:1px solid var(--rule);border-radius:3px;overflow:hidden;display:flex;flex-direction:column}
.plate{aspect-ratio:4/3;background:#e8e6e0;display:block;position:relative}
.plate img{width:100%;height:100%;object-fit:cover;display:block}
.plate--none{display:flex;align-items:center;justify-content:center;text-align:center;padding:12px;
 background:repeating-linear-gradient(45deg,#efede7,#efede7 6px,#e6e4de 6px,#e6e4de 12px)}
.body{padding:10px 11px 12px;display:flex;flex-direction:column;gap:6px;flex:1}
.tier{display:inline-block;font-family:ui-monospace,monospace;font-size:9.5px;letter-spacing:.12em;
 text-transform:uppercase;padding:2px 6px;border-radius:2px}
.tier--atlas{background:var(--ink);color:#fff}
.tier--commons{background:var(--signal);color:var(--ink)}
.tier--pointer{background:#fff;color:var(--pencil);border:1px dashed var(--pencil)}
.why{font-size:13.5px;line-height:1.45}
.shows{font-size:12px;color:var(--pencil);line-height:1.45}
.meta{font-size:11px;color:var(--pencil);margin-top:auto;line-height:1.45;word-break:break-word}
.meta a{color:var(--pencil)}
.rights{font-size:10.5px;color:var(--pencil);border-top:1px solid var(--rule);padding-top:5px}
.no{color:#a33}
.counts{display:flex;gap:18px;flex-wrap:wrap;margin:14px 0 0;font-size:12.5px;color:var(--pencil)}
.rejected{max-width:80ch;font-size:12.5px;color:var(--pencil)}
.rejected li{margin:.4em 0}
table{border-collapse:collapse;width:100%;font-size:12.5px}
th,td{text-align:left;padding:7px 10px;border-bottom:1px solid var(--rule);vertical-align:top}
th{font-family:ui-monospace,monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--pencil)}
a.plain{color:var(--ink)}
.note{max-width:76ch;font-size:13px;color:var(--pencil)}
`;

function cardHtml(c: Card): string {
  const plate =
    c.tier === "pointer"
      ? `<span class="plate plate--none"><span class="mono">Not reproduced<br>source only</span></span>`
      : `<a class="plate" href="${esc(c.source || c.thumb)}" target="_blank" rel="noreferrer"><img src="${esc(
          c.thumb,
        )}" alt="" loading="lazy"></a>`;
  return `<figure class="card">
  ${plate}
  <div class="body">
    <span class="tier tier--${c.tier}">${c.tier}</span>
    <p class="why">${esc(c.ref.why)}</p>
    <p class="shows">${esc(c.shows)}</p>
    <p class="meta">${esc(c.from)} · ${esc(c.credit)}${
      c.source ? ` · <a href="${esc(c.source)}" target="_blank" rel="noreferrer">source</a>` : ""
    }</p>
    <p class="rights${c.cleared ? "" : " no"}">${esc(c.rights)}</p>
  </div>
</figure>`;
}

function boardHtml(b: Board, cards: Card[]): string {
  const byCat = CATEGORIES.map((cat) => [cat, cards.filter((c) => c.ref.category === cat)] as const).filter(
    ([, list]) => list.length > 0,
  );
  const rejected = b.references.filter((r) => r.rejected);
  const n = (t: string) => cards.filter((c) => c.tier === t).length;
  return `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(b.title)} — visual research board</title><style>${CSS}</style>
<div class="wrap">
  <p class="eyebrow">TLR visual research · ${esc(b.model)} · ${esc(b.case.toUpperCase())}</p>
  <h1>${esc(b.title)}</h1>
  <div class="brief">
    <p><strong>${esc(b.brief.move)}</strong></p>
    <p>${esc(b.brief.principle)}</p>
  </div>
  <ul class="look">${b.brief.looking_for.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
  <p class="counts"><span>${cards.length} references</span><span>${n("atlas")} from the Atlas</span><span>${n(
    "commons",
  )} licensed</span><span>${n("pointer")} source-only</span></p>
  ${byCat
    .map(
      ([cat, list]) =>
        `<h2>${esc(CATEGORY_LABEL[cat])} (${list.length})</h2><div class="grid">${list
          .map(cardHtml)
          .join("")}</div>`,
    )
    .join("")}
  ${
    rejected.length
      ? `<h2>Found and not adopted (${rejected.length})</h2><ul class="rejected">${rejected
          .map((r) => `<li><strong>${esc(r.id)}</strong> — ${esc(r.rejected!)}</li>`)
          .join("")}</ul>`
      : ""
  }
  <h2>What this board is</h2>
  <p class="note">Visual research, not documentation. <strong>No picture here shows a TLR proposal.</strong>
  Atlas cards are photographs of things other brands built, from this project's own
  researched records. Licensed cards are Creative Commons or public domain and carry
  their licence. Source-only cards are not reproduced at all — the url is the reference.
  Collecting a reference is not a decision to publish it.</p>
</div>`;
}

function indexHtml(boards: { b: Board; cards: Card[] }[]): string {
  const total = boards.reduce((n, x) => n + x.cards.length, 0);
  return `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>TLR visual research boards</title><style>${CSS}</style>
<div class="wrap">
  <p class="eyebrow">TLR internal · visual research</p>
  <h1>Visual research boards</h1>
  <p class="note">${total} references across ${boards.length} developed cases. Each board was
  assembled against that case's own approved strategy and spatial principle, looked at
  as pictures, and curated. Nothing here is published to the website by being on a board.</p>
  <table>
    <thead><tr><th>Case</th><th>Board</th><th>Refs</th><th>Atlas</th><th>Licensed</th><th>Source only</th></tr></thead>
    <tbody>${boards
      .map(
        ({ b, cards }) =>
          `<tr><td class="mono">${esc(b.case)}</td><td><a class="plain" href="${esc(
            b.case,
          )}.html">${esc(b.title)}</a></td><td>${cards.length}</td><td>${
            cards.filter((c) => c.tier === "atlas").length
          }</td><td>${cards.filter((c) => c.tier === "commons").length}</td><td>${
            cards.filter((c) => c.tier === "pointer").length
          }</td></tr>`,
      )
      .join("")}</tbody>
  </table>
</div>`;
}

/* ---- Run ----------------------------------------------------------------- */

function main() {
  const pool = loadPool();
  const boards = loadBoards();
  const problems: string[] = [];

  if (!boards.length) {
    console.log("\n  No boards in visual-research/library/ yet.\n");
    return;
  }

  fs.mkdirSync(BOARDS, { recursive: true });
  const built: { b: Board; cards: Card[] }[] = [];
  const register: Record<string, unknown>[] = [];

  for (const b of boards) {
    const seen = new Set<string>();
    const cards: Card[] = [];
    for (const ref of b.references) {
      if (ref.rejected) continue;
      const key = ref.atlas
        ? `a:${ref.atlas.case}#${ref.atlas.image}`
        : ref.commons
          ? `c:${ref.commons.file}`
          : `p:${ref.pointer?.url}`;
      if (seen.has(key)) {
        problems.push(`${b.case}: ${ref.id} is the same picture as an earlier reference`);
        continue;
      }
      seen.add(key);
      const card = resolve(ref, pool, problems, b);
      if (card) cards.push(card);
    }
    if (cards.length < 15)
      problems.push(`${b.case}: ${cards.length} references — the brief asks for 15–25`);
    if (!cards.some((c) => c.ref.category === "hero"))
      problems.push(`${b.case}: no hero candidate`);

    built.push({ b, cards });
    fs.writeFileSync(path.join(BOARDS, `${b.case}.html`), boardHtml(b, cards));
    for (const c of cards)
      register.push({
        case: b.case,
        id: c.ref.id,
        tier: c.tier,
        category: c.ref.category,
        why: c.ref.why,
        shows: c.shows,
        credit: c.credit,
        source: c.source,
        rights: c.cleared ? "cleared" : "not cleared",
        file: c.tier === "atlas" ? c.thumb.replace("../../public", "") : c.thumb,
      });
  }

  fs.writeFileSync(path.join(BOARDS, "index.html"), indexHtml(built));
  fs.writeFileSync(path.join(DIR, "register.json"), JSON.stringify(register, null, 1));

  const cols = ["case", "id", "tier", "category", "rights", "credit", "source", "why", "shows", "file"];
  const csv = [
    cols.join(","),
    ...register.map((r) =>
      cols.map((k) => `"${String(r[k] ?? "").replace(/"/g, '""')}"`).join(","),
    ),
  ].join("\n");
  fs.writeFileSync(path.join(DIR, "register.csv"), csv);

  console.log("\n  Visual research boards\n");
  for (const { b, cards } of built)
    console.log(
      `      ${b.case.padEnd(8)} ${String(cards.length).padStart(2)} refs · ` +
        `${cards.filter((c) => c.tier === "atlas").length} atlas · ` +
        `${cards.filter((c) => c.tier === "commons").length} licensed · ` +
        `${cards.filter((c) => c.tier === "pointer").length} source-only`,
    );
  console.log(
    `\n      ${register.length} references in the register · ` +
      `${register.filter((r) => r.rights === "cleared").length} cleared for reproduction`,
  );
  console.log("      boards written to visual-research/boards/\n");

  if (problems.length) {
    console.error("  Problems:\n");
    for (const p of problems) console.error(`      ! ${p}`);
    console.error("");
    process.exit(1);
  }
}

main();
