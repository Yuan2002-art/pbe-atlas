import type { Metadata } from "next";
import Link from "next/link";

import { BackLink } from "@/components/ui/BackLink";
import { Awaiting } from "@/design/Awaiting";
import { SCALE_BRIEF_NOTE } from "@/design/scale";
import { ACCESS_ROUTES, M03, OPPORTUNITIES, ROUTES_CAVEAT } from "@/scenarios/model-03";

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
            <ul className="m03__cards">
              {OPPORTUNITIES.map((o) => (
                <li key={o.id} className="m03__card">
                  <span className="m03__plate">
                    {o.plate.src ? (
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

                  <p
                    className={`m03__proposal${
                      o.proposal.status === "reconsidering"
                        ? " m03__proposal--recon"
                        : ""
                    }`}
                  >
                    <span className="m03__proposal-state">
                      {o.proposal.status === "reconsidering"
                        ? "Earlier proposal under reconsideration"
                        : "Proposal not yet developed"}
                    </span>
                    {o.proposal.note}
                  </p>

                  {o.scale && (
                    <p className="m03__scale">
                      <span>Spatial scale</span>
                      {o.scale}
                    </p>
                  )}

                  <p className="m03__pending">
                    <span>Research still owed</span>
                    {o.pending}
                  </p>

                  {o.exploration ? (
                    <Link href={o.exploration.href} className="m03__go">
                      Design exploration: {o.exploration.label}
                      <span aria-hidden> →</span>
                    </Link>
                  ) : (
                    <span className="m03__go m03__go--off" aria-disabled="true">
                      View proposal — not yet published
                    </span>
                  )}
                </li>
              ))}
            </ul>

            <Awaiting
              what="Event context, brand access position, strategic opportunity and experience concept for all three opportunities."
              needs="The approved Model 03 research handoff. Twelve fields are reserved; none has been filled with a provisional reading, because a provisional reading on a card like this is indistinguishable from a researched one."
            />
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
              which routes are even available is a question that comes before the design
              — and it is a question none of the three opportunities has been researched
              against yet.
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

            <p className="ar__caveat">{ROUTES_CAVEAT}</p>
            <p className="s12__note">{SCALE_BRIEF_NOTE}</p>

            <Awaiting
              what="Which access route applies to each of the three opportunities."
              needs="Updated evidence from the research team on Los Angeles climbing stores and brand infrastructure, athlete relationships, federation positions and the applicable rights at each event."
            />
          </section>

          <section className="s12__sec">
            <p className="s12__label">What is real here</p>
            <p className="s12__note s12__note--wide">{M03.realWorld}</p>
            <p className="tlr-more">
              <Link href="/strategy/demonstration" className="tlr-link">
                The approved Arc&rsquo;teryx demonstration →
              </Link>
            </p>
          </section>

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
