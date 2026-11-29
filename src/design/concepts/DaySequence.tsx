"use client";

import { useRef, useState, type ReactNode } from "react";

/* ===========================================================================
   The day selector.

   THE ONE REQUIREMENT THAT MADE THIS A COMPONENT

   The owner's instruction is that the selector must reveal actual visual
   changes in the spatial arrangement, not merely replace descriptive text.
   So what it switches is a drawing, and the drawings are generated from
   three different sets of panel coordinates — the same three installed
   modules in different places, plus the contributed ones. If the geometry
   did not move, the data would be identical and the drawing would be too.

   The counts under the drawing are derived from those same coordinates,
   which is why nothing on this page states how many panels there are.

   HOW IT BEHAVES

   A row of buttons, one per day, as a tab list. Left and right arrows move
   between them; Home and End jump to the ends. The drawing is one live
   region's worth of content, so a screen-reader user is told what changed
   rather than left to discover it. The cross-fade is removed under
   `prefers-reduced-motion`, which takes away the fade and nothing else —
   the day still changes, instantly.
   =========================================================================== */

export interface DayView {
  id: string;
  n: string;
  title: string;
  body: string;
  clusters: string[];
  tally: { added: number; installed: number; moved: number; total: number };
  scene: ReactNode;
}

export function DaySequence({ days }: { days: DayView[] }) {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const day = days[i];

  function onKey(e: React.KeyboardEvent<HTMLDivElement>) {
    const last = days.length - 1;
    let next = i;
    if (e.key === "ArrowRight") next = i === last ? 0 : i + 1;
    else if (e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setI(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="dseq">
      <div className="dseq__tabs" role="tablist" aria-label="Day" onKeyDown={onKey}>
        {days.map((d, n) => (
          <button
            key={d.id}
            ref={(el) => {
              refs.current[n] = el;
            }}
            type="button"
            role="tab"
            id={`dseq-tab-${d.id}`}
            aria-selected={n === i}
            aria-controls={`dseq-panel-${d.id}`}
            tabIndex={n === i ? 0 : -1}
            className={`dseq__tab${n === i ? " dseq__tab--on" : ""}`}
            onClick={() => setI(n)}
          >
            Day {d.n}
          </button>
        ))}
      </div>

      <div
        className="dseq__panel"
        role="tabpanel"
        id={`dseq-panel-${day.id}`}
        aria-labelledby={`dseq-tab-${day.id}`}
      >
        <div className="dseq__stage" key={day.id}>
          {day.scene}
        </div>

        <div className="dseq__read">
          <p className="dseq__n">Day {day.n}</p>
          <h4 className="dseq__title">{day.title}</h4>
          <p className="dseq__body">{day.body}</p>

          {/* Illustrative design quantities, derived from the panel
              coordinates. Labelled as quantities and not as counts of
              anything that happened, because a number beside a drawing of
              an event reads as a forecast unless it says otherwise. */}
          <dl className="dseq__tally">
            <div>
              <dt>Prepared panels</dt>
              <dd>{day.tally.installed}</dd>
            </div>
            <div>
              <dt>Panels carrying cards</dt>
              <dd className="dseq__tally--on">{day.tally.added}</dd>
            </div>
            <div>
              <dt>Prepared panels moved</dt>
              <dd>{day.tally.moved}</dd>
            </div>
            <div>
              <dt>Panels in the room</dt>
              <dd>{day.tally.total}</dd>
            </div>
          </dl>
          <p className="dseq__caveat">
            Illustrative design quantities, not an attendance or contribution forecast.
          </p>

          <p className="dseq__clusters">
            {day.clusters.length > 0 ? (
              <>
                <span className="dseq__clusters-label">Organised into</span>
                {day.clusters.map((c) => (
                  <span key={c} className="dseq__chip">
                    {c}
                  </span>
                ))}
              </>
            ) : (
              <span className="dseq__clusters-none">
                Not yet organised by subject — too little material to map.
              </span>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
