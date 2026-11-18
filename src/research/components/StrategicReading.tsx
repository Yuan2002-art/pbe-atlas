import type { ReactNode } from "react";

import type { StrategicReadingVM } from "@/research/reading/types";

/* ===========================================================================
   The strategic-reading pattern — one shape for every finding in the Atlas.

     WHAT WE KNOW                 the factual base, as the records state it
     WHAT IT MAY MEAN             inference, hedged and reversible
     WHY IT MATTERS               strategic relevance
     WHAT COULD CHANGE THIS       counter-evidence and falsifiers

   WHY FOUR SLOTS AND NOT A PARAGRAPH

   A strategic finding has four different kinds of sentence in it, and prose
   runs them together. Written as one paragraph, "no record shows proof being
   used" and "the difference may exist only on the supply side" read with the
   same authority, when the first is a fact about a dataset and the second is
   a judgement that could be wrong. Giving each kind its own slot is the
   cheapest way to stop a reader — or the author, later — mistaking one for
   the other.

   HOW INFERENCE IS KEPT FROM COLLAPSING INTO FACT

   Not by wording alone, which a reader skims past. Three devices, and all
   three survive greyscale:

   1. **The rule down the left changes.** Solid for what is known, dashed for
      what it may mean, dotted for what could overturn it. The Atlas already
      means "not solid evidence" by a dashed edge — a placeholder pin, an
      absence block — so this costs a reader nothing to learn.
   2. **Inference carries a standing tag.** "Interpretation" sits in the
      gutter with the slot label, every time, not once at the top of a page.
   3. **Only the factual slot gets the evidence drawer.** Record ids hang off
      what we know, because that is the only slot they can support. An
      inference with citations beside it looks sourced.

   The evidence drawer is a `<details>` so provenance is one click, never
   absent and never in the way — the progressive disclosure the brief asks
   for: finding, then reading, then evidence, then provenance.

   Slots with nothing in them are not drawn. A document that states no
   inference should show three slots, not an empty fourth.
   =========================================================================== */

function Slot({
  label,
  tone,
  children,
  tag,
}: {
  label: string;
  tone: "fact" | "inference" | "relevance" | "falsifier";
  children: ReactNode;
  tag?: string;
}) {
  return (
    <div className={`sread__slot sread__slot--${tone}`}>
      <p className="sread__label">
        <span className="label">{label}</span>
        {tag && <span className="sread__tag">{tag}</span>}
      </p>
      <div className="sread__body">{children}</div>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  if (items.length === 1) return <p>{items[0]}</p>;
  return (
    <ul className="sread__list">
      {items.map((t) => (
        <li key={t.slice(0, 48)}>{t}</li>
      ))}
    </ul>
  );
}

export function StrategicReading({
  reading,
  /** Ids that could not be opened against the Core snapshot installed here.
   *  Shown as plain ids rather than links — never dropped, because a Reading
   *  is not weakened by the Atlas being a snapshot behind. */
  unresolvedIds = new Set<string>(),
  children,
}: {
  reading: StrategicReadingVM;
  unresolvedIds?: Set<string>;
  /** A visual that belongs to this finding, drawn between the fact and the
   *  inference so the picture is read as part of what is known. */
  children?: ReactNode;
}) {
  const { whatWeKnow, whatItMayMean, whyItMatters, whatCouldChange, confidence, evidenceIds } =
    reading;

  return (
    <div className="sread">
      {whatWeKnow.length > 0 && (
        <Slot label="What we know" tone="fact">
          <List items={whatWeKnow} />
          {evidenceIds.length > 0 && (
            <details className="sread__drawer">
              <summary className="sread__drawer-summary">
                <span className="label">
                  {evidenceIds.length} evidence{" "}
                  {evidenceIds.length === 1 ? "record" : "records"}
                </span>
              </summary>
              <p className="sread__ids">
                {evidenceIds.map((id) => (
                  <span
                    key={id}
                    className={`data sread__id${unresolvedIds.has(id) ? " sread__id--unresolved" : ""}`}
                    title={
                      unresolvedIds.has(id)
                        ? "Cited by the research; not present in the Core snapshot installed here"
                        : undefined
                    }
                  >
                    {id}
                  </span>
                ))}
              </p>
            </details>
          )}
        </Slot>
      )}

      {children && <div className="sread__visual">{children}</div>}

      {whatItMayMean && (
        <Slot label="What it may mean" tone="inference" tag="Interpretation">
          <p>{whatItMayMean}</p>
          {confidence && (
            <p className="sread__confidence">
              <span className="label">Confidence</span> {confidence} &mdash; the
              research&rsquo;s own hedge, carried over unchanged.
            </p>
          )}
        </Slot>
      )}

      {whyItMatters && (
        <Slot label="Why it matters" tone="relevance">
          <p>{whyItMatters}</p>
        </Slot>
      )}

      {whatCouldChange.length > 0 && (
        <Slot label="What could change this reading" tone="falsifier">
          <List items={whatCouldChange} />
        </Slot>
      )}
    </div>
  );
}
