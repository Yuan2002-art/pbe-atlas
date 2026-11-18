import type { Metadata } from "next";

import { PageHeader } from "@/components/ui/Primitives";
import { knownEvidenceIds } from "@/research/core/snapshot";
import { allCitedIds, getHandoff, resolveIds } from "@/research/reading/handoff";
import { ReadingBanner, ReadingAbsent } from "@/research/components/ReadingBanner";
import { ClusterTable } from "@/research/components/ClusterTable";
import { BrandMatrix } from "@/research/components/BrandMatrix";
import { WhiteSpaces } from "@/research/components/WhiteSpaces";
import { StepLadder } from "@/research/components/StepLadder";

/* ===========================================================================
   INDUSTRY LANDSCAPE — the Reading layer's first public surface.

   Everything on this page comes from the approved handoff package. The Atlas
   does not reconstruct any of it from raw records, and where the package and
   a local record count disagree, the package wins: it was written against a
   later Core snapshot, and reading brand standing out of the snapshot
   installed here is exactly the mistake that once produced "Salomon, adidas
   and Nike ACG have no usable evidence". They have 4, 6 and 7 experience
   units. The banner reports the mismatch as a data-shape issue instead.

   THE ORDER OF THE PAGE

   Lenses, then what the dataset holds, then the configurations, then the
   brands, then the readings, then where measurement stops, then the white
   spaces. Facts first, interpretation after, each time — and the three
   strategic readings sit in a band of their own, tagged, rather than being
   folded into the tables they are read from.

   WHAT IT IS CAREFUL NOT TO BECOME

   Not a framework. The six lenses are working analytical lenses and the page
   says so twice; the seven clusters are dataset-derived configurations and
   every row carries that label; the white spaces are dataset white spaces and
   the caveat is rendered above them, not under them.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Industry Landscape",
  description:
    "How performance brands configure physical experience, read through six working analytical lenses — an approved Reading of the evidence, not a market taxonomy.",
};

export default function LandscapePage() {
  const handoff = getHandoff();
  const L = handoff.landscape;
  const problems = handoff.state.kind === "ok" ? handoff.state.problems : [];

  if (!handoff.manifest || !L) {
    return (
      <>
        <PageHeader
          eyebrow="Research · Reading layer"
          title="Industry Landscape"
          lede="How performance brands configure physical experience."
          back={{ href: "/research", label: "Research" }}
        />
        <div className="mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-6 sm:py-10">
          <ReadingAbsent
            what="The Industry Landscape"
            problems={
              handoff.state.kind === "unreadable" ? handoff.state.problems : problems
            }
          />
        </div>
      </>
    );
  }

  const ids = resolveIds(allCitedIds(handoff), knownEvidenceIds());
  const unresolved = new Set(ids.unresolved);
  /* Only the arithmetic the package itself does: units summed across its own
     clusters. Nothing else is derived here.

     An earlier version of this page also totalled "units carrying proof" by
     matching cluster names against /proof/, which swept in K5 and produced 24.
     The package's own sentence is 19 (K2, K3, K4) "with a further 5 carrying
     informational proof only" — K5 is a different claim, and a regex over a
     name is not a reading. The breakdown now comes from the package's summary
     and this layer does not compose one. */
  const totalUnits = L.clusters.reduce((n, c) => n + c.units, 0);

  return (
    <>
      <PageHeader
        eyebrow="Research · Reading layer"
        title="Industry Landscape"
        lede="How performance brands configure physical experience — and which configurations the evidence actually distinguishes."
        back={{ href: "/research", label: "Research" }}
      />

      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-16 px-4 py-8 sm:px-6 sm:py-10">
        <ReadingBanner manifest={handoff.manifest} ids={ids} problems={problems} />

        {/* ---- the working lenses ------------------------------------ */}
        <section className="rsection">
          <p className="rsection__eyebrow label">The lenses</p>
          <h2 className="rsection__head">
            Six ways of reading a space, and none of them is a category yet.
          </h2>
          <p className="rsection__intro">
            Proof, Participation and Culture are independent and combinable:
            the research does not assume they occur together and does not
            assume one causes another. They are working analytical lenses for
            reading this evidence, <strong>not the final Framework</strong>,
            and nothing on this page should be read as a finished taxonomy.
          </p>
          <ul className="lenslist">
            {L.lenses.map((l) => (
              <li key={l.name} className="lenslist__item">
                <p className="lenslist__name">
                  {l.name}
                  {l.observationalOnly && (
                    <span className="lenslist__flag label">observational only</span>
                  )}
                </p>
                <p className="lenslist__desc">{l.description}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* ---- what the dataset holds -------------------------------- */}
        <section className="rsection">
          <p className="rsection__eyebrow label">What the dataset holds</p>
          <ul className="factlist">
            {L.summary.map((s) => (
              <li key={s.slice(0, 40)}>{s}</li>
            ))}
          </ul>
        </section>

        {/* ---- configurations ---------------------------------------- */}
        <section id="clusters" className="rsection scroll-mt-28">
          <p className="rsection__eyebrow label">Configurations</p>
          <h2 className="rsection__head">
            {L.clusters.length} configurations across {totalUnits} experience
            units.
          </h2>
          <ClusterTable clusters={L.clusters} />
        </section>

        {/* ---- brands ------------------------------------------------- */}
        <section id="brands" className="rsection scroll-mt-28">
          <p className="rsection__eyebrow label">Brands</p>
          <h2 className="rsection__head">
            {L.brands.length} brands, five lenses, no scores.
          </h2>
          <p className="rsection__intro">
            Every cell is the research&rsquo;s own assessment in its own words.
            Nothing is graded, nothing is ranked, and nothing in a row adds up.
          </p>
          <BrandMatrix
            brands={L.brands}
            unitsByBrand={L.unitsByBrand}
            unresolvedIds={unresolved}
          />
        </section>

        {/* ---- crowded vs differentiated ------------------------------ */}
        <section id="readings" className="rsection rsection--reading scroll-mt-28">
          <p className="rsection__eyebrow label">
            Crowded and differentiated
            <span className="rsection__tag">Interpretation</span>
          </p>
          <h2 className="rsection__head">
            What the configurations appear to mean.
          </h2>
          <p className="rsection__intro">
            These are strategic readings, not market facts. Each one is bounded
            by this dataset, carries the research&rsquo;s own confidence, and is
            reversible on the evidence named beside it.
          </p>
          <ol className="claims">
            {L.claims.map((c, i) => (
              <li key={c.text.slice(0, 40)} className="claims__item">
                <p className="claims__n data">{String(i + 1).padStart(2, "0")}</p>
                <div className="claims__body">
                  <p className="claims__text">{c.text}</p>
                  <p className="claims__meta">
                    {c.confidence && (
                      <span className="claims__conf">
                        <span className="label">Confidence</span> {c.confidence}
                      </span>
                    )}
                    {c.evidenceIds.length > 0 && (
                      <span className="claims__ids">
                        {c.evidenceIds.map((id) => (
                          <span
                            key={id}
                            className={`data claims__id${
                              unresolved.has(id) ? " claims__id--unresolved" : ""
                            }`}
                          >
                            {id}
                          </span>
                        ))}
                      </span>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ---- measurement maturity ----------------------------------- */}
        <section id="measurement" className="rsection scroll-mt-28">
          <p className="rsection__eyebrow label">Measurement maturity</p>
          <h2 className="rsection__head">
            Where the evidence stops.
          </h2>
          <StepLadder
            steps={L.measurement}
            caption="The furthest step any record reaches, across all 55 experience units. Counts are the research's own; where it states none, the step says so rather than carrying a number worked out here. A later step is never inferred from an earlier one."
          />
        </section>

        {/* ---- white spaces ------------------------------------------- */}
        <section id="white-spaces" className="rsection scroll-mt-28">
          <p className="rsection__eyebrow label">Dataset white spaces</p>
          <h2 className="rsection__head">
            Combinations this dataset does not contain.
          </h2>
          <WhiteSpaces
            spaces={L.whiteSpaces}
            caveat={L.whiteSpaceCaveat}
            unresolvedIds={unresolved}
          />
        </section>

        {/* ---- coverage limits ---------------------------------------- */}
        {L.coverageLimits.length > 0 && (
          <section className="rsection">
            <p className="rsection__eyebrow label">Coverage limits</p>
            <ul className="factlist factlist--quiet">
              {L.coverageLimits.map((c) => (
                <li key={c.slice(0, 40)}>{c}</li>
              ))}
            </ul>
          </section>
        )}

        {/* ---- doors --------------------------------------------------- */}
        <section className="handoff">
          <p className="label handoff__head">Read on</p>
          <p className="handoff__link">
            <a href="/research/gaps">
              Gap Synthesis &mdash; the four thesis-level gaps &rarr;
            </a>
          </p>
          <p className="handoff__link">
            <a href="/research/proof-in-experience">
              Proof-in-Experience &mdash; the working construct &rarr;
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
