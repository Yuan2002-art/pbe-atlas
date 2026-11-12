import {
  RESEARCH_STATUS_DISPLAY,
  type ResearchStatus,
} from "@/research/view/types";

/* ===========================================================================
   Research status — how far a claim has travelled, not how true it is.

   Two things this component refuses to do.

   It does not share a vocabulary with the Atlas's publication status. The
   Atlas says `placeholder … verified`; Research Core says `lead …
   human_reviewed`. The word `verified` appears on one side only, and merging
   them into a third frontend vocabulary is exactly the drift this separation
   exists to prevent.

   And it does not reassure. The Atlas learned that badging the confident end
   of a scale invites a reader to grade records against each other, when the
   difference between two records is often just who answered an email. So the
   early stages carry a visible caution and the late ones are quiet.
   =========================================================================== */

export function ResearchStatusBadge({
  status,
  withLabel = true,
  size = "md",
}: {
  status: ResearchStatus | null;
  withLabel?: boolean;
  size?: "sm" | "md";
}) {
  /* An absent status is never silently optimistic. */
  if (!status) {
    return (
      <span className="research-badge research-badge--unset" title="No research status recorded">
        <span className="research-badge__dot" aria-hidden="true" />
        {withLabel && <span>Status not set</span>}
      </span>
    );
  }

  const d = RESEARCH_STATUS_DISPLAY[status];

  return (
    <span
      className={[
        "research-badge",
        d.caution ? "research-badge--caution" : "research-badge--settled",
        size === "sm" ? "research-badge--sm" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      title={d.note}
    >
      <span className="research-badge__dot" aria-hidden="true" />
      {withLabel ? (
        <span>{d.label}</span>
      ) : (
        <span className="sr-only">{d.label}</span>
      )}
    </span>
  );
}
