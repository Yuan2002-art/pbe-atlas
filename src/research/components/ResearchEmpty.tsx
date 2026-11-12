import { describeSnapshot, type SnapshotState } from "@/research/core/version";

/* ===========================================================================
   The research layer's empty states.

   The Atlas's `EmptyState` says "nothing here yet" about a brand with no
   cases. The research layer needs more than that, because "nothing" has
   several different meanings and hiding which one applies is the thing the
   brief explicitly forbids.
   =========================================================================== */

/** The banner every research page carries, describing the snapshot it is
 *  reading. With no snapshot it says so plainly — "Research data not connected
 *  yet" — and the page below it shows structure with no values. */
export function SnapshotBanner({ state }: { state: SnapshotState }) {
  const n = describeSnapshot(state);
  return (
    <aside className={`research-banner research-banner--${n.tone}`} role="status">
      <p className="label-lg research-banner__headline">{n.headline}</p>
      <p className="research-banner__detail">{n.detail}</p>
    </aside>
  );
}

/** A section that has no content, with the reason stated rather than implied.
 *
 *  `reason` is required. A section rendering "nothing here" without saying why
 *  is the thing this component exists to stop. */
export function ResearchSectionEmpty({
  title,
  reason,
}: {
  title: string;
  reason: string;
}) {
  return (
    <div className="research-empty">
      <p className="label research-empty__title">{title}</p>
      <p className="research-empty__reason">{reason}</p>
    </div>
  );
}

/** Used where a Reading has not been written. Deliberately worded so it cannot
 *  be read as "a conclusion is coming" — the evidence may simply not support
 *  one. */
export function ReadingAbsent({ what = "this shift" }: { what?: string }) {
  return (
    <div className="research-empty research-empty--reading">
      <p className="label research-empty__title">No reading written</p>
      <p className="research-empty__reason">
        No interpretation has been written for {what}. Anything shown above is
        evidence, not a conclusion, and no conclusion should be inferred from
        the fact that evidence exists.
      </p>
    </div>
  );
}

/** A structural placeholder for a page whose data layer is not connected. It
 *  states the shape the page will take without implying the shape is filled. */
export function StructureOnlyNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="research-structure-note">
      <span className="label research-structure-note__flag">Structure only</span>
      {children}
    </p>
  );
}
