import type { HandoffManifest } from "@/research/reading/types";
import type { IdResolution } from "@/research/reading/handoff";

/* ===========================================================================
   Where this page's content came from, and the one thing wrong with it.

   Every Reading page opens with this, for the same reason every Evidence page
   opens with the snapshot banner: a reader should know what they are looking
   at before they look at it. But the two banners say different things, and
   the difference is the point of the whole layer.

   The snapshot banner says *these are records*. This one says *this is a
   reading of records, approved by the owner, and here is the version of it*.
   A page that did not distinguish them would be a page where an interpretation
   and a measurement look equally settled.

   It also carries the data-shape mismatch, in the open. The package was
   written against a later Core snapshot than the one installed here, so a
   proportion of the records it cites cannot be opened locally. That is an
   Atlas problem, not a weakness in the research, and saying so here is what
   stops it being discovered later as a missing link and mistaken for a
   missing record.
   =========================================================================== */

export function ReadingBanner({
  manifest,
  ids,
  problems = [],
}: {
  manifest: HandoffManifest;
  /** How many cited records resolve against the local snapshot. */
  ids?: IdResolution;
  problems?: string[];
}) {
  const stale = ids && ids.unresolved.length > 0;

  return (
    <aside className="rbanner" role="note">
      <p className="label-lg rbanner__headline">Reading layer &mdash; owner-approved</p>
      <p className="rbanner__detail">
        This page renders an approved Reading package, not Research Core.{" "}
        <strong>What the records state is Evidence; what follows from them is
        Reading.</strong>{" "}
        Nothing here is written back into Core, given an evidence status, or
        counted as a record.
      </p>
      <dl className="rbanner__meta">
        <div>
          <dt className="label">Package</dt>
          <dd className="data">{manifest.packageVersion}</dd>
        </div>
        <div>
          <dt className="label">Read against</dt>
          <dd className="data">{manifest.coreSnapshotVersion}</dd>
        </div>
        <div>
          <dt className="label">Canonical Core</dt>
          <dd className="data">
            {manifest.coreModified ? "reported as modified" : "unmodified"}
          </dd>
        </div>
      </dl>

      {stale && (
        <p className="rbanner__shape">
          <span className="label rbanner__shape-label">Data-shape mismatch</span>
          The package was written against a later Core snapshot than the one
          installed here, so {ids.unresolved.length} of the {ids.total} records
          it cites cannot be opened locally
          {ids.missingPrefixes.length > 0 && (
            <>
              {" "}
              &mdash; including every record under{" "}
              {ids.missingPrefixes.map((p) => (
                <span key={p} className="data">
                  {p}-
                </span>
              ))}
            </>
          )}
          . Those ids are printed without a link rather than dropped. This is an
          Atlas data-shape issue, not a gap in the research, and no reading on
          this page is weakened by it.
        </p>
      )}

      {problems.length > 0 && (
        <ul className="rbanner__problems">
          {problems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
    </aside>
  );
}

/** Shown in place of a page when the package is missing or unreadable. */
export function ReadingAbsent({
  what,
  problems = [],
}: {
  what: string;
  problems?: string[];
}) {
  return (
    <div className="research-empty">
      <p className="label research-empty__title">No approved Reading package</p>
      <p className="research-empty__reason">
        {what} is rendered from an owner-approved Reading package, and no
        readable package is installed. Nothing is shown rather than something
        reconstructed: a reading assembled here from raw records would not be
        the approved one, and would be the Atlas writing research instead of
        presenting it.
      </p>
      {problems.length > 0 && (
        <ul className="research-empty__list">
          {problems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
