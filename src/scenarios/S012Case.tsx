import Link from "next/link";

import {
  ALTERNATIVE,
  ASSET_KIND_LABEL,
  ALTERNATIVES_NOTE,
  ASSETS,
  ASSUMPTIONS,
  AUDIENCE,
  AUDIENCE_USE,
  CLIENT,
  CONCEPT,
  CONDITION,
  CONDITIONS,
  CONDITION_TAG,
  CONTEXT,
  CONTEXT_ITEMS,
  COVERAGE,
  DISCLOSURE,
  HERO,
  HYPOTHESES,
  INSIGHTS,
  INSIGHT_NOTE,
  JOURNEY,
  JOURNEY_NOTE,
  KICKER,
  KIND_MEANING,
  KPI,
  KPI_NAME,
  KPI_STATUS,
  MEASUREMENT_DETAIL,
  META,
  NODE_NAMING,
  NOT_SUCCESS,
  OBJECTIVE,
  OBJECTIVE_CONDITION,
  PROGRAMME,
  PROPOSAL_TAG,
  PROVENANCE_NOTE,
  QUESTION,
  RECALL,
  RECOMMENDATION_HEAD,
  RECOMMENDATION_REST,
  SOURCES,
  SOURCES_SCOPE,
  SPATIAL,
  SUBTITLE,
  SUPPORTING,
  TERRITORIES,
  TITLE,
  WALKTHROUGH,
  WHY,
  type Item,
  type Slot as SlotType,
  type StatementKind,
} from "@/scenarios/s01-2";
import { briefHref, demoById } from "@/studio/demos";

/* ===========================================================================
   S01-2 — the developed consultancy case, as an editorial proposal.

   TWO LAYERS, AND THE DIVISION IS THE WHOLE DESIGN

   Layer A is one proposal: a hero, a title, three compressed insights, the
   recommendation, the three hypotheses, the journey and one outcome. It is
   readable straight through without opening anything, and it carries the
   disclosures that change what the proposal means — that the client is
   fictional, that the hypotheses are not Nike product attributes, that the
   recommendation is consultant-led and conditional on HCPB-1, and that the
   outcome is planned rather than measured.

   Layer B is everything else, in full, behind one group of disclosures:
   provenance on every statement, the framework walkthrough, the programme
   with its dwell times, the alternatives, the measurement design, the asset
   specifications and the source appendix.

   WHAT MOVED, AND WHY

   The first build printed a statement-kind chip and a source list under
   every sentence on Layer A. Each one was true and the page read as an
   evidence register — which is the opposite of a consultancy proposal, and
   a proposal nobody reads protects nobody. Provenance is not reduced: it is
   complete in Layer B, every statement keeps its handoff id, and the marks
   that change the meaning of a Layer A statement still travel with it.

   WHAT THIS FILE MAY NOT DO

   Write anything. Every sentence comes from `s01-2.ts`, which holds the
   merged base and delta verbatim.
   =========================================================================== */

const slug = (k: StatementKind) => k.replace(/\s+/g, "-");

