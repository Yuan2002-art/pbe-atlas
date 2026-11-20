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
      means "not solid evidence" by a dashed edge, so this costs a reader
      nothing to learn.
   2. **Inference carries a standing tag.** "Interpretation" sits in the
      gutter with the slot label, every time, not once at the top of a page.
   3. **Only the factual slot gets the evidence drawer.** Record ids hang off
      what we know, because that is the only slot they can support. An
      inference with citations beside it looks sourced.

   SUMMARISE MODE, AND THE ONE THING IT MAY NOT DO

   On a page carrying four readings at once, showing every bullet of every
   factual base makes the page unreadable and buries the readings themselves.
   `summarise` moves the factual base into an expansion, because the page
   above it has already pulled the strongest figures out.

   **It never hides the existence of counter-evidence.** The first falsifier
   stays visible, always, and the expansion's own label counts what is behind
   it. A reading whose counter-evidence sits entirely behind a closed drawer
   is a reading presented as stronger than it is, and that is the one thing
   this component exists to prevent.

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

function EvidenceDrawer({
  ids,
  unresolvedIds,
}: {
  ids: string[];
  unresolvedIds: Set<string>;
}) {
  if (ids.length === 0) return null;
  return (
    <details className="sread__drawer">
      <summary className="sread__drawer-summary">
        <span className="label">
          {ids.length} evidence {ids.length === 1 ? "record" : "records"}
        </span>
      </summary>
      <p className="sread__ids">
        {ids.map((id) => (
          <span
            key={id}
            className={`data sread__id${unresolvedIds.has(id) ? " sread__id--unresolved" : ""}`}
            title={
              unresolvedIds.has(id)
                ? "Cited by the research; not present in the evidence snapshot installed here"
                : undefined
            }
          >
            {id}
          </span>
        ))}
      </p>
    </details>
  );
}

export function StrategicReading({
  reading,
  /** Ids that could not be opened against the evidence snapshot installed
   *  here. Shown as plain ids rather than links — never dropped, because a
   *  reading is not weakened by the Atlas being a snapshot behind. */
  unresolvedIds = new Set<string>(),
  /** Move the factual base and the later falsifiers into an expansion. The
   *  first falsifier always stays visible. */
  summarise = false,
  children,
}: {
  reading: StrategicReadingVM;
  unresolvedIds?: Set<string>;
  summarise?: boolean;
  /** A visual that belongs to this finding, drawn between the fact and the
   *  inference so the picture is read as part of what is known. */
  children?: ReactNode;
}) {
  const { whatWeKnow, whatItMayMean, whyItMatters, whatCouldChange, confidence, evidenceIds } =
    reading;

  const leadFalsifier = summarise ? whatCouldChange.slice(0, 1) : whatCouldChange;
  const restFalsifiers = summarise ? whatCouldChange.slice(1) : [];
  const hasExpansion = summarise && (whatWeKnow.length > 0 || restFalsifiers.length > 0);

  return (
    <div className="sread">
      {!summarise && whatWeKnow.length > 0 && (
        <Slot label="What we know" tone="fact">
          <List items={whatWeKnow} />
          <EvidenceDrawer ids={evidenceIds} unresolvedIds={unresolvedIds} />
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

      {leadFalsifier.length > 0 && (
        <Slot label="What could change this reading" tone="falsifier">
          <List items={leadFalsifier} />
          {restFalsifiers.length > 0 && (
            <p className="sread__more">
              {restFalsifiers.length} further{" "}
              {restFalsifiers.length === 1 ? "falsifier is" : "falsifiers are"}{" "}
              listed below.
            </p>
          )}
        </Slot>
      )}

      {hasExpansion && (
        <details className="sread__full">
          <summary className="sread__full-summary">
            <span className="label">View full evidence</span>
            <span className="sread__full-hint">
              {[
                whatWeKnow.length > 0 && `the factual base in full`,
                evidenceIds.length > 0 &&
                  `${evidenceIds.length} ${evidenceIds.length === 1 ? "record" : "records"}`,
                restFalsifiers.length > 0 &&
                  `${restFalsifiers.length} further ${restFalsifiers.length === 1 ? "falsifier" : "falsifiers"}`,
              ]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </summary>

          <div className="sread__full-body">
            {whatWeKnow.length > 0 && (
              <Slot label="What we know" tone="fact">
                <List items={whatWeKnow} />
                <EvidenceDrawer ids={evidenceIds} unresolvedIds={unresolvedIds} />
              </Slot>
            )}
            {restFalsifiers.length > 0 && (
              <Slot label="And what else could change it" tone="falsifier">
                <List items={restFalsifiers} />
              </Slot>
            )}
          </div>
        </details>
      )}
    </div>
  );
}
