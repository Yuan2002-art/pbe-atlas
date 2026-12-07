import type { Metadata } from "next";
import Link from "next/link";

import { modelPlate } from "@/company/imagery";
import { ModelPlateArt } from "@/company/ModelPlateArt";
import { SPATIAL_SCALE } from "@/design/scale";
import { getAtlas } from "@/lib/queries";
import { commissionsFor } from "@/scenarios/commissions";
import { MODELS, PROVENANCE_LABEL, PROVENANCE_MEANING, type Provenance } from "@/scenarios/models";
import { supplied } from "@/scenarios/supplied";

/* ===========================================================================
   The Client Scenario Portfolio.

   WHAT CHANGED IN v0.3, AND WHY

   The first build opened with a four-row legend explaining how to read the
   marks. It was accurate and it was the wrong thing to put first: a reader
   arrived at a portfolio and met a methodology note, which made the
   provenance apparatus the portfolio's message rather than its apparatus.

   So the models lead — title, subject, a documentary photograph, the
   decision-makers and their questions — and the legend moves to a
   disclosure at the foot, where it stays one click from every mark that
   uses it. Nothing was removed.

   THE EVIDENCE GAPS DID NOT MOVE INTO THE DISCLOSURE

   They are stated inside the model they belong to, because that is where
   they mean something. "Nike ACG has no researched cases" is a fact about
   Model 02 and belongs in Model 02; it is not a banner for the portfolio.
   The counts are still read from the Atlas at render time rather than
   written down — if a case is added tomorrow the number moves on its own.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Strategy & Design",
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
  const casesFor = (slug: string) => atlas.cards.filter((c) => c.brand === slug).length;
  const casesAtEvent = (slug: string) =>
    atlas.cards.filter((c) => c.relatedEvent === slug).length;

  return (
    <div className="tlr sc-page">
      <header className="tlr-hero tlr-hero--text">
        <div className="tlr-hero__text">
          <p className="tlr-mast__eyebrow">Strategy &amp; Design</p>
          <h1 className="tlr-hero__title">Three ways a commission gets framed</h1>
          <span className="tlr-mast__rule" aria-hidden />
          <p className="tlr-hero__lede">
            Each model holds one thing constant and varies another, so what changes
            in the answer can be traced to what changed in the question. Every client
            and commission is hypothetical; the brands, partnerships and events they
            respond to are real.
          </p>
        </div>
      </header>


      {/* ---- The three models, as a way in -------------------------------
          Added after a presentation rehearsal: the three chapters are
          long, and getting from Model 01 to Model 03 in front of an
          audience meant scrolling past two whole sections of somebody
          else's work. These are plain anchors to sections that already
          had ids, so a direct link into one of them works, the browser's
          back button works, and nothing here needs JavaScript. */}
      <nav id="models" className="tlr-shell sc-jump" aria-label="The three models">
        {MODELS.map((model) => (
          <a key={model.id} href={`#${model.id}`} className="sc-jump__card">
            <span className="sc-jump__n">{model.code.replace("Model ", "")}</span>
            <span className="sc-jump__pattern">{model.pattern}</span>
            <span className="sc-jump__subject">
              {model.domain ? `${model.subject} — ${model.domain}` : model.subject}
            </span>
          </a>
        ))}
      </nav>

      {/* ---- The scale, stated once --------------------------------------
          Written down because the first round of design exploration
          produced buildings, and the reason it produced buildings is that
          nobody had said what size a TLR proposal is. */}
      <section className="tlr-shell sc-scale">
        <p className="sc-scale__label">{SPATIAL_SCALE.label}</p>
        <p className="sc-scale__statement">{SPATIAL_SCALE.statement}</p>
        <div className="sc-scale__cols">
          <div>
            <p className="sc-scale__h">What a proposal designs</p>
            <ul className="sc-scale__list sc-scale__list--yes">
              {SPATIAL_SCALE.designs.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="sc-scale__h">What it does not</p>
            <ul className="sc-scale__list sc-scale__list--no">
              {SPATIAL_SCALE.doesNot.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className="sc-scale__test">{SPATIAL_SCALE.drawingTest}</p>
      </section>

      {MODELS.map((model, i) => {
        const brandCounts = model.atlasBrands.map((b) => ({ ...b, count: casesFor(b.slug) }));
        const eventCount = model.atlasEvent ? casesAtEvent(model.atlasEvent.slug) : 0;
        const totalEvidence =
          brandCounts.reduce((n, b) => n + b.count, 0) + eventCount;
        const plate = modelPlate(model.id);
        const commissions = commissionsFor(model);
        const zeros = brandCounts.filter((b) => b.count === 0);

        return (
          <section
            key={model.id}
            id={model.id}
            className={`sc-chapter${i % 2 === 1 ? " sc-chapter--sunk" : ""}`}
          >
            <div className="tlr-shell">
              {/* ---- The model leads ------------------------------------ */}
              <div className="sc-chapter__top">
                <div className="sc-chapter__title">
                  <p className="sc-model__code">{model.code}</p>
                  <h2 className="sc-chapter__pattern">{model.pattern}</h2>
                  <p className="sc-chapter__subject">{model.subject}</p>
                  <p className="sc-premise">{model.premise}</p>
                  {/* Each model now has a landing page of its own — the
                      flashcards, the comparison, the three opportunities —
                      and this register is the way into all three. */}
                  <p className="tlr-more">
                    <Link href={`/scenarios/${model.id}`} className="tlr-link">
                      Open {model.code} →
                    </Link>
                  </p>
                </div>

                {plate && (
                  <figure className="sc-chapter__plate">
                    <ModelPlateArt plate={plate} />
                    <figcaption>
                      {/* A licensed photograph links out to its own licence
                          page; a case, an edition or a drawing links in. */}
                      {plate.href.startsWith("http") ? (
                        <a href={plate.href} target="_blank" rel="noreferrer noopener">
                          {plate.label}
                        </a>
                      ) : (
                        <Link href={plate.href}>{plate.label}</Link>
                      )}
                      <span>{plate.credit}</span>
                    </figcaption>
                  </figure>
                )}
              </div>

              {/* ---- The commissions -----------------------------
                  ONE CARD PER COMMISSION, NOT TWO LISTS. This used to
                  be a list of candidate decision-makers followed by a
                  list of their commissions, with the role and the
                  market printed in both — five clients rendered as ten
                  entries, and in a live reading the two had to be
                  matched up by eye to see who asked what.

                  What is held constant across the model is now stated
                  once, above; what varies is what each card leads
                  with. Neither is written down per model — see
                  `commissions.ts`, which works it out by comparing the
                  cases, so a changed objective or a fourth commission
                  re-sorts the page instead of silently breaking the
                  claim it makes. */}
              {commissions.cards.length > 0 && (
                <div className="sc-comm">
                  <div className="sc-comm__head">
                    <h3 className="sc-comm__title">{commissions.heading}</h3>
                    <span className="sc-mark sc-mark--hypothetical">
                      {PROVENANCE_LABEL.hypothetical}
                    </span>
                  </div>

                  {/* What the model holds still. Printed once, and only
                      where it genuinely is identical on every case. */}
                  {(commissions.held.client ||
                    commissions.held.question ||
                    commissions.held.objective) && (
                    <dl className="sc-held">
                      {commissions.held.client && (
                        <div>
                          <dt>The client</dt>
                          <dd>
                            {commissions.held.client}
                            {commissions.held.role ? ` — ${commissions.held.role}` : ""}
                            {`, ${commissions.cards[0].brand}`}
                          </dd>
                        </div>
                      )}
                      {!commissions.held.client && commissions.held.role && (
                        <div>
                          <dt>Every desk</dt>
                          <dd>{commissions.held.role}</dd>
                        </div>
                      )}
                      {commissions.held.question && (
                        <div>
                          <dt>One question, asked of each</dt>
                          <dd className="sc-held__q">{commissions.held.question}</dd>
                        </div>
                      )}
                      {commissions.held.objective && (
                        <div>
                          <dt>Strategic objective</dt>
                          <dd>{commissions.held.objective}</dd>
                        </div>
                      )}
                    </dl>
                  )}

                  <ul className={`sc-comm__list sc-comm__list--${commissions.leads}`}>
                    {commissions.cards.map((card) => {
                      const portrait = card.portraitId
                        ? supplied(card.portraitId, { src: null })
                        : null;
                      return (
                        <li key={card.id} className="sc-comm__item">
                          <Link href={card.href} className="sc-comm__card">
                            <span className="sc-comm__who">
                              {portrait && (
                                <span className="sc-comm__portrait">
                                  {portrait.src ? (
                                    /* eslint-disable-next-line @next/next/no-img-element */
                                    <img src={portrait.src} alt={portrait.alt ?? ""} />
                                  ) : (
                                    <span className="sc-comm__portrait-mark" aria-hidden>
                                      {card.name
                                        .split(" ")
                                        .map((w) => w[0])
                                        .join("")
                                        .slice(0, 2)}
                                    </span>
                                  )}
                                </span>
                              )}
                              <span className="sc-comm__names">
                                {/* The lead line is what varies in this
                                    model; the rest follows it. */}
                                <span className="sc-comm__lead">
                                  {commissions.leads === "brand"
                                    ? card.brand
                                    : commissions.leads === "market"
                                      ? card.market
                                      : card.name}
                                </span>
                                <span className="sc-comm__sub">
                                  {commissions.leads === "brand"
                                    ? `${card.name} — ${card.role}`
                                    : commissions.leads === "market"
                                      ? (card.occasion ?? "")
                                      : [card.role, card.market].filter(Boolean).join(" · ")}
                                </span>
                              </span>
                            </span>

                            {/* The responsibility, then the question and
                                the objective — but only the ones this
                                model does not hold still. */}
                            {card.focus && (
                              <span className="sc-comm__focus">{card.focus}</span>
                            )}

                            {!commissions.held.question && card.question && (
                              <span className="sc-comm__q">{card.question}</span>
                            )}
                            {!commissions.held.objective && card.objective && (
                              <span className="sc-comm__obj">
                                <em>Objective</em> {card.objective}
                              </span>
                            )}

                            <span className="sc-comm__prop">
                              <span className="sc-comm__prop-title">{card.title}</span>
                              {card.concept && (
                                <span className="sc-comm__prop-concept">{card.concept}</span>
                              )}
                            </span>

                            <span className="sc-comm__go">View the full proposal &rarr;</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* ---- Footing: what is real, what is researched -----------
                  Compact, and at the foot of the chapter rather than the
                  head of the portfolio. The gap stays where it means
                  something. */}
              <div className="sc-footing">
                <p className="sc-footing__real">
                  <span className="sc-mark sc-mark--real-world">
                    {PROVENANCE_LABEL["real-world"]}
                  </span>
                  {model.realWorld}
                </p>

                <p className="sc-footing__evidence">
                  {totalEvidence === 0 ? (
                    <>
                      <strong>No records in the Research Atlas.</strong> This model rests
                      on separately sourced client intelligence, held apart from the
                      frozen Research Core.
                    </>
                  ) : (
                    <>
                      {model.atlasEvent && (
                        <Link href={`/events/${model.atlasEvent.slug}`}>
                          <strong>{eventCount}</strong> researched cases at{" "}
                          {model.atlasEvent.label}
                        </Link>
                      )}
                      {brandCounts
                        .filter((b) => b.count > 0)
                        .map((b) => (
                          <Link key={b.slug} href={`/brands/${b.slug}`}>
                            <strong>{b.count}</strong> for {b.label}
                          </Link>
                        ))}
                      {zeros.length > 0 && (
                        <span className="sc-footing__zero">
                          <strong>0</strong> for {zeros.map((z) => z.label).join(" and ")} —
                          the Atlas holds none
                        </span>
                      )}
                    </>
                  )}
                </p>

                {model.status && <p className="sc-status">{model.status}</p>}

                {model.id === "model-03" && (
                  <p className="tlr-more">
                    <Link href="/strategy/demonstration" className="tlr-link">
                      The approved Arc&rsquo;teryx demonstration →
                    </Link>
                  </p>
                )}
              </div>

              {/* Back to the three, at the foot of each chapter, so a
                  reader who has finished one does not have to scroll
                  back through it to reach the next. */}
              <a href="#models" className="sc-back">
                &uarr; The three models
              </a>
            </div>
          </section>
        );
      })}

      {/* ---- Methodology, as a disclosure --------------------------------
          Every mark used above is defined here, one click from where it is
          used. It is at the foot because a portfolio should open with the
          work, not with the apparatus for reading it — and nothing has been
          removed to achieve that. */}
      <div className="tlr-shell">
        <details className="sc-method">
          <summary>
            How to read these pages — the four source marks
            <span className="sc-method__hint">methodology</span>
          </summary>
          <div className="sc-method__body">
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
              research records drawn on are the Atlas&rsquo;s own. A block whose approved
              content has not been supplied says so rather than being written in its
              place.
            </p>
          </div>
        </details>
      </div>
    </div>
  );
}
