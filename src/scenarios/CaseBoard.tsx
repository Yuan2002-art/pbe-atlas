import Link from "next/link";

import {
  ASSET_KIND_LABEL,
  KIND_MEANING,
  type DevelopedCase,
  type Item,
  type LayerBBlock,
  type NamedSlot,
  type Node,
  type Slot as SlotType,
  type StatementKind,
} from "@/scenarios/case-types";
import { briefHref, demoById } from "@/studio/demos";

/* ===========================================================================
   The Strategy Board — one renderer for every developed case.

   TWO LAYERS, AND THE DIVISION IS THE WHOLE DESIGN

   Layer A is one proposal: a hero, a title, three compressed insights, the
   recommendation, the concept, the journey and one outcome. It is readable
   straight through without opening anything, and it carries the disclosures
   that change what the proposal means — that the client is fictional, that
   the recommendation is consultant-led and conditional, that the outcome is
   planned rather than measured.

   Layer B is everything else, in full, behind one group of disclosures:
   provenance on every statement, the framework assessment, the programme,
   the alternatives, the rights position, the measurement design and the
   source appendix.

   WHY ONE COMPONENT

   S01-2 was built first and the board was written around it. Four cases
   with four renderers is how four pages stop agreeing with each other —
   and the owner's instruction is to reuse the approved board, not to
   imitate it. Everything case-specific is data.

   WHAT THIS FILE MAY NOT DO

   Write anything. Every sentence comes from the case's own data file,
   which holds the approved wording verbatim.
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
          {id.startsWith("TLR-SRC-") ? id.replace("TLR-SRC-", "") : "Atlas"}
        </a>
      ))}
    </span>
  );
}

/* ---- Asset slots ----------------------------------------------------------
   One renderer for every picture. The frame carries the aspect ratio and
   the caption is its sibling rather than its child, so a supplied file
   changes what is inside the frame and nothing below it. The conceptual
   label is assembled from `kind`, so a conceptual image cannot be published
   unlabelled by someone forgetting to write the label. */

