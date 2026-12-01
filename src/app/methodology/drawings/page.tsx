import type { Metadata } from "next";
import Link from "next/link";

import { AdjacencyMatrix } from "@/design/AdjacencyMatrix";
import { Block } from "@/scenarios/CaseBoard";
import { DEVELOPED } from "@/scenarios/developed";
import { drawingBlocks } from "@/scenarios/drawing-record";

/* ===========================================================================
   The drawing and programme archive.

   WHY THIS PAGE EXISTS, AND WHY IT IS NOT ON THE CASE PAGES

   Two things used to sit on every developed proposal: the written drawing
   specifications the handoff set, and the programme-relation matrix the
   layout is arranged from. Both were moved to a collapsed disclosure at
   the foot of the case, and that was still the wrong place — a collapsed
   apparatus is apparatus on the page. A specification is an instruction
   to a draughtsman. A matrix is a research table. Neither is a proposal,
   and a client reading a proposal should not have to step over them.

   NOTHING IS LOST BY MOVING THEM; SOMETHING IS GAINED. Held together,
   eleven specifications and eleven matrices can be read against each
   other, which is what a reviewer actually wants to do with them and what
   a page-at-a-time arrangement made impossible.

   WHAT A MATRIX SAYS, AND WHAT IT DOES NOT. Its relations are classed by
   kind, because a step following another in time is not a thing standing
   next to another in space. A journey edge produces "in sequence" and
   nothing else; only the approved programme's own words produce an
   adjacency. There is no boundary, no footprint and no dimension here.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Drawing and programme archive",
  description:
    "The drawing specifications and programme relations behind the eleven developed proposals, kept apart from the proposals themselves.",
};

export default function DrawingArchivePage() {
  return (
    <div className="tlr">
      <div className="tlr-shell tlr-sections">
        <header className="tlr-doc-head">
          <p className="tlr-mast__eyebrow">Methodology · working record</p>
          <h1 className="tlr-doc-head__title">Drawing and programme archive</h1>
          <span className="tlr-mast__rule" aria-hidden />
          <p className="tlr-hero__lede">
            The written drawing specifications and the programme relations behind
            the eleven developed proposals. They are kept here rather than on the
            proposals, because a specification is an instruction to a draughtsman
            and a matrix is a research table — and because eleven of each can only
            be compared when they sit together.
          </p>
          <p className="tlr-body">
            A matrix states which parts of a programme belong together and which
            are kept apart. It states nothing about where anything is or how big
            it is: none of these projects has a confirmed site, footprint or
            dimension. A relation read from the journey means only that one step
            follows another in the visit.
          </p>
          <p className="tlr-more">
            <Link href="/scenarios" className="tlr-link">
              The eleven proposals →
            </Link>
            <Link href="/methodology" className="tlr-link">
              Research methodology →
            </Link>
          </p>
        </header>

        {DEVELOPED.map((c, i) => {
          const specs = c.spatial?.specs ?? [];
          const flowcharts = (c.spatial?.drawings ?? []).filter((d) =>
            /adjacency/i.test(d.label),
          );
          const blocks = drawingBlocks(c);
          return (
            <section key={c.id} className="tlr-section" id={c.id}>
              <div className="tlr-section__head">
                <span className="tlr-section__n">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h2 className="tlr-section__title">{c.title.text}</h2>
              </div>
              {/* ONE WRAPPER, because `.tlr-section` is a two-column grid
                  and every direct child becomes a grid item — so a section
                  with eight children alternates them between the sticky
                  heading column and the body column. */}
              <div className="tlr-section__body">
              <p className="tlr-body">
                {c.series} / {c.code} ·{" "}
                <Link href={`/scenarios/${c.id}`} className="tlr-link">
                  the proposal
                </Link>
              </p>

              {specs.length > 0 && (
                <>
                  <p className="s12__label">Drawing specifications</p>
                  <dl className="sx-specs">
                    {specs.map((sp) => (
                      <div key={sp.label}>
                        <dt>{sp.label}</dt>
                        <dd>{sp.spec}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}

              {c.adjacency && c.adjacency.relations.length > 0 && (
                <>
                  <p className="s12__label">Programme relations</p>
                  <AdjacencyMatrix nodes={c.journey.nodes} adjacency={c.adjacency} />
                </>
              )}

              {flowcharts.length > 0 && (
                <>
                  <p className="s12__label">
                    Programme-adjacency diagrams supplied with the handoff
                  </p>
                  <ul className="sx-grid">
                    {flowcharts.map((d) => (
                      <li key={d.src}>
                        <figure>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={d.src} alt={d.label} loading="lazy" />
                          <figcaption>{d.label}</figcaption>
                        </figure>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              {blocks.length > 0 && (
                <div className="s12b">
                  {blocks.map((b, n) => (
                    <Block key={`${b.title}-${n}`} b={b} />
                  ))}
                </div>
              )}

              {blocks.length === 0 &&
                specs.length === 0 &&
                !c.adjacency?.relations.length &&
                flowcharts.length === 0 && (
                  <p className="tlr-body">
                    The approved handoff states no drawing specification and no
                    programme relation for this case.
                  </p>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
