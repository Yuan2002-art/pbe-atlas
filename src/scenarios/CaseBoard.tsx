import Link from "next/link";

import {
  displayContent,
  separateOpportunities,
  subDirectionsFor,
} from "@/scenarios/case-opportunities";
import {
  CaseDisplayContent,
  CaseOpportunities,
} from "@/scenarios/CaseOpportunities";
import { Awaiting } from "@/design/Awaiting";
import { supplied as suppliedPicture } from "@/scenarios/supplied";
import { JourneyDiagram } from "@/design/JourneyDiagram";
import { JourneyScenes } from "@/design/JourneyScenes";
import { SpatialSet } from "@/design/SpatialSet";
import { SpatialSpec } from "@/design/SpatialSpec";
import { SceneEye } from "@/design/SceneEye";
import { sceneFor } from "@/design/scenes";
import { StrategyToSpace } from "@/design/StrategyToSpace";
import { TranslationRow } from "@/design/TranslationRow";
import { VisualReferences } from "@/design/VisualReferences";
import {
  assetLabel,
  KIND_MEANING,
  type DevelopedCase,
  type Item,
  type LayerBBlock,
  type NamedSlot,
  type Slot as SlotType,
  type StatementKind,
} from "@/scenarios/case-types";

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

/* ---- Asset slots ----------------------------------------------------------
   One renderer for every picture. The frame carries the aspect ratio and
   the caption is its sibling rather than its child, so a supplied file
   changes what is inside the frame and nothing below it. The conceptual
   label is assembled from `kind`, so a conceptual image cannot be published
   unlabelled by someone forgetting to write the label. */

function Slot({
  id,
  slot,
  frame,
  waiting,
  note,
  fallback,
  fallbackNote,
}: {
  /** The slot's own name, as `npm run slots` prints it. A picture the
   *  owner has supplied under this id wins over the reserved frame. */
  id: string;
  slot: SlotType;
  frame: string;
  waiting: string;
  note?: string;
  /* What fills the frame while no picture has been supplied. The hero
     passes the case's own eye-level drawing; everything else passes
     nothing and keeps the reserved box. */
  fallback?: React.ReactNode;
  /** The caption to use when the fallback is showing. */
  fallbackNote?: string;
}) {
  const picture = suppliedPicture(id, slot);
  /* THREE STATES, IN THIS ORDER, AND THE ORDER IS THE POINT.

     An owner-supplied file always wins. Where there is none and the
     caller has a drawing to offer, the drawing shows rather than an
     empty hatched box — eleven blank rectangles is not a presentation.
     Where there is neither, the reserved frame stands, because a gap
     the site cannot fill honestly is still a gap it should show. */
  const showing: "picture" | "fallback" | "reserved" = picture.src
    ? "picture"
    : fallback
      ? "fallback"
      : "reserved";
  const label = assetLabel(picture);
  return (
    <figure className="s12__slot">
      {/* A SUPPLIED PICTURE BRINGS ITS OWN PROPORTION WITH IT. The frame
          is 4:3 on a phone and 21:9 on a desktop because that is the band
          the eye-level drawing wants; the supplied heroes are 2:1 and
          16:9, and `object-fit: cover` inside a 4:3 box throws away a
          third of a 2:1 picture. `--photo` sets a ratio close to what was
          supplied, so the crop is a few per cent either side instead. */}
      <span
        className={
          `${frame}` +
          (showing === "fallback" ? " s12__hero--drawn" : "") +
          (showing === "picture" ? ` ${frame}--photo` : "")
        }
      >
        {showing === "picture" ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={picture.src ?? ""} alt={picture.alt ?? ""} />
        ) : showing === "fallback" ? (
          fallback
        ) : (
          <span className="s12__slot-label">{waiting}</span>
        )}
      </span>
      {/* THE NOTE IS A COMMISSIONING SPEC, NOT A CAPTION. "conceptual
          (labelled) or documentary (licensed) · no event marks" tells
          whoever makes the picture what it has to be; printed under a
          picture that has arrived it reads as a description of what the
          reader is looking at. It stays with the reserved frame. */}
      <figcaption className="s12__slot-cap">
        {showing === "fallback"
          ? fallbackNote
          : showing === "picture"
            ? [label, picture.credit].filter(Boolean).join(" · ")
            : [label, picture.credit, note].filter(Boolean).join(" · ")}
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
          <Slot id={sp.id} slot={sp.slot} frame={frame} waiting={sp.name} />
          <p className="s12__hyp-cap">
            <span className="s12__hyp-name">{sp.name}</span>
            {sp.note && <span className="s12__hyp-text">{sp.note}</span>}
          </p>
        </div>
      ))}
    </div>
  );
}

/** One Layer B block, rendered. Exported because the drawing archive
 *  renders the blocks this page filters out, and a second renderer for
 *  the same shape is a second thing to keep in step. */
