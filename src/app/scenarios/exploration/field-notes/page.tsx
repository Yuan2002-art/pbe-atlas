import type { Metadata } from "next";
import Link from "next/link";

import { Axon, AxonKey } from "@/design/Axon";
import { DaySequence } from "@/design/concepts/DaySequence";
import {
  dayTally,
  FIELD_NOTES,
  FN_APPROACHES,
  FN_COMBINATION,
  FN_DAYS,
} from "@/design/concepts/field-notes";
import { Switcher } from "@/design/concepts/Switcher";
import { BackLink } from "@/components/ui/BackLink";

/* ===========================================================================
   Field Notes — an architecture that accumulates.

   The three approaches are compared, two are carried forward, and the
   combination is drawn as a three-day sequence whose geometry actually
   changes. The counts under the sequence are computed from the panel
   coordinates, so this page never states a number that the drawing could
   contradict.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Field Notes — an architecture that accumulates",
  description:
    "Three spatial approaches to a participant-built exhibition at the Arc'teryx Climb Academy in Squamish, and a three-day sequence showing what physically changes.",
};

const TONE_KEY = [
  { tone: "base" as const, label: "Fixed: shelter, deck, table" },
  { tone: "module" as const, label: "Installed module — can be moved" },
  { tone: "added" as const, label: "Contributed during the event" },
  { tone: "ghost" as const, label: "Footprint — not a boundary" },
];

export default function FieldNotesExploration() {
  const first = FN_DAYS[0];

  return (
    <div className="tlr s12-page dx-page">
      <div className="s12-shell">
        <div className="s12-nav">
          <BackLink fallback={{ href: "/scenarios/model-03", label: "Model 03" }} />
        </div>

        <article className="s12 dx">
          <header className="s12__bar">
            <span className="s12__series">Design exploration / Model 03 · Arc&rsquo;teryx</span>
            <span className="s12__model">{FIELD_NOTES.title}</span>
          </header>

          <p className="s12__kicker">{FIELD_NOTES.opportunity.where}</p>
          <h1 className="s12__title">{FIELD_NOTES.headline}</h1>
          <p className="s12__subtitle">{FIELD_NOTES.lede}</p>

          <div className="dx__stamp">
            <p className="dx__stamp-label">Working proposal · conceptual design exploration</p>
            <p className="dx__stamp-body">{FIELD_NOTES.status}</p>
            <p className="dx__stamp-body">{FIELD_NOTES.constraint}</p>
          </div>

          {/* ---- The problem, stated --------------------------------- */}
          <section className="s12__sec">
            <p className="s12__label">The design problem</p>
            <p className="s12__lead">
              An exhibition that grows as participants contribute is easy to describe and easy
              to get wrong: more paper on a wall each day is a noticeboard, not architecture.
            </p>
            <p className="dx__para">
              So the test every approach below has to pass is whether the <em>arrangement</em> is
              different at the end — whether the route through the space, the edges a visitor
              reads and the places people stand have changed, and not only how much is on
              display. Two of the three pass. One does not, and it is kept here because why it
              fails is the clearest statement of what the other two are for.
            </p>
          </section>

          {/* ---- Three approaches -------------------------------------- */}
          <section className="s12__sec s12__sec--major">
            <p className="s12__label">Three approaches</p>
            <Switcher
              label="Spatial approach"
              tone="lettered"
              items={FN_APPROACHES.map((a) => ({
                id: a.id,
                label: `${a.letter} / ${a.name}`,
                sub: a.verdict.startsWith("Rejected") ? "Rejected" : "Carried forward",
                node: (
                  <div className="fn-app">
                    <p className="fn-app__idea">{a.idea}</p>
                    <figure className="ob__fig ob__fig--axon">
                      <Axon view="-330 -230 660 380">{a.scene}</Axon>
                      <figcaption className="ob__cap">{a.mechanism}</figcaption>
                    </figure>
                    <AxonKey items={TONE_KEY} />
                    <div className="ob__judge">
                      <div className="ob__judge-col">
                        <p className="ob__label">What it is good at</p>
                        <ul className="ob__list ob__list--up">
                          <li>{a.strength}</li>
                        </ul>
                      </div>
                      <div className="ob__judge-col">
                        <p className="ob__label">What it costs</p>
                        <ul className="ob__list ob__list--down">
                          <li>{a.limit}</li>
                        </ul>
                      </div>
                    </div>
                    <p
                      className={`fn-app__verdict${
                        a.verdict.startsWith("Rejected") ? " fn-app__verdict--no" : ""
                      }`}
                    >
                      {a.verdict}
                    </p>
                  </div>
                ),
              }))}
            />
          </section>

          {/* ---- The combination ---------------------------------------- */}
          <section className="s12__sec">
            <p className="s12__label">B and C together</p>
            <p className="s12__lead">
              B supplies the mechanism — things move. C supplies the reason — they move toward
              their subject. Neither works alone.
            </p>
            <dl className="fn-comb">
              {FN_COMBINATION.map((c) => (
                <div key={c.label}>
                  <dt>{c.label}</dt>
                  <dd>{c.body}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ---- The day sequence ---------------------------------------- */}
          <section className="s12__sec s12__sec--major">
            <p className="s12__label">Three days, one structure</p>
            <p className="s12__lead">
              Same shelter, same deck, same table. A different room.
            </p>
            <DaySequence
              days={FN_DAYS.map((d) => ({
                id: d.id,
                n: d.n,
                title: d.title,
                body: d.body,
                clusters: d.clusters,
                tally: dayTally(d, first),
                scene: <Axon view="-330 -230 660 380">{d.scene}</Axon>,
              }))}
            />
            <AxonKey items={TONE_KEY} />
            <p className="s12__note">
              The three days are illustrative of a mechanism, not a schedule. The 2027 Climb
              Academy programme is not published and none is assumed here.
            </p>
          </section>

          {/* ---- Safety and access --------------------------------------- */}
          <section className="s12__sec">
            <p className="s12__label">Design requirements, not caveats</p>
            <ul className="fn-safe">
              {FIELD_NOTES.safety.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </section>

          {/* ---- Read the Wear ------------------------------------------- */}
          <section className="s12__sec">
            <p className="s12__label">Where &ldquo;Read the Wear&rdquo; sits</p>
            <div className="fn-rtw">
              <p>{FIELD_NOTES.readTheWear}</p>
            </div>
          </section>

          <footer className="s12__foot">
            <span>TLR / Design exploration · Model 03</span>
            <Link href="/scenarios/model-03" className="s12b__link">
              ← Model 03
            </Link>
          </footer>
        </article>
      </div>
    </div>
  );
}