function Slot({
  slot,
  frame,
  waiting,
  note,
}: {
  slot: SlotType;
  frame: string;
  waiting: string;
  note?: string;
}) {
  const label = slot.src && slot.kind ? ASSET_KIND_LABEL[slot.kind] : null;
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

function SlotRow({ slots, frame }: { slots: NamedSlot[]; frame: string }) {
  if (slots.length === 0) return null;
  return (
    <div className={slots.length > 2 ? "s12__hyps" : "s12__spatial"}>
      {slots.map((sp) => (
        <div key={sp.id} className={slots.length > 2 ? "s12__hyp" : "s12__spatial-item"}>
          <Slot slot={sp.slot} frame={frame} waiting="Image to come" />
          <p className="s12__hyp-cap">
            <span className="s12__hyp-name">{sp.name}</span>
            {sp.note && <span className="s12__hyp-text">{sp.note}</span>}
          </p>
        </div>
      ))}
    </div>
  );
}

/* ---- The journey diagram --------------------------------------------------
   Nodes on one path, and an optional node branching off it. Not six boxes
   in a row: the optional step is a branch, and a diagram that does not show
   the branch is not showing the design. */

function Journey({ nodes }: { nodes: Node[] }) {
  return (
    <div className="jny">
      <ol className="jny__path">
        {nodes.map((n) => (
          <li
            key={n.n}
            className={`jny__node${n.accent ? " jny__node--accent" : ""}${
              n.optional ? " jny__node--opt" : ""
            }`}
          >
            <span className="jny__n">{n.n}</span>
            <span className="jny__name">{n.name}</span>
            <span className="jny__detail">{n.detail}</span>
            {n.optional && (
              <span className="jny__flag">
                optional{n.rejoinsAt ? ` · rejoins at ${n.rejoinsAt}` : ""}
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Block({ b }: { b: LayerBBlock }) {
  return (
    <Disclose title={b.title}>
      {b.intro && <p className="s12b__quiet">{b.intro}</p>}
      {b.items?.map((i) => (
        <Statement key={i.id} s={i} />
      ))}
      {b.list && (
        <dl className="s12b__prog">
          {b.list.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
      {b.table && (
        <div className="s12b__tablewrap">
          <table className="s12b__table">
            <thead>
              <tr>
                {b.table.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.table.rows.map((r) => (
                <tr key={r.join("|")}>
                  {r.map((c, i) => (
                    <td key={i}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {b.note && <p className="s12b__quiet">{b.note}</p>}
    </Disclose>
  );
}

/* ---- The page ------------------------------------------------------------ */

export function CaseBoard({ c }: { c: DevelopedCase }) {
  /* The same brief the Studio's own example card loads, from the same
     definition — so the engine sees exactly the context this case was
     framed with, and recognises it as the approved brief at the far end. */
  const demo = c.demoId ? demoById(c.demoId) : null;
  const studioHref = demo ? briefHref(demo) : "/studio";

  return (
    <article className="s12">
      <header className="s12__bar">
        <span className="s12__series">
          {c.series} / {c.code}
        </span>
        <span className="s12__model">
          {c.modelHref ? <Link href={c.modelHref}>{c.model}</Link> : c.model}
        </span>
      </header>

      <Slot
        slot={c.hero.slot}
        frame="s12__hero"
        waiting={c.hero.waiting}
        note={c.hero.note}
      />

      <p className="s12__kicker">{c.kicker.text}</p>
      <h1 className="s12__title">{c.title.text}</h1>
      <p className="s12__subtitle">{c.subtitle.text}</p>
      <p className="s12__disclosure">{c.disclosure.text}</p>

      {/* ---- The opportunity ------------------------------------------- */}
      <section className="s12__sec">
        <p className="s12__label">{c.opportunity.label}</p>
        <p className="s12__lead">{c.opportunity.lead}</p>

        <div className="s12__cols">
          {c.opportunity.insights.map((i) => (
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

        {c.opportunity.note && <p className="s12__note">{c.opportunity.note.text}</p>}
      </section>

      {/* ---- The strategy ----------------------------------------------- */}
      <section className="s12__strategy">
        <p className="s12__label s12__label--on">The strategy</p>
        <p className="s12__strategy-head">{c.recommendation.head}</p>
        <p className="s12__strategy-rest">{c.recommendation.rest}</p>
        <p className="s12__strategy-tag">{c.recommendation.tag}</p>
      </section>

      <div className="s12__after-strategy">
        <p className="s12__why">{c.why.text}</p>
        {/* The approval condition is not a footnote to the recommendation:
            without it the recommendation becomes a different one. */}
        <p className="s12__condition">{c.condition.text}</p>
      </div>

      {/* ---- The concept, where the case has one ------------------------ */}
      {c.concept && (
        <section className="s12__sec">
          <p className="s12__label">{c.concept.label}</p>
          <p className="s12__lead">{c.concept.item.text}</p>
          <SlotRow slots={c.concept.slots} frame="s12__spatial-plate" />
          {c.concept.caption && <p className="s12__caption">{c.concept.caption}</p>}
        </section>
      )}

      {/* ---- The design hypotheses, where the case has them ------------- */}
      {c.hypotheses && (
        <section className="s12__sec">
          <p className="s12__label">{c.hypotheses.label}</p>
          <div className="s12__hyps">
            {c.hypotheses.items.map((h) => (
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
          <p className="s12__caption">{c.hypotheses.caption}</p>
          <p className="s12__note">{c.hypotheses.item.text}</p>
        </section>
      )}

      {/* ---- The experience --------------------------------------------- */}
      <section className="s12__sec">
        <p className="s12__label">{c.journey.label}</p>
        <Journey nodes={c.journey.nodes} />
        {c.journey.slots && (
          <SlotRow slots={c.journey.slots} frame="s12__spatial-plate" />
        )}
        <p className="s12__note">{c.journey.note.text}</p>
      </section>

      {/* ---- The outcome ------------------------------------------------ */}
      <section className="s12__outcome">
        <div className="s12__outcome-main">
          <p className="s12__label">{c.outcome.label}</p>
          <p className="s12__outcome-name">{c.outcome.name}</p>
          <p className="s12__outcome-status">{c.outcome.status}</p>
        </div>
        {c.outcome.side && (
          <div className="s12__outcome-side">
            <p className="s12__outcome-value">{c.outcome.side.value}</p>
            <p className="s12__outcome-unit">{c.outcome.side.unit}</p>
          </div>
        )}
      </section>
      <p className="s12__note s12__note--wide">{c.outcome.supporting.text}</p>

      {/* ---- Layer B ----------------------------------------------------- */}
      <section className="s12b" aria-label="Research, programme and methodology">
        <p className="s12b__title">{c.layerB.title}</p>
        <p className="s12b__intro">{c.layerB.intro}</p>

        {c.layerB.blocks.map((b) => (
          <Block key={b.title} b={b} />
        ))}

        <Disclose title={`${c.layerB.sourcesTitle} (${c.layerB.sources.length})`}>
          {c.layerB.sourcesIntro && (
            <p className="s12b__quiet">{c.layerB.sourcesIntro}</p>
          )}
          <ol className="s12b__srcs">
            {c.layerB.sources.map((s) => (
              <li key={s.id} id={`src-${s.id}`}>
                <p className="s12b__src-id">
                  {s.id}
                  <span>{s.publicClass}</span>
                  <span>{s.official}</span>
                </p>
                <p className="s12b__src-title">
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noreferrer noopener">
                      {s.title}
                    </a>
                  ) : (
                    s.title
                  )}
                </p>
                <p className="s12b__src-meta">
                  {s.publisher} · {s.pageDate}
                  {s.fetched ? ` · read ${s.fetched}` : ""}
                </p>
                {s.note && <p className="s12b__src-note">{s.note}</p>}
              </li>
            ))}
          </ol>
        </Disclose>

        <Disclose title="What this page is, and what it is built from">
          {c.layerB.closing.map((p) => (
            <p key={p.slice(0, 24)} className="s12b__para">
              {p}
            </p>
          ))}
          <p className="s12b__para">
            The recommendation is the research team&rsquo;s, arrived at by reading the
            approved framework. It is not an engine output.{" "}
            <Link href={studioHref} className="s12b__link">
              Run the same context through the Studio
            </Link>{" "}
            to see what the framework itself returns — a separate answer, derived
            rather than authored.
          </p>
          <ul className="s12b__list">
            {c.layerB.provenance.map((p) => (
              <li key={p.label}>
                <strong>{p.label}</strong> — {p.value}
              </li>
            ))}
          </ul>
          <p className="s12b__quiet">{c.layerB.provenanceNote}</p>
        </Disclose>
      </section>

      <footer className="s12__foot">
        <span>
          TLR / {c.code} · {c.model}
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
