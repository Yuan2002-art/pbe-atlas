import { AdjacencyMatrix } from "@/design/AdjacencyMatrix";
import { Axon, AxonKey } from "@/design/Axon";
import { JourneyDiagram } from "@/design/JourneyDiagram";
import { Footprints, Organisation, OrganisationKey } from "@/design/Organisation";
import { SectionDiagram } from "@/design/Section";
import { TranslationRow } from "@/design/TranslationRow";
import type { SpatialOption } from "@/design/concepts/types";

/* ===========================================================================
   One architectural option, in full.

   The order is the order an architect would present in, and it is the
   same for every option so the three can be read against each other:
   what it is → what it looks like → the moves → how it is organised →
   what it does in section → how it houses the approved journey → what has
   to be next to what → which design methods → material → size → what it
   is good at and what it costs.

   Every one of those is drawn from the option's own data. This file
   decides nothing.
   =========================================================================== */

export function OptionBoard({ option }: { option: SpatialOption }) {
  return (
    <article className="ob">
      {/* ---- What it is ------------------------------------------------- */}
      <header className="ob__head">
        <span className="ob__letter" aria-hidden>
          {option.letter}
        </span>
        <div>
          <h3 className="ob__name">{option.name}</h3>
          <p className="ob__driver">{option.driver}</p>
        </div>
      </header>

      <p className="ob__concept">{option.concept}</p>

      {/* ---- The drawing ------------------------------------------------ */}
      <figure className="ob__fig ob__fig--axon">
        <Axon view={option.axonView}>{option.axon}</Axon>
        <figcaption className="ob__cap">{option.axonReading}</figcaption>
      </figure>
      <AxonKey />

      {/* ---- The moves --------------------------------------------------- */}
      <section className="ob__sec">
        <p className="ob__label">The architectural moves</p>
        <ol className="ob__moves">
          {option.moves.map((m, i) => (
            <li key={m.label}>
              <span className="ob__move-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="ob__move-label">{m.label}</span>
              <span className="ob__move-body">{m.body}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* ---- Organisation and section, side by side on a wide screen ---- */}
      <section className="ob__sec">
        <p className="ob__label">Spatial organisation and section</p>
        <div className="ob__pair">
          <div>
            <Organisation spec={option.organisation} />
            <OrganisationKey />
          </div>
          <SectionDiagram spec={option.section} />
        </div>
      </section>

      {/* ---- The approved journey, housed ------------------------------- */}
      <section className="ob__sec ob__sec--major">
        <p className="ob__label">The approved journey, housed in this option</p>
        <p className="ob__note">
          The six steps, their names and their order are the approved S02-3 journey and are
          identical in all three options. What changes is where each one happens.
        </p>
        <JourneyDiagram nodes={option.journey} />
        <dl className="ob__housing">
          {option.housing.map((h) => {
            const node = option.journey.find((n) => n.n === h.n);
            return (
              <div key={h.n}>
                <dt>
                  <span className="ob__housing-n">{h.n}</span>
                  {node?.name ?? ""}
                </dt>
                <dd>{h.where}</dd>
              </div>
            );
          })}
        </dl>
      </section>

      {/* ---- Adjacency ---------------------------------------------------- */}
      <section className="ob__sec">
        <p className="ob__label">Programme and adjacency</p>
        <AdjacencyMatrix nodes={option.journey} adjacency={option.adjacency} />
      </section>

      {/* ---- Methods ------------------------------------------------------ */}
      <section className="ob__sec">
        <p className="ob__label">Experience Translation methods</p>
        <TranslationRow selection={option.methods} />
      </section>

      {/* ---- Material and atmosphere -------------------------------------- */}
      <section className="ob__sec">
        <p className="ob__label">Material and atmospheric direction</p>
        <dl className="ob__material">
          {option.material.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.body}</dd>
            </div>
          ))}
        </dl>
        <p className="ob__atmos">{option.atmosphere}</p>
      </section>

      {/* ---- Footprints ---------------------------------------------------- */}
      <section className="ob__sec">
        <p className="ob__label">Compact and expanded</p>
        <p className="ob__note">
          The same programme at two sizes. No footprint is proposed: what is shown is which
          relationships survive when there is less room, and what is added when there is more.
        </p>
        <Footprints options={option.footprints} />
      </section>

      {/* ---- The verdict ---------------------------------------------------- */}
      <section className="ob__sec">
        <div className="ob__judge">
          <div className="ob__judge-col">
            <p className="ob__label">Strengths</p>
            <ul className="ob__list ob__list--up">
              {option.strengths.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div className="ob__judge-col">
            <p className="ob__label">Limitations</p>
            <ul className="ob__list ob__list--down">
              {option.limits.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </article>
  );
}
