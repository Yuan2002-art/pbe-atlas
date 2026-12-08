import type { Metadata } from "next";
import Link from "next/link";

import { BackLink } from "@/components/ui/BackLink";
import { Axon, AxonKey } from "@/design/Axon";
import { Plan } from "@/design/Plan";
import { SceneAxon } from "@/design/SceneAxon";
import { sceneFor } from "@/design/scenes";
import { developedById } from "@/scenarios/developed";
import { BRAND_EXPRESSIONS, EXPRESSIONS_NOTE } from "@/design/concepts/expressions";
import { modelPlate } from "@/company/imagery";
import { ASSET_KIND_LABEL, type Slot as SlotType } from "@/scenarios/case-types";
import { supplied } from "@/scenarios/supplied";
import { Compare } from "@/scenarios/model-02/Compare";
import {
  COMPARISON,
  COMPARISON_TABLE,
  EXPRESSION_ROWS,
  HELD_CONSTANT,
  M02,
  OPEN_ITEMS,
} from "@/scenarios/model-02";
import {
  CONVERGENCE,
  DIVERGENCE,
  PORTFOLIO_PRIORITY,
  SHARED_QUESTION,
  STRONGEST_CASE,
} from "@/scenarios/model-02/shared";

/* ===========================================================================
   Model 02 — the comparative landing page.

   WHY THIS PAGE EXISTS AT ALL

   Three cases that each repeat the same event, the same question and the
   same objective at the head of their own page would be three pages about
   one thing, and the comparison the model exists to make would be left for
   the reader to assemble. So the shared context is stated here, once, and
   the three cases are introduced as three answers to it.

   WHAT THE COMPARISON MAY NOT DO

   Exaggerate. This is a comparative consultancy demonstration, not a
   controlled experiment isolating brand identity: access position, venue
   and each brand's published design story all vary too. The convergence is
   as much a finding as the divergence — all three arrive at a handling-based
   explanation of one shoe — and it is stated first, because a page that
   leads with difference invites a reader to assume difference was the aim.

   TWO DECISIONS, KEPT APART

   The research team's feasibility preference is Arc'teryx. The owner's
   portfolio priority for spatial design is HOKA. Both are printed, both are
   labelled, and neither is rewritten to agree with the other.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Model 02 — Same event. Different opportunities.",
  description:
    "Three brands, one race week and one question: how Nike ACG, Arc'teryx and HOKA would each make a trail shoe understood at Chamonix in 2027.",
};

function Plate({ id, slot, waiting }: { id: string; slot: SlotType; waiting: string }) {
  const picture = supplied(id, slot);
  const label = picture.src && picture.kind ? ASSET_KIND_LABEL[picture.kind] : null;
  return (
    <figure className="s12__slot">
      <span className="m02__plate">
        {picture.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={picture.src} alt={picture.alt ?? ""} />
        ) : (
          <span className="s12__slot-label">{waiting}</span>
        )}
      </span>
      <figcaption className="s12__slot-cap">
        {[label, picture.credit].filter(Boolean).join(" · ")}
      </figcaption>
    </figure>
  );
}

/** The handoff writes some of these as fragments inside a list, so they
 *  arrive lowercase. Capitalising a quoted fragment is the one change this
 *  page makes to approved text, and it changes no word. */
function sentence(t: string): string {
  return t ? t.charAt(0).toUpperCase() + t.slice(1) : t;
}

