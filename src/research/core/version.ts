/* ===========================================================================
   Snapshot version handling.

   The research snapshot is FOREIGN data: Research Core owns it, exports it,
   and is still changing it at v1.2. That is the difference from the Atlas's
   own `data/`, where a schema error is a bug in this repo and the right answer
   is to fail the build loudly.

   Here the loader has to tell two things apart:

     schema mismatch   — version skew. Recoverable. Render a banner, draw no
                         charts, and let the rest of the site build.
     content invalid   — the snapshot claims a supported version and then does
                         not satisfy it. That is a broken export, and a
                         half-valid snapshot is worse than no snapshot, because
                         partial charts look finished.

   Nothing in this file reads the filesystem or names a Research Core field.
   The loader that does both is `snapshot.ts`, which is Phase 6 and is
   deliberately not written yet.
   =========================================================================== */

/** Versions this frontend knows how to transform. */
export const SUPPORTED_SCHEMA_VERSIONS = ["1.1", "1.2"] as const;

export type SupportedSchemaVersion = (typeof SUPPORTED_SCHEMA_VERSIONS)[number];

export function isSupportedVersion(v: string): v is SupportedSchemaVersion {
  return (SUPPORTED_SCHEMA_VERSIONS as readonly string[]).includes(v);
}

/* ---------------------------------------------------------------------------
   The four states every research page must be able to render.
   ------------------------------------------------------------------------ */

export type SnapshotState =
  | SnapshotOk
  | SnapshotAbsent
  | SnapshotUnsupported
  | SnapshotInvalid;

export interface SnapshotOk {
  kind: "ok";
  version: SupportedSchemaVersion;
  /** When Research Core exported it, not when this site built. */
  takenAt: string;
  counts: { evidence: number; sources: number; shifts: number };
}

/** No snapshot has been exported into this repo yet. This is the expected
 *  state right now, and it is why Phases 0–5 can be built and shipped before
 *  Research Core v1.2 is frozen. */
export interface SnapshotAbsent {
  kind: "absent";
}

/** The snapshot is newer or older than this frontend understands. The data is
 *  probably fine; this code is not able to read it. */
export interface SnapshotUnsupported {
  kind: "unsupported";
  found: string;
  supported: readonly string[];
}

/** The export is broken. Pages render the failure; they do not render partial
 *  results. */
export interface SnapshotInvalid {
  kind: "invalid";
  errors: string[];
}

/* ---------------------------------------------------------------------------
   What each state means on screen. Copy lives here so every page says the
   same thing about the same condition.
   ------------------------------------------------------------------------ */

export interface SnapshotNotice {
  /** Short enough for a banner. */
  headline: string;
  /** One or two sentences a reader can act on. */
  detail: string;
  tone: "neutral" | "warning" | "error";
  /** False when the page must not attempt to draw values. */
  renderData: boolean;
}

export function describeSnapshot(state: SnapshotState): SnapshotNotice {
  switch (state.kind) {
    case "ok":
      return {
        headline: `Research snapshot ${state.version}`,
        detail:
          `Exported ${state.takenAt}: ${state.counts.evidence} evidence records from ${state.counts.sources} sources. ` +
          /* Not "0 shifts" on its own, which reads as a loading failure. The
             canonical export carries evidence and no synthesis, and saying so
             is the difference between an empty section and a missing one. */
          (state.counts.shifts === 0
            ? "The export is evidence only — no readings or market shifts are part of it, so none are shown."
            : `${state.counts.shifts} market shifts.`),
        tone: "neutral",
        renderData: true,
      };
    case "absent":
      return {
        headline: "Research data not connected yet",
        detail:
          "No research snapshot has been exported into this site. The pages below show the structure that will hold the research, with no values in it. Nothing here is a finding.",
        tone: "neutral",
        renderData: false,
      };
    case "unsupported":
      return {
        headline: `Snapshot version ${state.found} cannot be read`,
        detail: `This site understands ${state.supported.join(" and ")}. The snapshot is probably fine; this frontend has not been updated to transform it. No values are shown rather than wrong ones.`,
        tone: "warning",
        renderData: false,
      };
    case "invalid":
      return {
        headline: "Research snapshot failed validation",
        detail: `The export does not satisfy the schema it declares, so no values are shown. ${state.errors.length} problem${state.errors.length === 1 ? "" : "s"} recorded.`,
        tone: "error",
        renderData: false,
      };
  }
}

/* ---------------------------------------------------------------------------
   Where the state now comes from.

   Through Phase 5 this file ended with a placeholder that returned `absent`
   unconditionally. The real reader landed in Phase 6 and lives in
   `snapshot.ts`, because it touches the filesystem and this file deliberately
   does not. Pages call `getSnapshot().state`.

   Nothing else changed: the four states, their copy and the version list are
   the same ones the components were built against, which is why connecting
   real data needed no change to any component.
   ------------------------------------------------------------------------ */
