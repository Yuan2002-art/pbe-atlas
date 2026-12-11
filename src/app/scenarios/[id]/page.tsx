import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BackLink } from "@/components/ui/BackLink";
import { CaseBoard } from "@/scenarios/CaseBoard";
import { developedById } from "@/scenarios/developed";
import {
  ALL_CASES,
  BLOCKS,
  SECONDARY_BLOCKS,
  caseById,
  PROVENANCE_LABEL,
  PROVENANCE_MEANING,
  type Block,
  type Provenance,
} from "@/scenarios/models";

/* ===========================================================================
   One commission, read as a consulting case.

   THE HIERARCHY IS THE CLIENT'S, NOT THE SYSTEM'S

   Persona, question, findings, recommendation, proposition, measurement.
   That is what a client reads. Decision traces, alternatives considered,
   the source register and the methodology are kept in full and sit behind
   disclosures underneath — reachable in one click, and not what the page
   opens with. Transparency that obstructs the case is not transparency; it
   is just the apparatus in front of the work.

   THE LABEL THAT MUST NEVER SLIP

   A recommendation on this page is the consultant's. The framework can be
   run on the same inputs — the page offers that, as a link — but what it
   returns is a separate thing. Labelling a consultant-authored
   recommendation as engine-generated would borrow the framework's
   authority for a judgement it never made, so the recommendation block
   carries the consultant mark and says so in words as well.

   AWAITING IS A STATE, NOT AN EMPTY DIV

   Where approved content has not been supplied the block says what it is
   waiting for. Nothing is written in its place, no recommendation is
   invented, no format is pre-selected, and the engine is not run on the
   scenario's behalf to fill the space.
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
      {/* Interim status reads before the content it qualifies. */}
      {block.interim && <p className="sc-interim">{block.interim}</p>}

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

      {/* Options under exploration, shown as a set. Resolving them into
          one is the owner's decision, not this page's. */}
      {block.options && block.options.length > 0 && (
        <ul className="sc-options">
          {block.options.map((o) => (
            <li key={o.code} className="sc-option">
              <span className="sc-option__code">{o.code}</span>
              <span className="sc-option__name">{o.name}</span>
              {o.note && <span className="sc-option__note">{o.note}</span>}
            </li>
          ))}
        </ul>
      )}

      {block.needs && (
        <div className="sc-awaiting">
          <p className="sc-awaiting__label">
            {block.provenance === "awaiting"
              ? PROVENANCE_LABEL.awaiting
              : "Still outstanding"}
          </p>
          <p className="sc-awaiting__needs">{block.needs}</p>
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

  /* A developed case is rendered on the shared Strategy Board, so a client
     cannot tell a derived answer from an authored one by the layout — only
     by the label, which is explicit on both. The eight-block template below
     still serves the cases whose approved content has not been supplied. */
  const developed = developedById(scenario.id);
  if (developed) {
    return (
      <div className="tlr s12-page">
        <div className="s12-shell">
          <div className="s12-nav">
            <BackLink fallback={{ href: "/scenarios", label: "Scenarios" }} />
          </div>
          {/* THE LAST CASE IN THE REVIEW SEQUENCE GETS ONE MORE DOOR.
              `m03-c2` — Care & Conditions — is where the presentation
              leaves the work and introduces the practice, so its footer
              offers About TLR beside the link back to all scenarios. The
              running order is a property of the review, not of the case,
              which is why it is named here and not in `CaseBoard`. */}
          <CaseBoard
            c={developed}
            onward={
              developed.id === "m03-c2"
                ? { href: "/company/about", label: "About TLR" }
                : undefined
            }
          />
        </div>
      </div>
    );
  }

  /* Offered, never run here. The consultation is something a consultant
     performs, and what it returns is the framework's answer — a separate
     thing from the consultant's recommendation on this page. */
  const studioHref = scenario.studio
    ? `/studio?${new URLSearchParams({ ...scenario.studio, step: "brief" }).toString()}`
    : null;

  const secondary = SECONDARY_BLOCKS.filter((d) => scenario.blocks[d.key]);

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

          <p className="sc-case-head__flag">
            <Mark p="hypothetical" />
            {scenario.persona.name} is a hypothetical client and this commission is
            invented for demonstration. The brand, the partnership and the occasion
            are real.
          </p>
        </div>

        {/* ---- The question, at display scale --------------------------- */}
        {scenario.question && (
          <blockquote className="sc-question">
            <p className="sc-question__label">
              {scenario.persona.name} · {scenario.persona.role}
              {scenario.persona.market ? ` · ${scenario.persona.market}` : ""}
            </p>
            <p className="sc-question__text">{scenario.question}</p>
          </blockquote>
        )}

        {/* Stated before the recommendation block is reached, because it is
            the thing a reader must not get wrong about this case. */}
        {scenario.recommendationIsConsultantLed && (
          <p className="sc-led">
            <Mark p="consultant" />
            The recommendation for this commission is consultant-led. It is not an
            automated engine output, and it is not presented as one.
          </p>
        )}

        {studioHref && (
          <p className="sc-studio">
            <Link href={studioHref} className="tlr-btn">
              Open these inputs in the Studio
            </Link>
            <span className="sc-studio__note">
              The framework derives its own configuration and format there, with the
              rule shown at each step. That is a separate output from the
              consultant&rsquo;s recommendation, and nothing is derived on this page.
            </span>
          </p>
        )}

        {/* ---- The six client-facing blocks ----------------------------- */}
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
                  {/* The recommendation's mark is fixed by who wrote it,
                      not by what the block happens to contain. */}
                  {def.key === "recommendation" &&
                    scenario.recommendationIsConsultantLed &&
                    block?.provenance === "awaiting" && <Mark p="consultant" />}
                </div>
                <div className="sc-block__body">
                  {def.key === "question" && scenario.question ? (
                    <p className="sc-body">
                      Set above, in the client&rsquo;s words. Everything below answers
                      that question and nothing wider.
                    </p>
                  ) : (
                    <BlockBody block={block} />
                  )}
                </div>
              </section>
            );
          })}
        </div>

        {/* ---- The technical layer, behind disclosures -------------------
            Kept in full, one click away, and underneath the case rather
            than in front of it. */}
        {secondary.length > 0 && (
          <section className="sc-secondary" aria-label="Detail and methodology">
            <p className="sc-secondary__title">Detail, trace and methodology</p>
            {secondary.map((def) => {
              const block = scenario.blocks[def.key];
              return (
                <details key={def.key} className="sc-detail">
                  <summary>
                    {def.title}
                    {block && block.provenance !== "awaiting" ? (
                      <Mark p={block.provenance} />
                    ) : (
                      <span className="sc-detail__pending">awaiting content</span>
                    )}
                  </summary>
                  <div className="sc-detail__body">
                    <BlockBody block={block} />
                  </div>
                </details>
              );
            })}
          </section>
        )}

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
