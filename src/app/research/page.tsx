import type { Metadata } from "next";

import Link from "next/link";

import { PageHeader, MetaItem, SectionHeading } from "@/components/ui/Primitives";
import { getSnapshot } from "@/research/core/snapshot";
import { getHandoff } from "@/research/reading/handoff";
import {
  SnapshotBanner,
  ResearchSectionEmpty,
  StructureOnlyNote,
} from "@/research/components/ResearchEmpty";
import {
  RESEARCH_DOMAINS,
  RESEARCH_STATUSES,
  RESEARCH_STATUS_DISPLAY,
} from "@/research/view/types";
import { furthestStatus, toDomainSupport } from "@/research/view/transform";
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
/* The method chain, each stage paired with the key the approved Reading
   package reports its state under. A stage with no key has no reported state
   and stays empty; a stage whose key is absent from the package is reported
   as not included, which is a different thing from empty. */
const STAGES = [
  { label: "Data", key: null },
  { label: "Market Shift", key: "market_shift" },
  { label: "Opportunity / Tension", key: "opportunity" },
  { label: "Pattern Synthesis", key: "pattern_synthesis" },
  { label: "Concept Test", key: null },
  { label: "Landscape", key: "industry_landscape" },
  { label: "Gap", key: "gap_synthesis" },
  { label: "Foresight", key: "foresight" },
  { label: "Framework", key: "framework" },
] as const;

/** The package writes snake_case states; this is the only place they are
 *  turned into words, and an unknown state is printed as it was written
 *  rather than guessed at. */
function stageState(raw: string | undefined): string {
  if (!raw) return "Not reported";
  const words: Record<string, string> = {
    complete: "Complete",
    closed: "Closed",
    working_construct: "Working construct",
    not_included: "Not in this package",
    not_started: "Not started",
  };
  return words[raw] ?? raw.replace(/_/g, " ");
}

/* The Reading layer's public routes. One list, so adding a page is one line
   here and not a hunt through the navigation. */
const READING_ROUTES = [
  {
    href: "/research/landscape",
    label: "Industry Landscape",
    note: "How performance brands configure physical experience, read through six working analytical lenses: configurations, a brand comparison, where measurement stops, and the combinations this dataset does not contain.",
  },
  {
    href: "/research/gaps",
    label: "Gap Synthesis",
    note: "Four thesis-level gaps between what brands visibly do and what they would need to know, decide or measure — each with its factual base, its hedged reading and the counter-evidence to it.",
  },
  {
    href: "/research/proof-in-experience",
    label: "Proof-in-Experience",
    note: "The working strategic construct that survived the Technical Luxury hypothesis, with the consumer chain it is evidenced on — and the closure of the hypothesis it came out of.",
  },
] as const;

