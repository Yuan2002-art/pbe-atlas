import type { Metadata } from "next";
import Link from "next/link";

import { decodeInput, encodeInput, type SearchParams } from "@/strategy/engine/input";
import { lookup } from "@/studio/research/retrieve";
import { LOOKUP_CAVEAT, SOURCES, sourceById } from "@/studio/research/sources";

/* ===========================================================================
   OPPORTUNITY RESEARCH — the experimental step.

   NOT IN PRODUCTION. This route exists on the experimental Decision Tool
   branch only. It is excluded from search engines, it is not in the
   navigation, and nothing it shows is written into `data/`.

   WHAT IS NEW HERE, AND IT IS ONE THING

   Every other page in this system reasons over material that was already
   on the machine: the Atlas, the approved packages, the brief in the
   query string. This one goes and looks something up while the
   consultation is open. That is the whole experiment, and it is why the
   terms were written down in `sources.ts` before any code that fetches.

   THE QUESTION IT ANSWERS

   The framework asks whether an existing venue is available in the market
   and today the consultation simply accepts the client's word for it.
   This is the first time the tool can go and look — and look is all it
   does. What comes back is drawn as leads, carries the url and the moment
   it was retrieved, and says in the open that none of it is research.
   That is the shape the UTMB reported-activity section already has, which
   is the precedent rather than a new idea.

   WHY IT RENDERS ON THE SERVER AND NOT IN THE BROWSER

   Two reasons and neither is performance. The operators' usage policies
   ask for an application User-Agent, which a browser will not let a page
   set. And a lookup from the browser would carry the visitor's address
   and referrer to two third parties for a query the consultation made,
   not the visitor — which is a thing to avoid rather than to explain.
   =========================================================================== */

export const metadata: Metadata = {
  title: { absolute: "Opportunity Research — experimental" },
  description:
    "An experimental step that looks the brief's brand and market up in two public databases and returns unverified leads.",
  robots: { index: false, follow: false },
};

/* Server-rendered per request: the result is a statement about a moment,
   and a statically built one would be a statement about the build. */
export const dynamic = "force-dynamic";

export default async function OpportunityResearch({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const input = decodeInput(params);
  const qs = encodeInput(input);
  const ran = Boolean(input.brand.trim());
  const result = ran ? await lookup(input.brand, input.market) : null;

  const bySource = SOURCES.map((s) => ({
    source: s,
    leads: result?.leads.filter((l) => l.sourceId === s.id) ?? [],
    skipped: result?.skipped.find((x) => x.sourceId === s.id)?.reason ?? null,
    failed: result?.failed.find((x) => x.sourceId === s.id)?.reason ?? null,
  }));

  return (
    <div className="tlr opr-page">
      <div className="tlr-shell">
        <p className="opr__flag">
          Experimental · not part of the published Decision Tool
        </p>

        <h1 className="opr__title">Opportunity Research</h1>
        <p className="opr__lede">
          Every other screen in this system reasons over material that was
          already here. This one goes and looks something up while the
          consultation is open — which is the experiment, and the reason the
          terms for each source were written down before any code that
          fetches.
        </p>

        <dl className="opr__query">
          <div>
            <dt>Brand</dt>
            <dd>{input.brand || "— the brief names none"}</dd>
          </div>
          <div>
            <dt>Market</dt>
            <dd>{input.market || "— the brief names none"}</dd>
          </div>
          <div>
            <dt>Retrieved</dt>
            <dd>
              {result?.leads[0]?.retrievedAt
                ? result.leads[0].retrievedAt.replace("T", " ").slice(0, 16) + " UTC"
                : "—"}
            </dd>
          </div>
        </dl>

        {!ran && (
          <p className="opr__empty">
            Nothing has been looked up, because the brief in this link names no
            brand. Open a brief in the Decision Tool and come back with it.{" "}
            <Link href="/studio">Start a consultation →</Link>
          </p>
        )}

        {ran && (
          <>
            <p className="opr__caveat">{LOOKUP_CAVEAT}</p>

            {bySource.map(({ source, leads, skipped, failed }) => (
              <section key={source.id} className="opr__src">
                <header className="opr__src-head">
                  <h2>{source.name}</h2>
                  <p className="opr__src-answers">{source.answers}</p>
                  <p className="opr__src-terms">
                    {source.licence}
                    {source.termsUrl && (
                      <>
                        {" · "}
                        <a href={source.termsUrl} target="_blank" rel="noreferrer noopener">
                          terms
                        </a>
                      </>
                    )}
                  </p>
                </header>

                {/* A source that was not called and a source that failed are
                    different states and are never collapsed into "no
                    results". The second is a fact about the database; the
                    first is usually a fact about the brief. */}
                {failed && (
                  <p className="opr__state opr__state--failed">
                    <span>Called, and it did not answer</span> {failed}
                  </p>
                )}
                {!failed && skipped && (
                  <p className="opr__state">
                    <span>Not called</span> {skipped}
                  </p>
                )}
                {!failed && !skipped && leads.length === 0 && (
                  <p className="opr__state">
                    <span>Called, nothing returned</span> The database holds no
                    record matching this query. That is a fact about the
                    database and not about the brand.
                  </p>
                )}

                {leads.length > 0 && (
                  <ul className="opr__leads">
                    {leads.map((l) => (
                      <li key={l.url}>
                        <a href={l.url} target="_blank" rel="noreferrer noopener">
                          {l.title}
                        </a>
                        {l.detail && <p className="opr__lead-detail">{l.detail}</p>}
                        <p className="opr__lead-meta">
                          {sourceById(l.sourceId).name} ·{" "}
                          {l.retrievedAt.replace("T", " ").slice(0, 16)} UTC · unverified
                          lead
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </>
        )}

        <p className="opr__back">
          <Link href={`/studio/refine?${qs}`} className="tlr-link">
            ← Back to the consultation
          </Link>
        </p>
      </div>
    </div>
  );
}
