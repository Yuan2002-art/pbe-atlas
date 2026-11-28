import { Awaiting } from "@/design/Awaiting";
import { TranslationMark } from "@/design/TranslationMark";
import { methodById, type MethodSelection } from "@/design/translation";
import type { Node } from "@/scenarios/case-types";

/* ===========================================================================
   Strategy → Space.

   THE ONE DIAGRAM THIS PRACTICE IS FOR

   Everything else on a case page is either research or proposal. This is
   the chain between them: the objective, the strategic move it produced,
   the design method that translates the move into something physical, the
   spatial principle that method implies, and the programme that principle
   produces. Five links, in order, with nothing hidden between them.

   IT SHOWS ITS BREAKS

   Two links are not supplied today. The Experience Translation vocabulary
   arrived with the Phase 2 brief and no handoff has yet assigned methods to
   a case; no approved spatial principles exist either. Those links draw as
   reserved boxes inside the chain rather than being filled with a plausible
   reading, so what the chain is missing is as visible as what it has.

   NO GEOMETRY IS INVENTED HERE. The programme is the case's own journey,
   named as the case names it. Nothing in this file decides a size, a
   dimension, a layout or a form.
   =========================================================================== */

export interface StrategyToSpaceProps {
  objective: string;
  /** The strategic move — the recommendation's own headline. */
  move: string;
  methods: MethodSelection;
  /** Null until an approved handoff states them. */
  principles: { label: string; value: string }[] | null;
  /** The programme, in public terms: the case's own journey. */
  nodes: Node[];
}

function Step({
  n,
  label,
  meaning,
  children,
}: {
  n: string;
  label: string;
  meaning: string;
  children: React.ReactNode;
}) {
  return (
    <li className="s2s__step">
      <div className="s2s__head">
        <span className="s2s__n">{n}</span>
        <span className="s2s__label">{label}</span>
        <span className="s2s__meaning">{meaning}</span>
      </div>
      <div className="s2s__body">{children}</div>
    </li>
  );
}

export function StrategyToSpace({
  objective,
  move,
  methods,
  principles,
  nodes,
}: StrategyToSpaceProps) {
  const selected =
    methods.status === "awaiting" ? [] : methods.ids.map(methodById);

  return (
    <div className="s2s">
      <ol className="s2s__chain">
        <Step n="01" label="Strategic objective" meaning="What the experience has to achieve">
          <p className="s2s__value">{objective}</p>
        </Step>

        <Step n="02" label="Strategic move" meaning="What the consultancy recommends doing">
          <p className="s2s__value s2s__value--strong">{move}</p>
        </Step>

        <Step
          n="03"
          label="Experience Translation"
          meaning="How the move becomes something physical"
        >
          {selected.length > 0 ? (
            <ul className="s2s__methods">
              {selected.map((m) => (
                <li key={m.id} className="s2s__method">
                  <TranslationMark method={m.id} size="mark" />
                  <span className="s2s__method-name">{m.name}</span>
                  <span className="s2s__method-line">{m.line}</span>
                </li>
              ))}
            </ul>
          ) : (
            <Awaiting
              compact
              what="Which of the five Experience Translation methods this case uses."
              needs={methods.note}
            />
          )}
        </Step>

        <Step
          n="04"
          label="Spatial principle"
          meaning="The rule the space has to obey"
        >
          {principles ? (
            <dl className="s2s__principles">
              {principles.map((p) => (
                <div key={p.label}>
                  <dt>{p.label}</dt>
                  <dd>{p.value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <Awaiting
              compact
              what="The spatial principles for this case."
              needs="No approved spatial design content has been supplied. Nothing is derived from the objective: a principle invented here would arrive with the authority of the four links above it."
            />
          )}
        </Step>

        <Step
          n="05"
          label="Programme"
          meaning="What the principle produces, zone by zone"
        >
          <ul className="s2s__prog">
            {nodes.map((n) => (
              <li key={n.n} className={n.optional ? "s2s__zone s2s__zone--opt" : "s2s__zone"}>
                <span className="s2s__zone-n">{n.n}</span>
                <span className="s2s__zone-name">{n.name}</span>
                <span className="s2s__zone-detail">{n.detail}</span>
                {n.optional && <span className="s2s__zone-flag">optional</span>}
              </li>
            ))}
          </ul>
        </Step>
      </ol>

      <p className="s2s__foot">
        The chain runs one way. A programme is produced by a principle, which is
        produced by a method, which serves the objective — and nothing further down
        ever changes what the research found. Sizes, dimensions and layout are not
        part of it: this is an adjacency and sequence argument, not a plan.
      </p>
    </div>
  );
}
