import type { Metadata } from "next";

import { PageHeader, MetaItem, SectionHeading } from "@/components/ui/Primitives";
import { getSnapshotState } from "@/research/core/version";
import {
  SnapshotBanner,
  ResearchSectionEmpty,
  StructureOnlyNote,
} from "@/research/components/ResearchEmpty";
import {
  RESEARCH_DOMAINS,
  RESEARCH_DOMAIN_DISPLAY,
  RESEARCH_STATUSES,
  RESEARCH_STATUS_DISPLAY,
} from "@/research/view/types";
import { ResearchStatusBadge } from "@/research/components/ResearchStatusBadge";

/* ===========================================================================
   Research Overview — the method chain and where it actually is.

   Nothing on this page reads a value, because there is no snapshot. What it
   shows is the structure the research will occupy, said plainly: the nine
   stages as outlines with no counts, the five domains as empty slots, and a
   banner stating that research data is not connected.

   The thing this page must never do is imply momentum. A progress bar, a
   greyed-but-glowing stage, or a stage marked complete because records exist
   in a domain would each suggest a conclusion that has not been reached. Stage
   state comes from the snapshot or it is `empty`.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Research",
  description:
    "The research layer of the Atlas: evidence by domain, market shifts, and the method that connects them.",
};

/** The method chain, in order. Labels only — state comes from the snapshot,
 *  and with no snapshot every stage is empty. */
const STAGES = [
  "Data",
  "Market Shift",
  "Opportunity / Tension",
  "Pattern Synthesis",
  "Concept Test",
  "Landscape",
  "Gap",
  "Foresight",
  "Framework",
] as const;

export default function ResearchOverviewPage() {
  const snapshot = getSnapshotState();
  const connected = snapshot.kind === "ok";

  return (
    <div>
      <PageHeader
        eyebrow="Research · method in progress"
        title="Research"
        lede="Evidence, gathered by domain and read against itself. This layer is separate from the Atlas register and is not yet connected to it."
        ledeMax="82ch"
        meta={
          <>
            <MetaItem label="Domains" value={RESEARCH_DOMAINS.length} />
            <MetaItem label="Stages" value={STAGES.length} />
            <MetaItem label="Snapshot" value={connected ? "connected" : "not connected"} />
          </>
        }
      />

      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-4 py-10 sm:px-6 sm:py-14">
        <SnapshotBanner state={snapshot} />

        {/* ---- method chain ---- */}
        <section>
          <SectionHeading index="§1" note="state comes from the snapshot, never inferred">
            The method
          </SectionHeading>
          <StructureOnlyNote>
            Each stage below is an outline. None is marked in progress or
            complete, because no snapshot has reported on any of them — and
            evidence existing in a domain does not make a stage complete.
          </StructureOnlyNote>
          <ol className="mt-5 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-rule bg-rule sm:grid-cols-3">
            {STAGES.map((label, i) => (
              <li key={label} className="flex flex-col gap-1 bg-paper-raised p-4">
                <span className="data text-[10px] text-pencil">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[14px] leading-snug text-ink">{label}</span>
                <span className="label mt-1 text-pencil">Empty</span>
              </li>
            ))}
          </ol>
        </section>

        {/* ---- domains ---- */}
        <section>
          <SectionHeading index="§2" note="zeros included deliberately">
            Where the evidence is
          </SectionHeading>
          <StructureOnlyNote>
            Five domains, all empty. A domain with nothing in it is shown rather
            than hidden, because the absence is itself the current finding.
          </StructureOnlyNote>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-rule bg-rule sm:grid-cols-5">
            {RESEARCH_DOMAINS.map((d) => (
              <li key={d} className="flex flex-col gap-2 bg-paper-raised p-4">
                <span className="label text-ink">{RESEARCH_DOMAIN_DISPLAY[d]}</span>
                <span className="display text-[1.6rem] text-pencil">0</span>
                <span className="data text-[10.5px] text-pencil">evidence</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ---- readings ---- */}
        <section>
          <SectionHeading index="§3">What has been read</SectionHeading>
          <div className="mt-4">
            <ResearchSectionEmpty
              title="Readings"
              reason="No reading has been written for any stage. When one exists it will appear here, labelled as interpretation and separate from the evidence it rests on."
            />
          </div>
        </section>

        {/* ---- how to read this ---- */}
        <section>
          <SectionHeading index="§4">How to read this</SectionHeading>
          <div className="prose-atlas mt-4 flex flex-col gap-4 text-[14.5px] leading-relaxed text-graphite">
            <p>
              The research layer keeps two things apart that are easy to blur.{" "}
              <strong className="text-ink">Evidence</strong> is what a source
              states, with the source attached.{" "}
              <strong className="text-ink">Reading</strong> is an interpretation
              of several pieces of evidence, and it is labelled as such wherever
              it appears. A page will never present the second as the first.
            </p>
            <p>
              It also keeps its own status vocabulary separate from the Atlas
              register&apos;s. Research status describes how far a claim has
              travelled through the process; the Atlas&apos;s publication status
              describes whether a published record&apos;s facts trace to its
              sources. The word <em>verified</em> belongs to the second only.
            </p>
          </div>

          <dl className="mt-6 border-t border-rule">
            {RESEARCH_STATUSES.map((s) => (
              <div
                key={s}
                className="grid gap-x-8 gap-y-1 border-b border-rule py-3 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]"
              >
                <dt>
                  <ResearchStatusBadge status={s} />
                </dt>
                <dd className="max-w-[70ch] text-[13.5px] leading-snug text-graphite">
                  {RESEARCH_STATUS_DISPLAY[s].note}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </div>
  );
}
