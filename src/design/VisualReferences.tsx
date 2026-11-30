import Link from "next/link";

import { FindReferences } from "@/design/FindReferences";
import {
  REF_KIND_LABEL,
  REF_KIND_MEANING,
  REFERENCES_NOTE,
  resolveReferences,
  type VisualReference,
} from "@/design/references";
import { visualKeywords, type KeywordInput } from "@/design/visual-search";

/* ===========================================================================
   The visual references section.

   An editorial grid, not a research table. Each card is a picture first,
   then a short title, then one sentence on why it is here, then its
   provenance — credit, licence or usage status, and a link to the source.

   THE CLASS CHIP IS NOT DECORATION. Documentary, inspiration and
   conceptual are three different claims, and a reader who cannot tell them
   apart will read the strongest one. The chip states it on every card, the
   key states what each means, and the opening line states the thing the
   chips cannot: none of these photographs shows a TLR proposal.

   A missing picture renders as nothing rather than as a broken frame —
   `resolveReferences` drops what it cannot find — and a section with
   nothing left to show prints the reserved state instead.
   =========================================================================== */

export function VisualReferences({
  refs,
  intro,
  keywords,
}: {
  refs: VisualReference[];
  /** What this set is for, in the project's own words. */
  intro: string;
  /** Approved fields the keyword prototype derives a search from. Omit to
   *  leave the prototype off a page. */
  keywords?: KeywordInput;
}) {
  const items = resolveReferences(refs);
  const kinds = Array.from(new Set(items.map((i) => i.kind)));

  return (
    <section className="s12__sec s12__sec--major vr-sec">
      <p className="s12__label">Visual references</p>
      <p className="s12__lead">{intro}</p>
      <p className="vr__caveat">{REFERENCES_NOTE}</p>

      {items.length === 0 ? (
        <div className="xa">
          <p className="xa__label">Awaiting approved content</p>
          <p className="xa__what">Visual references for this recommendation.</p>
          <p className="xa__needs">
            None of the referenced Atlas records resolved. Nothing is substituted: an
            image grid is the easiest place on this site to put a picture that does not
            mean what it appears to mean.
          </p>
        </div>
      ) : (
        <>
          <ul className="vr">
            {items.map((r) => (
              <li key={r.id} className={`vr__item vr__item--${r.kind}`}>
                <figure className="vr__fig">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.src} alt={r.caption} loading="lazy" />
                </figure>

                <p className={`vr__kind vr__kind--${r.kind}`}>{REF_KIND_LABEL[r.kind]}</p>
                <h4 className="vr__title">{r.title}</h4>
                <p className="vr__why">{r.relevance}</p>

                <dl className="vr__meta">
                  <div>
                    <dt>Shows</dt>
                    <dd>{r.caption}</dd>
                  </div>
                  <div>
                    <dt>Credit</dt>
                    <dd>{r.credit}</dd>
                  </div>
                  <div>
                    <dt>Usage</dt>
                    <dd>{r.usage}</dd>
                  </div>
                </dl>

                <p className="vr__links">
                  <Link href={r.caseHref} className="tlr-link">
                    {r.caseTitle} — in the Research Atlas →
                  </Link>
                  {r.sourceUrl && (
                    <a
                      href={r.sourceUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="tlr-link"
                    >
                      Original source →
                    </a>
                  )}
                </p>
              </li>
            ))}
          </ul>

          <dl className="vr-key">
            {kinds.map((k) => (
              <div key={k}>
                <dt className={`vr__kind vr__kind--${k}`}>{REF_KIND_LABEL[k]}</dt>
                <dd>{REF_KIND_MEANING[k]}</dd>
              </div>
            ))}
          </dl>
        </>
      )}

      {keywords && <FindReferences keywords={visualKeywords(keywords)} />}
    </section>
  );
}
