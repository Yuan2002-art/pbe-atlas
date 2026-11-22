/* ===========================================================================
   A small, strict Markdown reader — enough for a handoff package, no more.

   WHY PARSE THE PACKAGE RATHER THAN TRANSCRIBE IT

   The brief asks that the app be able to consume future approved packages
   without rewriting all the content by hand. Transcribing a document into
   TypeScript would make the next package a rewrite, and worse, it would make
   the Atlas the author of the Reading layer. Parsing keeps the research the
   source and the Atlas the renderer: if a sentence changes in the package, it
   changes on the page, and nothing in `src/` has an opinion about it.

   WHAT THIS IS NOT

   Not a Markdown implementation. It reads headings, pipe tables, bullets and
   bolded sub-blocks, which is every shape the package actually uses. Anything
   else it leaves as raw text for `marked` to render downstream.

   STRICTNESS IS THE POINT

   Every function returns null or an empty result rather than guessing. The
   reader above it collects what is missing and the page says so, which is the
   same contract `core/snapshot.ts` keeps: a shape the layer cannot read is
   reported, never rendered as a blank.
   =========================================================================== */

export interface MdTable {
  headers: string[];
  rows: string[][];
}

/** Split a document into `## ` sections, keyed by heading text. A leading
 *  block before the first `## ` is keyed as the empty string. */
export function sections(md: string): Map<string, string> {
  const out = new Map<string, string>();
  const parts = md.split(/^## +/m);
  out.set("", parts[0] ?? "");
  for (const part of parts.slice(1)) {
    const nl = part.indexOf("\n");
    const heading = (nl === -1 ? part : part.slice(0, nl)).trim();
    out.set(heading, nl === -1 ? "" : part.slice(nl + 1));
  }
  return out;
}

/** Split a section into `### ` sub-sections, keyed by heading text. */
export function subSections(body: string): Map<string, string> {
  const out = new Map<string, string>();
  const parts = body.split(/^### +/m);
  out.set("", parts[0] ?? "");
  for (const part of parts.slice(1)) {
    const nl = part.indexOf("\n");
    const heading = (nl === -1 ? part : part.slice(0, nl)).trim();
    out.set(heading, nl === -1 ? "" : part.slice(nl + 1));
  }
  return out;
}

/**
 * Find a section whose heading contains `needle`, case-insensitively.
 * Headings in the package are numbered ("## 3. Clusters K1–K7"), and a reader
 * that matched them exactly would break on the next package's renumbering.
 */
export function findSection(map: Map<string, string>, needle: string): string | null {
  const want = needle.toLowerCase();
  for (const [heading, body] of map) {
    if (heading.toLowerCase().includes(want)) return body;
  }
  return null;
}

const SEPARATOR = /^\s*\|?[\s:|-]+\|[\s:|-]*$/;

/** Read the FIRST pipe table in a block. Returns null when there is none, or
 *  when the table has no separator row — a shape this reader will not guess at. */
export function table(body: string): MdTable | null {
  const lines = body.split("\n");
  for (let i = 0; i < lines.length - 1; i += 1) {
    if (!lines[i].trim().startsWith("|")) continue;
    if (!SEPARATOR.test(lines[i + 1])) continue;
    const headers = cells(lines[i]);
    const rows: string[][] = [];
    for (let j = i + 2; j < lines.length; j += 1) {
      if (!lines[j].trim().startsWith("|")) break;
      const r = cells(lines[j]);
      /* A row that does not match the header width is a malformed row, not a
         row with blanks. It is dropped and the caller can see the shortfall
         in the row count. */
      if (r.length === headers.length) rows.push(r);
    }
    return { headers, rows };
  }
  return null;
}

/**
 * Every pipe table in a block, in order.
 *
 * `table()` reads the first one, which is right for a section that carries a
 * single table. Several sections of the Final Demonstration carry two or
 * three — the Hero's format test and its participant journey sit under one
 * heading — and reading only the first silently dropped the journey.
 */
export function tables(body: string): MdTable[] {
  const out: MdTable[] = [];
  const lines = body.split("\n");
  let i = 0;
  while (i < lines.length - 1) {
    if (!lines[i].trim().startsWith("|") || !SEPARATOR.test(lines[i + 1])) {
      i += 1;
      continue;
    }
    const headers = cells(lines[i]);
    const rows: string[][] = [];
    let j = i + 2;
    for (; j < lines.length; j += 1) {
      if (!lines[j].trim().startsWith("|")) break;
      const r = cells(lines[j]);
      if (r.length === headers.length) rows.push(r);
    }
    out.push({ headers, rows });
    i = j;
  }
  return out;
}

/**
 * Claim references of the form `[C-H01 · First-party / Interested]`, returned
 * as the ref and the legend it was cited under.
 *
 * The demonstration cites its evidence this way in running prose. The refs
 * are a traceability layer, not reading matter, so pages strip them with
 * `withoutClaimRefs()` and show the legends as their own mark.
 */
export function claimRefs(text: string): { ref: string; legend: string }[] {
  const out: { ref: string; legend: string }[] = [];
  const re = /\[([A-Z]+-[A-Z0-9]+)\s*·\s*([^\]]+)\]/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    out.push({ ref: m[1], legend: m[2].trim() });
  }
  return out;
}

