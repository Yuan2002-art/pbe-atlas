import type { Metadata } from "next";
import Link from "next/link";

import { METHODOLOGY } from "@/company/public-copy";

/* ===========================================================================
   Methodology — where the counting definitions live.

   They used to sit under the figures on the Company Profile, which turned a
   research graphic back into a research document. They are not deleted and
   they are not softened; they are one click away, in full, on a page whose
   whole job is to say what each number counts and what it does not claim.

   THE TWO SOURCES ARE NAMED AND NOT MERGED

   A canonical audit and an older installed snapshot are different sources.
   The snapshot's own counts were not re-run, so none is stated — an
   unchecked count printed beside an audited one is how two sources quietly
   become one wrong number.

   This route is deliberately not in the primary navigation. The approved
   architecture is four routes, and this is a reference page reached from
   the figures it explains.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Methodology",
  description:
    "What each TLR research figure counts, which audit it came from, and what it does not claim.",
};

export default function MethodologyPage() {
  return (
    <div className="tlr">
      <div className="tlr-shell tlr-sections">
        <header className="tlr-doc-head">
          <p className="tlr-mast__eyebrow">Research methodology</p>
          <h1 className="tlr-doc-head__title">{METHODOLOGY.title}</h1>
          <span className="tlr-mast__rule" aria-hidden />
          <p className="tlr-hero__lede">{METHODOLOGY.lede}</p>
        </header>

        {/* ---- What each figure counts -------------------------------- */}
        <section className="tlr-section">
          <div className="tlr-section__head">
            <span className="tlr-section__n">01</span>
            <h2 className="tlr-section__title">What each figure counts</h2>
          </div>
          <dl className="tlr-defs">
            {METHODOLOGY.definitions.map((d) => (
              <div key={d.unit} className="tlr-def">
                <dt className="tlr-def__head">
                  <span className="tlr-def__value">{d.value}</span>
                  <span className="tlr-def__unit">{d.unit}</span>
                </dt>
                <dd className="tlr-def__scope">{d.scope}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ---- The two sources ----------------------------------------- */}
        <section className="tlr-section">
          <div className="tlr-section__head">
            <span className="tlr-section__n">02</span>
            <h2 className="tlr-section__title">Where the figures come from</h2>
          </div>
          <ul className="tlr-srcs">
            {METHODOLOGY.sources.map((s) => (
              <li key={s.name} className="tlr-src">
                <p className="tlr-src__name">{s.name}</p>
                <p className="tlr-src__date">{s.date}</p>
                <p className="tlr-src__note">{s.note}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---- What the figures do not claim --------------------------- */}
        <section className="tlr-section">
          <div className="tlr-section__head">
            <span className="tlr-section__n">03</span>
            <h2 className="tlr-section__title">What they do not claim</h2>
          </div>
          {METHODOLOGY.scopeNote.map((p) => (
            <p key={p.slice(0, 24)} className="tlr-body">
              {p}
            </p>
          ))}
          <p className="tlr-more">
            {METHODOLOGY.links.map((l) => (
              <Link key={l.href} href={l.href} className="tlr-link">
                {l.label} →
              </Link>
            ))}
          </p>
        </section>
      </div>
    </div>
  );
}
