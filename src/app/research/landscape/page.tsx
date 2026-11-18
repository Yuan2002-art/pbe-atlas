import type { Metadata } from "next";

import { PageHeader } from "@/components/ui/Primitives";
import { knownEvidenceIds } from "@/research/core/snapshot";
import { allCitedIds, getHandoff, resolveIds } from "@/research/reading/handoff";
import {
  BRAND_GROUP_NOTE,
  EXPERIENCE_GLOSS,
  HERO_READINGS,
} from "@/research/reading/public-copy";
import { redactIds } from "@/research/view/public-visibility";
import { ReadingAbsent } from "@/research/components/ReadingBanner";
import { ProvenanceDrawer, ReadingMark } from "@/research/components/ProvenanceDrawer";
import { HeroReadings } from "@/research/components/HeroReadings";
import { ClusterTable } from "@/research/components/ClusterTable";
import { BrandMatrix } from "@/research/components/BrandMatrix";
import { WhiteSpaces } from "@/research/components/WhiteSpaces";
import { StepLadder } from "@/research/components/StepLadder";

/* ===========================================================================
   INDUSTRY LANDSCAPE.

   THE ORDER, AND WHY IT CHANGED

   Insight, then reading, then evidence, then provenance. The page used to run
   the other way: a package version, a snapshot name and a red note about
   fifty unresolved record ids, then six lens definitions, then a summary of
   what the dataset holds, and only then anything a reader could act on. All
   of it true, and arranged as a supply chain rather than as an argument.

   Now the standfirst carries the finding, three readings carry what it means,
   and the apparatus — lens definitions, the counting noun, the brand-grouping
   rule, the package version, the traceability note — is either folded into
   the provenance drawer at the foot or placed next to the thing it explains.

   Nothing was deleted to achieve that. Every qualification the research makes
   is still on the page; it is below the claim it qualifies rather than above
   it.

   WHAT THE PAGE STILL REFUSES TO DO

   Everything from the first build. The configurations are dataset-derived and
   say so on every row; the lenses are working lenses and not a framework; the
   white spaces carry their caveat above them; the brand comparison has no
   scores; and where the local evidence snapshot cannot resolve a record the
   page says so rather than dropping the reference.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Industry Landscape",
  description:
    "Performance-brand experiences cluster around recurring participation, technical proof and cultural programming — but brands configure these layers very differently.",
};

export default function LandscapePage() {
  const handoff = getHandoff();
  const L = handoff.landscape;
  const problems = handoff.state.kind === "ok" ? handoff.state.problems : [];

  if (!handoff.manifest || !L) {
    return (
      <>
        <PageHeader
          eyebrow="Research"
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

  const ids = resolveIds(redactIds(allCitedIds(handoff)), knownEvidenceIds());
  const unresolved = new Set(ids.unresolved);
  const totalUnits = L.clusters.reduce((n, c) => n + c.units, 0);
  const brandCount = L.brands.length;

  /* The three opening readings are paired to the package's own claims by
     matching their opening words, so a short headline can never end up over a
     claim the research did not make. A claim with no pairing simply does not
     appear up here; it is still in the readings section below. */
  const hero = HERO_READINGS.map((h, i) => {
    const claim = L.claims.find((c) => h.matches.test(c.text));
    return claim ? { headline: h.headline, line: h.line, href: `#reading-${i + 1}` } : null;
  }).filter((h): h is NonNullable<typeof h> => h !== null);

  return (
    <>
      <PageHeader
        eyebrow="Research"
        title="Industry Landscape"
        lede="Performance-brand experiences cluster around recurring participation, technical proof and cultural programming — but brands configure these layers very differently."
        back={{ href: "/research", label: "Research" }}
      />

      <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-16 px-4 py-6 sm:px-6 sm:py-8">
        <ReadingMark />

        {/* ---- INSIGHT ------------------------------------------------ */}
        <HeroReadings readings={hero} />

        {/* ---- EVIDENCE: the configurations --------------------------- */}
        <section id="configurations" className="rsection scroll-mt-28">
          <p className="rsection__eyebrow label">The configurations</p>
          <h2 className="rsection__head">
            {L.clusters.length} shapes across {totalUnits} documented
            experiences.
          </h2>
          <p className="rsection__intro">
            {EXPERIENCE_GLOSS} Brands are counted by source family, so two
            publications from one parent company are not read as two
            independent sources.
          </p>
          <ClusterTable clusters={L.clusters} />
        </section>

        {/* ---- EVIDENCE: the brands ----------------------------------- */}
        <section id="brands" className="rsection scroll-mt-28">
          <p className="rsection__eyebrow label">The brands</p>
          <h2 className="rsection__head">
            {brandCount} brands, five lenses, no scores.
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

        {/* ---- STRATEGIC READING, in full ----------------------------- */}
        <section id="readings" className="rsection rsection--reading scroll-mt-28">
          <p className="rsection__eyebrow label">
            What it may mean
            <span className="rsection__tag">Interpretation</span>
          </p>
          <h2 className="rsection__head">The readings, in full.</h2>
          <p className="rsection__intro">
            The approved wording, each with the research&rsquo;s own confidence
            and the records it rests on. These are strategic readings, not
            market facts.
          </p>
          <ol className="claims">
            {L.claims.map((c, i) => (
              <li
                key={c.text.slice(0, 40)}
                id={`reading-${i + 1}`}
                className="claims__item scroll-mt-28"
              >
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
                        {redactIds(c.evidenceIds).map((id) => (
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

        {/* ---- EVIDENCE: measurement ---------------------------------- */}
        <section id="measurement" className="rsection scroll-mt-28">
          <p className="rsection__eyebrow label">Measurement</p>
          <h2 className="rsection__head">Evidence thins sharply after attendance.</h2>
          <StepLadder
            steps={L.measurement}
            takeaway="Of 55 documented experiences, ten report that anyone attended and none shows the experience being valued or linked to commercial outcome."
            caption="The furthest step any record reaches. Counts are the research's own; where it states none, the step says so rather than carrying a number worked out here. Steps are separate, not a funnel: nothing measures anyone moving from one to the next."
          />
        </section>

        {/* ---- EVIDENCE: white spaces --------------------------------- */}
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

        {/* ---- METHODOLOGY / PROVENANCE ------------------------------- */}
        <ProvenanceDrawer manifest={handoff.manifest} ids={ids} problems={problems}>
          <p className="label prov__head">How these findings were derived</p>
          <p>
            {EXPERIENCE_GLOSS} {BRAND_GROUP_NOTE}
          </p>
          <p className="prov__sub">
            Six working analytical lenses were used to read each experience.
            They are independent and combinable: the research does not assume
            they occur together and does not assume one causes another.{" "}
            <strong>They are not a finished framework.</strong>
          </p>
          <ul className="prov__lenses">
            {L.lenses.map((l) => (
              <li key={l.name}>
                <span className="prov__lens-name">{l.name}</span>
                {l.observationalOnly && (
                  <span className="label prov__lens-flag">observational only</span>
                )}
                <span className="prov__lens-desc">{l.description}</span>
              </li>
            ))}
          </ul>
          {L.summary.length > 0 && (
            <>
              <p className="prov__sub">What the dataset holds:</p>
              <ul className="prov__list">
                {L.summary.map((s) => (
                  <li key={s.slice(0, 40)}>{s}</li>
                ))}
              </ul>
            </>
          )}
          {L.coverageLimits.length > 0 && (
            <>
              <p className="prov__sub">Coverage limits:</p>
              <ul className="prov__list">
                {L.coverageLimits.map((c) => (
                  <li key={c.slice(0, 40)}>{c}</li>
                ))}
              </ul>
            </>
          )}
        </ProvenanceDrawer>

        {/* ---- doors --------------------------------------------------- */}
        <section className="handoff">
          <p className="label handoff__head">Read on</p>
          <p className="handoff__link">
            <a href="/research/gaps">
              Where the evidence runs out &mdash; four thesis-level gaps &rarr;
            </a>
          </p>
          <p className="handoff__link">
            <a href="/research/proof-in-experience">
              Proof-in-Experience &mdash; the construct behind the differentiation
              reading &rarr;
            </a>
          </p>
        </section>
      </div>
    </>
  );
}
