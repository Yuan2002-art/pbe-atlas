import fs from "node:fs";
import path from "node:path";

import PUBLIC_RUNTIME from "@/data/public-runtime/research-reading.json";

import {
  bullets,
  boldBlocks,
  confidenceOf,
  evidenceIds,
  findSection,
  plain,
  sections,
  sentence,
  subSections,
  table,
  withoutIds,
} from "@/research/reading/md";
import type {
  BrandRowVM,
  BrandUnitVM,
  ClusterVM,
  GapVM,
  Handoff,
  HandoffManifest,
  LadderStepVM,
  LandscapeVM,
  LensVM,
  ProofConstructVM,
  StrategicReadingVM,
  TechnicalLuxuryVM,
  WhiteSpaceVM,
} from "@/research/reading/types";

/* ===========================================================================
   The Reading-layer adapter — the ONLY file that touches the handoff package.

   It is the same boundary `core/snapshot.ts` keeps for Evidence and
   `lib/content.ts` keeps for the Atlas's Markdown: one file reads the
   filesystem, everything above it speaks in view models. If the package ever
   becomes an API, this becomes a client and nothing else changes.

   THE RULE THAT GOVERNS THIS WHOLE LAYER

   **Reading is not Evidence, and the two are never merged.** The package is
   the authority on what the research concluded; Research Core is the
   authority on what a source states. A Reading carries evidence ids so a
   reader can go and check, and the link runs in that direction only. Nothing
   here is written back to Core, given an evidence status, or counted as a
   record.

   A COROLLARY THAT MATTERS, AND BIT ONCE ALREADY

   The package is built on a different Core snapshot from the one on disk —
   "final-pattern-synthesis-input snapshot v2", whose experience domain runs
   past EXP-000105 and carries brand codes (BRD-SAL-, BRD-ADI-, BRD-HOKA-)
   that the locally installed Market-complete snapshot does not have. Reading
   raw record counts out of the local snapshot therefore understates several
   brands, and once produced the conclusion that Salomon, adidas and Nike ACG
   had no usable evidence. They do; the experience-unit coding in the package
   says so. So this layer never derives a brand's standing from local record
   counts. Where an id does not resolve locally it is shown as an id without a
   link, and `unresolvedIds()` reports the shortfall as a data-shape issue.

   NEVER THROWS. A missing or malformed package is a state the page renders,
   not an exception that takes the site down.
   =========================================================================== */

const DIR = path.join(process.cwd(), "research-handoff", "latest");

const FILES = {
  manifest: "manifest.json",
  landscape: "industry-landscape.md",
  gaps: "gap-synthesis.md",
  proof: "proof-in-experience.md",
  technicalLuxury: "technical-luxury-closure.md",
} as const;

function readFile(name: string): string | null {
  const full = path.join(DIR, name);
  try {
    return fs.existsSync(full) ? fs.readFileSync(full, "utf8") : null;
  } catch {
    return null;
  }
}

const ABSENT: Handoff = {
  state: { kind: "absent" },
  manifest: null,
  landscape: null,
  gaps: [],
  proof: null,
  technicalLuxury: null,
};

/* ---------------------------------------------------------------------------
   Manifest
   ------------------------------------------------------------------------ */

interface RawManifest {
  package_version?: string;
  created_at?: string;
  research_core_snapshot_version?: string;
  public_safe?: boolean;
  canonical_core_modified?: boolean;
  included_reading_versions?: Record<string, string>;
  owner_approved_status?: Record<string, string>;
  current_thesis_state?: Record<string, string>;
}

function toManifest(raw: RawManifest): HandoffManifest {
  return {
    packageVersion: raw.package_version ?? "version not stated",
    createdAt: raw.created_at ?? "",
    coreSnapshotVersion: raw.research_core_snapshot_version ?? "not stated",
    publicSafe: raw.public_safe === true,
    coreModified: raw.canonical_core_modified === true,
    readingVersions: raw.included_reading_versions ?? {},
    approvals: raw.owner_approved_status ?? {},
    thesisState: raw.current_thesis_state ?? {},
  };
}

