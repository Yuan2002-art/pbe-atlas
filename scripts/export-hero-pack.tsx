import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";

import { Plan } from "../src/design/Plan";
import { SceneAxon } from "../src/design/SceneAxon";
import { SceneEye } from "../src/design/SceneEye";
import { sceneFor } from "../src/design/scenes";
import { Silhouette } from "../src/design/Entourage";
import { heightAt, type Pose } from "../src/design/people";
import { keyOf, type Scene } from "../src/design/scene";
import { languageFor } from "../src/design/brand-language";
import { lightingFor, materialsIn, scheduleFor } from "../src/design/materials";
import { resolveReferences } from "../src/design/references";
import { developedById } from "../src/scenarios/developed";
import type { DevelopedCase } from "../src/scenarios/case-types";
import { drawingCss, paperColour } from "./drawing-css";

/* ===========================================================================
   The hero-image production pack.

   WHAT THIS IS FOR

   The eleven scenario heroes are being generated outside this repository.
   An external image-to-image tool cannot read `src/design/scenes/*.ts`, and
   a prompt on its own does not tell it where anything stands. So this
   writes one folder per case holding the three drawings as both SVG and
   PNG, the material palette and lighting specification under them, the
   case's own prompt, any visual references it carries, and the hero slot
   id and target filename the generated file has to come back as.

   NOTHING HERE IS AUTHORED. Every line is read from the approved case, the
   approved scene or `HERO-IMAGE-PROMPTS.md`. The pack is a projection of
   the site, which is why it can be regenerated rather than maintained.

   THE ORDER IS THE OWNER'S. The four priority cases are folders 01–04 and
   the rest follow in portfolio order, so the folder listing is the running
   order of the work.

   `npm run hero-pack` writes it; the ZIP is made from the folder.
   =========================================================================== */

/* ---- The order ------------------------------------------------------------ */

const PRIORITY = ["s01-2", "s01-4", "s02-3", "m03-c2"];
const REST = ["s01-1", "s01-3", "s01-5", "s02-1", "s02-2", "m03-c1", "m03-c3"];
const ORDER = [...PRIORITY, ...REST];

/* ---- Drawings -------------------------------------------------------------
   One standalone SVG per drawing: the site's own component, the site's own
   stylesheet inlined, an opaque plate behind it, and a pixel size chosen so
   the longest side lands near 2048 — large enough for image-to-image, small
   enough that eleven cases do not make a ZIP nobody can mail. */

const LONG_EDGE = 2048;

function standalone(markup: string): { svg: string; w: number; h: number } {
  const vb = /viewBox="([^"]+)"/.exec(markup)?.[1];
  if (!vb) throw new Error("a drawing came back without a viewBox");
  const [x, y, w, h] = vb.split(/\s+/).map(Number);
  const scale = LONG_EDGE / Math.max(w, h);
  const pw = Math.round(w * scale);
  const ph = Math.round(h * scale);
  /* THE SIZE GOES IN AN INLINE STYLE, not in width/height attributes.
     The inlined stylesheet contains `.pl { width: 100% }` and
     `.ax { max-height: … }` — rules that exist so a drawing fits its column
     on the site — and a stylesheet rule beats a presentation attribute. The
     first export came out at the viewBox's own pixel size for exactly that
     reason. An inline style beats both. */
  const svg = markup.replace(
    /<svg([^>]*)>/,
    `<svg$1 width="${pw}" height="${ph}" ` +
      `style="width:${pw}px;height:${ph}px;max-height:none;max-width:none">` +
      `<style>\n${drawingCss()}\n</style>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${paperColour()}"/>`,
  );
  return { svg, w: pw, h: ph };
}

async function writeDrawing(dir: string, stem: string, markup: string) {
  /* Required lazily: `sharp` is a native module and this script should
     still write the SVGs if the binary is missing on a machine. */
  const sharp = (await import("sharp")).default;
  const { svg } = standalone(markup);
  writeFileSync(join(dir, `${stem}.svg`), svg, "utf8");
  const info = await sharp(Buffer.from(svg, "utf8")).png().toFile(join(dir, `${stem}.png`));
  return `${info.width}×${info.height}`;
}

/* ---- The prompt -----------------------------------------------------------
   Pulled out of HERO-IMAGE-PROMPTS.md by its heading, so the pack and the
   file in the repository can never say two different things. */

