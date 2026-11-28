"use client";

import { useState } from "react";

/* ===========================================================================
   The expression comparison, with one brand at a time where that helps.

   WHY THIS IS INTERACTIVE AT ALL

   Five rows across three brands is fifteen cells. On a wide screen that
   reads as a comparison. On a phone it reads as a spreadsheet nobody
   finishes, and the owner's instruction was explicit that a dense table
   must not be the primary presentation. So the brand selector does two
   different jobs at two widths: on a wide screen it brings one column
   forward and holds the other two as context; on a phone it shows that
   column alone.

   "ALL THREE" IS THE DEFAULT AND IT IS NEVER TAKEN AWAY. A comparison that
   opens on one brand is not a comparison, and a reader who never touches
   the control has to see the model's whole claim.
   =========================================================================== */

export interface CompareColumn {
  id: string;
  brand: string;
  code: string;
  title: string;
  href: string;
}

export interface CompareRow {
  key: string;
  label: string;
  meaning: string;
  values: (string | null)[];
  needs?: string;
}

export function Compare({
  columns,
  rows,
}: {
  columns: CompareColumn[];
  rows: CompareRow[];
}) {
  const [focus, setFocus] = useState<string | null>(null);

  return (
    <div className="cmp" data-focus={focus ?? "all"}>
      <div className="cmp__tabs" role="group" aria-label="Show one brand">
        <button
          type="button"
          className={`cmp__tab${focus === null ? " cmp__tab--on" : ""}`}
          aria-pressed={focus === null}
          onClick={() => setFocus(null)}
        >
          All three
        </button>
        {columns.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`cmp__tab${focus === c.id ? " cmp__tab--on" : ""}`}
            aria-pressed={focus === c.id}
            onClick={() => setFocus(focus === c.id ? null : c.id)}
          >
            {c.brand}
          </button>
        ))}
      </div>

      <div className="cmp__grid">
        <div className="cmp__heads">
          <div className="cmp__corner" aria-hidden />
          {columns.map((c) => (
            <p
              key={c.id}
              className={`cmp__head${focusClass(focus, c.id)}`}
              data-col={c.id}
            >
              <span className="cmp__head-code">{c.code}</span>
              <span className="cmp__head-brand">{c.brand}</span>
              <span className="cmp__head-title">{c.title}</span>
            </p>
          ))}
        </div>

        {rows.map((r) => (
          <div key={r.key} className="cmp__row" role="group" aria-label={r.label}>
            <div className="cmp__rowhead">
              <span className="cmp__rowhead-label">{r.label}</span>
              <span className="cmp__rowhead-meaning">{r.meaning}</span>
              {r.needs && <span className="cmp__rowhead-flag">reserved</span>}
            </div>
            {columns.map((c, i) => {
              const v = r.values[i];
              return (
                <div
                  key={c.id}
                  className={`cmp__cell${focusClass(focus, c.id)}${
                    v === null ? " cmp__cell--off" : ""
                  }`}
                  data-col={c.id}
                >
                  <span className="cmp__cell-brand">{c.brand}</span>
                  {v === null ? (
                    <span className="cmp__reserved">Awaiting approved content</span>
                  ) : (
                    <span className="cmp__value">{v}</span>
                  )}
                </div>
              );
            })}
            {r.needs && <p className="cmp__needs">{r.needs}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

function focusClass(focus: string | null, id: string) {
  if (focus === null) return "";
  return focus === id ? " cmp--on" : " cmp--dim";
}
