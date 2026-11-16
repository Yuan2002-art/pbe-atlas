import type { ReactNode } from "react";

import { ResearchStatusBadge } from "@/research/components/ResearchStatusBadge";
import {
  PROPOSITION_STATUS_LABEL,
  PROPOSITION_STATUS_NOTE,
  type LensVM,
} from "@/research/view/lenses";

/* ===========================================================================
   One lens, in the order Phase 7.1 asks for:

     question → headline → status → visual → takeaway → one limitation → door

   The order is the argument. The evidence page reads bottom-up: every figure,
   every caveat, and the reader assembles the finding. This reads top-down,
   and the visual sits between the headline and the takeaway so that a reader
   who looks only at the picture still gets the finding.

   Progressive disclosure, concretely: ONE limitation by default. The others
   are not deleted and not summarised away — they are in the Evidence
   Explorer, one click along, where every figure carries its own. A caveat
   under every datum in the overview is how the 31,000-pixel page happened.

   TWO STATUSES, NEVER MERGED. The evidence badge is a property of the
   records. The proposition chip is the research workstream's assessment,
   which the snapshot's README explicitly excludes from the bundle and forbids
   being shown as evidence. They are drawn in different type, in that order,
   with the second carrying a note saying whose judgement it is.

   `hypothesis` is drawn differently again. A limitation qualifies a finding;
   a hypothesis is a question the evidence does not answer, and saying so out
   loud is the only thing that stops a reader assuming the lens's title is
   itself a claim.
   =========================================================================== */

export function LensPanel({
  lens,
  children,
  evidenceHref,
}: {
  lens: LensVM;
  children?: ReactNode;
  evidenceHref: string;
}) {
  return (
    <section id={`lens-${lens.key}`} className="lens scroll-mt-28">
      <header className="lens__head">
        <p className="lens__eyebrow">
          <span className="data lens__index">{lens.index}</span>
          <span className="label lens__title">{lens.title}</span>
        </p>
        <p className="lens__question">{lens.question}</p>
      </header>

      <div className="lens__body">
        <p className="lens__headline">{lens.headline}</p>

        <div className="lens__status">
          <p className="lens__status-row">
            <span className="label lens__status-key">Evidence</span>
            {lens.evidenceStatus && (
              <ResearchStatusBadge status={lens.evidenceStatus} size="sm" />
            )}
            <span className="data lens__meta-item">
              {lens.figures} {lens.figures === 1 ? "figure" : "figures"}
            </span>
            <span className="data lens__meta-item">
              {lens.documents} {lens.documents === 1 ? "document" : "documents"}
            </span>
            {lens.years.length > 0 && (
              <span className="data lens__meta-item">
                {lens.years[0]}
                {lens.years.length > 1 &&
                  `–${lens.years[lens.years.length - 1]}`}
              </span>
            )}
          </p>
          <p className="lens__status-row">
            <span className="label lens__status-key">Proposition</span>
            <span
              className={`lens__prop lens__prop--${lens.propositionStatus}`}
            >
              {PROPOSITION_STATUS_LABEL[lens.propositionStatus]}
            </span>
            <span className="lens__prop-note">
              {PROPOSITION_STATUS_NOTE[lens.propositionStatus]} It is the
              research workstream&rsquo;s reading, not part of the snapshot.
            </span>
          </p>
        </div>

        {children && <div className="lens__visual">{children}</div>}

        <p className="lens__takeaway">{lens.takeaway}</p>

        <p className="lens__caveat">
          <span className="label lens__caveat-label">What limits it</span>
          {lens.limitation}
        </p>

        {lens.hypothesis && (
          <p className="lens__missing">
            <span className="label lens__missing-label">Not evidenced here</span>
            {lens.hypothesis}
          </p>
        )}

        <p className="lens__more">
          <a href={evidenceHref} className="lens__more-link">
            View evidence &mdash; {lens.figures}{" "}
            {lens.figures === 1 ? "record" : "records"}, source wording, every
            limitation &rarr;
          </a>
        </p>
      </div>
    </section>
  );
}
