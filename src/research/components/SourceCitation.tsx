import type { SourceVM } from "@/research/view/types";

/* ===========================================================================
   The smallest unit of traceability.

   One rule above all others: this never renders blank. An evidence record with
   no source is a real state in the research, and the citation slot has to say
   so out loud rather than collapsing to nothing — a missing citation that
   looks like no citation was needed is the failure this component exists to
   prevent.

   `firstParty` is marked because several outlets carrying one press release
   is one source, not four. That lesson is already written into the Atlas's own
   source typing.
   =========================================================================== */

export function SourceCitation({
  source,
  compact = false,
  restricted = false,
}: {
  source: SourceVM | null;
  compact?: boolean;
  /** The document carries an explicit redistribution or access restriction.
   *
   *  **Traceable does not mean linkable.** Everything that lets a reader find
   *  and check the document still prints — title, publisher, type, access
   *  level, access date, and the restriction itself. Only the clickable url is
   *  withheld, and the reason is stated in its place so the missing link reads
   *  as a decision rather than as a gap in the record. The source is never
   *  removed from the citation.
   *
   *  Which sources this applies to is decided in one place, by Research
   *  Core's own `access_flags`: see `linkable()` in
   *  `src/research/view/transform.ts`, where the rule is written out in
   *  full. */
  restricted?: boolean;
}) {
  if (!source || !source.title.trim()) {
    return (
      <p className="research-citation research-citation--missing">
        <span className="research-citation__flag">No source recorded</span>
        <span className="research-citation__detail">
          This claim has nothing behind it in the snapshot.
        </span>
      </p>
    );
  }

  const hasUrl = Boolean(source.url.trim());
  const publisher = source.publisher.trim();
  const linked = hasUrl && !restricted;

  return (
    <p className={`research-citation${compact ? " research-citation--compact" : ""}`}>
      <span className="research-citation__title">
        {linked ? (
          <a href={source.url} target="_blank" rel="noreferrer noopener">
            {source.title}
          </a>
        ) : (
          source.title
        )}
      </span>

      <span className="research-citation__meta">
        {publisher ? (
          <span>{publisher}</span>
        ) : (
          <span className="research-citation__gap">Publisher not recorded</span>
        )}

        {source.sourceTypeLabel && <span>· {source.sourceTypeLabel}</span>}

        <span>
          ·{" "}
          {source.firstParty ? (
            <span className="research-citation__first">First party</span>
          ) : (
            <span className="research-citation__gap">Carried from elsewhere</span>
          )}
        </span>

        {source.accessed ? (
          <span>· Accessed {source.accessed}</span>
        ) : (
          <span className="research-citation__gap">· Access date not recorded</span>
        )}

        {!hasUrl && <span className="research-citation__gap">· No url</span>}

        {restricted && hasUrl && (
          <span className="research-citation__restricted">
            · Not linked: the document restricts redistribution
          </span>
        )}
      </span>
    </p>
  );
}