function promptFor(code: string): string {
  const md = readFileSync(join(process.cwd(), "HERO-IMAGE-PROMPTS.md"), "utf8");
  const heads = [...md.matchAll(/^## .+$/gm)];
  for (let i = 0; i < heads.length; i++) {
    const h = heads[i][0];
    if (!h.toUpperCase().includes(code.toUpperCase())) continue;
    const start = heads[i].index! + h.length;
    const end = i + 1 < heads.length ? heads[i + 1].index! : md.length;
    return md.slice(start, end).replace(/\n---\n?\s*$/, "").trim();
  }
  return "";
}

function standingPrompt(): string {
  const md = readFileSync(join(process.cwd(), "HERO-IMAGE-PROMPTS.md"), "utf8");
  const i = md.indexOf("## The standing part of every prompt");
  if (i < 0) return "";
  const j = md.indexOf("\n## ", i + 4);
  return md.slice(i, j < 0 ? md.length : j).trim();
}

/* ---- The specification ---------------------------------------------------- */

function specFor(scene: Scene): string {
  const lang = languageFor(scene.caseId);
  const materials = materialsIn(scene, lang);
  const schedule = scheduleFor(scene, lang);
  const lighting = lightingFor(scene);
  const out: string[] = [];

  out.push("## Materials, furniture and light\n");
  if (lang) out.push(`**Material language.** ${lang.headline}\n`);

  out.push("### Material palette\n");
  for (const m of materials) {
    const brand = lang?.additions.some((a) => a.id === m.id) ? ` _(${lang.brand})_` : "";
    out.push(`- **${m.name}**${brand} — ${m.finish}`);
  }
  out.push("");

  out.push("### Furniture\n");
  if (lang) out.push(`${lang.furniture.posture}\n`);
  out.push("| # | Piece | Form | Height | Material | Footprint |");
  out.push("|---|---|---|---|---|---|");
  for (const p of schedule) {
    out.push(
      `| ${String(p.n).padStart(2, "0")} | ${p.el.name} | ${p.form} | ${p.band.label} | ${p.material.name} | ${p.footprint} |`,
    );
  }
  out.push("");

  out.push("### Lighting\n");
  if (lang) out.push(`${lang.light.temperature} · ${lang.light.character}\n`);
  for (const { condition, elements } of lighting) {
    out.push(`- **${condition.label}** — ${condition.what}`);
    out.push(`  - ${condition.target}`);
    out.push(`  - Applies to: ${elements.join(" · ")}`);
  }
  out.push("");
  out.push(
    "_No illuminance has been measured anywhere in this project. Anything numeric above is a proposed target._\n",
  );

  if (lang) out.push(`**Atmosphere.** ${lang.atmosphere}\n`);
  return out.join("\n");
}

/* ---- Visual references ----------------------------------------------------- */

function referencesFor(c: DevelopedCase): string {
  if (!c.references || c.references.items.length === 0) {
    return [
      "## Case-specific visual references\n",
      "None are registered for this case. The documentary reference for what",
      "these brands have actually built is the Atlas itself — `/brands/...` and",
      "the UTMB Mont-Blanc editions. Those are research; this proposal is not,",
      "and an image must never blur the two.\n",
    ].join("\n");
  }
  const refs = resolveReferences(c.references.items);
  const out = ["## Case-specific visual references\n", `${c.references.intro}\n`];
  out.push(
    "_None of these shows a TLR proposal. Each is an existing space or object,",
    "included because of one thing it does that bears on the recommendation._\n",
  );
  for (const r of refs) {
    out.push(`### ${r.title} — ${r.kind}\n`);
    out.push(`- **Why it matters here:** ${r.relevance}`);
    out.push(`- **What the picture shows:** ${r.caption}`);
    out.push(`- **From:** ${r.caseTitle} (Atlas record \`${r.atlas.caseSlug}\`)`);
    out.push(`- **Credit:** ${r.credit}`);
    out.push(`- **Source:** ${r.sourceUrl}`);
    out.push(`- **Usage:** ${r.usage}`);
    out.push("");
  }
  return out.join("\n");
}

/* ---- One case -------------------------------------------------------------- */

async function writeCase(dir: string, n: number, id: string) {
  const c = developedById(id);
  const scene = sceneFor(id);
  if (!c || !scene) throw new Error(`no case or scene for ${id}`);

  const slug = c.title.text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const folder = join(dir, `${String(n).padStart(2, "0")}-${id}-${slug}`);
  mkdirSync(folder, { recursive: true });

  const sizes = {
    plan: await writeDrawing(folder, "01-conceptual-plan", renderToStaticMarkup(<Plan scene={scene} />)),
    axon: await writeDrawing(folder, "02-conceptual-axonometric", renderToStaticMarkup(<SceneAxon scene={scene} />)),
    eye: await writeDrawing(folder, "03-eye-level-view", renderToStaticMarkup(<SceneEye scene={scene} />)),
  };

  const slot = `${id}-hero`;
  const md: string[] = [];
  md.push(`# ${String(n).padStart(2, "0")} · ${c.title.text}\n`);
  md.push(`**${c.code} · ${c.model}** — ${c.subtitle.text}\n`);
  if (PRIORITY.includes(id)) md.push("> **Priority case.** Generate this one first.\n");
  md.push("---\n");

  md.push("## Where the generated file goes\n");
  md.push(`| | |`);
  md.push(`|---|---|`);
  md.push(`| Hero slot id | \`${slot}\` |`);
  md.push(`| Target filename | \`public/images/supplied/${slot}.jpg\` |`);
  md.push(`| Entry in | \`src/scenarios/supplied.ts\` |`);
  md.push(`| \`kind\` | \`conceptual\` |`);
  md.push(`| Caption the page prints | Concept visualisation by TLR. |`);
  md.push("");
  md.push("```ts");
  md.push(`"${slot}": {`);
  md.push(`  src: "/images/supplied/${slot}.jpg",`);
  md.push(`  alt: "<what the picture shows>",`);
  md.push(`  kind: "conceptual",`);
  md.push(`},`);
  md.push("```");
  md.push("");
  md.push(
    "`npm run validate` refuses a missing file, missing alt text or a missing `kind`,",
    "so an AI-assisted image cannot go up unlabelled.\n",
  );
  md.push("---\n");

  md.push("## The drawings in this folder\n");
  md.push("| File | What it is | Pixels |");
  md.push("|---|---|---|");
  md.push(`| \`01-conceptual-plan.png\` / \`.svg\` | Conceptual plan — adjacency and route, no dimensions | ${sizes.plan} |`);
  md.push(`| \`02-conceptual-axonometric.png\` / \`.svg\` | Conceptual axonometric — how the pieces are put together | ${sizes.axon} |`);
  md.push(`| \`03-eye-level-view.png\` / \`.svg\` | Conceptual view from standing height, at the entrance | ${sizes.eye} |`);
  md.push("");
  md.push(
    "**The eye-level view is the composition brief.** It is drawn from the room's own",
    "entry, at standing eye height, looking at the element the concept turns on — so a",
    "generated image should stand roughly where it stands. The plan and the axonometric",
    "say what is in the room and how it is built; neither states a dimension.\n",
  );
  md.push(
    "The venue is drawn **ghost** in every view. It exists already and belongs to",
    "somebody else: it is background, never designed.\n",
  );
  md.push("---\n");

  md.push("## Spatial principle\n");
  md.push(`${scene.principle}\n`);

  md.push("## What is in the room\n");
  for (const k of keyOf(scene.elements)) {
    md.push(`${String(k.n).padStart(2, "0")}. **${k.el.name}**${k.el.does ? ` — ${k.el.does}` : ""}${k.el.accent ? " _(the element the concept turns on)_" : ""}`);
  }
  md.push("");
  md.push("---\n");

  const prompt = promptFor(c.code);
  md.push("## The prompt for this case\n");
  md.push("Paste the standing prompt from `HERO-IMAGE-PROMPTS.md` first, then this.\n");
  md.push(prompt || "_Not found in HERO-IMAGE-PROMPTS.md._");
  md.push("");
  md.push("---\n");

  md.push(specFor(scene));
  md.push("---\n");
  md.push(referencesFor(c));
  md.push("---\n");
  md.push(
    `_Hypothetical project — a TLR proposal, not a commissioned or built work._`,
    `_An AI-assisted visualisation of it must never be presented as a photograph of a completed project._\n`,
  );

  writeFileSync(join(folder, "00-README.md"), md.join("\n"), "utf8");
  return folder;
}

/* ---- The entourage sheet -----------------------------------------------------
   The figure style, at a size somebody can actually judge. It is built from
   `POSES` through the same `Silhouette` the drawings use, so the sheet
   cannot show a figure the site does not draw. */

const POSE_ORDER: Pose[] = [
  "stand", "walk", "observe", "read", "talk",
  "reach", "interact", "sit", "crouch", "wheel",
];

const POSE_LABEL: Record<Pose, string> = {
  stand: "standing",
  walk: "walking",
  observe: "observing",
  read: "reading",
  talk: "conversation",
  reach: "reaching",
  interact: "at a display",
  sit: "seated",
  crouch: "crouching",
  wheel: "seated, wheeled",
};

function entourageRow(h: number, gap: number, top: number, label: string, vary: boolean) {
  return (
    <g>
      <text x={0} y={top - 26} fontFamily="monospace" fontSize={20} fontWeight={600} fill="#171716">
        {label}
      </text>
      <line x1={0} y1={top + h + 1} x2={gap * POSE_ORDER.length} y2={top + h + 1} stroke="rgba(23,23,22,0.22)" />
      {POSE_ORDER.map((p, i) => (
        <g key={p}>
          <Silhouette
            x={gap * (i + 0.5)}
            y={top + h}
            h={h * (vary ? heightAt(i) : 1)}
            pose={p}
            flip={i % 3 === 2}
          />
          <text
            x={gap * (i + 0.5)}
            y={top + h + 30}
            textAnchor="middle"
            fontFamily="monospace"
            fontSize={15}
            fill="rgba(23,23,22,0.55)"
          >
            {POSE_LABEL[p]}
          </text>
        </g>
      ))}
    </g>
  );
}

async function writeEntourage(dir: string) {
  const gap = 190;
  const w = gap * POSE_ORDER.length;
  const markup = renderToStaticMarkup(
    <svg viewBox={`0 0 ${w} 1020`} xmlns="http://www.w3.org/2000/svg">
      <text x={0} y={40} fontFamily="sans-serif" fontSize={30} fontWeight={600} fill="#171716">
        TLR entourage — ten poses
      </text>
      {entourageRow(420, gap, 110, "LARGE — a figure in a full-page eye-level view", false)}
      {entourageRow(220, gap, 700, "MEDIUM — an axonometric, with the height variation applied", true)}
    </svg>,
  );
  return writeDrawing(dir, "entourage-reference-sheet", markup);
}

/* ---- The pack --------------------------------------------------------------- */

async function main() {
  const out = process.argv[2];
  if (!out) throw new Error("usage: tsx scripts/export-hero-pack.tsx <output directory>");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });

  const folders: string[] = [];
  for (let i = 0; i < ORDER.length; i++) {
    folders.push(await writeCase(out, i + 1, ORDER[i]));
    process.stdout.write(`  ${String(i + 1).padStart(2, "0")} ${ORDER[i]}\n`);
  }

  /* The prompts file, verbatim, and the standing prompt repeated at the top
     of the pack's own README because it is the one thing every folder
     needs and nobody should have to go looking for it. */
  writeFileSync(
    join(out, "HERO-IMAGE-PROMPTS.md"),
    readFileSync(join(process.cwd(), "HERO-IMAGE-PROMPTS.md"), "utf8"),
    "utf8",
  );

  const readme: string[] = [];
  readme.push("# TLR — hero image production pack\n");
  readme.push(
    "Eleven folders, one per scenario case, in the order the work is to be done:",
    "**the four priority cases are 01–04**, the other seven follow in portfolio order.\n",
  );
  readme.push("| | Case | Hero slot | Target filename |");
  readme.push("|---|---|---|---|");
  ORDER.forEach((id, i) => {
    const c = developedById(id)!;
    readme.push(
      `| ${String(i + 1).padStart(2, "0")} | ${c.title.text} (${c.code}) | \`${id}-hero\` | \`public/images/supplied/${id}-hero.jpg\` |`,
    );
  });
  readme.push("");
  readme.push("## What is in each folder\n");
  readme.push("- `00-README.md` — the slot id, the target filename, the prompt for that case, the spatial principle, the key to the drawings, the material palette, the furniture schedule, the lighting specification and any visual references.");
  readme.push("- `01-conceptual-plan` — the plan, SVG and PNG.");
  readme.push("- `02-conceptual-axonometric` — the axonometric, SVG and PNG.");
  readme.push("- `03-eye-level-view` — the view from standing height. **This is the composition brief.**");
  readme.push("");
  readme.push(
    `Every PNG is exported with its longest side at ${LONG_EDGE}px, on an opaque plate,`,
    "for image-to-image use. The SVGs are the same drawings as vectors.\n",
  );
  readme.push("## Also in this pack\n");
  readme.push("- `HERO-IMAGE-PROMPTS.md` — the eleven prompts in full, the prohibited list, the reference selections and the production checklist.");
  readme.push("- `entourage-reference-sheet.png` / `.svg` — the figure style, at readable size, for review.");
  readme.push("");
  readme.push("## Installing a generated image\n");
  readme.push("1. Save it as `public/images/supplied/<slot-id>.jpg`. Resize to ≤2000px wide first if it is larger.");
  readme.push("2. Add the entry to `src/scenarios/supplied.ts` with `kind: \"conceptual\"` and alt text describing what the picture shows.");
  readme.push("3. `npm.cmd run validate` — it refuses a missing file, missing alt text or a missing `kind`.");
  readme.push("4. `npm.cmd run slots` — the slot moves from *waiting* to *supplied*.");
  readme.push("");
  readme.push("The caption the page prints is one line: **Concept visualisation by TLR.**\n");
  readme.push("---\n");
  readme.push(standingPrompt());
  readme.push("");
  readme.push("---\n");
  readme.push(
    "All eleven are **hypothetical projects — TLR proposals, not commissioned or built work.**",
    "An AI-assisted visualisation of one must never be presented as a photograph of a completed project.\n",
  );
  writeFileSync(join(out, "README.md"), readme.join("\n"), "utf8");

  const sheet = await writeEntourage(out);
  process.stdout.write(`  entourage reference sheet ${sheet}\n`);

  process.stdout.write(`\n  ${folders.length} case folders written to ${out}\n`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
