import Link from "next/link";

import { StrategyBoard } from "@/strategy/board/Board";
import { briefHref, demoById } from "@/studio/demos";
import {
  KIND_MEANING,
  S01_2_ABSENT,
  S01_2_ALTERNATIVE,
  S01_2_ASSUMPTIONS,
  S01_2_AUDIENCE,
  S01_2_AUDIENCE_USE,
  S01_2_CLIENT,
  S01_2_COVERAGE,
  S01_2_CONDITION,
  S01_2_CONTEXT,
  S01_2_HERO,
  S01_2_HYPOTHESES,
  S01_2_INSIGHTS,
  S01_2_INSIGHT_NOTE,
  S01_2_JOURNEY,
  S01_2_JOURNEY_NOTE,
  S01_2_KPI,
  S01_2_META,
  S01_2_NODE_NAMING,
  S01_2_OBJECTIVE,
  S01_2_QUESTION,
  S01_2_SITE,
  S01_2_SOURCES,
  S01_2_SOURCES_SCOPE,
  S01_2_SUPPORTING,
  S01_2_TERRITORIES,
  S01_2_WALKTHROUGH,
  S01_2_WHY,
  type Sourced,
  type StatementKind,
} from "@/scenarios/s01-2";

/* ===========================================================================
   S01-2, composed onto the Strategy Board.

   Layer A is this page: one proposal, readable without opening anything.
   Layer B is the disclosures underneath — the full source appendix, the
   framework's coverage gaps, the alternatives, the planning assumptions and
   the measurement detail. The owner's instruction is explicit that the 59
   structured items must not each become a primary text block, so the ones
   that qualify a statement travel WITH that statement as a note, and the
   ones that are apparatus sit below.

   WHAT THIS FILE IS NOT ALLOWED TO DO

   Write anything. Every sentence on the page comes out of `s01-2.ts`, which
   holds the delta verbatim. Where the delta carries no value the page draws
   the gap — four journey zones have no approved label, and four empty slots
   that say so are the honest rendering of that.
   =========================================================================== */

const slug = (k: StatementKind) => k.replace(/\s+/g, "-");

/** The statement kind, as the delta names it. The classification sits in
 *  the title attribute beside the meaning, because two chips per sentence
 *  would be apparatus competing with the sentence. */
function Kind({ s }: { s: { kind: StatementKind; classification: string } }) {
  return (
    <span
      className={`sc-kind sc-kind--${slug(s.kind)}`}
      title={`${s.classification} — ${KIND_MEANING[s.kind]}`}
    >
      {s.kind}
    </span>
  );
}

function Cites({ ids, label }: { ids?: string[]; label: string }) {
  if (!ids || ids.length === 0) return null;
  return (
    <span className="sc-cites">
      <span className="sc-cites__label">{label}</span>
      {ids.map((id) => (
        <a key={id} href={`#src-${id}`} className="sc-cite">
          {id}
        </a>
      ))}
    </span>
  );
}

/** One statement, with everything that qualifies it attached to it. */
function Statement({ s, lead }: { s: Sourced; lead?: boolean }) {
  return (
    <div className={`sc-stmt${lead ? " sc-stmt--lead" : ""}`}>
      <p className="sc-stmt__text">{s.text}</p>
      <p className="sc-stmt__marks">
        <Kind s={s} />
        <Cites ids={s.sources} label="Sources" />
        <Cites ids={s.basis} label="Formed from" />
      </p>
      {s.scope && <p className="sc-stmt__scope">{s.scope}</p>}
      {s.note && <p className="sc-stmt__note">{s.note}</p>}
    </div>
  );
}

