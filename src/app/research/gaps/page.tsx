import type { Metadata } from "next";

import { PageHeader } from "@/components/ui/Primitives";
import { knownEvidenceIds } from "@/research/core/snapshot";
import { allCitedIds, getHandoff, resolveIds } from "@/research/reading/handoff";
import { EXPERIENCE_GLOSS, GAP_COPY } from "@/research/reading/public-copy";
import { redactIds } from "@/research/view/public-visibility";
import { ReadingAbsent } from "@/research/components/ReadingBanner";
import { ProvenanceDrawer, ReadingMark } from "@/research/components/ProvenanceDrawer";
import { KeyFigures } from "@/research/components/KeyFigures";
import { StrategicReading } from "@/research/components/StrategicReading";

/* ===========================================================================
   GAP SYNTHESIS.

   THE ORDER, AND WHY IT CHANGED

   The page used to open each gap with its approved Strategic Gap statement —
   sixty words, precise, hedged — then three paragraphs of fact base. A reader
   had to assemble the finding out of sentences before they could decide
   whether to care.

   Now each gap opens with a headline in a dozen words and the figures it
   rests on, set out so the shape is visible before a word is read. The
   approved statement follows immediately underneath, unchanged, and the
   four-slot reading follows that.

   THE HEADLINES ARE SHORTER, NOT STRONGER

   Every one restates a claim the package already makes, at the same strength,
   keeping the hedges where the research keeps them. They live in
   `reading/public-copy.ts` with the fact-base sentence each figure came from,
   so the editorial voice can be reviewed in one place rather than hunted
   through JSX. The approved wording is never replaced — it is directly below,
   labelled as the approved statement.

   TWO THINGS THIS PAGE STILL HOLDS THE LINE ON

   1. **Framework Implication is a capability need, not a framework.** The
      label travels with it and the section sits apart from the reading. The
      framework has not been started and the Atlas must not appear to have
      started it.
   2. **The gap statement is not the inference.** "Strategic Gap" is a claim
      about what is and is not visible in the public record. The hedged
      reading of what that implies sits underneath it, tagged.

   Order comes from the package's own priority table, never from document
   order, so a reprioritised package reorders the page without an edit here.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Where the evidence runs out",
  description:
    "Four gaps between what performance brands visibly do and what they would need to know, decide or measure — each with the counter-evidence to it.",
};

export default function GapsPage() {
  const handoff = getHandoff();
  const gaps = handoff.gaps;
  const problems = handoff.state.kind === "ok" ? handoff.state.problems : [];

  if (!handoff.manifest || gaps.length === 0) {
    return (
      <>
        <PageHeader
          eyebrow="Research"
          title="Where the evidence runs out"
          lede="What performance brands cannot yet show about their own experiences."
          back={{ href: "/research", label: "Research" }}
        />
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-6 sm:py-10">
          <ReadingAbsent
            what="The gap synthesis"
            problems={
              handoff.state.kind === "unreadable" ? handoff.state.problems : problems
            }
          />
        </div>
      </>
    );
  }

  const ids = resolveIds(redactIds(allCitedIds(handoff)), knownEvidenceIds());
  const unresolved = new Set(ids.unresolved);

  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Where the evidence runs out"
        lede="Performance brands schedule, describe and justify physical experiences — and then the public record stops. Four gaps, in priority order."
        back={{ href: "/research", label: "Research" }}
      />

      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-16 px-4 py-6 sm:px-6 sm:py-8">
        <ReadingMark />

        {/* ---- INSIGHT: the four, at a glance ------------------------- */}
        <section className="gapindex-wrap">
          <ol className="gapindex">
            {gaps.map((g) => {
              const copy = GAP_COPY[g.id];
              return (
                <li key={g.id} className="gapindex__item">
                  <a className="gapindex__link" href={`#${g.id.toLowerCase()}`}>
                    <span className="data gapindex__rank">
                      {String(g.rank).padStart(2, "0")}
                    </span>
                    <span className="gapindex__text">
                      <span className="gapindex__headline">
                        {copy?.headline ?? g.name}
                      </span>
                      <span className="gapindex__name">{g.name}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
          <p className="gapindex__foot">
            A gap is a distance between what performance brands visibly do and
            what they would need to know, decide, deliver or measure. All four
            describe <strong>the public record</strong>, not what brands know
            internally &mdash; and the strongest counter to every one of them
            is the boundary of that record.
          </p>
        </section>

        {gaps.map((g) => {
          const copy = GAP_COPY[g.id];
          return (
            <section key={g.id} id={g.id.toLowerCase()} className="gap scroll-mt-28">
              <header className="gap__head">
                <p className="gap__eyebrow">
                  <span className="data gap__rank">
                    Priority {String(g.rank).padStart(2, "0")}
                  </span>
                  <span className="label gap__name">{g.name}</span>
                </p>

                {/* INSIGHT — the headline, then the figures under it. */}
                <p className="gap__headline">{copy?.headline ?? g.strategicGap}</p>

                {copy && (
                  <KeyFigures figures={copy.figures} from={copy.figuresFrom} />
                )}
              </header>

              {/* The approved statement, unchanged, directly under the short
                  form so the two can be read against each other. */}
              <div className="gap__approved">
                <p className="label gap__approved-label">The gap, as stated</p>
                <p className="gap__approved-body">{g.strategicGap}</p>
              </div>

              {/* Summarised: the figures above already carry the strongest
                  evidence, so the factual base moves into the expansion. The
                  first falsifier stays visible and the expansion counts the
                  rest — counter-evidence is never entirely behind a closed
                  drawer. */}
              <StrategicReading
                reading={g.reading}
                unresolvedIds={unresolved}
                summarise
              />

              {g.frameworkImplication && (
                <div className="gap__fw">
                  <p className="label gap__fw-label">
                    What a future capability would need
                    <span className="gap__fw-tag">
                      a requirement, not a framework design
                    </span>
                  </p>
                  <p className="gap__fw-body">{g.frameworkImplication}</p>
                </div>
              )}
            </section>
          );
        })}

        <section className="rsection rsection--quiet">
          <p className="rsection__eyebrow label">Not promoted to gaps</p>
          <p className="rsection__intro">
            Several combinations are rare or absent in the dataset but are not
            gaps: low counts cannot be separated from how the dataset was
            assembled, and no record shows brands needing these combinations
            and failing to deliver them. They are listed as{" "}
            <a href="/research/landscape#white-spaces">dataset white spaces</a>,
            where the caveat sits with them.
          </p>
        </section>

        {/* ---- METHODOLOGY / PROVENANCE ------------------------------- */}
        <ProvenanceDrawer manifest={handoff.manifest} ids={ids} problems={problems}>
          <p className="label prov__head">How these gaps were derived</p>
          <p>
            {EXPERIENCE_GLOSS} Each gap was read across the whole dataset and
            ranked on evidence breadth, strategic importance, decision
            relevance and distinctiveness. <strong>No numeric scores are
            used</strong>, and the ranking is the research&rsquo;s own.
          </p>
          <p className="prov__sub">
            The headline above each gap is a shorter statement of the approved
            wording directly beneath it, at the same strength and with the same
            hedges. Where the research says &ldquo;appears to&rdquo;, so does
            the headline. Every figure shown with a headline appears in that
            gap&rsquo;s own fact base; the sentence it came from is in the
            drawer beside it.
          </p>
        </ProvenanceDrawer>

        <section className="handoff">
          <p className="label handoff__head">Read on</p>
          <p className="handoff__link">
            <a href="/research/landscape">
              Industry Landscape &mdash; the configurations these gaps run across
              &rarr;
            </a>
          </p>
          <p className="handoff__link">
            <a href="/research/proof-in-experience">
              Proof-in-Experience &mdash; the construct behind the second gap &rarr;
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