export function Block({ b }: { b: LayerBBlock }) {
  return (
    <Disclose title={b.title}>
      {b.intro && <p className="s12b__quiet">{b.intro}</p>}
      {/* Position is part of the key here too: a block may legitimately
          quote the same approved statement twice — the shared objective
          appears in both the commission and the assessment — and an id
          alone would make React drop the second one. */}
      {b.items?.map((i, n) => (
        <Statement key={`${i.id}-${n}`} s={i} />
      ))}
      {b.list && (
        <dl className="s12b__prog">
          {/* Keyed by position as well as label: a programme may legitimately
              repeat a label — S01-2 lists seven coverage gaps all labelled
              "Coverage gap" — and React drops the duplicates silently. */}
          {b.list.map((row, i) => (
            <div key={`${row.label}-${i}`}>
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

/** The approved text is written as a clause inside a longer sentence —
 *  "a route through a section, made of furniture". Printed on its own as
 *  a client-facing line it reads as a typo, so the first letter is
 *  capitalised and nothing else is touched. */
function sentence(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}

/* ---- The page ------------------------------------------------------------ */

export function CaseBoard({
  c,
  onward,
}: {
  c: DevelopedCase;
  /** An extra link in the case footer, beside "All scenarios" and never
   *  instead of it. `/scenarios/m03-c2` is the last case in the review
   *  sequence and uses it to reach About TLR; the route decides which case
   *  that is, so this component stays ignorant of the running order. */
  onward?: { href: string; label: string };
}) {
  /* The conceptual scene this case is drawn from. One per case, and the
     plan, the axonometric and the journey vignettes all come out of it —
     see `design/scene.ts` for why that is one object and not three. */
  const scene = sceneFor(c.id);

  /* The handoff's supplied drawings, minus the programme-adjacency
     flowcharts. Those are the same statement as the matrix in a different
     notation, and the matrix is no longer on this page either. */
  const supplied = (c.spatial?.drawings ?? []).filter(
    (d) => !/adjacency/i.test(d.label),
  );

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

      {/* The hero, with the case's own eye-level drawing standing in
          until a picture is supplied. It is the same scene the three
          drawings below are made from, so the page opens on the thing it
          is about rather than on a hatched rectangle — and the caption
          says plainly that it is a drawing. The moment a file is added
          under this slot id it takes the frame instead. */}
      <Slot
        id={`${c.id}-hero`}
        slot={c.hero.slot}
        frame="s12__hero"
        waiting={c.hero.waiting}
        note={c.hero.note}
        fallback={scene ? <SceneEye scene={scene} compact label={null} /> : null}
        fallbackNote="Concept visualisation by TLR."
      />

      <p className="s12__kicker">{c.kicker.text}</p>
      <h1 className="s12__title">{c.title.text}</h1>
      {/* The subtitle is the approved recommendation sentence, and so is
          the strategy panel two screens below. Printed in both places the
          page says its one idea twice before a reader reaches anything
          else, which is what the owner read as repetition. Where they are
          the same sentence, only the panel prints it. */}
      {!c.subtitle.text.startsWith(c.recommendation.head.replace(/\.$/, "")) && (
        <p className="s12__subtitle">{c.subtitle.text}</p>
      )}
      {/* ONE label, the same on all eleven. The handoffs write the
          disclosure as a paragraph of varying length — fictional client,
          unpublished brief, not an engine output — and printed under the
          title on every case it read as a page apologising for itself.
          The approved sentence is unchanged in `c.disclosure.text`; what
          the page prints is the status, once. */}
      <p className="s12__disclosure">Hypothetical project — a TLR proposal, not a commissioned or built work.</p>

      {/* ---- 01 · The commission ---------------------------------------
          The client, their question and the objective — quoted from the
          case's own Layer B rather than restated, so there is one copy of
          each sentence and the board cannot drift from the handoff. */}
      {c.frame && (
        <section className="s12__sec s12__sec--frame">
          <p className="s12__label">The commission</p>
          <dl className="s12__frame">
            <div>
              <dt>Client</dt>
              <dd>{c.frame.client.text}</dd>
            </div>
            <div>
              <dt>Business question</dt>
              <dd className="s12__frame-q">{c.frame.question.text}</dd>
            </div>
            <div>
              <dt>Strategic objective</dt>
              <dd className="s12__frame-obj">{c.frame.objective.text}</dd>
            </div>
          </dl>
        </section>
      )}

      {/* ---- The strategy ----------------------------------------------- */}
      <section className="s12__strategy">
        <p className="s12__label s12__label--on">The strategy</p>
        <p className="s12__strategy-head">{c.recommendation.head}</p>
        <p className="s12__strategy-rest">{c.recommendation.rest}</p>
        {c.recommendation.points && (
          <ul className="s12__strands">
            {c.recommendation.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        )}
        {c.recommendation.after && (
          <p className="s12__strategy-rest">{c.recommendation.after}</p>
        )}
      </section>

      <div className="s12__after-strategy">
        {/* The generated cases take both the recommendation's second half
            and `why` from the same run of section 5, so printing both
            prints one sentence twice. */}
        {c.why.text !== c.recommendation.rest && (
          <p className="s12__why">{c.why.text}</p>
        )}
      </div>

      {/* ---- The concept, where the case has one ------------------------ */}
      {c.concept && (
        <section className="s12__sec">
          <p className="s12__label">{c.concept.label}</p>
          {c.concept.item.text !== c.recommendation.rest && (
            <p className="s12__lead">{sentence(c.concept.item.text)}</p>
          )}
          <SlotRow slots={c.concept.slots} frame="s12__spatial-plate" />
          {c.concept.caption && <p className="s12__caption">{c.concept.caption}</p>}
        </section>
      )}

      {/* ---- The design hypotheses, where the case has them ------------- */}
      {c.hypotheses && (
        <section className="s12__sec">
          <p className="s12__label">{c.hypotheses.label}</p>
          <div className="s12__hyps">
            {c.hypotheses.items.map((h) => {
              /* The opportunity research names sub-directions under each
                 card. They belong ON the card, because a sub-direction
                 printed anywhere else reads as a fourth hypothesis. */
              const under = subDirectionsFor(c.id, h.name);
              return (
                <div key={h.name} className="s12__hyp">
                  <Slot
                    id={`${c.id}-hyp-${h.n}`}
                    slot={h.slot}
                    frame="s12__hyp-plate"
                    waiting={h.name}
                  />
                  <p className="s12__hyp-cap">
                    <span className="s12__hyp-n">{h.n}</span>
                    <span className="s12__hyp-name">{h.name}</span>
                    <span className="s12__hyp-text">{h.text}</span>
                  </p>
                  {under.length > 0 && (
                    <ul className="s12__hyp-under">
                      {under.map((u) => (
                        <li key={u.id}>
                          <span className="s12__hyp-under-name">{u.title}</span>
                          <span className="s12__hyp-under-text">{u.description}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
          <p className="s12__caption">{c.hypotheses.caption}</p>
        </section>
      )}

      {/* What the experience shows: display content the run wrote for this
          case. Inside the proposal, so it is not headed as an alternative. */}
      <CaseDisplayContent items={displayContent(c.id)} />

      {/* ---- The spatial principle ------------------------------------
          The one rule the space has to obey. It was buried in the chain
          and in the spatial section; a client reads it as the design idea
          and it belongs beside the concept. */}
      {c.spatialPrinciples && c.spatialPrinciples.length > 0 && (
        <section className="s12__sec">
          <p className="s12__label">Spatial principle</p>
          <dl className="s12__principle">
            {c.spatialPrinciples.map((pr) => (
              <div key={pr.label}>
                {/* Where the handoff names no principle the fallback label
                    is the section's own heading, and printing it twice
                    reads as a mistake. */}
                {pr.label.toLowerCase() !== "spatial principle" && (
                  <dt>{pr.label}</dt>
                )}
                <dd>{sentence(pr.value)}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* ---- Spatial Layout ---------------------------------------------
          The plan and the axonometric, drawn from the case's own scene.
          This is the proposal's primary spatial illustration, which is
          what the owner's brief asks for: a conceptual arrangement a
          client can read, not a relationship diagram.

          THE SUPPLIED DIAGRAMS FOLLOW IT RATHER THAN LEADING IT. Several
          handoffs supplied programme-adjacency flowcharts; they are
          approved content and they stay, but a flowchart is a statement
          about relationships and a client asked to look at a proposal
          should be looking at the space. */}
      {scene && <SpatialSet scene={scene} />}

      {/* ---- Materials, furniture and light -----------------------------
          The three questions that follow the drawings in every design
          review, answered as a specification rather than as a rendering.
          Every row is derived from the same scene, so it cannot describe
          an arrangement the drawings above do not have. */}
      {scene && <SpatialSpec scene={scene} />}

      {/* The handoff's own drawings, where it supplied any — except the
          programme-adjacency flowcharts, which are matrices and go to the
          archive with the other two. */}
      {c.spatial && supplied.length > 0 && (
        <details className="s12__supplied" id="spatial-exploration">
          <summary>
            Supplied diagrams ({supplied.length})
          </summary>
          <p className="s12__note">{sentence(c.spatial.scale)}</p>
          <ul className="sx-grid">
            {supplied.map((d) => (
              <li key={d.src}>
                <figure>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.src} alt={d.label} loading="lazy" />
                  <figcaption>{d.label}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="s12__note">{c.spatial.note}</p>
        </details>
      )}

      {/* ---- 06 · Experience Translation -------------------------------- */}
      {c.translation && (
        <section className="s12__sec">
          <p className="s12__label">Experience Translation</p>
          <TranslationRow selection={c.translation} />
        </section>
      )}

      {/* ---- The experience --------------------------------------------- */}
      <section className="s12__sec">
        <p className="s12__label">{c.journey.label}</p>
        {/* Illustrated where the case has a scene: each approved step is
            drawn at the element it happens at, with a figure for scale.
            The sequence is the approved programme — this adds pictures to
            it and never a step. Where no scene exists the diagram stands,
            so a case is never left without its journey. */}
        {scene ? (
          <JourneyScenes scene={scene} nodes={c.journey.nodes} />
        ) : (
          <JourneyDiagram nodes={c.journey.nodes} />
        )}
        {c.journey.slots && (
          <SlotRow slots={c.journey.slots} frame="s12__spatial-plate" />
        )}
      </section>

      {/* ---- The outcome ------------------------------------------------ */}
      <section className="s12__outcome">
        <div className="s12__outcome-main">
          <p className="s12__label">{c.outcome.label}</p>
          <p className="s12__outcome-name">{c.outcome.name}</p>
        </div>
        {c.outcome.side && (
          <div className="s12__outcome-side">
            <p className="s12__outcome-value">{c.outcome.side.value}</p>
            <p className="s12__outcome-unit">{c.outcome.side.unit}</p>
          </div>
        )}
      </section>


      {/* Directions this case opens and does not contain. Last thing in the
          proposal band, because they are read after the proposal, never
          instead of it. */}
      <CaseOpportunities
        items={separateOpportunities(
          c.id,
          (c.hypotheses?.items ?? []).map((h) => h.name),
        )}
      />

      {/* ---- 03 · Brand identity and expression ------------------------- */}
      {c.brandIdentity && (
        <section className="s12__sec">
          <p className="s12__label">Brand identity and expression</p>
          {c.brandIdentity.status === "approved" && c.brandIdentity.item ? (
            <p className="s12__body">{c.brandIdentity.item.text}</p>
          ) : (
            <Awaiting
              what="How this brand's own identity should be expressed in the experience."
              needs={c.brandIdentity.needs}
            />
          )}
        </section>
      )}

      {/* ---- The opportunity ------------------------------------------- */}
      <section className="s12__sec">
        <p className="s12__label">{c.opportunity.label}</p>
        {c.opportunity.lead && <p className="s12__lead">{c.opportunity.lead}</p>}

        <div className="s12__cols">
          {c.opportunity.insights.map((i) => (
            <div key={i.head} className="s12__col">
              <p className="s12__col-head">{i.head}</p>
              <p className="s12__col-sub">{i.sub}</p>
              <p className="s12__col-text">
                {i.item.text}
              </p>
              {i.also && (
                <p className="s12__col-text s12__col-text--second">
                  {i.also.text}
                </p>
              )}
            </div>
          ))}
        </div>

        {c.opportunity.note && <p className="s12__note">{c.opportunity.note.text}</p>}
      </section>

      {/* ---- 08 · The offered / enabled / intended ladder --------------
          STRUCK on the owner's December 2026 editorial review. The three
          rungs were a real distinction and on the page they were a third
          printing of one sentence: Experience Offered and Experience
          Enabled resolve to the same approved text on most of the eleven,
          and Intended Outcome is its own section two screens above. The
          ladder itself is unchanged in `company/terms.ts` and the values
          are unchanged on the case; neither is printed here any more. */}

      {/* ---- 07 · Strategy to space -------------------------------------
          The major section of the board, because it is the only part that
          shows the practice's own argument end to end — and because it is
          where the two unsupplied links are, which a reader should see
          rather than have to deduce. */}
      {c.frame && (
        <section className="s12__sec s12__sec--major">
          <p className="s12__label">Strategy to space</p>
          <StrategyToSpace
            objective={c.frame.objective.text}
            identity={c.brandIdentity}
            context={c.situation?.text ?? null}
          />
        </section>
      )}

      {/* ---- Visual references ------------------------------------------
          Pictures of things that exist, each labelled with what kind of
          claim it is. Optional: a case without an approved set shows
          nothing rather than a grid of plausible imagery. */}
      {c.references && (
        <VisualReferences refs={c.references.items} intro={c.references.intro} />
      )}

      <footer className="s12__foot">
        <span>
          TLR / {c.code} · {c.model}
        </span>
        <span className="s12__foot-nav">
          <Link href="/scenarios" className="s12b__link">
            ← All scenarios
          </Link>
          {onward && (
            <Link href={onward.href} className="s12b__link s12__foot-on">
              {onward.label} →
            </Link>
          )}
        </span>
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