function Cites({ ids, label }: { ids: string[]; label: string }) {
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

/** Layer B's mark. Both of the research team's axes, on every statement. */
function Marks({ s }: { s: Item }) {
  return (
    <p className="s12b__marks">
      <span className={`sc-kind sc-kind--${slug(s.kind)}`} title={KIND_MEANING[s.kind]}>
        {s.kind}
      </span>
      {/* The two axes coincide on a consultant proposal — same word, same
          meaning — and printing it twice reads as a mistake rather than as
          two labels. Shown only where they differ. */}
      {s.cls !== s.kind && <span className="s12b__cls">{s.cls}</span>}
      {s.sources && <Cites ids={s.sources} label="Sources" />}
      {s.basis && <Cites ids={s.basis} label="Formed from" />}
      {/* Named, never cited. A context source printed as a citation is a
          claim that it states something it does not. */}
      {s.context && <Cites ids={s.context} label="Context only" />}
      <span className="s12b__id">
        {s.id}
        {s.replaces && ` · replaces ${s.replaces}`}
      </span>
    </p>
  );
}

/** One statement in Layer B, with everything that qualifies it attached. */
function Statement({ s }: { s: Item }) {
  return (
    <div className="s12b__stmt">
      <p className="s12b__text">{s.text}</p>
      <Marks s={s} />
      {s.scope && <p className="s12b__scope">{s.scope}</p>}
      {s.note && <p className="s12b__note">{s.note}</p>}
    </div>
  );
}

/** Layer A's source annotation: the ids alone, small, linked to the
 *  appendix. The kind is carried by the sentence's own wording — an
 *  interpretation says so — rather than by a chip on every line. */
function Ref({ s }: { s: Item }) {
  const ids = s.sources ?? s.basis ?? [];
  if (ids.length === 0) return null;
  return (
    <span className="s12__ref">
      {ids.map((id) => (
        <a key={id} href={`#src-${id}`} title={`Source ${id}`}>
          {id.replace("TLR-SRC-", "")}
        </a>
      ))}
    </span>
  );
}

/* ---- Asset slots ----------------------------------------------------------
   One renderer for every picture on this page. The frame carries the aspect
   ratio, so a supplied file changes what is inside it and nothing around
   it; and the caption is assembled from `kind`, so a conceptual image
   cannot be published unlabelled by someone forgetting to write the label.
   ------------------------------------------------------------------------ */

function Slot({
  slot,
  frame,
  waiting,
  note,
}: {
  slot: SlotType;
  /** The frame's class — it owns the aspect ratio. */
  frame: string;
  /** What the empty frame says. */
  waiting: string;
  note?: string;
}) {
  const label = slot.src && slot.kind ? ASSET_KIND_LABEL[slot.kind] : null;
  /* The caption is a sibling of the frame, never a child of it: inside, it
     would be content the frame has to grow for, and the frame's whole job
     is to keep its box whether or not a file has arrived. */
  return (
    <figure className="s12__slot">
      <span className={frame}>
        {slot.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={slot.src} alt={slot.alt ?? ""} />
        ) : (
          <span className="s12__slot-label">{waiting}</span>
        )}
      </span>
      <figcaption className="s12__slot-cap">
        {[label, slot.credit, note].filter(Boolean).join(" · ")}
      </figcaption>
    </figure>
  );
}

/* ---- The journey diagram --------------------------------------------------
   Five nodes on one path and one optional node branching off it. Not six
   boxes in a row: the sequence is 1 → 2 → 3 → (4) → 5 → 6, and a diagram
   that does not show the branch is not showing the design. */

