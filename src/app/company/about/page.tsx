import type { Metadata } from "next";
import Link from "next/link";

import { ABOUT, WORDMARK } from "@/company/public-copy";

/* ===========================================================================
   About TLR — the page the Capstone final review closes on.

   THE ROUTE IS /company/about, NOT /about.

   `/about` is the Atlas method page and has been for the whole life of the
   site; it is linked from the header menu, the footer and the Methodology
   pages, and renaming it would break every one of those. So the company's
   own About page sits under /company, which is also where it belongs: the
   consultancy is the Company group, the method is the Atlas.

   THE PAGE IS A SEQUENCE, AND THE SEQUENCE IS A PRESENTATION.

   Founder → Acknowledgements → Closing, in reading order, one scroll. Each
   section carries a stable id so the presenter can jump straight to it from
   a note card, and `scroll-margin-top` on each clears the sticky header so
   an anchor never lands under it. Arriving at /company/about with no hash
   lands on the founder, because the founder section is the top of the page.

   NOTHING HERE IS DERIVED. Every word comes from `ABOUT` in
   `company/public-copy.ts`, which reproduces the owner's approved copy and
   the advisor names from Prospectus V5 p. 19 exactly as written.
   =========================================================================== */

export const metadata: Metadata = {
  title: "About TLR",
  description:
    "The founder behind Technical Luxury Research, the Capstone advisors, and what the practice is for.",
};

export default function AboutTLR() {
  const { founder, acknowledgements, closing } = ABOUT;

  return (
    <div className="tlr ab-page">
      {/* ---- 01 · The founder --------------------------------------------
          The page opens here on purpose: the default route lands on the
          founder, so the title sits inside this section rather than on a
          screen of its own above it.

          The photograph is a competition frame, not a portrait, and it is
          used at its own proportions — the swimmer, the block she is on and
          the meet around her all stay in it. A 4:5 portrait crop would take
          the setting out, which is the one thing the picture is for. */}
      <section id={founder.anchor} className="ab-sec ab-sec--founder">
        <div className="tlr-shell">
          {/* The page title. It is set as a label rather than a display
              heading because the display heading on this screen is the
              founder's name — the route is supposed to land on her, not on
              a title card. The document title carries it too. */}
          <p className="ab-title">{ABOUT.title}</p>
          <p className="ab-lede">{ABOUT.lede}</p>
          <span className="tlr-mast__rule" aria-hidden />

          <div className="ab-founder">
            <figure className="ab-founder__fig">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={founder.image.src} alt={founder.image.alt} />
              <figcaption>
                {founder.image.credit
                  ? `${founder.image.note} ${founder.image.credit}`
                  : founder.image.note}
              </figcaption>
            </figure>

            <div className="ab-founder__text">
              <p className="ab-founder__eyebrow">{founder.eyebrow}</p>
              <h1 className="ab-founder__name">
                {founder.name}
                <span className="ab-founder__known"> ({founder.knownAs})</span>
              </h1>
              <p className="ab-founder__standfirst">{founder.standfirst}</p>
              <p className="ab-founder__body">{founder.body}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- 02 · Acknowledgements ---------------------------------------
          Academic acknowledgements, set as two named groups rather than a
          paragraph, because that is what they are and because a presenter
          reads them down a list. */}
      <section
        id={acknowledgements.anchor}
        className="ab-sec ab-sec--thanks tlr-band--sunk"
      >
        <div className="tlr-shell">
          <h2 className="ab-thanks__title">{acknowledgements.title}</h2>

          <div className="ab-thanks__groups">
            {acknowledgements.groups.map((group) => (
              <div key={group.label} className="ab-thanks__group">
                <p className="ab-thanks__label">{group.label}</p>
                <ul className="ab-thanks__list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="ab-thanks__note">{acknowledgements.note}</p>
        </div>
      </section>

      {/* ---- 03 · Closing -------------------------------------------------
          The last screen, and the one that stands on a projector through
          Q&A: the headline, one line under it, the mark, and a quiet way
          home. It is tall on a presentation display and ordinary on a
          phone, which is what `min-height` in viewport units buys. */}
      <section id={closing.anchor} className="ab-sec ab-close tlr-band--invert">
        <div className="tlr-shell ab-close__inner">
          <p className="ab-close__headline">{closing.headline}</p>
          <p className="ab-close__line">{closing.line}</p>

          <p className="ab-close__mark" aria-label={WORDMARK.expansion}>
            {WORDMARK.letters}
          </p>

          <p className="ab-close__back">
            <Link href="/">{closing.back} &rarr;</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
