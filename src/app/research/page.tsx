import type { Metadata } from "next";

import Link from "next/link";

import { PageHeader, MetaItem } from "@/components/ui/Primitives";
import { getSnapshot } from "@/research/core/snapshot";
import { getHandoff } from "@/research/reading/handoff";
import { RESEARCH_ROUTES } from "@/research/reading/public-copy";
import { ReadingMark } from "@/research/components/ProvenanceDrawer";
import {
  RESEARCH_DOMAINS,
  RESEARCH_STATUSES,
  RESEARCH_STATUS_DISPLAY,
} from "@/research/view/types";
import { furthestStatus, toDomainSupport } from "@/research/view/transform";
import { ResearchStatusBadge } from "@/research/components/ResearchStatusBadge";

/* ===========================================================================
   Research — what the work found, and the evidence under it.

   THE ORDER, AND WHY IT CHANGED

   This page used to open with a snapshot banner, then the nine-stage method
   chain, then the domains, then a note saying no reading had been written —
   which had quietly become false. A reader met the structure of the research
   before anything the research had concluded, and then was told there were no
   conclusions while three pages of them sat below.

   Now: the three findings first, the evidence under them, and the method
   chain, the two status vocabularies and the snapshot version folded into one
   "About this research" disclosure at the foot. Same contents, same
   separation of evidence from reading; the order is the argument rather than
   the filing system.

   THE RULE THE STAGE CHAIN STILL KEEPS

   Stage state comes from the approved reading or it is empty. A progress bar,
   a greyed-but-glowing stage, or a stage marked complete because records
   exist in a domain would each suggest a conclusion nobody has reached.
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

      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-14 px-4 py-6 sm:px-6 sm:py-8">
        <ReadingMark>
          Three of the pages below are readings of the evidence rather than the
          evidence itself. Each is labelled, each carries its own confidence,
          and each can be overturned by the counter-evidence named with it.
        </ReadingMark>

        {/* ---- INSIGHT: what the research found ---- */}
        <section>
          {/* No section number here. The numbered §-sections are Atlas
              research furniture and they stay on the deeper pages, where a
              reader is working through an argument and a number is a
              handhold. This page is a way in: two headings, and a number on
              the first of two reads as the start of a list nobody finished. */}
          <h2 className="indexhead">What the research found</h2>
          <p className="indexhead__note label">
            interpretation, labelled as such on every page
          </p>
          <ol className="routes">
            {RESEARCH_ROUTES.map((r, i) => (
              <li key={r.href} className="routes__item">
                <Link href={r.href} className="routes__link">
                  <span className="data routes__n">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="routes__body">
                    <span className="routes__finding">{r.finding}</span>
                    <span className="routes__line">{r.line}</span>
                  </span>
                  <span className="label routes__title">{r.title} &rarr;</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        {/* ---- EVIDENCE: the records behind them ---- */}
        <section>
          <h2 className="indexhead">The evidence behind them</h2>
          <p className="indexhead__note label">counted from the snapshot</p>
          <p className="routes__intro">
            {evidenceTotal} records from {snap.sources.length} sources, by
            domain. Counts, never a score:{" "}
            {biggest && smallest ? (
              <>
                {biggest.label} carries {biggest.evidenceCount} and{" "}
                {smallest.label} carries {smallest.evidenceCount}
              </>
            ) : (
              <>each domain is shown at the size the snapshot makes it</>
            )}
            , and what that says about coverage is the reader&apos;s to judge
            &mdash; no weighting is applied to say it for them. A domain with no
            page yet says so.
          </p>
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

        {/* ---- WHAT THE RESEARCH BECAME ----
            One link out, and only one. The decision system is built on these
            findings, so a reader who has just read them should be able to
            reach it — but the research pages are not a funnel into a product
            and nothing about them changes because the product exists. */}
        <section className="sevidence">
          <p className="label mb-2">What the research became</p>
          <p className="max-w-[76ch] text-[13.5px] leading-relaxed text-graphite">
            These findings were turned into a decision framework, a measurement
            architecture and a Brief system, approved separately from the research
            itself. That method is a different kind of thing from the pages above —
            evidence and reading are what the work found; the framework is what it is
            for — so it lives on its own route and nothing here depends on it.
          </p>
          <p className="mt-3">
            <Link
              href="/strategy"
              className="label-lg underline"
              style={{ color: "var(--blue)" }}
            >
              Use the decision system &rarr;
            </Link>
          </p>
        </section>

        {/* ---- METHODOLOGY / PROVENANCE ---- */}
        <details className="prov">
          <summary className="prov__summary">
            <span className="label prov__summary-label">About this research</span>
            <span className="prov__summary-hint">
              how the work is structured, what the two status vocabularies mean,
              and where it has got to
            </span>
          </summary>

          <div className="prov__body">
            <section className="prov__section">
              <p className="label prov__head">Evidence and reading are separate</p>
              <p>
                <strong>Evidence</strong> is what a source states, with the
                source attached. <strong>Reading</strong> is an interpretation
                of several pieces of evidence, and it is labelled as such
                wherever it appears. A page will never present the second as the
                first.
              </p>
              <p>
                The research layer also keeps its own status vocabulary separate
                from the Atlas register&apos;s. Research status describes how far
                a claim has travelled through the process; the Atlas&apos;s
                publication status describes whether a published record&apos;s
                facts trace to its sources. The word <em>verified</em> belongs to
                the second only.
              </p>
              <dl className="statuslist">
                {RESEARCH_STATUSES.map((s) => (
                  <div key={s} className="statuslist__row">
                    <dt>
                      <ResearchStatusBadge status={s} size="sm" />
                    </dt>
                    <dd>{RESEARCH_STATUS_DISPLAY[s].note}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="prov__section">
              <p className="label prov__head">Where the work has got to</p>
              <p>
                The snapshot is evidence and sources only; the synthesis is
                produced separately, so evidence existing in a domain never makes
                a stage complete. Where a stage shows a state below, that state
                is{" "}
                {handoff.manifest ? (
                  <>read from the approved reading, not inferred from the records</>
                ) : (
                  <>absent, because no approved reading is installed</>
                )}
                .
              </p>
              <ol className="stages">
                {STAGES.map((stage, i) => {
                  const state = stage.key
                    ? stageState(handoff.manifest?.thesisState[stage.key])
                    : "Empty";
                  const done = /^(Complete|Closed|Working construct)$/.test(state);
                  return (
                    <li
                      key={stage.label}
                      className={`stages__item${done ? " stages__item--done" : ""}`}
                    >
                      <span className="data stages__n">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="stages__label">{stage.label}</span>
                      <span className="label stages__state">{state}</span>
                    </li>
                  );
                })}
              </ol>
            </section>

            <section className="prov__section">
              <p className="label prov__head">Source and version</p>
              <p>
                {connected ? (
                  <>
                    Evidence snapshot {snapshot.kind === "ok" && snapshot.version}
                    , taken{" "}
                    {snapshot.kind === "ok" && snapshot.takenAt}: {evidenceTotal}{" "}
                    records from {snap.sources.length} sources. It contains
                    evidence and sources only &mdash; no readings and no market
                    shifts, so none are shown as evidence anywhere.
                  </>
                ) : (
                  <>No evidence snapshot is connected to this build.</>
                )}
                {handoff.manifest && (
                  <>
                    {" "}
                    The readings come from {handoff.manifest.packageVersion},
                    read against {handoff.manifest.coreSnapshotVersion}.
                  </>
                )}
              </p>
            </section>
          </div>
        </details>
      </div>
    </div>
  );
}
