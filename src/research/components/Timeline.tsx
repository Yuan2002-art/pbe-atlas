import Link from "next/link";

import type { TimelineItemVM } from "@/research/view/types";
import { ResearchStatusBadge } from "@/research/components/ResearchStatusBadge";
import { ResearchSectionEmpty } from "@/research/components/ResearchEmpty";

/* ===========================================================================
   When things were observed.

   Built on the approach `EventTimeline` already uses on the edition pages: a
   real shared axis, positions that mean something, and — the part worth
   copying — undated items listed BESIDE the axis rather than guessed onto it.
   A dashed bar across the whole range is honest; a bar placed where the item
   probably belongs is a fabrication with a confident shape.

   d3 is not needed here. The axis is one dimension over dates and a
   percentage along a flex row does it with less machinery than a scale.
   =========================================================================== */

const DAY = 86_400_000;

function utc(t: string): number {
  const [y, m, d] = t.split("-").map(Number);
  return Date.UTC(y, (m ?? 1) - 1, d ?? 1);
}

export function Timeline({
  items,
  title = "Observations",
}: {
  items: TimelineItemVM[];
  title?: string;
}) {
  const dated = items.filter((i) => i.t !== null);
  const undated = items.filter((i) => i.t === null);

  if (items.length === 0) {
    return (
      <ResearchSectionEmpty
        title={title}
        reason="No observations recorded."
      />
    );
  }

  if (dated.length === 0) {
    return (
      <section className="research-timeline">
        <p className="label research-timeline__title">{title}</p>
        <p className="research-timeline__note">
          No observation carries a date, so no axis is drawn. All {undated.length}{" "}
          are listed below.
        </p>
        <UndatedList items={undated} />
      </section>
    );
  }

  const times = dated.map((i) => utc(i.t as string));
  const from = Math.min(...times);
  const to = Math.max(...times);
  const span = Math.max(to - from, DAY);

  const years = Array.from(
    new Set(dated.map((i) => new Date(utc(i.t as string)).getUTCFullYear())),
  ).sort();

  return (
    <section className="research-timeline">
      <p className="label research-timeline__title">{title}</p>

      <div className="research-timeline__axis">
        {years.map((yr) => {
          const at = Date.UTC(yr, 0, 1);
          const pct = ((at - from) / span) * 100;
          if (pct < -2 || pct > 102) return null;
          return (
            <span
              key={yr}
              className="research-timeline__year"
              style={{ left: `${Math.min(Math.max(pct, 0), 100)}%` }}
            >
              {yr}
            </span>
          );
        })}
      </div>

      <ol className="research-timeline__items">
        {dated.map((i) => {
          const pct = ((utc(i.t as string) - from) / span) * 100;
          return (
            <li key={i.id} className="research-timeline__row">
              <span
                className={`research-timeline__mark${i.estimated ? " research-timeline__mark--estimated" : ""}`}
                style={{ left: `${pct}%` }}
                aria-hidden="true"
              />
              <span className="research-timeline__label">
                <span className="data research-timeline__date">{i.t}</span>
                {i.href ? <Link href={i.href}>{i.label}</Link> : i.label}
                {i.estimated && (
                  <span className="research-timeline__est"> (estimated date)</span>
                )}
              </span>
              <ResearchStatusBadge status={i.status} withLabel={false} size="sm" />
            </li>
          );
        })}
      </ol>

      {undated.length > 0 && (
        <>
          <p className="research-timeline__note">
            {undated.length} observation{undated.length === 1 ? "" : "s"} carry no
            date and are listed outside the axis rather than placed on it.
          </p>
          <UndatedList items={undated} />
        </>
      )}
    </section>
  );
}

function UndatedList({ items }: { items: TimelineItemVM[] }) {
  return (
    <ul className="research-timeline__undated">
      {items.map((i) => (
        <li key={i.id}>
          <span className="data">undated</span>{" "}
          {i.href ? <Link href={i.href}>{i.label}</Link> : i.label}
          <ResearchStatusBadge status={i.status} withLabel={false} size="sm" />
        </li>
      ))}
    </ul>
  );
}