export default function ResearchOverviewPage() {
  const snap = getSnapshot();
  const snapshot = snap.state;
  const connected = snapshot.kind === "ok";

  /* Counted, never written down. The §2 figures were hardcoded zeros while no
     snapshot existed; leaving them that way once one did would be the footer
     banner's mistake again — a standing claim about the data that the data
     had stopped supporting. */
  const handoff = getHandoff();
  const domains = toDomainSupport(
    snap.domainCounts,
    { market: "/research/market" },
    { market: furthestStatus(snap.market) ?? undefined },
  );
  const evidenceTotal = domains.reduce((a, d) => a + d.evidenceCount, 0);
  /* The sentence under this heading used to name two counts in prose. It went
     stale the moment a new snapshot landed — it was still saying 217 and 11
     when the domains held 246 and 25 — which is the footer-banner mistake
     again: a standing claim about the data has to come from the data. So the
     example it gives is the real widest gap in the snapshot it is describing. */
  const counted = domains
    .filter((d) => d.evidenceCount > 0)
    .sort((a, b) => b.evidenceCount - a.evidenceCount);
  const biggest = counted[0] ?? null;
  const smallest = counted.length > 1 ? counted[counted.length - 1] : null;

  return (
    <div>
      <PageHeader
        eyebrow="Research · method in progress"
        title="Research"
        /* "Not yet connected" used to be the lede, and it stopped being true
           the moment a snapshot landed. What stays true is the separation:
           two record systems, two status vocabularies, no shared ids. */
        lede="Evidence, gathered by domain and read against itself. It is a separate system from the Atlas register — its own records, its own status vocabulary, and no shared identities."
        ledeMax="82ch"
        meta={
          <>
            <MetaItem label="Domains" value={RESEARCH_DOMAINS.length} />
            <MetaItem label="Evidence" value={evidenceTotal} />
            <MetaItem label="Sources" value={snap.sources.length} />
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
            The snapshot is evidence and sources only; the synthesis is
            produced in the research workstream and is not part of it, so
            evidence existing in a domain never makes a stage complete. Where
            a stage shows a state below, that state is{" "}
            {handoff.manifest ? (
              <>
                read from the approved Reading package, not inferred from the
                records
              </>
            ) : (
              <>absent, because no approved Reading package is installed</>
            )}
            .
          </StructureOnlyNote>
          <ol className="mt-5 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-rule bg-rule sm:grid-cols-3">
            {STAGES.map((stage, i) => {
              const state = stage.key
                ? stageState(handoff.manifest?.thesisState[stage.key])
                : "Empty";
              const done = /^(Complete|Closed|Working construct)$/.test(state);
              return (
                <li
                  key={stage.label}
                  className="flex flex-col gap-1 bg-paper-raised p-4"
                >
                  <span className="data text-[10px] text-pencil">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[14px] leading-snug text-ink">
                    {stage.label}
                  </span>
                  <span
                    className={`label mt-1 ${done ? "text-ink" : "text-pencil"}`}
                  >
                    {state}
                  </span>
                </li>
              );
            })}
          </ol>
        </section>

        {/* ---- the Reading layer ---- */}
        <section>
          <SectionHeading index="§2" note="approved synthesis, not Research Core">
            The Reading layer
          </SectionHeading>
          <StructureOnlyNote>
            Research Core is Evidence &mdash; what a source states. These three
            pages are Reading &mdash; what the research concluded from it, in an
            owner-approved package. The two are never merged: a Reading carries
            evidence ids so a claim can be checked, and the link runs in that
            direction only. Nothing on these pages is written back into Core or
            given an evidence status.
          </StructureOnlyNote>
          <ul className="mt-5 border-t border-rule">
            {READING_ROUTES.map((r) => (
              <li key={r.href} className="border-b border-rule">
                <Link
                  href={r.href}
                  className="grid gap-x-6 gap-y-1 py-4 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)]"
                >
                  <span className="text-[15px] text-ink">{r.label}</span>
                  <span className="max-w-[72ch] text-[13.5px] leading-snug text-graphite">
                    {r.note}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ---- domains ---- */}
        <section>
          <SectionHeading index="§3" note="counted from the snapshot">
            Where the evidence is
          </SectionHeading>
          <StructureOnlyNote>
            Counts, never a score.{" "}
            {biggest && smallest ? (
              <>
                {biggest.label} carries {biggest.evidenceCount} records and{" "}
                {smallest.label} carries {smallest.evidenceCount}; they are
                shown as {biggest.evidenceCount} and {smallest.evidenceCount}
              </>
            ) : (
              <>Each domain is shown at the size the snapshot makes it</>
            )}
            , and what that says about coverage is the reader&apos;s to judge
            &mdash; no weighting is applied to say it for them. A domain with no
            page yet says so.
          </StructureOnlyNote>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-rule bg-rule sm:grid-cols-5">
            {domains.map((d) => {
              const body = (
                <>
                  <span className="label text-ink">{d.label}</span>
                  <span
                    className={`display text-[1.6rem] ${d.evidenceCount > 0 ? "text-ink" : "text-pencil"}`}
                  >
                    {d.evidenceCount}
                  </span>
                  <span className="data text-[10.5px] text-pencil">
                    {d.href ? "evidence · open" : "evidence · no page yet"}
                  </span>
                </>
              );
              return (
                <li key={d.domain} className="bg-paper-raised">
                  {d.href ? (
                    <Link
                      href={d.href}
                      className="flex h-full flex-col gap-2 p-4 transition-colors hover:bg-paper-sunk"
                    >
                      {body}
                    </Link>
                  ) : (
                    <div className="flex h-full flex-col gap-2 p-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {/* ---- readings ---- */}
        <section>
          <SectionHeading index="§4">What has been read</SectionHeading>
          <div className="mt-4">
            <ResearchSectionEmpty
              title="Readings"
              reason="No reading has been written for any stage. When one exists it will appear here, labelled as interpretation and separate from the evidence it rests on."
            />
          </div>
        </section>

        {/* ---- how to read this ---- */}
        <section>
          <SectionHeading index="§5">How to read this</SectionHeading>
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
