import Link from "next/link";

import { PROVENANCE, type Provenance } from "@/studio/v4";

/* ===========================================================================
   THE STRATEGY BOARD

   One design system, used by the Studio's Discover stage and by every
   developed scenario case. Same six blocks in the same order, whether the
   answer came from the engine or from the research team:

     client and context · the question · key intelligence ·
     the recommendation · the experience · measurement

   WHY ONE SYSTEM FOR BOTH

   Because a client should not be able to tell from the layout whether they
   are reading a derived answer or an authored one — they should be able to
   tell from the label, which is explicit, rather than from a different page
   design, which is not. The provenance mark is the only thing that moves.

   THE NARRATIVE IS SHORT ON PURPOSE

   Roughly 200–300 words across the primary blocks. Everything else — the
   trace, the alternatives, the full brief, the measurement methodology —
   is behind disclosures underneath. A one-page proposal that runs to four
   pages is a report, and the whole point of this layer is that it is not.
   =========================================================================== */

export interface Stat {
  value: string;
  label: string;
}

export interface JourneyStep {
  n: string;
  name: string;
  /** Drawn dashed and skippable. */
  optional?: boolean;
  /** The one step the recommendation turns on. */
  accent?: boolean;
  /** No approved label for this step. Drawn as an empty slot that says so,
   *  never as a name invented to complete the diagram. */
  pending?: boolean;
}

export interface BoardProps {
  kicker: string;
  title: string;
  /** A second line under the title, where the title is a territory or a
   *  statement rather than the name of the thing. */
  subtitle?: string;
  /** The hero. Null renders the reserved slot instead of a photograph. */
  image: { src: string; alt: string; credit: string; href?: string } | null;
  reserved?: { purpose: string; spec: string };
  client: { label: string; lines: string[] };
  objective: { label: string; lines: string[] };
  question: string;
  intelligence: { stats?: Stat[]; body?: React.ReactNode; note?: string } | null;
  recommendation: {
    provenance: Provenance;
    headline: string;
    body?: React.ReactNode;
    /** Printed with a conditional recommendation, never omitted. */
    condition?: string;
  };
  experience: { steps: JourneyStep[]; note: string; body?: React.ReactNode } | null;
  measurement: {
    primary: { value: string; label: string }[];
    note?: string;
    body?: React.ReactNode;
  } | null;
  /** Numbered blocks inserted between the recommendation and the
   *  experience. The board stays a layout system: what goes in them is
   *  composed by the page, so nothing case-specific lands in this file. */
  blocks?: { title: string; body: React.ReactNode }[];
  /** Progressive disclosure. Each one renders only if it has children. */
  detail?: { title: string; body: React.ReactNode }[];
  footerLeft?: string;
  footerRight?: React.ReactNode;
  /** One line out of the analysis, where the board actually resolved to a
   *  recommendation. Not part of the consultation: the Decision Tool ends
   *  at the recommendation, and this says where that becomes a space. */
  onward?: React.ReactNode;
}

/** Two digits, so the section numbers read as a register rather than as a
 *  list. The extra blocks push the experience and the measurement along:
 *  the board numbers what is on the page, never what a template expected. */
const pad = (n: number) => String(n).padStart(2, "0");

