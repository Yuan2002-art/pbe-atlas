/* ===========================================================================
   The snapshot loader — the only file in the project that touches the
   Research Core export on disk.

   It is the research layer's `content.ts`: one filesystem boundary, one place
   where foreign data is validated, and above it nothing knows the data arrived
   as JSONL.

   WHAT MAKES THIS DIFFERENT FROM `content.ts`

   The Atlas's `data/` is this repo's own. A schema error there is a bug here,
   and `requireDataSet()` is right to throw and fail the build.

   `research-snapshot/` is a read-only export from another workstream, it is
   gitignored, and on most checkouts it is simply absent. So this loader never
   throws. It returns a `SnapshotState`, every page renders whichever of the
   four states it gets, and a missing or broken snapshot costs the site a
   banner rather than the build.

   WHAT IT REFUSES TO DO

   - It does not read `proposals/`. Those are provenance for how the Core
     reached a value, not evidence, and the export marks them non-canonical.
   - It does not read `leads/`, `signals/` or `handoffs/`. A lead is not
     evidence; the surest way to keep it from being rendered as one is not to
     load it.
   - It does not accept a record count that disagrees with the manifest. A
     truncated JSONL file is a valid shorter file, and a page built from one
     would look complete.
   =========================================================================== */

import fs from "node:fs";
import path from "node:path";

import PUBLIC_RUNTIME from "@/data/public-runtime/research-core.json";

import {
  CoreManifestSchema,
  CoreMarketEvidenceSchema,
  CoreSourceSchema,
  type CoreManifest,
  type CoreMarketEvidence,
  type CoreSource,
} from "@/research/core/schema";
import {
  isSupportedVersion,
  type SnapshotState,
} from "@/research/core/version";
import type { ResearchDomain } from "@/research/view/types";

const SNAPSHOT_DIR = path.join(process.cwd(), "research-snapshot");

/** Evidence domains and the file each lives in. Only `market` is parsed into
 *  records; the rest are counted so the overview can report real coverage
 *  without this layer modelling four more record shapes it does not render. */
const DOMAIN_FILES: Record<ResearchDomain, string> = {
  market: "evidence/market.jsonl",
  brand: "evidence/brand.jsonl",
  experience: "evidence/experience.jsonl",
  agency: "evidence/agency.jsonl",
  signal: "evidence/signal.jsonl",
};

export interface Snapshot {
  state: SnapshotState;
  manifest: CoreManifest | null;
  sources: CoreSource[];
  market: CoreMarketEvidence[];
  /** Evidence record counts per domain, counted from the files themselves. */
  domainCounts: Record<ResearchDomain, number>;
  /** Everything the export contains that this layer deliberately does not
   *  render, so a page can say so rather than implying the snapshot is only
   *  what is on screen. */
  notRendered: { label: string; count: number }[];
}

/* ---------------------------------------------------------------------------
   Reading
   ------------------------------------------------------------------------ */

function readLines(rel: string): string[] {
  const full = path.join(SNAPSHOT_DIR, rel);
  if (!fs.existsSync(full)) return [];
  return fs
    .readFileSync(full, "utf8")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
}

function countLines(rel: string): number {
  return readLines(rel).length;
}

/** Parse a JSONL file, collecting problems rather than throwing on the first
 *  one — a reader who is told "line 7 and line 94" can fix an export in one
 *  pass. */
function parseJsonl<T>(
  rel: string,
  schema: { safeParse: (v: unknown) => { success: boolean; data?: T; error?: { issues: { path: PropertyKey[]; message: string }[] } } },
  errors: string[],
): T[] {
  const out: T[] = [];
  readLines(rel).forEach((line, i) => {
    let raw: unknown;
    try {
      raw = JSON.parse(line);
    } catch {
      errors.push(`${rel}:${i + 1} is not valid JSON`);
      return;
    }
    const result = schema.safeParse(raw);
    if (!result.success) {
      const first = result.error?.issues[0];
      const where = first?.path.join(".") || "(record)";
      errors.push(`${rel}:${i + 1} ${where} — ${first?.message ?? "invalid"}`);
      return;
    }
    out.push(result.data as T);
  });
  return out;
}

const EMPTY_COUNTS: Record<ResearchDomain, number> = {
  market: 0,
  brand: 0,
  experience: 0,
  agency: 0,
  signal: 0,
};

function absent(): Snapshot {
  return {
    state: { kind: "absent" },
    manifest: null,
    sources: [],
    market: [],
    domainCounts: { ...EMPTY_COUNTS },
    notRendered: [],
  };
}

function broken(errors: string[], manifest: CoreManifest | null): Snapshot {
  return {
    state: { kind: "invalid", errors },
    manifest,
    sources: [],
    market: [],
    domainCounts: { ...EMPTY_COUNTS },
    notRendered: [],
  };
}

/* ---------------------------------------------------------------------------
   The load
   ------------------------------------------------------------------------ */

