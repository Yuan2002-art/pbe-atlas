import Link from "next/link";

import {
  RESEARCH_DOMAIN_DISPLAY,
  type EvidenceVM,
} from "@/research/view/types";
import { ResearchStatusBadge } from "@/research/components/ResearchStatusBadge";

/* ===========================================================================
   One claim, scannable, with its provenance attached.

   The Atlas link is deliberately understated. Research Experience evidence MAY
   reference an Atlas case, but the two are different record types and are not
   one to one: one case can be the subject of many evidence facts, and plenty
   of Experience evidence has no case at all. So the link is a footnote on the
   card, never its title, and nothing here is keyed on the slug.

   `contradicts` is shown on the card rather than only on a shift page, because
   a reader scanning a list should be able to see which items argue against
   something without opening each one.
   =========================================================================== */

export function EvidenceCard({
  evidence,
  onOpen,
}: {
  evidence: EvidenceVM;
  /** Opens the drawer. Omitted in server-rendered lists, where the card links
   *  to the record page instead. */
  onOpen?: () => void;
}) {
  const unsourced = evidence.sourceIds.length === 0;

  return (
    <article
      className={`research-evidence${unsourced ? " research-evidence--unsourced" : ""}`}
    >
      <header className="research-evidence__head">
        <span className="label research-evidence__domain">
          {RESEARCH_DOMAIN_DISPLAY[evidence.domain]}
        </span>
        <ResearchStatusBadge status={evidence.status} size="sm" />
      </header>

      <p className="research-evidence__claim">{evidence.claim}</p>

      {evidence.verbatim && (
        <blockquote className="research-evidence__verbatim">
          {evidence.verbatim}
        </blockquote>
      )}

      <dl className="research-evidence__meta">
        <div>
          <dt className="label">Observed</dt>
          <dd className="data">{evidence.observedAt ?? "not recorded"}</dd>
        </div>
        <div>
          <dt className="label">Geography</dt>
          <dd className="data">{evidence.geography ?? "not recorded"}</dd>
        </div>
      </dl>

      {evidence.contradicts.length > 0 && (
        <p className="research-evidence__counter">
          Counter-evidence to {evidence.contradicts.length} shift
          {evidence.contradicts.length === 1 ? "" : "s"}
        </p>
      )}

      {unsourced && (
        <p className="research-evidence__flag">No source recorded</p>
      )}

      <footer className="research-evidence__foot">
        <span className="data research-evidence__id">{evidence.id}</span>

        {evidence.atlasCase && (
          <Link className="research-evidence__atlas" href={evidence.atlasCase.href}>
            Atlas case: {evidence.atlasCase.title} ↗
          </Link>
        )}

        {onOpen && (
          <button type="button" className="research-evidence__open" onClick={onOpen}>
            Sources →
          </button>
        )}
      </footer>
    </article>
  );
}

export function EvidenceCardSkeleton() {
  return (
    <article className="research-evidence research-evidence--loading" aria-hidden="true">
      <span className="research-skeleton research-skeleton--label" />
      <span className="research-skeleton research-skeleton--line" />
      <span className="research-skeleton research-skeleton--line" />
      <span className="research-skeleton research-skeleton--line-short" />
    </article>
  );
}
