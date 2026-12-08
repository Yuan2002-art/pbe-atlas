import { readFileSync } from "node:fs";
import { join } from "node:path";

/* ===========================================================================
   The stylesheet a drawing needs, pulled out of the site's own stylesheet.

   WHY THIS EXISTS

   Every conceptual drawing on this site is an SVG whose marks are classed
   and whose colours live in `globals.css` and `tokens.css`. Rendered on
   its own — into a file an external image tool will open — that SVG is a
   page of unstyled black paths, because nothing carries the stylesheet
   with it.

   So a standalone export has to inline the rules. The alternative, a
   second copy of the drawing colours written by hand, is the thing this
   project avoids everywhere else: a second place a value lives is a
   second value, and the day one of them changes they disagree. These
   rules are READ from the stylesheet the site renders, at export time.

   TWO TRANSFORMS, BOTH BECAUSE THE TARGET IS NOT A BROWSER

   `@layer components { … }` is stripped. The cascade-layer rules exist to
   keep component CSS underneath Tailwind's utilities, which is a problem a
   standalone file does not have, and librsvg — what rasterises these — has
   no reason to understand it.

   `var(--x)` is resolved against `tokens.css`'s `:root`, for the same
   reason: a custom property that resolves to nothing paints black, and a
   drawing where every tone collapsed to black would look like a drawing
   rather than like a failure.
   =========================================================================== */

const ROOT = join(process.cwd(), "src", "styles", "tokens.css");
const SHEET = join(process.cwd(), "src", "app", "globals.css");

/** Every `--name: value` in tokens.css's `:root`, flattened. */
function tokens(): Map<string, string> {
  const css = readFileSync(ROOT, "utf8");
  const out = new Map<string, string>();
  for (const m of css.matchAll(/--([a-z0-9-]+)\s*:\s*([^;}]+)[;}]/gi)) {
    if (!out.has(m[1])) out.set(m[1], m[2].trim());
  }
  return out;
}

/** Resolve `var(--x)` and `var(--x, fallback)`, repeatedly, because a
 *  token may be defined in terms of another one. */
function resolve(value: string, vars: Map<string, string>): string {
  let v = value;
  for (let pass = 0; pass < 6 && v.includes("var("); pass++) {
    v = v.replace(/var\(\s*--([a-z0-9-]+)\s*(?:,([^()]*))?\)/gi, (_all, name, fb) => {
      const hit = vars.get(name);
      if (hit !== undefined) return hit;
      return (fb ?? "").trim();
    });
  }
  return v;
}

/** Flat `selector { body }` rules, with `@media`/`@layer`/`@supports`
 *  blocks walked into rather than swallowed.
 *
 *  The selector is the text since the last `;` or `}`, not everything
 *  since the previous rule: a stylesheet opens with `@import` and `@theme`
 *  statements, and taking the whole run made the first selector a
 *  paragraph of them, which matched nothing and swallowed the file. */
function* rules(css: string): Generator<{ sel: string; body: string }> {
  let i = 0;
  while (i < css.length) {
    const open = css.indexOf("{", i);
    if (open < 0) return;
    const run = css.slice(i, open);
    const sel = (run.split(/[;}]/).pop() ?? "").trim();
    let depth = 1;
    let j = open + 1;
    while (j < css.length && depth > 0) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}") depth--;
      j++;
    }
    const body = css.slice(open + 1, j - 1);
    if (sel.startsWith("@")) {
      /* An at-rule's contents are rules too. Only `@layer` is unwrapped —
         a `@media` block's own condition would be lost by flattening it,
         and none of the drawing rules sit inside one. */
      if (/^@layer/.test(sel)) yield* rules(body);
    } else if (sel && !sel.startsWith("/*")) {
      yield { sel, body };
    }
    i = j;
  }
}

/** The classes a drawing uses. Anything whose selector mentions one of
 *  these is carried into the export. */
const DRAWING = /(^|[\s,>+~(])\.(ax|pl|ey|ppl|sw|vg)(\b|[-_])/;

let cached: string | null = null;

/** Every rule the conceptual drawings need, as one flat stylesheet with
 *  the custom properties already resolved. */
export function drawingCss(): string {
  if (cached) return cached;
  const vars = tokens();
  /* Comments are stripped before the scan, because a comment between two
     rules would otherwise be read as part of the next selector. */
  const css = readFileSync(SHEET, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const out: string[] = [];
  for (const { sel, body } of rules(css)) {
    if (!DRAWING.test(sel)) continue;
    const decls = resolve(body, vars)
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .split(";")
      .map((d) => d.trim())
      .filter(Boolean)
      .join("; ");
    if (decls) out.push(`${sel} { ${decls} }`);
  }
  cached = out.join("\n");
  return cached;
}

/** The paper the drawings are drawn on. An image-to-image tool wants an
 *  opaque plate, not a transparent one. */
export function paperColour(): string {
  return resolve("var(--paper)", tokens()) || "#f7f6f2";
}
