"use client";

import { useState } from "react";

import { PROVIDERS } from "@/design/visual-search";

/* ===========================================================================
   Find visual references — the prototype, and what it deliberately is not.

   The owner asked for a lightweight, user-triggered feature downstream of
   the Decision Tool:

     Strategic Recommendation → Visual Search Keywords → Image Retrieval
       → Relevance and Rights Filtering → Visual References

   The first arrow is built and real: the keywords are derived from
   approved fields already printed on the page, by a pure function, with no
   network involved. The last three are not built, and the reason is in the
   brief itself — a search must never be simulated with invented results,
   and retrieval needs provider credentials and a server route that this
   deployment does not have. Both are set out in
   `VISUAL-REFERENCE-FEASIBILITY.md`.

   So the prototype stops exactly where honesty requires it to: it shows
   the query it derived, and hands it to the person. Clicking opens the
   provider's own search in a new tab. Nothing is fetched on this site's
   behalf, no credential exists to leak, and nothing but these visible
   keywords — all of them already public on this page — ever reaches a
   provider, and only when somebody clicks.

   The keyword chips are editable by selection rather than by typing: a
   free-text box here would be a box a consultant could paste a client
   brief into, and the brief forbids sending one to an image provider.
   =========================================================================== */

export function FindReferences({ keywords }: { keywords: string[] }) {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<string[]>(() => keywords.slice(0, 3));

  const query = chosen.join(" ");

  function toggle(k: string) {
    setChosen((c) => (c.includes(k) ? c.filter((x) => x !== k) : [...c, k]));
  }

  return (
    <div className="fr">
      <button
        type="button"
        className="fr__open"
        aria-expanded={open}
        aria-controls="fr-panel"
        onClick={() => setOpen((o) => !o)}
      >
        {open ? "Hide visual search" : "Find visual references"}
      </button>

      {open && (
        <div className="fr__panel" id="fr-panel">
          <p className="fr__step">
            <span>01</span> Keywords, derived from this page&rsquo;s approved fields
          </p>
          <ul className="fr__chips">
            {keywords.map((k) => {
              const on = chosen.includes(k);
              return (
                <li key={k}>
                  <button
                    type="button"
                    className={`fr__chip${on ? " fr__chip--on" : ""}`}
                    aria-pressed={on}
                    onClick={() => toggle(k)}
                  >
                    {k}
                  </button>
                </li>
              );
            })}
          </ul>

          <p className="fr__step">
            <span>02</span> Search, in the provider&rsquo;s own window
          </p>
          {query ? (
            <ul className="fr__providers">
              {PROVIDERS.map((p) => (
                <li key={p.id}>
                  <a
                    className="fr__go"
                    href={p.url(query)}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {p.name} →
                  </a>
                  <span className="fr__note">{p.note}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="fr__empty">Choose at least one keyword.</p>
          )}

          <p className="fr__query">
            <span>Query</span>
            {query || "—"}
          </p>

          {/* Named, because the brief asks for it to be named rather than
              quietly absent: searching the Atlas's own pictures first is
              not built. It would be the one retrieval step that needs no
              provider, no credential and no licence check, since every
              picture in it is already credited and rights-recorded. */}
          <p className="fr__step fr__step--future">
            <span>03</span> Search the Atlas&rsquo;s own pictures first — a future
            feature, not built
          </p>
          <p className="fr__future">
            Local-first retrieval would look through the researched cases&rsquo; own
            images before sending anything outside, and every one of those already
            carries a credit, a source and a usage status. It is not implemented. Until
            it is, references are chosen by hand from the Atlas and the control above
            hands a query to an external provider.
          </p>

          <p className="fr__limit">
            Retrieval, relevance scoring and rights filtering are not built. This opens the
            provider&rsquo;s own search in a new tab; nothing is fetched on TLR&rsquo;s
            behalf, and only the keywords shown above — all already public on this page —
            reach a provider, and only when you click. Anything found still has to be
            checked, credited and added by hand.
          </p>
        </div>
      )}
    </div>
  );
}
