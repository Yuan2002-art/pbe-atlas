import type { Metadata } from "next";
import Link from "next/link";

import { BackLink } from "@/components/ui/BackLink";
import { modelPlate } from "@/company/imagery";
import { Plan } from "@/design/Plan";
import { sceneFor } from "@/design/scenes";
import {
  ACCESS_ROUTES,
  M03,
  OPPORTUNITIES,
  ROUTE_POSITIONS,
  ROUTES_CAVEAT,
} from "@/scenarios/model-03";

/* ===========================================================================
   Model 03 — one client, three opportunities.

   The client and the objective are stated once, at the top, because they
   are what the model holds still. The three cards carry what varies.

   TODAY WHAT VARIES IS UNWRITTEN. Three named opportunities, twelve
   reserved fields, no proposals. The page is built so that filling a field
   is editing one line of data — and so that nobody has to decide, later,
   which of twelve plausible sentences were research and which were
   scaffolding.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Model 03 — One client. Three opportunities.",
  description:
    "One hypothetical Arc'teryx client across three climbing opportunities: LA28, Innsbruck 2027 and the Squamish Climb Academy.",
};

export default function Model03Page() {
  return (
    <div className="tlr s12-page">
      <div className="s12-shell">
        <div className="s12-nav">
          <BackLink fallback={{ href: "/scenarios", label: "Strategy & Design" }} />
        </div>

        <article className="s12">
          <header className="s12__bar">
            <span className="s12__series">
              {M03.code} / {M03.subject}
            </span>
            <span className="s12__model">{M03.pattern}</span>
          </header>

          {/* The model hero, from the owner's `model-03-hero` slot
              through `modelPlate` — the same picture the register and
              the Decision Tool card show, with its caption and credit
              read off the slot rather than written here. */}
          {(() => {
            const hero = modelPlate("model-03");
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

          <p className="s12__kicker">Climbing · 2027–2028</p>
          <h1 className="s12__title">{M03.headline}</h1>
          <p className="s12__subtitle">
            Same brand, same director, three different commissions.
          </p>
          <p className="s12__disclosure">{M03.disclosure}</p>

          {/* ---- What is held still, stated once --------------------- */}
          <section className="s12__sec">
            <p className="s12__label">{M03.client.label}</p>
            <p className="s12__lead">{M03.client.value}</p>
            <p className="s12__note">{M03.client.note}</p>
          </section>

          <section className="m03__objective">
            <p className="s12__label s12__label--onink">{M03.objective.label}</p>
            {M03.objective.value ? (
              <p className="m03__objective-value">{M03.objective.value}</p>
            ) : (
              <>
                <p className="m03__objective-value m03__objective-value--off">
                  Not yet approved
                </p>
                <p className="m03__objective-note">{M03.objective.needs}</p>
              </>
            )}
          </section>

          {/* ---- The three opportunities ------------------------------ */}
          <section className="s12__sec">
            <p className="s12__label">Three opportunities</p>
            <p className="s12__lead">
              The question and the objective above are the same for all three. What
              changes is the setting, what the brand is allowed to do in it, and
              therefore what it builds.
            </p>
            <ul className="m03__cards">
              {OPPORTUNITIES.map((o) => (
                <li key={o.id} className="m03__card">
                  {/* THE CARD LEADS WITH THE PLAN, not with the supplied
                      principle diagram. The owner's instruction is that
                      the handoff's relationship diagrams must not be the
                      primary spatial illustration; they stay on the case
                      page, under the proposal. */}
                  <span className="m03__plate">
                    {sceneFor(o.id) ? (
                      <Plan scene={sceneFor(o.id)!} compact />
                    ) : o.plate.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={o.plate.src} alt={o.plate.alt ?? ""} />
                    ) : (
                      <span className="m03__plate-label">Image slot</span>
                    )}
                  </span>

                  <p className="m03__n">{o.n}</p>
                  <h2 className="m03__name">{o.name}</h2>
                  <p className="m03__event">{o.event}</p>
                  <p className="m03__where">{o.where}</p>

                  <dl className="m03__fields">
                    {o.fields.map((f) => (
                      <div key={f.label} className="m03__field">
                        <dt>{f.label}</dt>
                        <dd>
                          {f.value ?? (
                            <span className="m03__reserved">reserved</span>
                          )}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {o.atlas && (
                    <p className="m03__atlas">
                      <Link href={`/cases/${o.atlas.slug}`}>
                        {o.atlas.label} — in the Research Atlas
                      </Link>
                      <span>{o.atlas.note}</span>
                    </p>
                  )}

                  <p className="m03__go-row">
                    <Link href={o.href} className="m03__go">
                      Read the proposal
                      <span aria-hidden> &rarr;</span>
                    </Link>
                    {o.exploration && (
                      <Link href={o.exploration.href} className="m03__go m03__go--second">
                        Spatial exploration: {o.exploration.label}
                        <span aria-hidden> &rarr;</span>
                      </Link>
                    )}
                  </p>

                </li>
              ))}
            </ul>

            <p className="s12__note">
              All three are developed proposals from the approved Phase 2 v2 handoff.
              The client, the commissions and the strategy are hypothetical; the brand,
              the events and the cited facts are real and sourced on each case page.
            </p>
          </section>

          {/* ---- Four routes in, not one ------------------------------- */}
          <section className="s12__sec s12__sec--major">
            <p className="s12__label">Four ways in, not one</p>
            <p className="s12__lead">
              Official event partnership is one route to an audience at an event. It is
              the most visible, the most expensive, and the one most often assumed to be
              the only one.
            </p>
            <p className="ar__intro">
              Each of the four below grants something different and forbids something
              different, and each makes a different kind of experience possible. Asking
              which routes are even available is a question that comes before the design.
              Each of the three cases now states its own position against it, below —
              what is still unresearched is whether any route beyond the independent one
              could be obtained.
            </p>

            <ol className="ar">
              {ACCESS_ROUTES.map((r) => (
                <li key={r.id} className="ar__item">
                  <p className="ar__n">{r.n}</p>
                  <h3 className="ar__name">{r.name}</h3>
                  <p className="ar__what">{r.what}</p>
                  <dl className="ar__grid">
                    <div className="ar__opens">
                      <dt>Opens</dt>
                      <dd>{r.opens}</dd>
                    </div>
                    <div className="ar__closes">
                      <dt>Closes</dt>
                      <dd>{r.closes}</dd>
                    </div>
                    <div className="ar__exp">
                      <dt>The experience it suits</dt>
                      <dd>{r.experience}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>

            {/* The handoff answers the question this block used to reserve.
                Each case's own section 5 states its position, and the
                owner's decision 4 sets Wall to Rock's. Both are quoted. */}
            <dl className="ar-pos">
              {ROUTE_POSITIONS.map((r) => (
                <div key={r.id}>
                  <dt>{r.name}</dt>
                  <dd>{r.position}</dd>
                </div>
              ))}
            </dl>

            <p className="ar__caveat">{ROUTES_CAVEAT}</p>
          </section>

          {/* "What is real here" was struck on the owner's December 2026
              review — the register page already carries the same sentence
              for all three models. The link out to the approved
              demonstration is the part a reader uses, so it stays. */}
          <p className="tlr-more">
            <Link href="/strategy/demonstration" className="tlr-link">
              The approved Arc&rsquo;teryx demonstration →
            </Link>
          </p>

          <footer className="s12__foot">
            <span>
              TLR / {M03.code} · {M03.pattern}
            </span>
            <Link href="/scenarios" className="s12b__link">
              ← All projects
            </Link>
          </footer>
        </article>
      </div>
    </div>
  );
}
