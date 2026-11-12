import {
  ABSENCE_DISPLAY,
  CERTAINTY_DISPLAY,
  type MetricVM,
} from "@/research/view/types";
import { ResearchStatusBadge } from "@/research/components/ResearchStatusBadge";

/* ===========================================================================
   One number, its basis, and what is wrong with it.

   Four things the card is built to make impossible.

   A missing value cannot look like zero: `value === null` renders an em-dash
   and names which of the three absences applies, and the card keeps its height
   so a grid of metrics does not reflow into implying that the present ones are
   the whole picture.

   An estimate cannot look like a measurement: `certainty` draws a mark under
   the number rather than tinting the card, because a colour wash reads as a
   category and a rule under a figure reads as a qualification of that figure.

   A number with nothing behind it cannot look like a sourced one: an empty
   `evidenceIds` renders a visible unsourced flag.

   And a limitation cannot be hidden: limitations are listed, not collapsed.
   =========================================================================== */

export function MetricCard({ metric }: { metric: MetricVM }) {
  const absent = metric.value === null;
  const unsourced = metric.evidenceIds.length === 0;

  return (
    <article
      className={[
        "research-metric",
        absent ? "research-metric--absent" : "",
        unsourced ? "research-metric--unsourced" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <header className="research-metric__head">
        <p className="label research-metric__label">{metric.label}</p>
        <ResearchStatusBadge status={metric.status} withLabel={false} size="sm" />
      </header>

      <p
        className={`research-metric__value research-metric__value--${metric.certainty}`}
        title={CERTAINTY_DISPLAY[metric.certainty]}
      >
        {absent ? "—" : metric.valueLabel}
      </p>

      {absent && metric.absenceReason && (
        <p className="research-metric__absence">
          {ABSENCE_DISPLAY[metric.absenceReason]}
        </p>
      )}

      {!absent && metric.certainty !== "stated" && (
        <p className="research-metric__certainty">
          {CERTAINTY_DISPLAY[metric.certainty]}
        </p>
      )}

      {!absent && metric.comparison && (
        <p className={`research-metric__delta research-metric__delta--${metric.comparison.direction}`}>
          {metric.comparison.deltaLabel} <span>{metric.comparison.label}</span>
        </p>
      )}

      <dl className="research-metric__meta">
        <div>
          <dt className="label">As of</dt>
          <dd className="data">{metric.asOf ?? "not recorded"}</dd>
        </div>
        <div>
          <dt className="label">Geography</dt>
          <dd className="data">{metric.geography ?? "not recorded"}</dd>
        </div>
      </dl>

      {unsourced && (
        <p className="research-metric__flag">
          No evidence recorded for this figure
        </p>
      )}

      {metric.limitations.length > 0 && (
        <ul className="research-metric__limits">
          {metric.limitations.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      )}

      {!unsourced && (
        <p className="research-metric__trace">
          {metric.evidenceIds.length} evidence ·{" "}
          {metric.sourceIds.length} source
          {metric.sourceIds.length === 1 ? "" : "s"}
        </p>
      )}
    </article>
  );
}

/** Skeleton at the card's own height, so a loading grid does not shift when it
 *  resolves. */
export function MetricCardSkeleton() {
  return (
    <article className="research-metric research-metric--loading" aria-hidden="true">
      <header className="research-metric__head">
        <span className="research-skeleton research-skeleton--label" />
      </header>
      <span className="research-skeleton research-skeleton--value" />
      <span className="research-skeleton research-skeleton--line" />
      <span className="research-skeleton research-skeleton--line" />
    </article>
  );
}