function loadSnapshot(): Snapshot {
  const manifestPath = path.join(SNAPSHOT_DIR, "export-manifest.json");
  if (!fs.existsSync(manifestPath)) return absent();

  let manifest: CoreManifest;
  try {
    const parsed = CoreManifestSchema.safeParse(
      JSON.parse(fs.readFileSync(manifestPath, "utf8")),
    );
    if (!parsed.success) {
      return broken(
        parsed.error.issues
          .slice(0, 5)
          .map((i) => `export-manifest.json ${i.path.join(".") || "(root)"} — ${i.message}`),
        null,
      );
    }
    manifest = parsed.data;
  } catch {
    return broken(["export-manifest.json is not valid JSON"], null);
  }

  /* Version first. A snapshot this frontend cannot read is not an error in
     the snapshot, so it gets its own state and its own, calmer, banner. */
  if (!isSupportedVersion(manifest.schema_version)) {
    return {
      ...absent(),
      state: {
        kind: "unsupported",
        found: manifest.schema_version,
        supported: ["1.1", "1.2"],
      },
      manifest,
    };
  }

  const errors: string[] = [];

  const sources = parseJsonl<CoreSource>("sources.jsonl", CoreSourceSchema, errors);
  const market = parseJsonl<CoreMarketEvidence>(
    DOMAIN_FILES.market,
    CoreMarketEvidenceSchema,
    errors,
  );

  const domainCounts = { ...EMPTY_COUNTS };
  for (const d of Object.keys(DOMAIN_FILES) as ResearchDomain[]) {
    domainCounts[d] = countLines(DOMAIN_FILES[d]);
  }

  /* Counts against the manifest. This is the check that catches a half-copied
     export, which is otherwise indistinguishable from a small one. */
  const expected = new Map(manifest.files.map((f) => [f.path, f.count]));
  const check = (rel: string, got: number) => {
    const want = expected.get(rel);
    if (want === undefined) return;
    if (want !== got) {
      errors.push(`${rel}: manifest says ${want} records, file has ${got}`);
    }
  };
  check("sources.jsonl", sources.length);
  for (const d of Object.keys(DOMAIN_FILES) as ResearchDomain[]) {
    check(DOMAIN_FILES[d], domainCounts[d]);
  }

  if (errors.length > 0) return broken(errors.slice(0, 12), manifest);

  const evidenceTotal = Object.values(domainCounts).reduce((a, b) => a + b, 0);

  /* What is in the bundle and deliberately not on any page. Counted from the
     manifest rather than written down, for the same reason the footer banner
     now reads off `statusTally()`. */
  const notRendered = [
    { label: "Leads", rel: "leads/leads.jsonl" },
    { label: "Signals", rel: "signals/signals.jsonl" },
    { label: "Handoffs", rel: "handoffs/handoffs.jsonl" },
  ]
    .map(({ label, rel }) => ({ label, count: expected.get(rel) ?? 0 }))
    .filter((r) => r.count > 0);

  const proposalRows = manifest.files
    .filter((f) => !f.canonical && f.path.startsWith("proposals/"))
    .reduce((a, f) => a + f.count, 0);
  if (proposalRows > 0) {
    notRendered.push({ label: "Proposal rows (provenance)", count: proposalRows });
  }

  return {
    state: {
      kind: "ok",
      version: manifest.schema_version as "1.1" | "1.2",
      takenAt: manifest.snapshot_timestamp_iso.slice(0, 10),
      counts: {
        evidence: evidenceTotal,
        sources: sources.length,
        /* Synthesis is not part of the canonical export, so this is 0 by
           design rather than by omission. The overview says so in words. */
        shifts: 0,
      },
    },
    manifest,
    sources,
    market,
    domainCounts,
    notRendered,
  };
}

/* ---------------------------------------------------------------------------
   Memoised in production only — the same rule `content.ts` uses, so editing
   the snapshot in development and reloading is enough.
   ------------------------------------------------------------------------ */

const CACHE_ENABLED = process.env.NODE_ENV === "production";
let cached: Snapshot | null = null;

/* ---------------------------------------------------------------------------
   Evidence ids, across every domain

   The Reading layer cites records from all five domains, not only market, and
   needs to know which of them this snapshot actually holds. Parsing all five
   through Zod would mean modelling four domains the Atlas does not render, so
   this reads ids only: one field, no schema, no view model. It is a lookup,
   not a second loader, and nothing downstream may treat its output as a
   record.
   ------------------------------------------------------------------------ */

let idCache: Set<string> | null = null;

/* The snapshot is a read-only import from another workstream and is not
   committed, so a deployed build reads the committed export under
   `src/data/public-runtime/` instead. The snapshot wins wherever it is
   installed; see the long note in `strategy/framework/package.ts`. */

function exported(): Record<string, unknown> | null {
  const e = PUBLIC_RUNTIME as unknown as { state?: { kind?: string } };
  return e?.state?.kind === "ok" ? (e as Record<string, unknown>) : null;
}

export function knownEvidenceIds(): Set<string> {
  if (CACHE_ENABLED && idCache) return idCache;
  if (!fs.existsSync(SNAPSHOT_DIR)) {
    const ids = exported()?.evidenceIds;
    const fromExport = new Set<string>(Array.isArray(ids) ? (ids as string[]) : []);
    if (CACHE_ENABLED) idCache = fromExport;
    return fromExport;
  }
  const out = new Set<string>();
  for (const rel of Object.values(DOMAIN_FILES)) {
    for (const line of readLines(rel)) {
      try {
        const id = (JSON.parse(line) as { evidence_id?: string }).evidence_id;
        if (id) out.add(id);
      } catch {
        /* A malformed line is the market loader's problem to report, not
           this one's; an id that cannot be read simply is not known. */
      }
    }
  }
  if (CACHE_ENABLED) idCache = out;
  return out;
}

export function getSnapshot(): Snapshot {
  if (CACHE_ENABLED && cached) return cached;
  const snap =
    fs.existsSync(SNAPSHOT_DIR)
      ? loadSnapshot()
      : ((exported() as unknown as Snapshot | null) ?? loadSnapshot());
  if (CACHE_ENABLED) cached = snap;
  return snap;
}
