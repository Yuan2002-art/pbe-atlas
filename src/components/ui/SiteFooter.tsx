import Link from "next/link";

import { COMPANY, WORDMARK } from "@/company/public-copy";
import { statusTally } from "@/lib/queries";

/* The footer belongs to TLR now rather than to the Atlas, so the standing
   line describes the consultancy and the Atlas is one of the columns. The
   prototype banner is unchanged and still reads off the data — see below. */

export function SiteFooter() {
  /* Read the banner off the data rather than asserting it. It used to say
     "cases marked placeholder are invented demo material" on every page of the
     site — which stayed there after the last placeholder was deleted, telling
     readers to watch for a marking that no longer existed and implying the
     dataset still held invented material. A standing claim about the data
     should come from the data. */
  const tally = statusTally();
  const invented = tally.placeholder + tally["ai-reconstructed"];

  return (
    <footer className="tlr-footer">
      <div className={`tlr-footer__banner ${invented > 0 ? "hatch-placeholder" : ""}`}>
        <p
          className="label mx-auto max-w-[1400px]"
          style={{ color: invented > 0 ? "var(--red)" : "var(--graphite)" }}
        >
          {invented > 0 ? (
            <>
              Prototype · {invented} case{invented === 1 ? "" : "s"} marked
              placeholder or AI-reconstructed are not research and must not be
              cited
            </>
          ) : (
            <>
              Prototype · every case here is research, at the evidence level
              stated on it · nothing in this dataset is invented
            </>
          )}
        </p>
      </div>

      <div className="tlr-footer__grid">
        <div className="tlr-footer__brand">
          <p className="tlr-footer__wordmark">{WORDMARK.letters}</p>
          <p className="tlr-footer__name">{COMPANY.name}</p>
          <p className="tlr-footer__line">
            An independent research and strategy consultancy for performance
            brands and physical experiences.
          </p>
        </div>

        <nav aria-label="Company">
          <p className="label mb-3">Company</p>
          <ul className="tlr-footer__links">
            <li><Link href="/">The practice</Link></li>
            <li><Link href="/company/about">About TLR</Link></li>
            <li><Link href="/company/about#founder">Founder</Link></li>
            <li><Link href="/company/about#acknowledgements">Acknowledgements</Link></li>
          </ul>
        </nav>

        <nav aria-label="Research Atlas">
          <p className="label mb-3">Research Atlas</p>
          <ul className="tlr-footer__links">
            <li><Link href="/atlas">Map Explorer</Link></li>
            <li><Link href="/cases">Case register</Link></li>
            <li><Link href="/brands">Brands</Link></li>
            <li><Link href="/events">Events</Link></li>
            <li><Link href="/research">Research layer</Link></li>
          </ul>
        </nav>

        <nav aria-label="Decision Tool">
          <p className="label mb-3">Decision Tool</p>
          <ul className="tlr-footer__links">
            <li><Link href="/studio">Start a consultation</Link></li>
            <li><Link href="/strategy/demonstration">Worked demonstration</Link></li>
            <li><Link href="/strategy">The framework</Link></li>
            <li><Link href="/about">Method &amp; classification</Link></li>
          </ul>
        </nav>

        <nav aria-label="Strategy and Design">
          <p className="label mb-3">Strategy &amp; Design</p>
          <ul className="tlr-footer__links">
            <li><Link href="/scenarios">All projects</Link></li>
            <li><Link href="/scenarios/model-01">Nike × Formula 1</Link></li>
            <li><Link href="/scenarios/model-02">Chamonix 2027</Link></li>
            <li><Link href="/scenarios/model-03">Arc&rsquo;teryx opportunities</Link></li>
            <li><Link href="/scenarios/methods">Experience Translation</Link></li>
          </ul>
        </nav>
      </div>

      <div className="tlr-footer__base">
        <p className="label mx-auto max-w-[1400px]">
          Basemap © OpenFreeMap · © OpenMapTiles · data from OpenStreetMap
        </p>
      </div>
    </footer>
  );
}
