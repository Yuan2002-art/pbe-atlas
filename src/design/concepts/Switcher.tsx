"use client";

import { useRef, useState, type ReactNode } from "react";

/* ===========================================================================
   A tab list over several whole panels.

   Used where a page holds genuine alternatives — three architectures for
   one recommendation — rather than steps in a sequence. The alternatives
   are server-rendered and handed in as nodes; this component owns which
   one is visible and nothing else.

   WHY TABS AND NOT THREE SECTIONS STACKED

   Because they are alternatives. Stacked, a reader scrolls past A to reach
   B and remembers A worse for it; side by side at full depth they do not
   fit. The comparison strip above the tabs carries the side-by-side
   reading, and the tabs carry the depth. Both are needed: the strip alone
   is too thin to judge from, the tabs alone hide the comparison.

   Arrow keys move between tabs, Home and End jump to the ends, and the
   inactive panels are unmounted rather than hidden, so nothing off-screen
   is reachable by a keyboard or read out by a screen reader.
   =========================================================================== */

export interface SwitchItem {
  id: string;
  /** The short label on the tab. */
  label: string;
  /** A second line on the tab — the driver, the date, the subtitle. */
  sub?: string;
  node: ReactNode;
}

export function Switcher({
  items,
  label,
  tone,
}: {
  items: SwitchItem[];
  /** What the tab list is a list of, for a screen reader. */
  label: string;
  tone?: "plain" | "lettered";
}) {
  const [i, setI] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const item = items[i];

  function onKey(e: React.KeyboardEvent<HTMLDivElement>) {
    const last = items.length - 1;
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
    <div className={`sw${tone === "lettered" ? " sw--lettered" : ""}`}>
      <div className="sw__tabs" role="tablist" aria-label={label} onKeyDown={onKey}>
        {items.map((it, n) => (
          <button
            key={it.id}
            ref={(el) => {
              refs.current[n] = el;
            }}
            type="button"
            role="tab"
            id={`sw-tab-${it.id}`}
            aria-selected={n === i}
            aria-controls={`sw-panel-${it.id}`}
            tabIndex={n === i ? 0 : -1}
            className={`sw__tab${n === i ? " sw__tab--on" : ""}`}
            onClick={() => setI(n)}
          >
            <span className="sw__tab-label">{it.label}</span>
            {it.sub && <span className="sw__tab-sub">{it.sub}</span>}
          </button>
        ))}
      </div>

      <div
        className="sw__panel"
        role="tabpanel"
        id={`sw-panel-${item.id}`}
        aria-labelledby={`sw-tab-${item.id}`}
        tabIndex={0}
      >
        {item.node}
      </div>
    </div>
  );
}
