import type { WhiteSpaceVM } from "@/research/reading/types";

/* ===========================================================================
   Dataset white spaces — and the sentence that keeps them honest.

   The whole risk this component exists to manage is one word. Called "market
   gaps" or "opportunities", these rows become a brief; called dataset white
   spaces, they stay what the research says they are: combinations that are
   rare or absent *in a dataset assembled case by case*, which is not a sample
   of a market.

   So:
   - the heading is fixed, and it is the research's phrase;
   - the caveat is rendered from the package, at the top, not as a footnote;
   - nothing here is styled as a recommendation — no arrows, no "potential",
     no ranking by how empty it is;
   - a row with zero units is drawn dashed, the Atlas's standing mark for
     "not solid evidence", rather than highlighted as the most promising.

   The "nearest records" column is the thing that stops this being a list of
   nothing: each row names the records that come closest, so a reader can see
   what was found rather than only what was not.
   =========================================================================== */

export function WhiteSpaces({
  spaces,
  caveat,
  unresolvedIds = new Set<string>(),
}: {
  spaces: WhiteSpaceVM[];
  caveat: string;
  unresolvedIds?: Set<string>;
}) {
  if (spaces.length === 0) return null;

  return (
    <figure className="wspace">
      <p className="wspace__caveat">
        <span className="label wspace__caveat-label">Read this first</span>
        {caveat ||
          "Absence in this dataset does not establish absence in the market."}
      </p>

      <ul className="wspace__list">
        {spaces.map((w) => {
          const empty = /^0\b/.test(w.units.trim());
          return (
            <li
              key={w.id}
              className={`wspace__item${empty ? " wspace__item--empty" : ""}`}
            >
              <p className="wspace__top">
                <span className="data wspace__id">{w.id}</span>
                <span className="wspace__what">{w.description}</span>
              </p>
              <p className="wspace__meta">
                <span className="data wspace__units">
                  {w.units} {/^\d+$/.test(w.units.trim()) ? "units in dataset" : ""}
                </span>
                {w.nearestRecords.length > 0 && (
                  <span className="wspace__near">
                    <span className="label">nearest records</span>
                    {w.nearestRecords.map((id) => (
                      <span
                        key={id}
                        className={`data wspace__nid${
                          unresolvedIds.has(id) ? " wspace__nid--unresolved" : ""
                        }`}
                      >
                        {id}
                      </span>
                    ))}
                  </span>
                )}
              </p>
            </li>
          );
        })}
      </ul>

      <figcaption className="wspace__caption">
        These are combinations that are rare or absent in this dataset. They are
        not market opportunities and not market gaps: promoting one would need a
        predefined market scope and sample, an active search for
        counter-examples, separate counts for brand, retailer and third-party
        sources, and a fixed time point. None of that has been done here.
      </figcaption>
    </figure>
  );
}
