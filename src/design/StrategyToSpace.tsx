import Link from "next/link";

import { Awaiting } from "@/design/Awaiting";
import { TranslationMark } from "@/design/TranslationMark";
import { methodById, type MethodSelection } from "@/design/translation";
import type { BrandIdentity, Node } from "@/scenarios/case-types";

/* ===========================================================================
   Strategy → Space.

   THE ONE DIAGRAM THIS PRACTICE IS FOR

   Everything else on a case page is either research or proposal. This is
   the chain between them, and Phase 2 asked for the whole of it:

     three inputs      objective · brand identity · context
       ↓
     01 recommendation   what the consultancy proposes doing
     02 translation      which design method turns that into something physical
     03 behaviour        what the visitor is therefore meant to do
     04 programme        the zones that behaviour requires
     05 principle        the rule the space has to obey
     06 exploration      a designer's answer, drawn

   THE ORDER MATTERS AND IT CHANGED

   The first version ran translation → principle → programme. The brief
   corrects it: behaviour and programme come before the spatial principle.
   That is the right way round. A principle derived before anyone has said
   what a visitor does is a preference; a principle derived after the
   programme exists is a rule about how those zones must sit together.

   IT SHOWS ITS BREAKS

   Most of the middle is not supplied today. No handoff has assigned
   Experience Translation methods to a case, no desired-behaviour statement
   has been approved and no approved spatial principles exist. Those links
   draw as reserved boxes inside the chain rather than being filled with a
   plausible reading, so what the chain is missing is as visible as what it
   has.

   NO GEOMETRY IS INVENTED HERE. The programme is the case's own journey,
   named as the case names it. Nothing in this file decides a size, a
   dimension, a layout or a form — the last link points at a drawing and
   does not make one.
   =========================================================================== */

export interface StrategyToSpaceProps {
  objective: string;
  /** How the brand's own character should read in a space. */
  identity?: BrandIdentity;
  /** The situation the commission sits in — event, access, moment. */
  context?: string | null;
  /** The strategic move — the recommendation's own headline. */
  move: string;
  methods: MethodSelection;
  /** What the visitor is meant to do. Null until approved. */
  behaviour?: string | null;
  /** The programme, in public terms: the case's own journey. */
  nodes: Node[];
  /** Null until an approved handoff states them. */
  principles: { label: string; value: string }[] | null;
  /** A design exploration that answers this chain, where one exists. */
  exploration?: { href: string; label: string } | null;
}

function Step({
  n,
  label,
  meaning,
  major,
  children,
}: {
  n: string;
  label: string;
  meaning: string;
  major?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className={`s2s__step${major ? " s2s__step--major" : ""}`}>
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
  identity,
  context,
  move,
  methods,
  behaviour,
  nodes,
  principles,
  exploration,
}: StrategyToSpaceProps) {
  const selected =
    methods.status === "awaiting" ? [] : methods.ids.map(methodById);

  return (
    <div className="s2s">
      {/* ---- Three inputs, not one ------------------------------------
          The chain does not start at the objective alone. Two commissions
          with the same objective and different brands, or the same brand in
          two different situations, do not produce the same recommendation —
          which is the claim Models 02 and 03 exist to test. */}
      <div className="s2s__inputs">
        <p className="s2s__inputs-label">The three inputs</p>
        <div className="s2s__inputs-row">
          <div className="s2s__input">
            <p className="s2s__input-label">Business objective</p>
            <p className="s2s__input-value">{objective}</p>
          </div>
          <div className="s2s__input">
            <p className="s2s__input-label">Brand identity</p>
            {identity?.status === "approved" && identity.item ? (
              <p className="s2s__input-value">{identity.item.text}</p>
            ) : (
              <p className="s2s__input-value s2s__input-value--off">
                Awaiting the approved brand-identity handoff.
              </p>
            )}
          </div>
          <div className="s2s__input">
            <p className="s2s__input-label">Context</p>
            {context ? (
              <p className="s2s__input-value">{context}</p>
            ) : (
              <p className="s2s__input-value s2s__input-value--off">
                Not stated separately on this case.
              </p>
            )}
          </div>
        </div>
      </div>

      <ol className="s2s__chain">
        <Step
          n="01"
          label="Strategic recommendation"
          meaning="What the consultancy proposes doing"
          major
        >
          <p className="s2s__value s2s__value--strong">{move}</p>
        </Step>

        <Step
          n="02"
          label="Experience Translation"
          meaning="Which design method turns the move into something physical"
        >
          {selected.length > 0 ? (
            <ul className="s2s__methods">
              {selected.map((m) => (
                <li key={m.id} className="s2s__method">
                  <TranslationMark method={m.id} size="mark" />
                  <span className="s2s__method-name">{m.plain}</span>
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
          n="03"
          label="Desired visitor behaviour"
          meaning="What a visitor is therefore meant to do"
        >
          {behaviour ? (
            <p className="s2s__value">{behaviour}</p>
          ) : (
            <Awaiting
              compact
              what="The desired visitor behaviour for this case, stated as a behaviour."
              needs="The journey below states what a visitor passes through. What they are meant to do differently as a result has not been approved as a separate statement, and it is not read off the journey here."
            />
          )}
        </Step>

        <Step
          n="04"
          label="Programme"
          meaning="The zones that behaviour requires"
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

        <Step
          n="05"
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
          n="06"
          label="Spatial exploration"
          meaning="A designer's answer to the chain above"
          major
        >
          {exploration ? (
            <p className="s2s__explore">
              <Link href={exploration.href} className="tlr-link">
                {exploration.label} →
              </Link>
              <span>
                A design exploration: conceptual, not approved, and not derived from the
                links above it. It answers them.
              </span>
            </p>
          ) : (
            <Awaiting
              compact
              what="A spatial exploration for this case."
              needs="None has been drawn. Where one exists it is linked here and is clearly marked as design work rather than as framework output."
            />
          )}
        </Step>
      </ol>

      <p className="s2s__foot">
        The chain runs one way. A programme is produced by a behaviour, which is
        produced by a method, which serves the objective — and nothing further down
        ever changes what the research found. The last link is the exception that
        proves it: an architect answers the chain, and the answer is not derived from
        it. Sizes, dimensions and layout are not part of the chain at all, and the
        designer's answer is an installation inside a venue that already exists.
      </p>
    </div>
  );
}