function Journey() {
  return (
    <div className="jny">
      <ol className="jny__path">
        {JOURNEY.map((n) => (
          <li
            key={n.n}
            className={`jny__node${n.accent ? " jny__node--accent" : ""}${
              n.optional ? " jny__node--opt" : ""
            }`}
          >
            <span className="jny__n">{n.n}</span>
            <span className="jny__name">{n.name}</span>
            <span className="jny__detail">{n.detail}</span>
            {n.optional && <span className="jny__flag">optional · rejoins at 05</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---- The page ------------------------------------------------------------ */

export function S012Case() {
  /* The same brief the Studio's own example card loads, from the same
     definition — so the engine sees exactly the context this case was
     framed with, and recognises it as the approved brief at the far end. */
  const demo = demoById("s01-2");
  const studioHref = demo ? briefHref(demo) : "/studio";

  return (
    <article className="s12">
      {/* The site header already carries the wordmark, so this bar carries
          only where the page sits in the series. */}
      <header className="s12__bar">
        <span className="s12__series">
          {META.series} / {META.code}
        </span>
        <span className="s12__model">{META.model}</span>
      </header>

      {/* The hero slot. An empty frame with a quiet label, not an
          engineering note: the specification is in Layer B, where the
          person supplying the file will look for it. */}
      <Slot
        slot={HERO.slot}
        frame="s12__hero"
        waiting="Hero image to come"
        note={HERO.label}
      />

      <p className="s12__kicker">{KICKER.text}</p>
      <h1 className="s12__title">{TITLE.text}</h1>
      <p className="s12__subtitle">{SUBTITLE.text}</p>
      <p className="s12__disclosure">{DISCLOSURE.text}</p>

      {/* ---- The opportunity ------------------------------------------- */}
      <section className="s12__sec">
        <p className="s12__label">The opportunity</p>
        <p className="s12__lead">Beyond race-week merchandise.</p>

        <div className="s12__cols">
          {INSIGHTS.map((i) => (
            <div key={i.head} className="s12__col">
              <p className="s12__col-head">{i.head}</p>
              <p className="s12__col-sub">{i.sub}</p>
              <p className="s12__col-text">
                {i.item.text}
                <Ref s={i.item} />
              </p>
              {i.also && (
                <p className="s12__col-text s12__col-text--second">
                  {i.also.text}
                  <Ref s={i.also} />
                </p>
              )}
            </div>
          ))}
        </div>

        <p className="s12__note">{INSIGHT_NOTE.text}</p>
      </section>

      {/* ---- The strategy ----------------------------------------------- */}
      <section className="s12__strategy">
        <p className="s12__label s12__label--on">The strategy</p>
        <p className="s12__strategy-head">{RECOMMENDATION_HEAD}</p>
        <p className="s12__strategy-rest">{RECOMMENDATION_REST}</p>
        <p className="s12__strategy-tag">{CONDITION_TAG}</p>
      </section>

      <div className="s12__after-strategy">
        <p className="s12__why">{WHY.text}</p>
        {/* The approval condition is not a footnote to the recommendation:
            without it the recommendation becomes a different one. */}
        <p className="s12__condition">{CONDITION.text}</p>
      </div>

      {/* ---- The three design hypotheses -------------------------------- */}
      <section className="s12__sec">
        <p className="s12__label">Three design hypotheses</p>
        <div className="s12__hyps">
          {HYPOTHESES.items.map((h) => (
            <div key={h.name} className="s12__hyp">
              <Slot slot={h.slot} frame="s12__hyp-plate" waiting="Image to come" />
              <p className="s12__hyp-cap">
                <span className="s12__hyp-n">{h.n}</span>
                <span className="s12__hyp-name">{h.name}</span>
                <span className="s12__hyp-text">{h.text}</span>
              </p>
            </div>
          ))}
        </div>
        <p className="s12__caption">{HYPOTHESES.caption}</p>
        <p className="s12__note">{HYPOTHESES.item.text}</p>
      </section>

      {/* ---- The experience --------------------------------------------- */}
      <section className="s12__sec">
        <p className="s12__label">The experience</p>
        <Journey />
        <div className="s12__spatial">
          {SPATIAL.map((sp) => (
            <div key={sp.id} className="s12__spatial-item">
              <Slot
                slot={sp.slot}
                frame="s12__spatial-plate"
                waiting="Illustration to come"
              />
              <p className="s12__hyp-cap">
                <span className="s12__hyp-name">{sp.name}</span>
                <span className="s12__hyp-text">{sp.note}</span>
              </p>
            </div>
          ))}
        </div>
        <p className="s12__note">{JOURNEY_NOTE.text}</p>
      </section>

      {/* ---- The outcome ------------------------------------------------ */}
      <section className="s12__outcome">
        <div className="s12__outcome-main">
          <p className="s12__label">Primary outcome</p>
          <p className="s12__outcome-name">{KPI_NAME}</p>
          <p className="s12__outcome-status">{KPI_STATUS}</p>
        </div>
        <div className="s12__outcome-side">
          <p className="s12__outcome-value">7&ndash;14</p>
          <p className="s12__outcome-unit">days · optional recall</p>
        </div>
      </section>
      <p className="s12__note s12__note--wide">{SUPPORTING.text}</p>

      {/* ---- Layer B ----------------------------------------------------- */}
      <section className="s12b" aria-label="Research, programme and methodology">
        <p className="s12b__title">Explore research, programme &amp; methodology</p>
        <p className="s12b__intro">
          Everything behind the proposal above, in full: every statement with its
          classification, its statement kind and its sources; the framework
          walkthrough; the programme; the alternatives; the measurement design;
          and the source appendix.
        </p>

        <Disclose title="The brief, the client and the objective">
          <Statement s={CLIENT} />
          <Statement s={QUESTION} />
          <Statement s={OBJECTIVE} />
          <Statement s={OBJECTIVE_CONDITION} />
          <Statement s={DISCLOSURE} />
        </Disclose>

        <Disclose title="Market and context">
          <Statement s={CONTEXT} />
          {CONTEXT_ITEMS.map((c) => (
            <Statement key={c.id} s={c} />
          ))}
        </Disclose>

        <Disclose title="Research insights, with provenance">
          {INSIGHTS.map((i) => (
            <div key={i.head}>
              <Statement s={i.item} />
              {i.also && <Statement s={i.also} />}
            </div>
          ))}
          <Statement s={INSIGHT_NOTE} />
        </Disclose>

        <Disclose title="Audience context — not used as evidence">
          <Statement s={AUDIENCE} />
          {/* The restriction is printed with the figures, not filed
              somewhere else on the page. */}
          <Statement s={AUDIENCE_USE} />
        </Disclose>

        <Disclose title="Framework walkthrough — where the framework does not reach">
          <Statement s={WALKTHROUGH} />
          <ul className="s12b__list">
            {COVERAGE.map((c) => (
              <li key={c}>
                <strong>Coverage gap</strong> — {c}
              </li>
            ))}
          </ul>
          <p className="s12b__quiet">
            Recorded rather than worked around. Each is a candidate for a future
            Framework decision rule.{" "}
            <Link href={studioHref} className="s12b__link">
              Run the same context through the Studio
            </Link>{" "}
            to see what the framework itself returns — a separate answer, derived
            rather than authored.
          </p>
        </Disclose>

        <Disclose title="Consultant interpretation and the alternatives">
          <Statement s={PROPOSAL_TAG} />
          <Statement s={WHY} />
          <Statement s={ALTERNATIVES_NOTE} />
          <ul className="s12b__terr">
            {TERRITORIES.map((t) => (
              <li key={t.code} className={t.selected ? "is-on" : undefined}>
                <span>{t.code}</span>
                {t.name}
                {t.selected && <i>selected</i>}
              </li>
            ))}
          </ul>
        </Disclose>

        <Disclose title="Experience concept and programme">
          <Statement s={CONCEPT} />
          <Statement s={HYPOTHESES.item} />
          <Statement s={NODE_NAMING} />
          <dl className="s12b__prog">
            {PROGRAMME.map((z) => (
              <div key={z.id}>
                <dt>{z.zone}</dt>
                <dd>
                  {z.text}
                  <span className="s12b__id">{z.id}</span>
                </dd>
              </div>
            ))}
          </dl>
          {ASSUMPTIONS.map((a) => (
            <Statement key={a.id} s={a} />
          ))}
        </Disclose>

        <Disclose title="Measurement design">
          <Statement s={KPI} />
          <Statement s={SUPPORTING} />
          <Statement s={RECALL} />
          <Statement s={NOT_SUCCESS} />
          {MEASUREMENT_DETAIL.map((m) => (
            <Statement key={m.id} s={m} />
          ))}
        </Disclose>

        <Disclose title="Approval conditions and the reduced alternative">
          {CONDITIONS.map((c) => (
            <Statement key={c.id} s={c} />
          ))}
          {ALTERNATIVE.map((a) => (
            <Statement key={a.id} s={a} />
          ))}
        </Disclose>

        <Disclose title={`Visual and diagram specifications (${ASSETS.length})`}>
          <p className="s12b__quiet">
            The slots on this page stay reserved until the owner supplies the
            files. Each specification says what the asset must be and what it must
            not imply.
          </p>
          <dl className="s12b__assets">
            {ASSETS.map((a) => (
              <div key={a.id + a.slot}>
                <dt>
                  {a.slot}
                  <span className="s12b__asset-label">{a.label}</span>
                </dt>
                <dd>
                  {a.text}
                  <span className="s12b__id">{a.id}</span>
                </dd>
              </div>
            ))}
          </dl>
          <Statement s={HERO.placeholder} />
        </Disclose>

        <Disclose title={`Source appendix (${SOURCES.length})`}>
          <p className="s12b__quiet">{SOURCES_SCOPE.text}</p>
          <ol className="s12b__srcs">
            {SOURCES.map((s) => (
              <li key={s.id} id={`src-${s.id}`}>
                <p className="s12b__src-id">
                  {s.id}
                  <span>{s.publicClass}</span>
                  <span>{s.official}</span>
                </p>
                <p className="s12b__src-title">
                  <a href={s.url} target="_blank" rel="noreferrer noopener">
                    {s.title}
                  </a>
                </p>
                <p className="s12b__src-meta">
                  {s.publisher} · page dated {s.pageDate} · read {s.fetched}
                </p>
                {s.note && <p className="s12b__src-note">{s.note}</p>}
              </li>
            ))}
          </ol>
        </Disclose>

        <Disclose title="What this page is, and what it is built from">
          <p className="s12b__para">
            Daniel Okafor is a hypothetical client and the commission is invented
            to demonstrate the method. The Nike × Formula 1 partnership, the race
            week and the store are real and documented outside this system.
          </p>
          <p className="s12b__para">
            The frozen Research Core holds no Formula 1 records. That describes the
            Core&rsquo;s scope and says nothing about whether the partnership exists —
            every research statement above is client-specific intelligence, sourced
            separately and never merged into the Core.
          </p>
          <ul className="s12b__list">
            <li>
              <strong>Base</strong> — {PROVENANCE_NOTE.base}
            </li>
            <li>
              <strong>Delta</strong> — {PROVENANCE_NOTE.delta}
            </li>
            <li>
              <strong>Case layer</strong> — {PROVENANCE_NOTE.caseLayer}
            </li>
          </ul>
          <p className="s12b__quiet">{PROVENANCE_NOTE.note}</p>
        </Disclose>
      </section>

      <footer className="s12__foot">
        <span>
          TLR / {META.code} · {META.model}
        </span>
        <Link href="/scenarios" className="s12b__link">
          ← All scenarios
        </Link>
      </footer>
    </article>
  );
}

function Disclose({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="s12b__d">
      <summary>
        {title}
        <span aria-hidden>+</span>
      </summary>
      <div className="s12b__body">{children}</div>
    </details>
  );
}