/* ---------------------------------------------------------------------------
   Lenses — shared by the landscape and the proof construct
   ------------------------------------------------------------------------ */

function toLenses(body: string | null): LensVM[] {
  if (!body) return [];
  return bullets(body)
    .map((b) => {
      const m = /^\*\*(.+?)\*\*\s*[—–-]\s*(.+)$/s.exec(b);
      if (!m) return null;
      const description = m[2].trim();
      return {
        name: plain(m[1]),
        description: plain(description),
        /* The package marks this one itself; the layer does not decide it. */
        observationalOnly: /observational only/i.test(description),
      };
    })
    .filter((l): l is LensVM => l !== null);
}

/* ---------------------------------------------------------------------------
   The measurement ladder
   ------------------------------------------------------------------------ */

/** Steps read from the lens definition, so a future package that adds a step
 *  gets it without an edit here. */
function ladderFromLens(lenses: LensVM[], name: string): string[] {
  const lens = lenses.find((l) => l.name.toLowerCase().startsWith(name.toLowerCase()));
  if (!lens) return [];
  const arrowed = lens.description.split("→");
  if (arrowed.length < 3) return [];
  return arrowed.map((s) => s.replace(/^[^:]*:\s*/, "").replace(/[.\s]+$/, "").trim());
}

/**
 * Counts for the later steps, taken from the package's own summary sentence
 * and never recomputed from records.
 *
 * The source-of-truth rule is explicit that approved synthesis outranks raw
 * counts, so where the package states no count for a step this returns null
 * and the page prints "no count stated" rather than a number this layer
 * worked out for itself.
 */
function ladderCounts(summary: string[]): Map<string, number> {
  const out = new Map<string, number>();
  const text = summary.join(" ");
  const grab = (re: RegExp, key: string) => {
    const m = re.exec(text);
    if (m) out.set(key, Number(m[1]));
  };
  grab(/(\d+)\s+units?\s+with\s+used\/attended/i, "used / attended");
  grab(/(\d+)\s+units?\s+with\s+repeated/i, "repeated");
  grab(/valued\s*\/\s*trusted:\s*(\d+)/i, "valued / trusted");
  grab(/commercially linked with data:\s*(\d+)/i, "commercially linked");
  return out;
}

function toLadder(steps: string[], counts: Map<string, number>): LadderStepVM[] {
  return steps.map((name) => {
    const key = name.toLowerCase();
    let count: number | null = null;
    for (const [k, v] of counts) {
      if (key === k.toLowerCase()) count = v;
    }
    return {
      name,
      evidence: "",
      /* A step is "not reached" only where the package states a zero. An
         absent count is unknown, which is a different thing and is drawn
         differently. */
      reached: count === null ? true : count > 0,
      count,
    };
  });
}

/* ---------------------------------------------------------------------------
   Industry Landscape
   ------------------------------------------------------------------------ */

function toClusters(body: string | null): ClusterVM[] {
  if (!body) return [];
  const t = table(body);
  if (!t) return [];
  const members = new Map<string, string[]>();
  for (const line of bullets(body)) {
    const m = /^(K\d+):\s*(.+)$/.exec(line);
    if (m) members.set(m[1], m[2].split(",").map((s) => s.trim()).filter(Boolean));
  }
  return t.rows
    .filter((r) => /^K\d+$/.test(r[0]))
    .map((r) => ({
      id: r[0],
      name: plain(r[1]),
      definition: plain(r[2]),
      units: Number(r[3]) || 0,
      brandGroups: Number(r[4]) || 0,
      exclTopBrand: plain(r[5] ?? ""),
      reading: plain(r[6] ?? ""),
      members: members.get(r[0]) ?? [],
    }));
}

