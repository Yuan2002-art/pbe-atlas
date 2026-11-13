import { originLabel, type ProvenanceVM } from "@/research/view/transform";

/* ===========================================================================
   Eleven figures are not eleven readings.

   The mistake this exists to prevent is counting corroboration by counting
   citations. A page with eleven sourced figures looks eleven times checked;
   these eleven rest on nine documents, and those nine come from six
   publishers — two of the figures are one organisation's market estimates
   quoted inside another organisation's filing.

   So the graphic is a narrowing, drawn to scale: three bars whose widths are
   the three counts. The shrinking is the whole message, and it is a shape a
   reader gets before reading a word of it.

   Underneath, each publisher as a row: how many documents, how many figures,
   what methods its figures were collected by, and whether it produced those
   figures or carried them. A publisher that carried is marked, because the
   distinction is invisible in a citation list.

   Deliberately NOT drawn: an edge joining two publishers that may share a
   survey instrument. The snapshot records an instrument on some records and
   not others, and drawing a shared-lineage line from an absence would be the
   exact error this graphic is meant to prevent, committed by the graphic
   itself. Where the instrument is not recorded, the page says so in words.
   =========================================================================== */

export function ProvenanceLadder({ provenance }: { provenance: ProvenanceVM }) {
  const { figures, documents, publishers, carried } = provenance;
  if (figures === 0) return null;

  const steps = [
    { label: "figures", n: figures, note: "one measured quantity each" },
    { label: "documents", n: documents, note: "some carry more than one figure" },
    { label: "publishers", n: publishers.length, note: "some published more than once" },
  ];
  const widest = steps[0].n || 1;

  return (
    <figure className="lineage">
      <ol className="lineage__steps">
        {steps.map((s) => (
          <li key={s.label} className="lineage__step">
            <span className="lineage__n">{s.n}</span>
            <span className="label lineage__step-label">{s.label}</span>
            <span
              className="lineage__bar"
              style={{ width: `${(s.n / widest) * 100}%` }}
              aria-hidden="true"
            />
            <span className="lineage__note">{s.note}</span>
          </li>
        ))}
      </ol>

      <table className="lineage__table">
        <caption className="sr-only">
          Each publisher behind the market figures, with how many documents and
          figures rest on it.
        </caption>
        <thead>
          <tr>
            <th scope="col">Publisher</th>
            <th scope="col">Documents</th>
            <th scope="col">Figures</th>
            <th scope="col">Collected by</th>
            <th scope="col">Origin named in the records</th>
          </tr>
        </thead>
        <tbody>
          {publishers.map((p) => (
            <tr key={p.key}>
              <th scope="row">{p.label}</th>
              <td className="data">{p.documents}</td>
              <td className="data">{p.figures}</td>
              <td>{p.methods.join(", ")}</td>
              <td>
                {p.claimOrigins.length > 0 ? (
                  <span className="lineage__carried">
                    {p.claimOrigins.map(originLabel).join(", ")}
                    {p.carriedFigures < p.figures
                      ? ` (${p.carriedFigures} of ${p.figures})`
                      : ""}
                  </span>
                ) : (
                  /* Silence, reported as silence. The records cited to this
                     publisher name no other originator; that is not the same
                     as the publisher being confirmed as the source. */
                  <span className="lineage__unrecorded">not recorded</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {(carried > 0 || provenance.sharedOrigins.length > 0) && (
        <figcaption className="lineage__caption">
          {carried > 0 && (
            <>
              {carried} of the {figures} figures name an originator other than
              the publisher that printed them.{" "}
            </>
          )}
          {provenance.sharedOrigins.map((s) => (
            <span key={s.origin} className="lineage__shared">
              {s.figures} come from {originLabel(s.origin)}, printed under{" "}
              {s.publishers.length} different publisher names (
              {s.publishers.join("; ")}) — which is {s.publishers.length}{" "}
              citations and one body of data.
            </span>
          ))}
        </figcaption>
      )}
    </figure>
  );
}
