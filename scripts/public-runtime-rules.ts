/* ===========================================================================
   What may not appear in the committed public-runtime export.

   One list, imported by the script that writes the export and by the check
   that `npm run validate` runs over it. Two copies of a rule like this is how
   a scanner ends up passing an asset the other would have stopped.

   This module is pure: no filesystem, no side effects, nothing to run.
   =========================================================================== */

export interface Rule {
  name: string;
  re: RegExp;
  /** Files this pattern is allowed in, and why — see the notes below. */
  allowedIn?: string[];
}

export const EXPORT_FILES = [
  "strategy.json",
  "demonstration.json",
  "research-core.json",
  "research-reading.json",
] as const;

const RESEARCH = ["research-core.json", "research-reading.json"];

export const FORBIDDEN: Rule[] = [
  /* `t00u` is the export script's own redaction marker — see the note above
     `redactTurnIds` in `export-public-runtime.ts`. Every real session id
     still fails. */
  { name: "owner turn / task id", re: /\bt(?!00u\b)\d{2}u\b/i },
  { name: "theme code F1-F6", re: /(?<![A-Za-z0-9])F[1-6](?![A-Za-z0-9])/ },
  { name: "node code N1-N12", re: /(?<![A-Za-z0-9])N(?:[1-9]|1[0-2])(?![A-Za-z0-9])/ },
  { name: "OD/MD/BD code", re: /\b(?:OD|MD|BD)-\d+/ },
  { name: "private path", re: /[A-Za-z]:\\Users\\|\/Users\/[a-z]|\/home\/[a-z]|雪城/ },
  {
    name: "package path",
    re: /(?:framework-handoff|research-handoff|research-snapshot|demonstration-handoff)[\/\\]/i,
  },
  { name: "confidential marking", re: /\bconfidential\b|do not distribute/i },
  /* The four withheld evidence ids. They are allowed in the Core export
     because that is where their tombstones live, and a tombstone is an id and
     a research status with every content field emptied — which is what keeps
     the withheld count on the page truthful. */
  { name: "withheld record id", re: /\bMKT-000031\b|\bMKT-00007[789]\b/, allowedIn: ["research-core.json"] },
  { name: "agent name", re: /\bclaude\b|\bgpt-?\d|\banthropic\b|\bopenai\b/i },
  /* SRC ids are the Research layer's own published citations: `/research`
     prints them beside each source, by owner decision, and has since that
     layer was built. They are forbidden in the Strategy exports, where no
     view model has any business carrying one. */
  { name: "SRC id", re: /\bSRC-\d{4,}\b/, allowedIn: RESEARCH },
  /* Likewise evidence ids: the Reading cites them and the research pages
     resolve and print them. Strategy never does. */
  { name: "evidence id", re: /\b(?:MKT|EXP|SGE|BRD|AGY)-\d{6}\b/, allowedIn: RESEARCH },
];

export interface Hit {
  rule: string;
  match: string;
  context: string;
}

/** Every forbidden pattern that appears in one export file's serialised text. */
export function scanExport(file: string, json: string): Hit[] {
  const hits: Hit[] = [];
  for (const rule of FORBIDDEN) {
    if (rule.allowedIn?.includes(file)) continue;
    const m = json.match(rule.re);
    if (!m) continue;
    const i = json.indexOf(m[0]);
    hits.push({
      rule: rule.name,
      match: m[0],
      context: json.slice(Math.max(0, i - 70), i + 70).replace(/\s+/g, " "),
    });
  }
  return hits;
}