export function S012Case() {
  /* The same brief the Studio's own example card loads, from the same
     definition — so the engine sees exactly the context this case was
     framed with, and recognises it as the approved brief at the far end. */
  const demo = demoById("s01-2");
  const studioHref = demo ? briefHref(demo) : "/studio";

  return (
    <StrategyBoard
      kicker={`${S01_2_META.code} · ${S01_2_META.model}`}
      title={S01_2_META.territory}
      subtitle={S01_2_META.subtitle}
      image={null}
      reserved={{
        purpose: S01_2_HERO.placeholder,
        /* The full specification is in the disclosure below. The slot
           carries what has to be true of the file, not the whole brief. */
        spec: `${S01_2_HERO.label} · final assets supplied by the owner`,
      }}
      client={S01_2_CLIENT}
      objective={S01_2_OBJECTIVE}
      question={S01_2_QUESTION}
      intelligence={{
        body: (
          <>
            <Statement s={S01_2_CONTEXT} lead />
            <div className="sc-site">
              <span className="sc-site__label">Site</span>
              <span className="sc-site__value">{S01_2_SITE.text}</span>
              <Cites ids={S01_2_SITE.sources} label="Source" />
            </div>
            {S01_2_INSIGHTS.map((i) => (
              <Statement key={i.id} s={i} />
            ))}
          </>
        ),
        note: S01_2_INSIGHT_NOTE.text,
      }}
      recommendation={{
        /* Consultant-led, and labelled as such everywhere. The engine did
           not produce this and the page never implies that it did. */
        provenance: "consultant",
        headline: S01_2_META.territory,
        body: (
          <>
            <p className="sb__para sb__para--rec">{S01_2_WHY.text}</p>
            <p className="sc-condition">{S01_2_CONDITION.text}</p>
          </>
        ),
      }}
      blocks={[
        {
          title: "Design hypotheses",
          body: (
            <>
              <ol className="sc-hyp">
                {S01_2_HYPOTHESES.items.map((h) => (
                  <li key={h.name} className="sc-hyp__item">
                    <span className="sc-hyp__name">{h.name}</span>
                    <span className="sc-hyp__text">{h.text}</span>
                  </li>
                ))}
              </ol>
              {/* Not a footnote to the three above: part of them. */}
              <p className="sc-hyp__status">
                <Kind s={S01_2_HYPOTHESES} />
                {S01_2_HYPOTHESES.status}
              </p>
            </>
          ),
        },
      ]}
      experience={{
        steps: S01_2_JOURNEY.map((n) => ({
          n: n.n,
          name: n.name ?? "Label not supplied",
          accent: n.accent,
          pending: n.name === null,
        })),
        note: S01_2_JOURNEY_NOTE.text,
        body: (
          <>
            {S01_2_JOURNEY.filter((n) => n.detail).map((n) => (
              <p key={n.n} className="sc-node">
                <span className="sc-node__n">{n.n}</span>
                {n.detail}
              </p>
            ))}
            <p className="sb__note">{S01_2_ABSENT}</p>
          </>
        ),
      }}
      measurement={{
        primary: [
          { value: "Immediate comprehension", label: "Primary outcome" },
          { value: "Planned", label: "Not yet measurable" },
        ],
        body: (
          <>
            <Statement s={S01_2_KPI} />
            <Statement s={S01_2_SUPPORTING} />
          </>
        ),
      }}
      detail={[
        {
          title: "Approval condition and the reduced alternative",
          body: (
            <>
              <Statement s={S01_2_CONDITION} />
              {S01_2_ALTERNATIVE.map((a) => (
                <Statement key={a.id} s={a} />
              ))}
            </>
          ),
        },
        {
          title: "Audience context — not used as evidence",
          body: (
            <>
              <Statement s={S01_2_AUDIENCE} />
              {/* The restriction is printed with the figures, not filed
                  somewhere else on the page. */}
              <Statement s={S01_2_AUDIENCE_USE} />
            </>
          ),
        },
        {
          title: "Spatial and planning assumptions",
          body: (
            <>
              {S01_2_ASSUMPTIONS.map((a) => (
                <Statement key={a.id} s={a} />
              ))}
              <Statement s={S01_2_NODE_NAMING} />
            </>
          ),
        },
        {
          title: "Framework walkthrough — where the framework does not reach",
          body: (
            <>
              <p className="sb__para">{S01_2_WALKTHROUGH}</p>
              <ul className="sb__list">
                {S01_2_COVERAGE.map((c) => (
                  <li key={c}>
                    <strong>Coverage gap</strong> — {c}
                  </li>
                ))}
              </ul>
              <p className="sb__para sb__para--quiet">
                Recorded rather than worked around. Each is a candidate for a
                future Framework decision rule.
              </p>
            </>
          ),
        },
        {
          title: "Creative territories considered",
          body: (
            <>
              <ul className="sc-terr">
                {S01_2_TERRITORIES.map((t) => (
                  <li
                    key={t.code}
                    className={`sc-terr__item${t.selected ? " sc-terr__item--on" : ""}`}
                  >
                    <span className="sc-terr__code">{t.code}</span>
                    <span className="sc-terr__name">{t.name}</span>
                    {t.selected && <span className="sc-terr__flag">selected</span>}
                  </li>
                ))}
              </ul>
              <p className="sb__para sb__para--quiet">
                The comparison is kept here rather than in the proposal: an
                unresolved set of three reads as a choice not yet made, and the
                choice has been made.
              </p>
            </>
          ),
        },
        {
          title: "Hero image specification",
          body: (
            <>
              <Statement s={S01_2_HERO.spec} />
              <p className="sb__para sb__para--quiet">
                Slot label: {S01_2_HERO.label}. The slot stays reserved until an
                asset is supplied.
              </p>
            </>
          ),
        },
        {
          title: `Source appendix (${S01_2_SOURCES.length})`,
          body: (
            <>
              <p className="sb__para sb__para--quiet">{S01_2_SOURCES_SCOPE.text}</p>
              <ol className="sc-srcs">
                {S01_2_SOURCES.map((s) => (
                  <li key={s.id} id={`src-${s.id}`} className="sc-src">
                    <p className="sc-src__id">
                      {s.id}
                      <span className="sc-src__class">{s.publicClass}</span>
                      <span className="sc-src__official">{s.official}</span>
                    </p>
                    <p className="sc-src__title">
                      <a href={s.url} target="_blank" rel="noreferrer noopener">
                        {s.title}
                      </a>
                    </p>
                    <p className="sc-src__meta">
                      {s.publisher} · page dated {s.pageDate} · read {s.fetched}
                    </p>
                    {s.note && <p className="sc-src__note">{s.note}</p>}
                  </li>
                ))}
              </ol>
            </>
          ),
        },
        {
          title: "What this page is, and what it is built from",
          body: (
            <>
              <p className="sb__para">
                Daniel Okafor is a hypothetical client and the commission is
                invented to demonstrate the method. The Nike × Formula 1
                partnership, the race week and the store are real and documented
                outside this system.
              </p>
              <p className="sb__para">
                The frozen Research Core holds no Formula 1 records. That
                describes the Core&rsquo;s scope and says nothing about whether the
                partnership exists — every research statement above is
                client-specific intelligence, sourced separately and never merged
                into the Core.
              </p>
              <p className="sb__para">
                The recommendation is the research team&rsquo;s, arrived at by reading
                the approved framework. It is not an engine output.{" "}
                <Link href={studioHref} className="sb__link">
                  Run the same context through the Studio
                </Link>{" "}
                to see what the framework itself returns — a separate answer,
                derived rather than authored.
              </p>
              <p className="sb__para sb__para--quiet">
                Content source: {S01_2_META.deltaVersion}. {S01_2_ABSENT}
              </p>
            </>
          ),
        },
      ]}
      footerLeft={`TLR / ${S01_2_META.code}`}
      footerRight={
        <Link href="/scenarios" className="sb__link">
          ← All scenarios
        </Link>
      }
    />
  );
}
