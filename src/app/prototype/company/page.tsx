import { COMPANY_HERO } from "../assets";
import { Shell, SlotImage } from "../parts";

/* ===========================================================================
   COMPANY PROFILE — first viewport.

   The v0.3 masthead put a column of type beside a photograph and stopped.
   This one is composed: the wordline breaks across the full measure, the
   photograph runs full-bleed behind the lower half, and the positioning
   sits in a single short paragraph rather than three stacked explanations.

   What carries the identity is scale and one green element — not more
   sections. The three products are the only navigation on the first
   screen, because a consultancy homepage should send people somewhere,
   not explain itself for a screenful first.

   Approved copy is reproduced exactly: the positioning paragraph and the
   thesis-project disclosure are both owner-approved and neither is
   paraphrased here.
   =========================================================================== */

export default function CompanyFirstViewport() {
  return (
    <Shell note="First viewport only. Scale, photography and one green element carry the identity.">
      <div className="pr-frame pr-frame--tall">
        <header className="pr-bar pr-bar--light">
          <span className="pr-word">TLR.</span>
          <span className="pr-bar__right pr-bar__nav">
            <span>Atlas</span>
            <span>Studio</span>
            <span>Scenarios</span>
            <span className="pr-bar__cta">Contact</span>
          </span>
        </header>

        <div className="pr-hero">
          <div className="pr-hero__type">
            <p className="pr-hero__eyebrow">
              Independent research &amp; strategy consultancy
            </p>
            <h1 className="pr-hero__title">
              Technical
              <br />
              Luxury
              <br />
              <span className="pr-hero__mark">Research</span>
            </h1>
          </div>

          <div className="pr-hero__side">
            <p className="pr-hero__lede">
              We help performance brands decide what physical experiences to create,
              where, why they matter and how their value can be evaluated.
            </p>
            <p className="pr-hero__links">
              <span className="pr-pill pr-pill--on">Research Atlas</span>
              <span className="pr-pill">Decision Studio</span>
              <span className="pr-pill">Scenarios</span>
            </p>
            <p className="pr-hero__standing">
              A proposed consultancy developed through a graduate thesis project. No
              commercial clients; every commission shown is hypothetical and labelled.
            </p>
          </div>

          <div className="pr-hero__plate">
            <SlotImage slot={COMPANY_HERO} ratio="21 / 9" />
          </div>
        </div>
      </div>

      <p className="pr-caption">
        The photograph is a researched Atlas record and its credit is read from that
        record, never written beside it. Approved positioning copy is unchanged.
      </p>
    </Shell>
  );
}