function toBrandRows(body: string | null, units: Map<string, BrandUnitVM[]>): BrandRowVM[] {
  if (!body) return [];
  const t = table(body);
  if (!t) return [];
  return t.rows
    .filter((r) => r.length >= 6 && r[0] && !/^-+$/.test(r[0]))
    .map((r) => {
      const brand = plain(r[0]);
      const own = units.get(brand) ?? [];
      /* Company-level rows are filings wording, not experiences, and the
         package counts them separately. Folding them into one number would
         give Arc'teryx seven units where the research says five. */
      const company = own.filter((u) => /company-level/i.test(u.cluster));
      return {
        brand,
        proof: plain(r[1]),
        participation: plain(r[2]),
        culture: plain(r[3]),
        format: plain(r[4]),
        measurement: plain(r[5]),
        experienceUnits: own.length - company.length,
        companyUnits: company.length,
        unitCodes: own.map((u) => u.code),
      };
    });
}

/** The `#### Brand` tables under "Experience units by brand". */
function toUnitsByBrand(body: string | null): Map<string, BrandUnitVM[]> {
  const out = new Map<string, BrandUnitVM[]>();
  if (!body) return out;
  const parts = body.split(/^#### +/m).slice(1);
  for (const part of parts) {
    const nl = part.indexOf("\n");
    const brand = (nl === -1 ? part : part.slice(0, nl)).trim();
    const t = table(nl === -1 ? "" : part.slice(nl + 1));
    if (!t) continue;
    const rows: BrandUnitVM[] = [];
    for (const r of t.rows) {
      if (r.length < 8) continue;
      /* Company-level rows are filings wording, not experiences. The package
         says so in the cluster column; they are kept, flagged by that word,
         because leaving them out would make a brand look thinner than the
         package says it is. */
      rows.push({
        code: plain(r[0]),
        label: plain(r[1]),
        cluster: plain(r[2]),
        proof: plain(r[3]),
        participation: plain(r[4]),
        culture: plain(r[5]),
        steps: plain(r[6]),
        evidenceIds: evidenceIds(r[7]),
      });
    }
    if (rows.length > 0) out.set(brand, rows);
  }
  return out;
}

function toWhiteSpaces(body: string | null): WhiteSpaceVM[] {
  if (!body) return [];
  const t = table(body);
  if (!t) return [];
  return t.rows
    .filter((r) => /^W-\d+$/.test(r[0]))
    .map((r) => ({
      id: r[0],
      description: plain(r[1]),
      units: plain(r[2]),
      nearestRecords: evidenceIds(r[3] ?? ""),
    }));
}

function toLandscape(md: string | null, problems: string[]): LandscapeVM | null {
  if (!md) {
    problems.push(`${FILES.landscape} is missing`);
    return null;
  }
  const sec = sections(md);
  const lensBody = findSection(sec, "Lenses");
  const clusterBody = findSection(sec, "Clusters");
  const brandBody = findSection(sec, "Brand comparison");
  const whiteBody = findSection(sec, "White Spaces");
  const crowdedBody = findSection(sec, "Crowded vs differentiated");

  const lenses = toLenses(lensBody);
  const summary = bullets(findSection(sec, "Experience-unit summary") ?? "");
  const clusters = toClusters(clusterBody);
  const unitsByBrand = toUnitsByBrand(brandBody);
  const brands = toBrandRows(brandBody, unitsByBrand);
  const whiteSpaces = toWhiteSpaces(whiteBody);

  if (lenses.length === 0) problems.push("no lenses could be read from the landscape");
  if (clusters.length === 0) problems.push("no clusters could be read from the landscape");
  if (brands.length === 0) problems.push("no brand comparison could be read");
  if (whiteSpaces.length === 0) problems.push("no dataset white spaces could be read");

  const claims = bullets(crowdedBody ?? "").map((b) => ({
    text: plain(withoutIds(b.replace(/Confidence:\s*[a-z ]+?\./i, "").trim())),
    confidence: confidenceOf(b),
    evidenceIds: evidenceIds(b),
  }));

  const whiteCaveat =
    (whiteBody ?? "")
      .split("\n")
      .map((l) => l.trim())
      .find((l) => l.startsWith("**Absence")) ?? "";

  return {
    intro: (sec.get("") ?? "").split("\n").filter((l) => l.trim() && !l.startsWith("#"))[0] ?? "",
    lenses,
    summary,
    clusters,
    brands,
    unitsByBrand,
    correction: findSection(sec, "Correction") ?? "",
    readings: [],
    claims,
    whiteSpaces,
    whiteSpaceCaveat: plain(whiteCaveat),
    measurement: toLadder(ladderFromLens(lenses, "Measurement"), ladderCounts(summary)),
    coverageLimits: bullets(findSection(sec, "Coverage limits") ?? "").map(plain),
  };
}

/* ---------------------------------------------------------------------------
   Gap Synthesis
   ------------------------------------------------------------------------ */

function blockBullets(blocks: Map<string, string>, name: string): string[] {
  const body = blocks.get(name);
  if (!body) return [];
  const list = bullets(body);
  return list.length > 0 ? list : [body.trim()];
}

function blockText(blocks: Map<string, string>, name: string): string {
  const body = blocks.get(name);
  if (!body) return "";
  return body
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("-"))
    .join(" ")
    .trim();
}

