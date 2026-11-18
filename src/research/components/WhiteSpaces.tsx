import type { WhiteSpaceVM } from "@/research/reading/types";

/* ===========================================================================
   Dataset white spaces — simplified, and still not an opportunity list.

   The whole risk this component manages is one word. Called "market gaps" or
   "opportunities", these rows become a brief; called dataset white spaces,
   they stay what the research says they are: combinations rare or absent in a
   dataset assembled case by case, which is not a sample of a market.

   The editorial pass made it quieter rather than louder. The eight rows were
   a two-column grid of boxes with record ids trailing each one, which read as
   a backlog. They are now a plain list: the combination, and how many the
   dataset holds. The nearest records moved into one shared drawer, because a
   reader scanning this list is not checking citations and a reader checking
   citations will open the drawer.

   What did not move: the caveat stays above the list, in the research's own
   words, where it is read before the rows rather than after them.

   Nothing here is styled as a recommendation — no arrows, no "potential", no
   ranking by emptiness, and a zero row is drawn in the Atlas's absence style
   rather than highlighted as the most promising.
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
  const withRecords = spaces.filter((w) => w.nearestRecords.length > 0);

  return (
    <figure className="wspace">
      <p className="wspace__caveat">
        {caveat || "Absence in this dataset does not establish absence in the market."}
      </p>

      <ul className="wspace__list">
        {spaces.map((w) => {
          const n = w.units.trim();
          const empty = /^0\b/.test(n);
          return (
            <li
              key={w.id}
              className={`wspace__item${empty ? " wspace__item--empty" : ""}`}
            >
              <span className="wspace__what">{w.description}</span>
              <span className="wspace__units">
                {empty ? (
                  <span className="wspace__none">none in the dataset</span>
                ) : (
                  <>
                    <span className="data">{n.replace(/^(\d+).*/, "$1")}</span>
                    <span className="wspace__units-unit">
                      {n.startsWith("1 ") ? " experience" : " experiences"}
                    </span>
                  </>
                )}
              </span>
            </li>
          );
        })}
      </ul>

      <p className="wspace__caption">
        Not opportunities and not market gaps. Promoting one would need a
        defined market scope and sample, an active search for counter-examples,
        separate counts for brand, retailer and third-party sources, and a
        fixed point in time. None of that has been done here.
      </p>

      {withRecords.length > 0 && (
        <details className="wspace__records">
          <summary className="wspace__records-summary">
            <span className="label">Nearest records to each</span>
          </summary>
          <ul className="wspace__records-list">
            {withRecords.map((w) => (
              <li key={w.id}>
                <span className="data wspace__id">{w.id}</span>
                <span className="wspace__records-what">{w.description}</span>
                <span className="wspace__records-ids">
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
              </li>
            ))}
          </ul>
        </details>
      )}
    </figure>
  );
}
