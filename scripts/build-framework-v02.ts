/* ===========================================================================
   Build the committed Framework v0.2 export.

   `framework-v02-handoff/` is the owner-approved v0.2 authority package
   (owner brief t172u, 2026-12-01). Like the other five imports it is NOT
   committed, so the site cannot read it on Vercel. This script reads it
   once and writes `src/data/framework-v02.json`, which IS committed and is
   what the site imports.

   Same contract as `build-portfolio.ts`:

     - Nothing is summarised. Every string here is copied out of the
       package; the only things this file writes are the case ids that say
       which opportunity belongs to which developed case, and those are a
       mapping, not a claim.
     - v0.1 is untouched. The v0.2 readings sit beside the v0.1 engine
       output; they never rewrite it. OD-12: new records, never overwrite.
     - `npm run validate` fails if the package is newer than this export.

   Usage:  npm run build-framework-v02
   =========================================================================== */

import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const PKG = join(ROOT, "framework-v02-handoff");
const OUT = join(ROOT, "src", "data", "framework-v02.json");

const RUN_NIKE = "run-01-nike-f1-deep-2026-12-01";
const RUN_HOKA = "run-02-hoka-utmb-2026-12-01";
const RUN_ARC = "run-03-arcteryx-technical-credibility-2026-12-01-r2";

/* ---------------------------------------------------------------------------
   Which developed case each opportunity belongs to.

   This is the one piece of knowledge the package does not carry: the runs
   name their own contexts (S01-2, C2, M02 …) and the site names routes
   (`/scenarios/s01-2`). The mapping is written here, once, rather than in
   every component that needs it.
   ------------------------------------------------------------------------ */
const CASE_OF: Record<string, string> = {
  "NF-OP-01": "s01-2",
  "NF-OP-02": "s01-2",
  "NF-OP-03": "s01-2",
  "NF-OP-04": "s01-2",
  "NF-OP-05": "s01-2",
  "NF-OP-06": "s01-2",
  "NF-OP-07": "s01-4",
  "HK-OP-01": "s02-3",
  "HK-OP-02": "s02-3",
  "HK-OP-03": "s02-3",
  "AX-OP-01": "m03-c2",
  "AX-OP-02": "m03-c3",
  "AX-OP-03": "s02-2",
  "AX-OP-04": "m03-c1",
};

function read(...parts: string[]): string {
  return readFileSync(join(PKG, ...parts), "utf8");
}

function jsonl(...parts: string[]): Record<string, unknown>[] {
  return read(...parts)
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .map((l) => JSON.parse(l) as Record<string, unknown>);
}

/** The package was written on a machine whose encoding mangled one "§".
 *  Repairing a rendered pointer is presentation, not content. */
function clean(s: string): string {
  return s.replace(/[�禮]+\s*6/g, "§6").replace(/\s+$/g, "");
}

/** Rows of a GitHub-flavoured markdown table, by its heading. */
function table(md: string, heading: string, which = 0): string[][] {
  const at = md.indexOf(heading);
  if (at < 0) throw new Error(`heading not found: ${heading}`);
  const after = md.slice(at + heading.length);
  const blocks: string[][] = [];
  let current: string[] | null = null;
  for (const line of after.split("\n")) {
    const t = line.trim();
    if (t.startsWith("|")) {
      if (!current) {
        current = [];
        blocks.push(current);
      }
      current.push(t);
    } else if (current && t === "") {
      current = null;
    } else if (current) {
      current = null;
    }
    if (blocks.length > which + 1) break;
  }
  const block = blocks[which];
  if (!block) throw new Error(`no table ${which} under ${heading}`);
  return block
    .filter((l) => !/^\|[\s:|-]+\|$/.test(l))
    .slice(1)
    .map((l) =>
      l
        .replace(/^\||\|$/g, "")
        .split("|")
        .map((c) => clean(c.trim())),
    );
}

/** One `## n. Heading` section of a markdown file, body only. */
function section(md: string, startsWith: string): string {
  const lines = md.split("\n");
  const i = lines.findIndex((l) => l.startsWith("## ") && l.includes(startsWith));
  if (i < 0) throw new Error(`section not found: ${startsWith}`);
  const rest = lines.slice(i + 1);
  const j = rest.findIndex((l) => l.startsWith("## "));
  return clean((j < 0 ? rest : rest.slice(0, j)).join("\n").trim());
}

function newestMtime(dir: string): number {
  let newest = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const s = statSync(p);
    newest = Math.max(newest, s.isDirectory() ? newestMtime(p) : s.mtimeMs);
  }
  return newest;
}

