import type { Metadata } from "next";

import { PageHeader } from "@/components/ui/Primitives";
import { knownEvidenceIds } from "@/research/core/snapshot";
import { allCitedIds, getHandoff, resolveIds } from "@/research/reading/handoff";
import { ReadingBanner, ReadingAbsent } from "@/research/components/ReadingBanner";
import { StrategicReading } from "@/research/components/StrategicReading";

/* ===========================================================================
   GAP SYNTHESIS — four gaps, in the research's own priority order.

   Each gap is rendered through the strategic-reading pattern, which is the
   whole reason the pattern exists: a gap is four different kinds of sentence
   — what the records state, what that may mean, why it matters, what would
   overturn it — and running them together is how a dataset limitation turns
   into a market claim.

   TWO THINGS THIS PAGE HOLDS THE LINE ON

   1. **Framework Implication is a capability need, not a framework.** The
      package labels every one of them that way and the page keeps the label,
      sets them apart from the reading, and says in the section intro that
      none of this is a Framework design. The Framework has not been started
      and the Atlas must not appear to have started it.

   2. **The gap statement is not the inference.** "Strategic Gap" is a claim
      about the public record — what is and is not visible in it — and it is
      drawn as the finding. The hedged reading of what that implies sits
      underneath, tagged.

   Order comes from the package's own priority table, never from document
   order, so a reprioritised package reorders the page without an edit here.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Gap Synthesis",
  description:
    "Four thesis-level gaps between what performance brands visibly do and what they would need to know, decide or measure — with the counter-evidence to each.",
};

export default function GapsPage() {
  const handoff = getHandoff();
  const gaps = handoff.gaps;
  const problems = handoff.state.kind === "ok" ? handoff.state.problems : [];

  if (!handoff.manifest || gaps.length === 0) {
    return (
      <>
        <PageHeader
          eyebrow="Research · Reading layer"
          title="Gap Synthesis"
          lede="What performance brands cannot yet show about their own experiences."
          back={{ href: "/research", label: "Research" }}
        />
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-6 sm:py-10">
          <ReadingAbsent
            what="The Gap Synthesis"
            problems={
              handoff.state.kind === "unreadable" ? handoff.state.problems : problems
            }
          />
        </div>
      </>
    );
  }

  const ids = resolveIds(allCitedIds(handoff), knownEvidenceIds());
  const unresolved = new Set(ids.unresolved);

  return (
    <>
      <PageHeader
        eyebrow="Research · Reading layer"
        title="Gap Synthesis"
        lede="What performance brands cannot yet show about their own experiences — four gaps, in priority order."
        back={{ href: "/research", label: "Research" }}
      />

      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-16 px-4 py-8 sm:px-6 sm:py-10">
        <ReadingBanner manifest={handoff.manifest} ids={ids} problems={problems} />

        <section className="rsection">
          <p className="rsection__intro rsection__intro--lead">
            A gap is a distance between what performance brands visibly do and
            what they would need to know, decide, deliver or measure. All four
            describe <strong>the reviewed public records</strong>, not what
            brands know internally &mdash; and the strongest counter to every
            one of them is the boundary of the public record itself.
          </p>

          <ol className="gapindex">
            {gaps.map((g) => (
              <li key={g.id} className="gapindex__item">
                <a className="gapindex__link" href={`#${g.id.toLowerCase()}`}>
                  <span className="data gapindex__rank">
                    {String(g.rank).padStart(2, "0")}
                  </span>
                  <span className="data gapindex__id">{g.id}</span>
                  <span className="gapindex__name">{g.name}</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        {gaps.map((g) => (
          <section key={g.id} id={g.id.toLowerCase()} className="gap scroll-mt-28">
            <header className="gap__head">
              <p className="gap__eyebrow">
                <span className="data gap__rank">
                  Priority {String(g.rank).padStart(2, "0")}
                </span>
                <span className="data gap__id">{g.id}</span>
                <span className="label gap__name">{g.name}</span>
              </p>
              <p className="gap__statement">{g.strategicGap}</p>
            </header>

            <StrategicReading reading={g.reading} unresolvedIds={unresolved} />

            {g.frameworkImplication && (
              <div className="gap__fw">
                <p className="label gap__fw-label">
                  Framework implication
                  <span className="gap__fw-tag">
                    capability need, not a Framework design
                  </span>
                </p>
                <p className="gap__fw-body">{g.frameworkImplication}</p>
              </div>
            )}
          </section>
        ))}

        <section className="rsection rsection--quiet">
          <p className="rsection__eyebrow label">Not promoted to gaps</p>
          <p className="rsection__intro">
            Several combinations are rare or absent in the dataset but are not
            gaps: low counts cannot be separated from how the dataset was
            assembled, and no record shows brands needing these combinations
            and failing to deliver them. They are listed as{" "}
            <a href="/research/landscape#white-spaces">dataset white spaces</a>{" "}
            on the Industry Landscape, where the caveat sits with them.
          </p>
        </section>

        <section className="handoff">
          <p className="label handoff__head">Read on</p>
          <p className="handoff__link">
            <a href="/research/landscape">
              Industry Landscape &mdash; configurations, brands, measurement &rarr;
            </a>
          </p>
          <p className="handoff__link">
            <a href="/research/proof-in-experience">
              Proof-in-Experience &mdash; the working construct &rarr;
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