/** The same prose with those bracketed references removed. */
export function withoutClaimRefs(text: string): string {
  return text
    .replace(/\s*\[[A-Z]+-[A-Z0-9]+\s*·\s*[^\]]+\]/g, "")
    .replace(/\s+([.,;])/g, "$1")
    .trim();
}

function cells(line: string): string[] {
  const t = line.trim();
  const inner = t.startsWith("|") ? t.slice(1) : t;
  const body = inner.endsWith("|") ? inner.slice(0, -1) : inner;
  return body.split("|").map((c) => c.trim());
}

/** Top-level `- ` bullets, with their continuation lines folded in. Nested
 *  bullets are kept inside their parent rather than promoted. */
export function bullets(body: string): string[] {
  const out: string[] = [];
  let current: string | null = null;
  for (const line of body.split("\n")) {
    if (/^- /.test(line)) {
      if (current !== null) out.push(current.trim());
      current = line.slice(2);
    } else if (current !== null && line.trim() !== "" && /^\s+/.test(line)) {
      current += " " + line.trim();
    } else if (current !== null && line.trim() === "") {
      out.push(current.trim());
      current = null;
    } else if (current !== null && !line.trim().startsWith("|")) {
      current += " " + line.trim();
    }
  }
  if (current !== null) out.push(current.trim());
  return out.filter(Boolean);
}

/**
 * Blocks introduced by a bolded line on its own — the shape every gap uses:
 *
 *     **Fact Base**
 *     - one
 *     - two
 *
 * Returns heading → body, so a caller can ask for "Counter-evidence" without
 * knowing where it sits in the document.
 */
export function boldBlocks(body: string): Map<string, string> {
  const out = new Map<string, string>();
  const re = /^\*\*(.+?)\*\*[^\n]*$/gm;
  const marks: { name: string; from: number; to: number }[] = [];
  let m: RegExpExecArray | null;
  while ((m = re.exec(body)) !== null) {
    marks.push({ name: m[1].trim(), from: m.index, to: m.index + m[0].length });
  }
  marks.forEach((mark, i) => {
    const end = i + 1 < marks.length ? marks[i + 1].from : body.length;
    out.set(mark.name, body.slice(mark.to, end).trim());
  });
  return out;
}

/** Every Research Core evidence id mentioned in a string, in order, deduped. */
export function evidenceIds(text: string): string[] {
  const found = text.match(/\b(?:MKT|BRD|EXP|AGY|SGE|SRC)-[A-Z]*-?\d{3,}\b/g) ?? [];
  return Array.from(new Set(found));
}

/**
 * Strip parentheticals that are nothing but a list of evidence ids, wherever
 * they appear, so prose can be shown without ids and the ids shown as their
 * own layer.
 *
 * Deliberately narrow: the parenthesis must contain ONLY ids, separators and
 * a leading "e.g.". "(filings and brand pages for On, Amer Sports, Nike,
 * adidas)" is a real aside and survives; "(BRD-ARC-000007, BRD-ARC-000008)"
 * does not. Getting this wrong in the other direction would delete the half
 * of a sentence that says who said it.
 */
export function withoutIds(text: string): string {
  return text
    .replace(
      /\s*\(\s*(?:e\.g\.\s*)?(?:(?:MKT|BRD|EXP|AGY|SGE|SRC)-[A-Z]*-?\d{3,}[;,]?\s*)+\)/g,
      "",
    )
    .replace(/\s+([.,;])/g, "$1")
    .trim();
}

/** Upper-case the first letter, for a clause lifted out of mid-sentence. */
export function sentence(text: string): string {
  const t = text.trim();
  return t ? t[0].toUpperCase() + t.slice(1) : t;
}

/** `**bold**` → text, `*em*` → text, `` `code` `` → text. For the short strings
 *  that go into table cells and chips, where inline HTML would be noise. */
export function plain(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/`(.+?)`/g, "$1")
    .trim();
}

/** A trailing `*(interpretation)*` or `Confidence: medium.` marker, pulled out
 *  so the page can style the claim and its hedge differently. */
export function confidenceOf(text: string): string | null {
  const m = /Confidence:\s*([a-z ]+?)\./i.exec(text);
  return m ? m[1].trim() : null;
}