/* ------------------------------------------------------------------------ */

function main() {
  if (!existsSync(PKG)) {
    console.error(
      "framework-v02-handoff/ is not installed. The committed export in\n" +
        "src/data/framework-v02.json is what the site reads; nothing to rebuild.",
    );
    process.exit(1);
  }

  const methodology = read(
    "01-methodology",
    "tlr-v02-authority-methodology-2026-12-01.md",
  );
  const rulesMd = read(
    "02-terms-and-rules",
    "tlr-v02-authority-decision-rules-2026-12-01.md",
  );

  /* ---- The two readings, and the three output states ------------------- */

  const outputStates = table(methodology, "## 4. Output states").map(
    ([name, says, conditions]) => ({ name, says, conditions }),
  );

  const targetGroupMatch = table(methodology, "## 2. Target-group evidence").map(
    ([value, meaning, example]) => ({ value, meaning, example }),
  );

  const valueFields = table(
    methodology,
    "## 3. Brand Positioning, Price Point, Experience Access",
  ).map(([name, records, filledBy]) => ({ name, records, filledBy }));

  const routing = table(rulesMd, "## 2. Routing at a glance");

  /* ---- Decision rules DR-1 to DR-20 ------------------------------------ */

  const rules = table(rulesMd, "## 1. Rules").map(
    ([id, status, od, rule, difference]) => ({ id, status, od, rule, difference }),
  );

  /* ---- The runs, and what each one judged about rights ----------------- */

  const runs = [
    { id: "RUN-01-NIKE-F1", folder: RUN_NIKE, brand: "Nike", context: "Formula 1, 2027 uniform programme" },
    { id: "RUN-02-HOKA-UTMB", folder: RUN_HOKA, brand: "HOKA", context: "UTMB Mont-Blanc race week" },
    { id: "RUN-03-ARCTERYX-TC", folder: RUN_ARC, brand: "Arc'teryx", context: "Four contexts, judged separately" },
  ].map((r) => {
    const report = read("04-runs", r.folder, "run-report.md");
    return {
      ...r,
      rights: section(report, "Rights judgement for this case"),
      clientSummary: section(report, "Client-facing summary"),
      stateProposal: section(report, "State proposal"),
    };
  });

  /* ---- The fourteen opportunities -------------------------------------- */

  const gaps = [
    ...jsonl("04-runs", RUN_NIKE, "gap-register.jsonl"),
    ...jsonl("04-runs", RUN_HOKA, "gap-register.jsonl"),
    ...jsonl("04-runs", RUN_ARC, "gap-register.jsonl"),
  ];
  const gapById = new Map(gaps.map((g) => [String(g.gap_id), g]));

  const raw = [
    ...jsonl("04-runs", RUN_NIKE, "opportunity-map.jsonl").map((o) => ({ o, run: "RUN-01-NIKE-F1" })),
    ...jsonl("04-runs", RUN_HOKA, "opportunity-map.jsonl").map((o) => ({ o, run: "RUN-02-HOKA-UTMB" })),
    ...jsonl("04-runs", RUN_ARC, "opportunity-map.jsonl").map((o) => ({ o, run: "RUN-03-ARCTERYX-TC" })),
  ];

  /* ---- Descriptions that are references, not descriptions ---------------
     Four of the fourteen have a bare claim id where the prose should be —
     `"description": "P04C-018"` — because the run's own map points at the
     claim register rather than copying it. Rendering that to a reader puts
     an internal code on a client page, which is the one thing the brief
     forbids by name. So a description is resolved through the register: a
     bare id becomes the claim's own sentence, and a trailing "(P03C-014)"
     is dropped once the sentence in front of it already says the same
     thing. The claim text is copied, never paraphrased. */

  const claims = new Map<string, string>();
  for (const run of [RUN_NIKE, RUN_HOKA, RUN_ARC]) {
    for (const c of jsonl("04-runs", run, "claims.jsonl")) {
      claims.set(String(c.claim_id), clean(String(c.text ?? "")));
    }
  }

  /** A parenthesised internal reference — "(P02C-106)", "(HK-OP-01)",
   *  "(S01-2-020, S01-2-021)". Letters, then one or more hyphenated
   *  groups, ending in digits: close enough to catch every namespace in
   *  this package and tight enough to leave an ordinary parenthesis
   *  alone. */
  const CITATION = / ?\((?:[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-[0-9]+(?:[,;] ?)?)+\)/g;

  /** Any text from the run that a reader will see. Internal citations come
   *  out, because the brief forbids rule codes on the client-facing
   *  interface by name and an id in brackets is exactly that. The ids stay
   *  in the package, which is where a reviewer looks for them. */
  /** The same id without its brackets, cited inline: "(NSRL works with
   *  athletes of all abilities, P02C-090)", "HK-OP-02 pack-down kit". */
  const INLINE_ID = /\b[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-[0-9]+\b/g;

  const prose = (raw: string): string =>
    clean(raw)
      .replace(CITATION, "")
      .replace(INLINE_ID, "")
      /* What the removal leaves behind: a dangling comma inside a
         bracket, a bracket with nothing but a stray word in it, doubled
         spaces, a space before a full stop. */
      .replace(/\(\s*[,;]\s*/g, "(")
      .replace(/\s*[,;]\s*\)/g, ")")
      .replace(/\(\s*[^()]{0,8}\s*\)/g, "")
      .replace(/\s{2,}/g, " ")
      .replace(/\s+([.,;:)])/g, "$1")
      .trim()
      .replace(/^[,;:\s]+/, "")
      .replace(/^[a-z]/, (ch) => ch.toUpperCase());

  /* ---- Internal wording, which is not the same as an internal code ------
     Stripping the ids left four kinds of in-house shorthand that a client
     still should not be reading. They are shorthand for the workstream,
     not for the work:

       "C2 alternative: 'care relay' — repair intake at …"
         A case code and a kind word, in front of the sentence. The card
         already shows both, as its title and its kind chip, so the label
         is a duplicate as well as internal.

       "C2 care relay (alternative)"
         The same code leading a title.

       "Keep the v2 C2 direction if a local repair partner is found"
         "v2" is the package version this run was written against. A
         reader has no v1 to compare it with.

       "Fit Reading is fit-reasoned because …; Readiness is not
        documented, so the state stays Opportunity Exploration"
         Framework vocabulary describing how the reading was arrived at.
         It is not a condition on the work, and it rendered under "Only
         on these terms", which made it look like one.

     Each is a NAMED, BOUNDED substitution, never a general tidy-up. The
     run's own words are kept beside the rendered ones in `raw`, so what
     was changed stays visible to a reviewer and nothing is lost. */

  /** "C2 alternative: ", "M02 adjacent direction: " at the head of a
   *  sentence. The code shapes are the ones this package actually uses:
   *  C1-C9 for a Model 03 case, M01-M09 for a model. */
  const LEAD_LABEL =
    /^(?:C[0-9]|M0[0-9])\s+(?:alternative|conditional|adjacent direction|adjacent|extension)\s*:\s*/i;

  /** The same code leading a title, with no kind word after it. */
  const LEAD_CODE = /^(?:C[0-9]|M0[0-9])\s+/;

  /** "the v2 C2 direction" -> "the approved direction". The code goes with
   *  the version, because what is left has to read as English. */
  const V2_REF = /\bthe v2 (?:C[0-9]|M0[0-9]) /g;

  /** A condition that is really a note about how the framework read the
   *  case. Tested on the framework's own terms, which is why those terms
   *  are listed rather than guessed at from the shape of the sentence. */
  const FRAMEWORK_NOTE =
    /\b(?:fit[- ]reasoned|fit[- ]conditional|fit[- ]undetermined|fit[- ]contradicted|Fit Reading|Readiness is|Opportunity Exploration|Experience Recommendation|Further Research)\b/i;

  /** Capitalise the first LETTER, not the first character: taking a label
   *  off can leave a sentence starting on a quotation mark, and `charAt(0)`
   *  would then capitalise nothing. */
  const upper = (s: string) =>
    s.replace(/^([^A-Za-z]*)([a-z])/, (_, lead: string, ch: string) => lead + ch.toUpperCase());

  /** Prose for a client, after the ids are gone. */
  const forClient = (s: string): string =>
    upper(s.replace(LEAD_LABEL, "").replace(V2_REF, "the approved ").trim());

  /** A title for a client. */
  const titleForClient = (s: string): string => upper(s.replace(LEAD_CODE, "").trim());

  /** The sentence a reader should see. A description is sometimes not a
   *  description at all but the id of the claim it stands for, because the
   *  run's map points at the claim register rather than copying it. Then
   *  the claim's own sentence is used, copied and not paraphrased. */
  function describe(id: string, raw: string): string {
    const text = clean(raw).trim();
    if (/^[A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-[0-9]+$/.test(text)) {
      const claim = claims.get(text);
      if (!claim) throw new Error(`${id}: description is the id ${text}, which is not in the claim register`);
      return prose(claim);
    }
    return prose(text) || text;
  }

  const opportunities = raw.map(({ o, run }) => {
    const id = String(o.opportunity_id);
    const caseId = CASE_OF[id];
    if (!caseId) throw new Error(`no case mapping for ${id} — add it to CASE_OF`);
    const readiness = (o.readiness as Record<string, unknown>[] | undefined) ?? [];

    const rawTitle = clean(String(o.title));
    const rawDescription = describe(id, String(o.description));
    const rawConditions = ((o.conditions as string[]) ?? []).map(prose);

    /* A condition that turns out to be a note about how the framework
       read the case is kept, and kept out of the conditions: it is not a
       term the work has to meet, and under "Only on these terms" it read
       as one. */
    const methodNote = rawConditions.filter((c) => FRAMEWORK_NOTE.test(c));

    return {
      id,
      run,
      caseId,
      card: clean(String(o.card ?? "")),
      subDirection: o.sub_direction ? clean(String(o.sub_direction)) : null,
      title: titleForClient(rawTitle),
      description: forClient(rawDescription),
      objectiveServed: prose(String(o.objective_served ?? "")),
      targetGroupMatch: String(o.target_group_match ?? "unknown"),
      fitReading: String(o.fit_reading),
      outputState: String(o.output_state),
      staysHypothesis: prose(String(o.stays_hypothesis ?? "")),
      alternatives: ((o.alternatives as string[]) ?? []).map((a) => forClient(prose(a))),
      conditions: rawConditions.filter((c) => !FRAMEWORK_NOTE.test(c)).map(forClient),
      /* Why the state is what it is, in the framework's own words. Held
         for a reviewer; never rendered as a condition. */
      methodNote: methodNote.length ? methodNote.join(" ") : null,
      /* The run's own wording, before the in-house shorthand came out, so
         a reviewer can see exactly what was changed and nothing is lost
         by the rendering. */
      raw: { title: rawTitle, description: rawDescription, conditions: rawConditions },
      readiness: readiness.map((r) => {
        const gapId = r.gap_id ? String(r.gap_id) : null;
        const gap = gapId ? gapById.get(gapId) : undefined;
        return {
          requirement: prose(String(r.requirement)),
          status: String(r.status),
          central: r.central === true,
          gapId,
          closureRoute: gap ? String(gap.closure_route ?? "") : null,
          /* Not rendered anywhere a client reads, so it keeps its ids:
             a reviewer tracing a gap needs them. */
          closingArtefact: gap ? clean(String(gap.closing_artefact ?? "")) : null,
          searched: gap ? clean(String(gap.searched ?? "")) : null,
          remaining: gap ? clean(String(gap.remaining ?? "")) : null,
        };
      }),
    };
  });

  /* ---- Rights, per section 6 of the methodology ------------------------ */

  const rightsSection = section(methodology, "Rights, legal and safety");

  const retired =
    "Official event activation is not recommended under the currently documented access conditions.";

  const out = {
    builtAt: new Date().toISOString(),
    package: {
      name: "tlr-framework-v0.2-authority-claude-handoff",
      date: "2026-12-01",
      authority: "owner brief t172u",
      authoritySha256:
        "7b33b1c41c618c176cc903c569121e3237fe2ebe23e91a1f703834d5d4c94307",
    },
    note:
      "Generated by scripts/build-framework-v02.ts from framework-v02-handoff/. " +
      "Do not hand-edit. v0.1 is frozen and untouched; these are the v0.2 readings " +
      "that sit beside it.",
    outputStates,
    targetGroupMatch,
    valueFields,
    routing,
    rules,
    rights: {
      section: rightsSection,
      retiredSentence: retired,
    },
    runs,
    opportunities,
    packageMtime: newestMtime(PKG),
  };

  writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n", "utf8");

  console.log(`Wrote ${OUT}`);
  console.log(
    `  ${outputStates.length} output states · ${rules.length} decision rules · ` +
      `${runs.length} runs · ${opportunities.length} opportunities · ` +
      `${valueFields.length} public input fields`,
  );
  const byState = new Map<string, number>();
  for (const o of opportunities) byState.set(o.outputState, (byState.get(o.outputState) ?? 0) + 1);
  for (const [k, v] of byState) console.log(`  ${k}: ${v}`);
}

main();
