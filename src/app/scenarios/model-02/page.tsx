import type { Metadata } from "next";
import Link from "next/link";

import { BackLink } from "@/components/ui/BackLink";
import { ASSET_KIND_LABEL, type Slot as SlotType } from "@/scenarios/case-types";
import {
  COMPARISON,
  COMPARISON_TABLE,
  HELD_CONSTANT,
  M02,
  OPEN_ITEMS,
} from "@/scenarios/model-02";
import {
  CONVERGENCE,
  DIVERGENCE,
  PORTFOLIO_PRIORITY,
  SHARED_OBJECTIVE,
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

function Plate({ slot, waiting }: { slot: SlotType; waiting: string }) {
  const label = slot.src && slot.kind ? ASSET_KIND_LABEL[slot.kind] : null;
  return (
    <figure className="s12__slot">
      <span className="m02__plate">
        {slot.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={slot.src} alt={slot.alt ?? ""} />
        ) : (
          <span className="s12__slot-label">{waiting}</span>
        )}
      </span>
      <figcaption className="s12__slot-cap">
        {[label, slot.credit].filter(Boolean).join(" · ")}
      </figcaption>
    </figure>
  );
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

          <figure className="s12__slot">
            <span className="s12__hero">
              <span className="s12__slot-label">Model hero image to come</span>
            </span>
            <figcaption className="s12__slot-cap">
              conceptual (labelled) or documentary (licensed) · no event marks
            </figcaption>
          </figure>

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
            <p className="m02__objective-note">{SHARED_OBJECTIVE.text}</p>
          </section>

          {/* ---- The three, side by side ----------------------------------- */}
          <section className="s12__sec">
            <p className="s12__label">Three brands, three answers</p>
            <div className="m02__cols">
              {COMPARISON.map((c) => (
                <Link key={c.id} href={c.href} className="m02__col">
                  <Plate slot={c.product} waiting="Product image to come" />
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

          {/* ---- What converges, and what does not -------------------------- */}
          <section className="s12__sec">
            <p className="s12__label">Strategic comparison</p>
            <p className="s12__lead">Same objective. Different access. Different experience.</p>

            <div className="m02__tree" role="img" aria-label="Product Understanding branches into three access positions and three interactions">
              <p className="m02__tree-root">Product Understanding</p>
              <div className="m02__tree-row">
                {COMPARISON.map((c) => (
                  <span
                    key={c.id}
                    className={`m02__tree-node${c.priority ? " m02__tree-node--on" : ""}`}
                  >
                    <b>{c.brand}</b>
                    {c.access}
                  </span>
                ))}
              </div>
              <div className="m02__tree-row">
                {COMPARISON.map((c) => (
                  <span key={c.id} className="m02__tree-leaf">
                    {c.concept.replace(/ .*/, "")}
                  </span>
                ))}
              </div>
              <p className="m02__tree-foot">Shared planned outcome: comprehension</p>
            </div>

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
