import type { Metadata } from "next";
import Link from "next/link";

import { getAtlas } from "@/lib/queries";
import { MODELS, PROVENANCE_LABEL, PROVENANCE_MEANING, type Provenance } from "@/scenarios/models";

/* ===========================================================================
   The Client Scenario Portfolio.

   Three models, three editorial chapters. Each one states what is real, what
   is researched and what is hypothetical before it states anything else.

   THE EVIDENCE DEPTH IS COUNTED, NOT ASSERTED

   The three models are not equally evidenced and the page must not pretend
   otherwise. UTMB has researched records in the Atlas; Arc'teryx has two;
   Nike × Formula 1 has none, because the frozen Research Core does not cover
   Formula 1. Three identical tiles would claim those are the same kind of
   thing.

   So the counts are read from the Atlas at render time. If a case is added
   tomorrow the number moves on its own — the same rule the footer banner
   follows, and for the same reason: a standing claim about the dataset must
   come from the dataset.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Scenarios",
  description:
    "Three models for how a TLR commission is framed: one partnership read from several desks, one event with several brands, and one client with several opportunities.",
};

const MARKS: Provenance[] = [
  "real-world",
  "research-core",
  "client-intelligence",
  "hypothetical",
];

export default function Scenarios() {
  const atlas = getAtlas();

  /* Counted from the Atlas rather than written down. */
  const casesFor = (slug: string) => atlas.cards.filter((c) => c.brand === slug).length;
  const casesAtEvent = (slug: string) =>
    atlas.cards.filter((c) => c.relatedEvent === slug).length;

  return (
    <div className="tlr sc-page">
      <header className="tlr-mast">
        <div className="tlr-shell">
          <p className="tlr-mast__eyebrow">Client Scenario Portfolio</p>
          <h1 className="tlr-mast__title">
            Three ways a commission gets framed
            <span className="tlr-mast__rule" aria-hidden />
          </h1>
          <p className="tlr-mast__lede">
            Each model holds one thing constant and varies another, so what changes
            in the answer can be traced to what changed in the question.
          </p>
        </div>
      </header>

      <div className="tlr-shell">
        {/* ---- The legend ------------------------------------------------
            Printed before the first chapter, because every claim below
            carries one of these marks and a reader needs them first. */}
        <section className="sc-legend" aria-label="How to read these pages">
          <p className="sc-legend__title">How to read these pages</p>
          <dl className="sc-legend__list">
            {MARKS.map((m) => (
              <div key={m} className="sc-legend__row">
                <dt>
                  <span className={`sc-mark sc-mark--${m}`}>{PROVENANCE_LABEL[m]}</span>
                </dt>
                <dd>{PROVENANCE_MEANING[m]}</dd>
              </div>
            ))}
          </dl>
          <p className="sc-legend__note">
            Every client, persona and commission in this portfolio is hypothetical.
            The brands, partnerships and events they respond to are real, and the
            research records drawn on are the Atlas&rsquo;s own.
          </p>
        </section>

        {/* ---- The three chapters ---------------------------------------- */}
        {MODELS.map((model) => {
          const brandCounts = model.atlasBrands.map((b) => ({
            ...b,
            count: casesFor(b.slug),
          }));
          const eventCount = model.atlasEvent ? casesAtEvent(model.atlasEvent.slug) : 0;
          const totalEvidence =
            brandCounts.reduce((n, b) => n + b.count, 0) + (model.atlasEvent ? eventCount : 0);

          return (
            <section key={model.id} id={model.id} className="sc-model">
              <div className="sc-model__head">
                <p className="sc-model__code">{model.code}</p>
                <h2 className="sc-model__pattern">{model.pattern}</h2>
                <p className="sc-model__subject">{model.subject}</p>
              </div>

              <div className="sc-model__body">
                <p className="sc-premise">{model.premise}</p>

                <p className="sc-real">
                  <span className="sc-mark sc-mark--real-world">
                    {PROVENANCE_LABEL["real-world"]}
                  </span>
                  {model.realWorld}
                </p>

                {/* ---- Evidence depth, counted ------------------------- */}
                <div className="sc-evidence">
                  <p className="sc-evidence__title">Research behind this model</p>
                  {totalEvidence === 0 ? (
                    <p className="sc-evidence__none">
                      No records in the Research Atlas. Everything in this model rests
                      on separately sourced client intelligence, which is held apart
                      from the frozen Research Core.
                    </p>
                  ) : (
                    <ul className="sc-evidence__list">
                      {model.atlasEvent && (
                        <li>
                          <Link href={`/events/${model.atlasEvent.slug}`}>
                            <strong>{eventCount}</strong> researched cases at{" "}
                            {model.atlasEvent.label}
                          </Link>
                        </li>
                      )}
                      {brandCounts.map((b) => (
                        <li key={b.slug}>
                          {b.count > 0 ? (
                            <Link href={`/brands/${b.slug}`}>
                              <strong>{b.count}</strong> researched{" "}
                              {b.count === 1 ? "case" : "cases"} for {b.label}
                            </Link>
                          ) : (
                            <span className="sc-evidence__zero">
                              <strong>0</strong> researched cases for {b.label} — the
                              Atlas holds none
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {/* ---- Personas ---------------------------------------- */}
                {model.personas.length > 0 && (
                  <div className="sc-personas">
                    <p className="sc-personas__title">
                      {model.personas.length === 1
                        ? "The decision-maker"
                        : `${model.personas.length} candidate decision-makers`}
                      <span className="sc-mark sc-mark--hypothetical">
                        {PROVENANCE_LABEL.hypothetical}
                      </span>
                    </p>
                    <ul className="sc-personas__list">
                      {model.personas.map((p) => (
                        <li key={p.role + p.focus} className="sc-persona">
                          <span className="sc-persona__role">{p.role}</span>
                          {p.market && <span className="sc-persona__market">{p.market}</span>}
                          <span className="sc-persona__focus">{p.focus}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* ---- Developed cases --------------------------------- */}
                {model.cases.length > 0 && (
                  <div className="sc-cases">
                    {model.cases.map((c) => (
                      <Link key={c.id} href={`/scenarios/${c.id}`} className="sc-case">
                        <span className="sc-case__code">{c.code}</span>
                        <span className="sc-case__title">{c.title}</span>
                        {c.question && <span className="sc-case__q">{c.question}</span>}
                      </Link>
                    ))}
                  </div>
                )}

                {model.status && <p className="sc-status">{model.status}</p>}

                {/* The approved worked demonstration already exists for
                    Arc'teryx and stays where it is, under the Studio. */}
                {model.id === "model-03" && (
                  <p className="tlr-more">
                    <Link href="/strategy/demonstration" className="tlr-link">
                      The approved Arc&rsquo;teryx demonstration →
                    </Link>
                  </p>
                )}
                {model.atlasEvent && (
                  <p className="tlr-more">
                    <Link href={`/events/${model.atlasEvent.slug}`} className="tlr-link">
                      {model.atlasEvent.label} →
                    </Link>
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