function toGaps(md: string | null, problems: string[]): GapVM[] {
  if (!md) {
    problems.push(`${FILES.gaps} is missing`);
    return [];
  }
  const sec = sections(md);

  /* Rank comes from the package's own priority table, never from document
     order, so a reordered package reorders the page. */
  const ranks = new Map<string, number>();
  const priority = table(findSection(sec, "Priority order") ?? "");
  if (priority) {
    for (const r of priority.rows) {
      const m = /\b(G\d)\b/.exec(r[1] ?? "");
      if (m) ranks.set(m[1], Number(r[0]) || 99);
    }
  } else {
    problems.push("the gap priority table could not be read");
  }

  const out: GapVM[] = [];
  for (const [heading, body] of sec) {
    const m = /^(G\d)\s*[—–-]\s*(.+)$/.exec(heading.trim());
    if (!m) continue;
    const blocks = boldBlocks(body);
    const facts = blockBullets(blocks, "Fact Base");
    const mayMean = blockText(blocks, "Why It Matters");
    out.push({
      id: m[1],
      name: m[2].trim(),
      rank: ranks.get(m[1]) ?? 99,
      strategicGap: blockText(blocks, "Strategic Gap"),
      reading: {
        /* Ids are stripped from the prose and shown in the drawer instead:
           the brief asks that evidence ids stay out of the primary visual
           layer, and a sentence with four record numbers in it is read as
           apparatus rather than as a finding. Nothing is lost — the drawer
           lists every one. */
        whatWeKnow: facts.map((f) => plain(withoutIds(f))),
        /* The package puts its hedged inference inside "Why It Matters",
           marked *Interpretation:*. Splitting it out keeps inference from
           sitting in the factual slot. */
        whatItMayMean: sentence(
          plain(withoutIds(/\*Interpretation[^:]*:\*\s*(.+)$/s.exec(mayMean)?.[1] ?? "")),
        ),
        whyItMatters: plain(
          withoutIds(mayMean.replace(/\*Interpretation[^:]*:\*.*$/s, "").trim()),
        ),
        whatCouldChange: [
          ...blockBullets(blocks, "Counter-evidence").map((t) => plain(withoutIds(t))),
          ...blockBullets(blocks, "What Could Change This Reading").map((t) =>
            plain(withoutIds(t)),
          ),
        ],
        confidence: confidenceOf(body),
          /* Collected from the WHOLE gap, not only the fact bullets, so the
           drawer still holds the ids that were stripped out of the
           counter-evidence and the relevance note. */
        evidenceIds: evidenceIds(body),
      },
      frameworkImplication: blockText(blocks, "Framework Implication"),
    });
  }
  if (out.length === 0) problems.push("no gaps could be read");
  return out.sort((a, b) => a.rank - b.rank);
}

/* ---------------------------------------------------------------------------
   Proof-in-Experience
   ------------------------------------------------------------------------ */

