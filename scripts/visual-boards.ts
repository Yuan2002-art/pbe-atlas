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
  /** A design publication, agency or brand page WITH a usable image. The
   *  picture is loaded from the publisher's own server into this local
   *  board and stored nowhere; it is never cleared and never published. */
  external?: {
    url: string;
    publisher: string;
    title: string;
    img: string;
    shows: string;
  };
  /** The same thing where no image can be shown — the url is the
   *  reference. Kept for sources that block hotlinking or need a login. */
  pointer?: { url: string; publisher: string; title: string; shows: string };
  /** Which visual direction(s) on this board the reference belongs to. */
  dir?: string[];
  /** The plate's shape. 4:5 is the default and the primary; 1:1 is the
   *  secondary; 9:16 is for a picture that is genuinely that tall and
   *  would lose its subject to a 4:5 crop. It changes the frame, never
   *  the picture — nothing is ever stretched, and the uncropped original
   *  is one click away whichever shape the plate is. */
  ratio?: "4:5" | "1:1" | "9:16";
  /** Set where a reference was found and deliberately NOT adopted. The
   *  reason is the research, so it is kept rather than dropped. */
  rejected?: string;
}

/** A visual direction: one coherent way the approved experience could
 *  look and feel. Two or three per case, genuinely different from each
 *  other, each grounded in the same approved strategy and principle —
 *  which is the test: if swapping the direction would change what the
 *  experience DOES, it is a strategy change and not a direction. */
export interface Direction {
  id: string;
  name: string;
  /** One sentence: the idea the whole direction turns on. */
  premise: string;
  material: string;
  colour: string;
  light: string;
  furniture: string;
  product: string;
  people: string;
  photography: string;
  graphics: string;
  /** Reference ids on this board that carry the direction. */
  refs: string[];
}

export interface Board {
  case: string;
  title: string;
  model: string;
  /** Two or three visual directions. Optional only so a board can be
   *  started before its art direction is written. */
  directions?: Direction[];
  /** The strategy the research was carried out against, in the case's own
   *  words. Copied, never paraphrased — it is what the board answers to. */
  brief: { move: string; principle: string; looking_for: string[] };
  /** What artwork this case may commission, and how it has to be told
   *  apart from documented material. A board's references are pictures of
   *  things that exist; this is the one place that says what may be drawn
   *  instead — because the failure it guards against is a conceptual
   *  illustration later read as a photograph of something real. Owner
   *  corrections of 2026-12-01 are recorded here, case by case. */
  illustration?: { allowed: string[]; distinguish: string };
  references: Reference[];
}

/* ---- Rights, derived from the tier -------------------------------------- */

const COMMONS_RIGHTS =
  "Licensed for reuse under the licence named on the card, with attribution to the author and a link to the file page.";
const POINTER_RIGHTS =
  "Not cleared. Brand-, agency- or press-published material held as an internal research pointer. Nothing is reproduced here.";
