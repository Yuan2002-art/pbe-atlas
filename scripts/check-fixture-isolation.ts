/* ===========================================================================
   Fixture isolation check.

   `src/research/view/__fixtures__/` holds synthetic objects used to develop
   component states. They are not research, not data, and must never reach a
   rendered page. This script fails if anything outside the fixtures directory
   imports them.

   The reason for a machine check rather than a convention is in CLAUDE.md: an
   invented plate is how a placeholder once passed for research in this
   project, and a fabricated case later escaped into a research brief. A rule
   that only a person enforces is a rule that eventually is not enforced.

   Run as part of `npm run validate`.
   =========================================================================== */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC = path.join(ROOT, "src");
const FIXTURE_DIR = path.join(SRC, "research", "view", "__fixtures__");

/** Any import specifier that resolves into the fixtures directory. */
const FIXTURE_IMPORT = /from\s+["'][^"']*__fixtures__[^"']*["']|import\s*\(\s*["'][^"']*__fixtures__[^"']*["']/;

function walk(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else if (/\.(ts|tsx|js|jsx|mjs)$/.test(entry.name)) out.push(p);
  }
  return out;
}

function main(): void {
  if (!fs.existsSync(FIXTURE_DIR)) {
    console.log("fixture isolation: no __fixtures__ directory — nothing to check");
    return;
  }

  const offenders: { file: string; line: number; text: string }[] = [];

  for (const file of walk(SRC)) {
    if (file.startsWith(FIXTURE_DIR)) continue; // fixtures may import each other
    const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
    lines.forEach((text, i) => {
      if (FIXTURE_IMPORT.test(text)) {
        offenders.push({ file: path.relative(ROOT, file), line: i + 1, text: text.trim() });
      }
    });
  }

  const fixtureFiles = fs
    .readdirSync(FIXTURE_DIR)
    .filter((f) => /\.(ts|tsx)$/.test(f));

  if (offenders.length === 0) {
    console.log(
      `fixture isolation: OK — ${fixtureFiles.length} fixture file${
        fixtureFiles.length === 1 ? "" : "s"
      } in src/research/view/__fixtures__/, imported by nothing outside it`,
    );
    return;
  }

  console.error("\nfixture isolation: FAILED");
  console.error(
    "Synthetic fixtures must never be imported by rendered code. Offending imports:\n",
  );
  for (const o of offenders) {
    console.error(`  ${o.file}:${o.line}`);
    console.error(`    ${o.text}`);
  }
  console.error("");
  process.exit(1);
}

main();