function toProof(md: string | null, problems: string[]): ProofConstructVM | null {
  if (!md) {
    problems.push(`${FILES.proof} is missing`);
    return null;
  }
  const sec = sections(md);
  const defBody = findSection(sec, "Definition") ?? "";
  const definition =
    /"([^"]+)"/.exec(defBody)?.[1] ??
    defBody.split("\n").map((l) => l.trim()).filter(Boolean)[0] ??
    "";

  const chainBody = findSection(sec, "Consumer chain") ?? "";
  const chainTable = table(chainBody);
  const chain: LadderStepVM[] = chainTable
    ? chainTable.rows.map((r) => ({
        name: plain(r[0]),
        evidence: plain(r[1] ?? ""),
        /* "No record shows…" / "No direct record" is the package stating the
           step is empty. Anything else is left as reached, because a step this
           layer cannot read must not be drawn as a gap. */
        reached: !/^no (record|direct record)/i.test(plain(r[1] ?? "")),
        count: null,
      }))
    : [];

  if (!definition) problems.push("the Proof-in-Experience definition could not be read");
  if (chain.length === 0) problems.push("the Proof-in-Experience consumer chain could not be read");

  return {
    definition,
    currentRole: bullets(findSection(sec, "Current role") ?? "").map((t) =>
      plain(withoutIds(t)),
    ),
    lenses: toLenses(findSection(sec, "Working analytical lenses")),
    whereItAppears: bullets(findSection(sec, "Where it appears") ?? "").map((b) =>
      plain(withoutIds(b)),
    ),
    chain,
    whatCouldChange: bullets(findSection(sec, "What could change") ?? "").map((t) =>
      plain(withoutIds(t)),
    ),
  };
}

/* ---------------------------------------------------------------------------
   Technical Luxury closure
   ------------------------------------------------------------------------ */

function toTechnicalLuxury(md: string | null, problems: string[]): TechnicalLuxuryVM | null {
  if (!md) {
    problems.push(`${FILES.technicalLuxury} is missing`);
    return null;
  }
  const sec = sections(md);
  const verdictBody = findSection(sec, "Final verdict") ?? "";
  const verdict =
    /\*\*(.+?)\*\*/.exec(verdictBody)?.[1] ?? verdictBody.split("\n")[0]?.trim() ?? "";
  const lead = sec.get("") ?? "";

  if (!verdict) problems.push("the Technical Luxury verdict could not be read");

  return {
    preamble: plain(
      lead.split("\n").find((l) => l.trim() && !l.startsWith("#") && !l.startsWith(">")) ?? "",
    ),
    hypothesis: plain(
      (findSection(sec, "original hypothesis") ?? "")
        .split("\n")
        .map((l) => l.trim())
        .filter((l) => l && !/^\d+\./.test(l))[0] ?? "",
    ),
    verdict: plain(verdict),
    verdictDetail: bullets(verdictBody).map((t) => plain(withoutIds(t))),
    survived: bullets(findSection(sec, "What survived") ?? "").map((t) =>
      plain(withoutIds(t)),
    ),
    removed: bullets(findSection(sec, "Removed or rejected") ?? "").map((t) =>
      plain(withoutIds(t)),
    ),
    reframed: bullets(findSection(sec, "Reframed") ?? "").map((t) =>
      plain(withoutIds(t)),
    ),
    status: bullets(findSection(sec, "Status") ?? "").map((t) => plain(withoutIds(t))),
  };
}

/* ---------------------------------------------------------------------------
   The load
   ------------------------------------------------------------------------ */