const EXTERNAL_RIGHTS =
  "Not cleared. Shown in this internal board only, loaded live from the publisher's own server and stored nowhere. Not for the website.";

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
  tier: "atlas" | "commons" | "external" | "pointer";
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
  const tiers = [
    ref.atlas && "atlas",
    ref.commons && "commons",
    ref.external && "external",
    ref.pointer && "pointer",
  ].filter(Boolean);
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

  if (ref.external) {
    const e = ref.external;
    if (!e.url || !e.publisher || !e.img) {
      problems.push(`${board.case}/${ref.id}: an external reference needs a url, a publisher and an image`);
      return null;
    }
    return {
      ref,
      tier: "external",
      thumb: e.img,
      shows: e.shows,
      credit: `${e.title} · ${e.publisher}`,
      source: e.url,
      rights: EXTERNAL_RIGHTS,
      cleared: false,
      from: e.publisher,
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
.wrap{max-width:1480px;margin:0 auto;padding:28px 20px 80px}
h1{font-size:34px;line-height:1.05;letter-spacing:-.03em;margin:.2em 0 .1em;font-weight:500}
.eyebrow,.mono{font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10.5px;
 letter-spacing:.16em;text-transform:uppercase;color:var(--pencil)}
.brief{max-width:72ch;border-left:3px solid var(--signal);padding-left:14px;margin:18px 0 6px}
.brief p{margin:.35em 0}
.look{display:flex;flex-wrap:wrap;gap:6px;margin:12px 0 0;padding:0;list-style:none}
.look li{font-size:12px;border:1px solid var(--rule);border-radius:2px;padding:3px 8px;background:#fff}
h2{font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-family:ui-monospace,monospace;
 color:var(--pencil);margin:40px 0 12px;border-top:1px solid var(--rule);padding-top:12px;font-weight:500}

/* ---- The grid -------------------------------------------------------------
   Two columns on a phone, three on a tablet, four on a desk. The column
   count is declared rather than left to auto-fill, because auto-fill picks
   it from a minimum width and a moodboard that collapses to one wide
   column on a narrow screen is the layout this replaced. One gutter value
   at every width, so card edges line up down the page. */
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:stretch}
@media(min-width:720px){.grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(min-width:1080px){.grid{grid-template-columns:repeat(4,minmax(0,1fr))}}

.card{background:#fff;border:1px solid var(--rule);border-radius:3px;overflow:hidden;
 display:flex;flex-direction:column;margin:0}

/* 4:5 is the primary plate; square is the secondary, used where a set
   supports rather than leads; 9:16 is there for pictures that are
   genuinely that tall. Nothing is stretched — the plate crops with
   object-fit, and the uncropped original is one click away. */
.plate{aspect-ratio:4/5;background:#e8e6e0;display:block;position:relative;
 border:0;padding:0;width:100%;cursor:zoom-in}
.plate--square{aspect-ratio:1/1}
.plate--tall{aspect-ratio:9/16}
.plate img{width:100%;height:100%;object-fit:cover;display:block}
.plate--none{display:flex;align-items:center;justify-content:center;text-align:center;padding:12px;
 cursor:default;background:repeating-linear-gradient(45deg,#efede7,#efede7 6px,#e6e4de 6px,#e6e4de 12px)}
.plate__zoom{position:absolute;right:6px;bottom:6px;background:rgba(23,23,22,.76);color:#fff;
 font-family:ui-monospace,monospace;font-size:9px;letter-spacing:.1em;text-transform:uppercase;
 padding:3px 6px;border-radius:2px;opacity:0;transition:opacity .12s}
.card:hover .plate__zoom,.plate:focus-visible .plate__zoom{opacity:1}

/* Text under the picture, never beside it, and short. Everything the
   register holds is still here — one disclosure away, not deleted. */
.body{padding:9px 10px 10px;display:flex;flex-direction:column;gap:5px;flex:1}
.title{font-size:13.5px;line-height:1.25;margin:0;font-weight:500;letter-spacing:-.01em}
.why{font-size:12px;line-height:1.4;color:var(--pencil);margin:0;
 display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.tier{display:inline-block;font-family:ui-monospace,monospace;font-size:9px;letter-spacing:.11em;
 text-transform:uppercase;padding:2px 5px;border-radius:2px;align-self:flex-start}
.tier--atlas{background:var(--ink);color:#fff}
.tier--commons{background:var(--signal);color:var(--ink)}
.tier--pointer{background:#fff;color:var(--pencil);border:1px dashed var(--pencil)}
.tier--external{background:#fff;color:var(--ink);border:1px solid var(--ink)}
.more{margin-top:auto;border-top:1px solid var(--rule);padding-top:6px}
.more>summary{font-family:ui-monospace,monospace;font-size:9.5px;letter-spacing:.11em;
 text-transform:uppercase;color:var(--pencil);cursor:pointer;list-style:none}
.more>summary::-webkit-details-marker{display:none}
.more>summary::after{content:" +"}
.more[open]>summary::after{content:" \\2013"}
.more__in{display:grid;gap:5px;padding-top:6px}
.shows{font-size:11.5px;color:var(--pencil);line-height:1.45;margin:0}
.meta{font-size:10.5px;color:var(--pencil);line-height:1.45;word-break:break-word;margin:0}
.meta a{color:var(--pencil)}
.rights{font-size:10px;color:var(--pencil);line-height:1.45;margin:0}
.no{color:#a33}

/* ---- The lightbox ---------------------------------------------------------
   object-fit:contain, because the whole point of it is the uncropped
   picture. The card crops to keep the grid even; this is where the full
   frame lives, with its credit and a link to where it came from. */
dialog.lb{border:0;padding:0;background:transparent;max-width:96vw;max-height:96vh}
dialog.lb::backdrop{background:rgba(23,23,22,.9)}
.lb__fig{margin:0;display:grid;gap:10px;justify-items:center}
.lb__fig img{max-width:92vw;max-height:78vh;object-fit:contain;background:#fff;display:block}
.lb__cap{color:#f4f3ef;font-size:12.5px;line-height:1.55;max-width:84ch;text-align:center}
.lb__cap a{color:#f4f3ef}
.lb__x{position:fixed;top:14px;right:16px;background:#fff;border:0;border-radius:2px;
 font-family:ui-monospace,monospace;font-size:11px;letter-spacing:.1em;text-transform:uppercase;
 padding:6px 10px;cursor:pointer}

/* ---- Directions ---------------------------------------------------------- */
.dirs{display:grid;gap:18px;margin:22px 0 0}
@media(min-width:900px){.dirs{grid-template-columns:repeat(auto-fit,minmax(330px,1fr))}}
.dir{background:#fff;border:1px solid var(--rule);border-radius:3px;padding:16px 16px 14px}
.dir__id{font-family:ui-monospace,monospace;font-size:10px;letter-spacing:.16em;color:var(--pencil)}
.dir__name{font-size:21px;line-height:1.1;letter-spacing:-.02em;margin:.15em 0 .3em;font-weight:500}
.dir__premise{font-size:14px;line-height:1.5;border-left:3px solid var(--signal);padding-left:11px;margin:0 0 12px}
.dir dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:4px 12px;font-size:12.5px;line-height:1.45}
.dir dt{font-family:ui-monospace,monospace;font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--pencil);padding-top:2px}
.dir dd{margin:0}
/* The strip was a row of 70x52 thumbnails — wide, shallow and the shape
   this round was asked to stop using. Squares now, on a grid that lines up
   with the card grid above it, and each one opens the same lightbox. */
.dir__strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-top:12px}
@media(min-width:540px){.dir__strip{grid-template-columns:repeat(6,minmax(0,1fr))}}
.dir__strip .plate{aspect-ratio:1/1;border:1px solid var(--rule)}
.dir__strip .plate--none{border-style:dashed}

.illus{max-width:80ch;border:1px dashed var(--pencil);border-radius:3px;padding:12px 14px;margin:16px 0 0;background:#fff}
.illus ul{margin:6px 0 10px;padding-left:18px;font-size:13px;line-height:1.5}
.illus__mark{margin:0;font-size:12.5px;line-height:1.5;color:var(--pencil);border-top:1px solid var(--rule);padding-top:8px}
.tagstrip{font-family:ui-monospace,monospace;font-size:9px;letter-spacing:.1em;color:var(--pencil);text-transform:uppercase}
.counts{display:flex;gap:18px;flex-wrap:wrap;margin:14px 0 0;font-size:12.5px;color:var(--pencil)}
.rejected{max-width:80ch;font-size:12.5px;color:var(--pencil)}
.rejected li{margin:.4em 0}
table{border-collapse:collapse;width:100%;font-size:12.5px}
th,td{text-align:left;padding:7px 10px;border-bottom:1px solid var(--rule);vertical-align:top}
th{font-family:ui-monospace,monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:var(--pencil)}
a.plain{color:var(--ink)}
.note{max-width:76ch;font-size:13px;color:var(--pencil)}
`;

/* ---- One card ------------------------------------------------------------
   Picture first, at 4:5, then a short title, then one or two lines on why
   it is here. Everything the register holds — the full caption, the
   credit, the publisher, the source link, the rights line — is inside the
   disclosure underneath. Nothing was dropped to get the card short; it
   moved.

   The plate is a button rather than a link, because what it opens is the
   uncropped original in the lightbox, not the publisher's page. The page
   is in the disclosure, where it belongs beside the publisher's name. */

/** A concise title. No reference carries one — 331 of them were written
 *  with `why` and a caption and nothing else — so it is derived from what
 *  the picture shows, taking the first clause and no more. An external
 *  reference has the publisher's own headline, which is better than
 *  anything derivable, so that is used instead. */
function titleOf(c: Card): string {
  if (c.tier === "external" && c.ref.external?.title) return c.ref.external.title;
  const first = (c.shows || c.ref.why || "").split(/[—–·:;.]/)[0].trim();
  const t = first.length > 4 ? first : (c.shows || c.ref.why || "").trim();
  const cut = t.length > 54 ? `${t.slice(0, 51).trimEnd()}…` : t;
  return cut.charAt(0).toUpperCase() + cut.slice(1);
}

function plateHtml(c: Card, variant: "" | "square" = ""): string {
  const shape =
    variant === "square" || c.ref.ratio === "1:1"
      ? " plate--square"
      : c.ref.ratio === "9:16"
        ? " plate--tall"
        : "";
  const cls = `plate${shape}`;
  if (c.tier === "pointer" || !c.thumb) {
    return `<span class="${cls} plate--none"><span class="mono">Not reproduced<br>source only</span></span>`;
  }
  return `<button type="button" class="${cls}" data-full="${esc(c.thumb)}" data-cap="${esc(
    `${c.shows} — ${c.credit}`,
  )}" data-src="${esc(c.source)}" aria-label="Enlarge: ${esc(titleOf(c))}">
    <img src="${esc(c.thumb)}" alt="${esc(c.shows)}" loading="lazy">
    <span class="plate__zoom">Enlarge</span>
  </button>`;
}

function cardHtml(c: Card): string {
  return `<figure class="card">
  ${plateHtml(c)}
  <figcaption class="body">
    <h3 class="title">${esc(titleOf(c))}</h3>
    <p class="why">${esc(c.ref.why)}</p>
    <details class="more">
      <summary>Source, credit and rights</summary>
      <div class="more__in">
        <span class="tier tier--${c.tier}">${c.tier}</span>${
          c.ref.dir?.length ? `<span class="tagstrip">direction ${c.ref.dir.join(" + ")}</span>` : ""
        }
        <p class="shows">${esc(c.shows)}</p>
        <p class="meta">${esc(c.from)} · ${esc(c.credit)}${
          c.source ? ` · <a href="${esc(c.source)}" target="_blank" rel="noreferrer">source page</a>` : ""
        }${
          c.thumb && c.tier !== "pointer"
            ? ` · <a href="${esc(c.thumb)}" target="_blank" rel="noreferrer">full image</a>`
            : ""
        }</p>
        <p class="rights${c.cleared ? "" : " no"}">${esc(c.rights)}</p>
      </div>
    </details>
  </figcaption>
</figure>`;
}

/** The lightbox, and the twelve lines that drive it. Internal file, so
 *  script is not a problem; the website's own grid does the same job with
 *  a link, because a server component cannot carry a handler. */
const LIGHTBOX = `<dialog class="lb" id="lb">
  <form method="dialog"><button class="lb__x" value="close">Close</button></form>
  <figure class="lb__fig"><img id="lb-img" src="" alt=""><figcaption class="lb__cap" id="lb-cap"></figcaption></figure>
</dialog>
<script>
(function(){
  var d=document.getElementById('lb'),i=document.getElementById('lb-img'),c=document.getElementById('lb-cap');
  document.addEventListener('click',function(e){
    var b=e.target.closest('.plate[data-full]'); if(!b) return;
    i.src=b.dataset.full; i.alt=b.getAttribute('aria-label')||'';
    var s=b.dataset.src;
    c.innerHTML=(b.dataset.cap||'')+(s?' · <a href="'+s+'" target="_blank" rel="noreferrer">source page</a>':'');
    d.showModal();
  });
  d.addEventListener('click',function(e){ if(e.target===d) d.close(); });
})();
</script>`;

/** What may be drawn, where a case is allowed conceptual artwork. Printed
 *  under the brief rather than beside the references, because it governs
 *  pictures that do not exist yet. Silent on a board that has none. */
function illustrationHtml(b: Board): string {
  if (!b.illustration) return "";
  return `<div class="illus">
    <p class="eyebrow">Conceptual artwork this case may commission</p>
    <ul>${b.illustration.allowed.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
    <p class="illus__mark">${esc(b.illustration.distinguish)}</p>
  </div>`;
}

/* THE DIRECTIONS COME FIRST, ABOVE THE REFERENCES. A board that opens
   with a grid of other people's pictures invites a reader to pick one. A
   board that opens with two or three written directions asks them to
   choose a direction and then look at what carries it, which is the
   decision that actually matters. Each direction prints its own strip of
   the references it rests on, so the argument and the evidence are never
   more than a line apart. */
function directionsHtml(b: Board, cards: Card[]): string {
  const ds = b.directions ?? [];
  if (!ds.length) return "";
  const row = (ids: string[]) =>
    ids
      .map((id) => {
        const c = cards.find((x) => x.ref.id === id);
        return c ? plateHtml(c, "square") : "";
      })
      .join("");
  const rows = (d: Direction) =>
    (
      [
        ["Material", d.material],
        ["Colour", d.colour],
        ["Light", d.light],
        ["Furniture", d.furniture],
        ["Product", d.product],
        ["People", d.people],
        ["Photography", d.photography],
        ["Graphics", d.graphics],
      ] as const
    )
      .filter(([, v]) => v)
      .map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`)
      .join("");
  return `<h2>Visual directions (${ds.length})</h2>
  <p class="note">Each direction is one coherent way this approved experience could look and
  feel. They are alternatives, not stages, and none of them changes what the experience
  does — the strategy, the programme and the spatial principle are identical under all
  of them. <strong>None of these is a TLR project and none has been built.</strong></p>
  <div class="dirs">${ds
    .map(
      (d) => `<section class="dir">
      <p class="dir__id">Direction ${esc(d.id)}</p>
      <h3 class="dir__name">${esc(d.name)}</h3>
      <p class="dir__premise">${esc(d.premise)}</p>
      <dl>${rows(d)}</dl>
      <div class="dir__strip">${row(d.refs)}</div>
    </section>`,
    )
    .join("")}</div>`;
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
${LIGHTBOX}
<div class="wrap">
  <p class="eyebrow">TLR visual research · ${esc(b.model)} · ${esc(b.case.toUpperCase())}</p>
  <h1>${esc(b.title)}</h1>
  <div class="brief">
    <p><strong>${esc(b.brief.move)}</strong></p>
    <p>${esc(b.brief.principle)}</p>
  </div>
  <ul class="look">${b.brief.looking_for.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
  ${illustrationHtml(b)}
  ${directionsHtml(b, cards)}
  <p class="counts"><span>${cards.length} references</span><span>${n(
    "atlas",
  )} from the Atlas</span><span>${n("commons")} licensed</span><span>${n(
    "external",
  )} external, shown not stored</span><span>${n("pointer")} source-only</span></p>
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
    <thead><tr><th>Case</th><th>Board</th><th>Directions</th><th>Refs</th><th>Atlas</th><th>Licensed</th><th>External</th><th>Source only</th></tr></thead>
    <tbody>${boards
      .map(
        ({ b, cards }) =>
          `<tr><td class="mono">${esc(b.case)}</td><td><a class="plain" href="${esc(
            b.case,
          )}.html">${esc(b.title)}</a></td><td>${(b.directions ?? [])
            .map((d) => d.name)
            .join(" · ")}</td><td>${cards.length}</td><td>${
            cards.filter((c) => c.tier === "atlas").length
          }</td><td>${cards.filter((c) => c.tier === "commons").length}</td><td>${
            cards.filter((c) => c.tier === "external").length
          }</td><td>${cards.filter((c) => c.tier === "pointer").length}</td></tr>`,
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
          : ref.external
            ? `e:${ref.external.url}`
            : `p:${ref.pointer?.url}`;
      if (seen.has(key)) {
        problems.push(`${b.case}: ${ref.id} is the same picture as an earlier reference`);
        continue;
      }
      seen.add(key);
      const card = resolve(ref, pool, problems, b);
      if (card) cards.push(card);
    }
    /* NO MINIMUM, AND NO REQUIRED HERO CANDIDATE. Both were checks here
       and both were wrong: a count is a quota, and a quota is an argument
       for keeping a weak reference. A board is as long as its good
       references. What IS checked is that every direction's references
       exist, because a direction naming a picture that is not on the
       board is a direction nobody can see. */
    for (const d of b.directions ?? [])
      for (const id of d.refs)
        if (!cards.some((c) => c.ref.id === id))
          problems.push(`${b.case}/${d.id}: direction cites ${id}, which is not a reference on this board`);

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
        `${cards.filter((c) => c.tier === "external").length} external · ` +
        `${cards.filter((c) => c.tier === "pointer").length} source-only · ` +
        `${(b.directions ?? []).length} directions`,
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
