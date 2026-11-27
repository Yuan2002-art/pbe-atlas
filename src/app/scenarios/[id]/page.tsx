import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BackLink } from "@/components/ui/BackLink";
import {
  ALL_CASES,
  BLOCKS,
  caseById,
  PROVENANCE_LABEL,
  PROVENANCE_MEANING,
  type Block,
  type Provenance,
} from "@/scenarios/models";

/* ===========================================================================
   One scenario, in the reusable eight-block template.

   THE HIERARCHY IS FIXED AND IT IS NOT THE TEMPLATE ORDER

   The owner's requirement is that the client's question and the clear
   recommendation carry the strongest visual weight. So the question is set
   as the page's opening statement, above the numbered blocks, and the
   recommendation block is drawn at display scale. The other six support
   them at body scale — which is what makes this read as a consulting
   document rather than as a form with eight equal fields.

   EVERY BLOCK CARRIES ITS PROVENANCE

   Real-world context, Research Core, client intelligence and hypothetical
   are four different kinds of statement, and a scenario page is exactly
   where they get mixed. The mark is on the block, not on the page, because
   one page legitimately contains all four.

   AWAITING IS A STATE, NOT AN EMPTY DIV

   Where approved content has not been supplied the block says so and says
   what it is waiting for. Nothing is written in its place: no recommendation
   is invented, no format is pre-selected, and the engine is not run on the
   scenario's behalf to fill the space. A recommendation invented to make a
   page look finished would carry exactly the authority of a derived one.
   =========================================================================== */

export function generateStaticParams() {
  return ALL_CASES.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const found = caseById((await params).id);
  if (!found) return { title: "Scenario" };
  return {
    title: found.scenario.title,
    description: found.scenario.question ?? found.model.premise,
  };
}

function Mark({ p }: { p: Provenance }) {
  return (
    <span className={`sc-mark sc-mark--${p}`} title={PROVENANCE_MEANING[p]}>
      {PROVENANCE_LABEL[p]}
    </span>
  );
}

function BlockBody({ block }: { block: Block | undefined }) {
  if (!block) {
    return (
      <div className="sc-awaiting">
        <p className="sc-awaiting__label">Not yet part of this scenario</p>
      </div>
    );
  }

  return (
    <>
      {block.rows && block.rows.length > 0 && (
        <dl className="sc-rows">
          {block.rows.map((r) => (
            <div key={r.label} className="sc-row">
              <dt>{r.label}</dt>
              <dd>
                {r.value}
                {r.provenance && <Mark p={r.provenance} />}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {block.body.map((p) => (
        <p key={p.slice(0, 28)} className="sc-body">
          {p}
        </p>
      ))}

      {block.provenance === "awaiting" && (
        <div className="sc-awaiting">
          <p className="sc-awaiting__label">{PROVENANCE_LABEL.awaiting}</p>
          {block.needs && <p className="sc-awaiting__needs">{block.needs}</p>}
        </div>
      )}
    </>
  );
}

export default async function ScenarioPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const found = caseById((await params).id);
  if (!found) notFound();
  const { model, scenario } = found;

  /* Offered, never run here. The consultation is something a consultant
     performs; printing its output on this page would be selecting a format
     for a scenario whose approved recommendation has not been supplied. */
  const studioHref = scenario.studio
    ? `/studio?${new URLSearchParams({ ...scenario.studio, step: "brief" }).toString()}`
    : null;

  return (
    <div className="tlr sc-case-page">
      <div className="tlr-shell">
        <div className="sc-case-head">
          <BackLink fallback={{ href: "/scenarios", label: "Scenarios" }} />
          <p className="sc-case-head__model">
            {model.code} · {model.pattern}
          </p>
          <p className="sc-case-head__code">{scenario.code}</p>
          <h1 className="sc-case-head__title">{scenario.title}</h1>

          {/* The whole commission is hypothetical and says so before
              anything else on the page. */}
          <p className="sc-case-head__flag">
            <Mark p="hypothetical" />
            {scenario.persona.name} is a hypothetical client and this commission is
            invented for demonstration. The brand, the partnership and the occasion
            are real.
          </p>
        </div>

        {/* ---- The question, at the top, at display scale --------------- */}
        {scenario.question && (
          <blockquote className="sc-question">
            <p className="sc-question__label">
              {scenario.persona.name} · {scenario.persona.role}
              {scenario.persona.market ? ` · ${scenario.persona.market}` : ""}
            </p>
            <p className="sc-question__text">{scenario.question}</p>
          </blockquote>
        )}

        {studioHref && (
          <p className="sc-studio">
            <Link href={studioHref} className="tlr-btn">
              Open these inputs in the Studio
            </Link>
            <span className="sc-studio__note">
              The framework derives the configuration and the format there, with the
              rule shown for each step. Nothing is derived on this page.
            </span>
          </p>
        )}

        {/* ---- The eight blocks ------------------------------------------ */}
        <div className="sc-blocks">
          {BLOCKS.map((def) => {
            const block = scenario.blocks[def.key];
            const strong = def.key === "recommendation" || def.key === "question";
            return (
              <section
                key={def.key}
                id={def.key}
                className={`sc-block${strong ? " sc-block--strong" : ""}`}
              >
                <div className="sc-block__head">
                  <span className="sc-block__n">{def.n}</span>
                  <h2 className="sc-block__title">{def.title}</h2>
                  {block && block.provenance !== "awaiting" && (
                    <Mark p={block.provenance} />
                  )}
                </div>
                <div className="sc-block__body">
                  {/* 02 is the question itself; it is already set above at
                      display scale, so repeating the text here would weaken
                      the hierarchy the requirement asks for. */}
                  {def.key === "question" && scenario.question ? (
                    <p className="sc-body">
                      Set above, in the client&rsquo;s words. The recommendation is
                      written to answer that question and nothing wider.
                    </p>
                  ) : (
                    <BlockBody block={block} />
                  )}
                </div>
              </section>
            );
          })}
        </div>

        <div className="sc-foot">
          <p className="sc-foot__note">
            This is a hypothetical commission built to demonstrate TLR&rsquo;s method.
            Blocks marked as awaiting content are empty because the approved content
            has not been supplied — nothing has been written in its place, and no
            experience format has been selected.
          </p>
          <p className="tlr-more">
            <Link href="/scenarios" className="tlr-link">
              ← All scenarios
            </Link>
            <Link href="/studio" className="tlr-link">
              The Studio →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