function loadHandoff(): Handoff {
  const manifestRaw = readFile(FILES.manifest);
  if (!manifestRaw) return ABSENT;

  let manifest: HandoffManifest;
  try {
    manifest = toManifest(JSON.parse(manifestRaw) as RawManifest);
  } catch {
    return {
      ...ABSENT,
      state: { kind: "unreadable", problems: ["manifest.json is not valid JSON"] },
    };
  }

  const problems: string[] = [];

  /* Two gates, and they are the package's own declarations. A package that
     does not declare itself public-safe is not rendered, because this layer
     cannot tell by looking. */
  if (!manifest.publicSafe) {
    return {
      ...ABSENT,
      state: {
        kind: "unreadable",
        problems: ["the package does not declare itself public-safe, so nothing is rendered"],
      },
      manifest,
    };
  }
  if (manifest.coreModified) {
    problems.push(
      "the package declares that canonical Research Core was modified, which this layer does not expect",
    );
  }

  const landscape = toLandscape(readFile(FILES.landscape), problems);
  const gaps = toGaps(readFile(FILES.gaps), problems);
  const proof = toProof(readFile(FILES.proof), problems);
  const technicalLuxury = toTechnicalLuxury(readFile(FILES.technicalLuxury), problems);

  return {
    state: { kind: "ok", manifest, problems },
    manifest,
    landscape,
    gaps,
    proof,
    technicalLuxury,
  };
}

/* Memoised in production only — the rule `content.ts` and `snapshot.ts` both
   keep, so editing the package in development and reloading is enough. */
const CACHE_ENABLED = process.env.NODE_ENV === "production";
let cached: Handoff | null = null;

/* The approved package is not committed, so a deployed build reads the
   committed export under `src/data/public-runtime/`. The package wins
   wherever it is installed; see the long note in
   `strategy/framework/package.ts`.

   One value in this layer does not survive JSON: `landscape.unitsByBrand` is
   a Map, written out as entries and rebuilt here. */

function fromExport(): Handoff | null {
  const h = PUBLIC_RUNTIME as unknown as Handoff & {
    landscape: (LandscapeVM & { unitsByBrand: unknown }) | null;
  };
  if (h?.state?.kind !== "ok") return null;
  if (!h.landscape) return h;
  const units = h.landscape.unitsByBrand;
  return {
    ...h,
    landscape: {
      ...h.landscape,
      unitsByBrand: units instanceof Map ? units : new Map(units as [string, BrandUnitVM[]][]),
    },
  };
}

export function getHandoff(): Handoff {
  if (CACHE_ENABLED && cached) return cached;
  const h = fs.existsSync(DIR) ? loadHandoff() : (fromExport() ?? loadHandoff());
  if (CACHE_ENABLED) cached = h;
  return h;
}

/* ---------------------------------------------------------------------------
   The data-shape check
   ------------------------------------------------------------------------ */

export interface IdResolution {
  total: number;
  resolved: number;
  unresolved: string[];
  /** Prefixes that do not exist locally at all — the clearest signal that the
   *  two sides are on different snapshots rather than that a record is lost. */
  missingPrefixes: string[];
}

/**
 * How many of the Reading's evidence ids can be opened against the Core
 * snapshot installed here.
 *
 * This exists to be reported, never to filter. A Reading claim is not weakened
 * because the local snapshot predates the one it was written against; the
 * mismatch is a data-shape issue for the Atlas to fix, and the page says so in
 * those words rather than quietly dropping a link.
 */
export function resolveIds(ids: string[], known: Set<string>): IdResolution {
  const unresolved = ids.filter((id) => !known.has(id));
  const prefixes = new Set<string>();
  for (const id of unresolved) {
    const m = /^([A-Z]+-[A-Z]+)-\d+$/.exec(id);
    if (m && ![...known].some((k) => k.startsWith(m[1]))) prefixes.add(m[1]);
  }
  return {
    total: ids.length,
    resolved: ids.length - unresolved.length,
    unresolved,
    missingPrefixes: [...prefixes].sort(),
  };
}

/** Every Core record the Reading package cites, across all of its documents. */
export function allCitedIds(h: Handoff): string[] {
  const out = new Set<string>();
  for (const g of h.gaps) g.reading.evidenceIds.forEach((i) => out.add(i));
  if (h.landscape) {
    for (const units of h.landscape.unitsByBrand.values())
      for (const u of units) u.evidenceIds.forEach((i) => out.add(i));
    for (const c of h.landscape.claims) c.evidenceIds.forEach((i) => out.add(i));
    for (const w of h.landscape.whiteSpaces) w.nearestRecords.forEach((i) => out.add(i));
  }
  return [...out].sort();
}