export function StrategyBoard(props: BoardProps) {
  const p = PROVENANCE[props.recommendation.provenance];
  const extra = props.blocks?.length ?? 0;

  return (
    <article className="sb">
      <p className="sb__kicker">{props.kicker}</p>
      <h1 className="sb__title">{props.title}</h1>
      {props.subtitle && <p className="sb__subtitle">{props.subtitle}</p>}

      {props.image ? (
        <figure className="sb__plate">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={props.image.src} alt={props.image.alt} />
          <figcaption>
            {props.image.href ? (
              <Link href={props.image.href}>{props.image.credit}</Link>
            ) : (
              props.image.credit
            )}
          </figcaption>
        </figure>
      ) : props.reserved ? (
        /* Not a grey rectangle pretending to be a photograph: the slot says
           what it is for and what has to arrive with the file. */
        <div className="sb__reserved">
          <span className="sb__reserved-tag">Image slot reserved</span>
          <span className="sb__reserved-purpose">{props.reserved.purpose}</span>
          <span className="sb__reserved-spec">{props.reserved.spec}</span>
        </div>
      ) : null}

      <div className="sb__meta">
        <div>
          <p className="sb__meta-label">{props.client.label}</p>
          {props.client.lines.map((l) => (
            <p key={l} className="sb__meta-line">{l}</p>
          ))}
        </div>
        <div>
          <p className="sb__meta-label">{props.objective.label}</p>
          {props.objective.lines.map((l) => (
            <p key={l} className="sb__meta-line">{l}</p>
          ))}
        </div>
      </div>

      <Block n="01" title="The question">
        <p className="sb__question">{props.question}</p>
      </Block>

      {props.intelligence && (
        <Block n="02" title="The intelligence">
          {props.intelligence.stats && props.intelligence.stats.length > 0 && (
            <div className="sb__stats">
              {props.intelligence.stats.map((s) => (
                <div key={s.label} className="sb__stat">
                  <p className="sb__stat-value">{s.value}</p>
                  <p className="sb__stat-label">{s.label}</p>
                </div>
              ))}
            </div>
          )}
          {props.intelligence.body}
          {props.intelligence.note && (
            <p className="sb__note">{props.intelligence.note}</p>
          )}
        </Block>
      )}

      {/* The recommendation, as the dominant element. Its label is fixed by
          what produced it — never by how it reads. */}
      <section className="sb__rec">
        <p className="sb__rec-n">03 / Our recommendation</p>
        <p className="sb__rec-head">{props.recommendation.headline}</p>
        {props.recommendation.body && (
          <div className="sb__rec-body">{props.recommendation.body}</div>
        )}
        <p className="sb__rec-prov" title={p.meaning}>
          {p.label}
          {props.recommendation.condition && (
            <span> · {props.recommendation.condition}</span>
          )}
        </p>
      </section>

      {props.blocks?.map((b, i) => (
        <Block key={b.title} n={pad(4 + i)} title={b.title}>
          {b.body}
        </Block>
      ))}

      {props.experience && (
        <Block n={pad(4 + extra)} title="The experience">
          <ol className="sb__flow">
            {props.experience.steps.map((s) => (
              <li
                key={s.n}
                className={`sb__step${s.optional ? " sb__step--optional" : ""}${
                  s.accent ? " sb__step--accent" : ""
                }${s.pending ? " sb__step--pending" : ""}`}
              >
                <span className="sb__step-n">{s.n}</span>
                <span className="sb__step-name">{s.name}</span>
              </li>
            ))}
          </ol>
          <p className="sb__note">{props.experience.note}</p>
          {props.experience.body}
        </Block>
      )}

      {props.measurement && (
        <Block n={pad(5 + extra)} title="Measurement">
          <div className="sb__measure">
            {props.measurement.primary.map((m) => (
              <div key={m.label}>
                <p className="sb__measure-value">{m.value}</p>
                <p className="sb__measure-label">{m.label}</p>
              </div>
            ))}
          </div>
          {props.measurement.note && <p className="sb__note">{props.measurement.note}</p>}
          {props.measurement.body}
        </Block>
      )}

      {props.detail && props.detail.length > 0 && (
        <div className="sb__detail">
          {props.detail.map((d) => (
            <details key={d.title} className="sb__disclose">
              <summary>
                {d.title}
                <span aria-hidden>+</span>
              </summary>
              <div className="sb__disclose-body">{d.body}</div>
            </details>
          ))}
        </div>
      )}

      {props.onward && <div className="sb__onward">{props.onward}</div>}

      <footer className="sb__foot">
        <span>{props.footerLeft ?? "TLR / Strategy"}</span>
        <span>{props.footerRight}</span>
      </footer>
    </article>
  );
}

function Block({
  n,
  title,
  children,
}: {
  n: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="sb__block">
      <p className="sb__block-n">
        {n} / {title}
      </p>
      {children}
    </section>
  );
}
