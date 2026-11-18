import type { HandoffManifest } from "@/research/reading/types";
import type { IdResolution } from "@/research/reading/handoff";

/* ===========================================================================
   About this research — the provenance, folded away.

   WHAT CHANGED AND WHY

   This used to be a panel at the top of every Reading page, leading with a
   package version string, the name of the Core snapshot it was read against,
   and a red-ruled note about fifty unresolved record ids. All of it true, and
   all of it infrastructure: a reader arriving at the Industry Landscape met
   the Atlas's supply chain before meeting a single finding.

   So the page now opens with the finding and this closes over the plumbing.
   Nothing is deleted — the mismatch is still stated, in the same words, one
   click away — because a provenance note a reader cannot find is the same as
   no provenance note. It is demoted, not removed.

   The line that stays outside, above the fold, is the only one that changes
   how the page should be read: that what follows is a reading of evidence
   rather than evidence. That is not infrastructure; it is the contract.
   =========================================================================== */

/** The one sentence that stays in the open, because it governs how everything
 *  below it should be read. */
export function ReadingMark({ children }: { children?: React.ReactNode }) {
  return (
    <p className="readingmark">
      <span className="label readingmark__label">Strategic reading</span>
      {children ?? (
        <>
          An interpretation of the evidence, not the evidence itself. Every
          claim below is bounded by the dataset it was read from and can be
          overturned by the counter-evidence named with it.
        </>
      )}
    </p>
  );
}

export function ProvenanceDrawer({
  manifest,
  ids,
  problems = [],
  withheld = 0,
  children,
}: {
  manifest: HandoffManifest;
  ids?: IdResolution;
  problems?: string[];
  /** Records withheld from public rendering by owner decision. */
  withheld?: number;
  /** Page-specific methodology notes — the brand-grouping rule, the glossary
   *  of a counting noun, whatever that page actually needs explained. */
  children?: React.ReactNode;
}) {
  const stale = ids && ids.unresolved.length > 0;

  return (
    <details className="prov">
      <summary className="prov__summary">
        <span className="label prov__summary-label">About this research</span>
        <span className="prov__summary-hint">
          where these findings come from, how they were derived, and what
          limits them
        </span>
      </summary>

      <div className="prov__body">
        <section className="prov__section">
          <p className="label prov__head">Reading and evidence are separate</p>
          <p>
            The findings on this page are a <strong>reading</strong> of
            research evidence: what the research concluded from the records.
            The records themselves are a separate layer with its own status
            vocabulary. A reading carries record references so a claim can be
            checked, and the link runs in that direction only &mdash; nothing
            here is written back into the evidence layer or counted as a
            record.
          </p>
        </section>

        {children && <section className="prov__section">{children}</section>}

        <section className="prov__section">
          <p className="label prov__head">Source and version</p>
          <dl className="prov__meta">
            <div>
              <dt>Reading package</dt>
              <dd className="data">{manifest.packageVersion}</dd>
            </div>
            <div>
              <dt>Read against</dt>
              <dd className="data">{manifest.coreSnapshotVersion}</dd>
            </div>
            <div>
              <dt>Evidence layer</dt>
              <dd className="data">
                {manifest.coreModified ? "reported as modified" : "unmodified"}
              </dd>
            </div>
          </dl>
        </section>

        {stale && (
          <section className="prov__section">
            <p className="label prov__head">A note on traceability</p>
            <p>
              The approved reading was written against a newer evidence
              snapshot than the one installed with this build, so{" "}
              {ids.unresolved.length} of the {ids.total} record references it
              makes cannot be opened here
              {ids.missingPrefixes.length > 0 && (
                <>
                  {" "}
                  &mdash; among them every reference beginning{" "}
                  {ids.missingPrefixes.map((p, i) => (
                    <span key={p}>
                      {i > 0 && ", "}
                      <span className="data">{p}-</span>
                    </span>
                  ))}
                </>
              )}
              . Those references are kept and shown, not silently dropped;
              they are marked where they appear.{" "}
              <strong>
                This affects traceability, not the findings.
              </strong>{" "}
              The reading was made against the complete evidence and is
              unchanged by which snapshot happens to be installed here. Closing
              the gap is a maintenance job on the evidence layer.
            </p>
          </section>
        )}

        {withheld > 0 && (
          <section className="prov__section">
            <p className="label prov__head">Records not shown publicly</p>
            <p>
              {withheld} evidence {withheld === 1 ? "record is" : "records are"}{" "}
              withheld from the public Atlas by owner decision: each is
              excluded from the thesis, and in some cases its only source is a
              restricted-distribution publication. They remain in the research
              data. Nothing on this page is built on them, and the research
              package does not use them for any claim.
            </p>
          </section>
        )}

        {problems.length > 0 && (
          <section className="prov__section">
            <p className="label prov__head">Could not be read</p>
            <ul className="prov__problems">
              {problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </details>
  );
}