export default function Model02Page() {
  return (
    <div className="tlr s12-page">
      <div className="s12-shell">
        <div className="s12-nav">
          <BackLink fallback={{ href: "/scenarios", label: "Scenarios" }} />
        </div>

        <article className="s12">
          <header className="s12__bar">
            <span className="s12__series">
              {M02.series} / {M02.code}
            </span>
            <span className="s12__model">{M02.pattern}</span>
          </header>

          {/* ---- The model hero --------------------------------------
              It was a reserved slot waiting for a picture, and the
              picture already existed: the edition's own hero, in the
              Atlas, credited and licensed. The register at /scenarios has
              been showing it for a while, so a reader meeting this page
              first was the only one who got a hatched box.

              It is read through `modelPlate` rather than named here, so
              the caption and the credit come off the event record at
              render time and this page cannot recredit the photograph by
              accident. The caption leads with the year, because it shows
              an earlier running of the same race — the standing
              compromise the picture rule writes down. */}
          {(() => {
            const hero = modelPlate("model-02");
            if (!hero?.src) return null;
            return (
              <figure className="s12__slot">
                <span className="s12__hero">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={hero.src} alt={hero.caption} />
                </span>
                <figcaption className="s12__slot-cap">
                  {/* The LABEL, not the alt text. `modelPlate` sets
                      `caption` to the slot's alt — a full visual
                      description for a screen reader, four lines long
                      printed under the picture. The register page always
                      used the label; these three did not. */}
                  {hero.label} · {hero.credit}
                </figcaption>
              </figure>
            );
          })()}

          <p className="s12__kicker">Chamonix / Race week 2027</p>
          <h1 className="s12__title">Same event. Different opportunities.</h1>
          <p className="s12__subtitle">One event, multiple brands.</p>
          <p className="s12__disclosure">
            Three hypothetical consultancy projects. Fictional clients; no brand
            commissioned any of this. Facts are cited to public sources, and future
            access and product conditions apply to all three.
          </p>

          {/* ---- The shared context, stated once --------------------------- */}
          <section className="s12__sec">
            <p className="s12__label">The shared question</p>
            <p className="s12__lead">{SHARED_QUESTION.text}</p>
          </section>

          <section className="m02__objective">
            <p className="s12__label s12__label--onink">Shared strategic objective</p>
            <p className="m02__objective-value">Product Understanding.</p>
            {/* The approved wording is "Product Understanding → Understood
                (the clients' stated objective)" — the arrow is the KPI
                chain's notation and means nothing to a brand client. It is
                printed in full in each case's Layer B. */}
            <p className="m02__objective-note">
              Help visitors understand the design and function of one trail-running
              shoe. The same objective for all three clients; the same question,
              the same edition, and three different answers.
            </p>
          </section>

          {/* ---- The three, side by side ----------------------------------- */}
          <section className="s12__sec">
            <p className="s12__label">Three brands, three answers</p>
            <div className="m02__cols">
              {COMPARISON.map((c) => (
                <Link key={c.id} href={c.href} className="m02__col">
                  <Plate id={`m02-product-${c.id}`} slot={c.product} waiting={c.brand} />
                  <p className="m02__brand">{c.brand}</p>
                  <p className="m02__access">
                    {c.code} / {c.access}
                  </p>
                  <p className="m02__case-title">{c.title}</p>
                  <p className="m02__concept">{c.concept}</p>
                  <p
                    className={`m02__interaction${
                      c.priority ? " m02__interaction--on" : ""
                    }`}
                  >
                    {c.interaction}
                  </p>
                  <span className="m02__go">Read the case →</span>
                </Link>
              ))}
            </div>
          </section>

          {/* ---- The three expressions, drawn ------------------------------- */}
          <section className="s12__sec s12__sec--major">
            <p className="s12__label">Same event. Same objective. Different brand expressions.</p>
            <p className="s12__lead">
              Three brands arrive at the same objective and would not build the same
              thing. Here is what each one would build.
            </p>

            <div className="xp">
              {BRAND_EXPRESSIONS.map((e) => {
                const scene = sceneFor(e.id);
                const c = developedById(e.id);
                const concept = COMPARISON.find((x) => x.id === e.id)?.concept;
                return (
                  <article key={e.id} className="xp__item">
                    <header className="xp__head">
                      <p className="xp__brand">{e.brand}</p>
                      <h3 className="xp__direction">{concept ?? e.direction}</h3>
                    </header>

                    {/* THE APPROVED PROPOSAL LEADS, AND THE EARLIER STUDY
                        FOLLOWS IT. The expression studies below were drawn
                        before the scale correction and before the three
                        cases shared one conceptual scene, and their own
                        descriptions are of a different geometry — two
                        free-standing display walls where the approved HOKA
                        case has displays on a curve. A caption describing
                        one thing beside a drawing of another is the worst
                        of both, so each card now leads with what the
                        approved case says and keeps the study, whole and
                        labelled, underneath. */}
                    {scene && (
                      <figure className="xp__fig xp__fig--pair">
                        <Plan scene={scene} compact />
                        <SceneAxon scene={scene} compact label={null} />
                      </figure>
                    )}

                    {scene && <p className="xp__idea">{scene.principle}</p>}

                    <dl className="xp__rows">
                      {c?.spatial && (
                        <div>
                          <dt>What is built</dt>
                          <dd>{sentence(c.spatial.scale)}</dd>
                        </div>
                      )}
                      {c?.behaviour && (
                        <div>
                          <dt>What the visitor does</dt>
                          <dd>{sentence(c.behaviour.text)}</dd>
                        </div>
                      )}
                      <div>
                        <dt>Experience narrative</dt>
                        <dd>{e.narrative}</dd>
                      </div>
                      <div>
                        <dt>Why this is the brand, not a style</dt>
                        <dd>{e.identity}</dd>
                      </div>
                    </dl>

                    <details className="xp__study">
                      <summary>
                        The first expression study for this brand — {e.direction}
                      </summary>
                      <figure className="xp__fig">
                        <Axon view={e.view}>{e.scene}</Axon>
                      </figure>
                      <p>{e.idea}</p>
                      <p>{e.behaviour}</p>
                      <dl className="xp__mat">
                        {e.material.map((m) => (
                          <div key={m.label}>
                            <dt>{m.label}</dt>
                            <dd>{m.body}</dd>
                          </div>
                        ))}
                      </dl>
                      <p>
                        Drawn before the scale correction and before the three cases
                        shared one conceptual scene. It is kept because it is where the
                        brand reading came from, not because it is the current
                        proposal — the drawings above are.
                      </p>
                    </details>

                    <p className="xp__go">
                      <Link href={e.href} className="tlr-link">
                        {e.code} — the approved case →
                      </Link>
                      {e.id === "s02-3" && (
                        <Link href="/scenarios/exploration/cutaway-lab" className="tlr-link">
                          Three spatial proposals for this case →
                        </Link>
                      )}
                    </p>
                  </article>
                );
              })}
            </div>

            <AxonKey />
            <p className="s12__note">{EXPRESSIONS_NOTE}</p>

            <p className="s12__note">
              No brand palette, no mark, no logo: what differs is organisation,
              enclosure and what a body is asked to do, because that is what a brand
              becomes once it is built.
            </p>
          </section>

          {/* ---- What converges, and what does not -------------------------- */}
          <section className="s12__sec">
            <p className="s12__label">Strategic comparison</p>
            <p className="s12__lead">
              The same {EXPRESSION_ROWS.length} rows, read across. Every row is
              filled from the approved handoff.
            </p>

            {/* The tree that used to sit here branched one objective into
                three venues, which showed where each brand could build and
                nothing about why the three experiences differ. Five rows
                replace it, three of them reserved — see `model-02/index.ts`. */}
            <Compare
              columns={COMPARISON.map((c) => ({
                id: c.id,
                brand: c.brand,
                code: c.code,
                title: c.title,
                href: c.href,
              }))}
              rows={EXPRESSION_ROWS}
            />

            <div className="m02__findings">
              <div>
                <p className="m02__finding-label">Convergence</p>
                <p className="m02__finding">{CONVERGENCE.text}</p>
              </div>
              <div>
                <p className="m02__finding-label">Divergence</p>
                <p className="m02__finding">{DIVERGENCE.text}</p>
              </div>
            </div>

            <p className="s12__note">
              A comparative consultancy demonstration, not a controlled experiment:
              brand identity is not isolated as the sole variable, because access
              position, venue and each brand&rsquo;s published design story vary too. No
              difference has been added for its own sake.
            </p>
          </section>

          {/* ---- The two decisions, kept apart ------------------------------ */}
          <section className="s12__sec">
            <p className="s12__label">Which case goes forward</p>
            <div className="m02__decisions">
              <div className="m02__decision">
                <p className="m02__decision-label">Research feasibility preference</p>
                <p className="m02__decision-name">Arc&rsquo;teryx</p>
                <p className="m02__decision-body">{STRONGEST_CASE.text}</p>
              </div>
              <div className="m02__decision m02__decision--owner">
                <p className="m02__decision-label">Portfolio and creative priority</p>
                <p className="m02__decision-name">HOKA</p>
                <p className="m02__decision-body">{PORTFOLIO_PRIORITY.text}</p>
                <p className="m02__decision-note">{PORTFOLIO_PRIORITY.note}</p>
              </div>
            </div>
          </section>

          {/* ---- Layer B --------------------------------------------------- */}
          <section className="s12b" aria-label="Comparative research and methodology">
            <p className="s12b__title">Explore comparative research &amp; methodology</p>
            <p className="s12b__intro">
              The full side-by-side register, what was held constant, and the items
              the research leaves open. Each case page carries its own sources,
              framework assessment, programme and rights position.
            </p>

            <details className="s12b__d">
              <summary>
                The eight dimensions, side by side
                <span aria-hidden>+</span>
              </summary>
              <div className="s12b__body">
                <div className="s12b__tablewrap">
                  <table className="s12b__table">
                    <thead>
                      <tr>
                        {COMPARISON_TABLE.head.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON_TABLE.rows.map((r) => (
                        <tr key={r[0]}>
                          <th scope="row">{r[0]}</th>
                          {r.slice(1).map((c, i) => (
                            <td key={i}>{c}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </details>

            <details className="s12b__d">
              <summary>
                What was held constant
                <span aria-hidden>+</span>
              </summary>
              <div className="s12b__body">
                <dl className="s12b__prog">
                  {HELD_CONSTANT.map((h) => (
                    <div key={h.label}>
                      <dt>{h.label}</dt>
                      <dd>{h.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </details>

            <details className="s12b__d">
              <summary>
                Open items ({OPEN_ITEMS.length})
                <span aria-hidden>+</span>
              </summary>
              <div className="s12b__body">
                <ul className="s12b__list">
                  {OPEN_ITEMS.map((o) => (
                    <li key={o.slice(0, 24)}>{o}</li>
                  ))}
                </ul>
                <p className="s12b__quiet">
                  Carried from the research rather than resolved for tidiness. A minor
                  owner-decision delta is expected from the research team and will be
                  applied on top of this package.
                </p>
              </div>
            </details>
          </section>

          <footer className="s12__foot">
            <span>TLR / {M02.code} · {M02.pattern}</span>
            <Link href="/scenarios" className="s12b__link">
              ← All scenarios
            </Link>
          </footer>
        </article>
      </div>
    </div>
  );
}
