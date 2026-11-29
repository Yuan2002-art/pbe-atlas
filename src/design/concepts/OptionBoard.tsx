import { AdjacencyMatrix } from "@/design/AdjacencyMatrix";
import { Axon, AxonKey } from "@/design/Axon";
import { JourneyDiagram } from "@/design/JourneyDiagram";
import { Footprints, Organisation, OrganisationKey } from "@/design/Organisation";
import { SectionDiagram } from "@/design/Section";
import { TranslationRow } from "@/design/TranslationRow";
import type { SpatialOption } from "@/design/concepts/types";

/* ===========================================================================
   One spatial option, in full.

   The order is the order a designer would present in, and it is the same
   for every option so the three can be read against each other:

     what it is  →  how it goes together  →  what you see standing in it  →
     the moves  →  the kit it is made of  →  what you touch and how you
     reach it  →  how it is organised  →  how it houses the approved
     journey  →  what must be next to what  →  which design methods  →
     material and light  →  size  →  what it is good at and what it costs.

   Every one of those is drawn from the option's own data. This file
   decides nothing.

   THE EARLIER STUDY IS LAST AND CLOSED. Each option was reduced from a
   building-scale study, and the owner asked for those to be kept. They sit
   in a disclosure at the foot, labelled as history, so a reader meets the
   proposal before they meet what it used to be.
   =========================================================================== */

export function OptionBoard({ option }: { option: SpatialOption }) {
  const kitTotal = option.kit.reduce(
    (acc, k) => [acc[0] + k.count[0], acc[1] + k.count[1]] as [number, number],
    [0, 0] as [number, number],
  );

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

      {/* ---- The two drawings ------------------------------------------- */}
      <div className="ob__views">
        <figure className="ob__fig ob__fig--axon">
          <Axon view={option.axonView}>{option.axon}</Axon>
          <figcaption className="ob__cap">
            <span>How it goes together</span>
            {option.axonReading}
          </figcaption>
        </figure>

        <figure className="ob__fig ob__fig--axon">
          {option.eye}
          <figcaption className="ob__cap">
            <span>What a visitor sees</span>
            {option.eyeReading}
          </figcaption>
        </figure>
      </div>
      <AxonKey
        items={[
          { tone: "base", label: "Structural element of the installation" },
          { tone: "module", label: "Movable display module" },
          { tone: "added", label: "The element the concept turns on" },
          { tone: "ghost", label: "The existing venue — not designed here" },
        ]}
      />

      {/* ---- The moves --------------------------------------------------- */}
      <section className="ob__sec">
        <p className="ob__label">The design moves</p>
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

      {/* ---- The kit ------------------------------------------------------ */}
      <section className="ob__sec ob__sec--major">
        <p className="ob__label">The kit it is made of</p>
        <p className="ob__note">
          Every part is repeated. Counts are illustrative design quantities for a compact
          and an expanded arrangement — {kitTotal[0]} parts and {kitTotal[1]} — not an
          order, a budget or a forecast of anything.
        </p>
        <ul className="kit">
          {option.kit.map((k) => (
            <li key={k.name} className="kit__item">
              <p className="kit__name">{k.name}</p>
              <p className="kit__count">
                <span>{k.count[0]}</span>
                <em>compact</em>
                <span>{k.count[1]}</span>
                <em>expanded</em>
              </p>
              <p className="kit__what">{k.what}</p>
              <p className="kit__role">{k.role}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---- Touch and reach ---------------------------------------------- */}
      <section className="ob__sec">
        <p className="ob__label">What a visitor touches, and how they reach it</p>
        <ul className="sf">
          {option.surfaces.map((s) => (
            <li key={s.name} className="sf__item">
              <span className={`sf__h sf__h--${s.height}`}>
                {s.height === "both" ? "seated + standing" : s.height}
              </span>
              <span className="sf__name">{s.name}</span>
              <span className="sf__what">{s.what}</span>
            </li>
          ))}
        </ul>
        <ul className="ob__list ob__list--access">
          {option.access.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>

      {/* ---- Organisation and section ------------------------------------ */}
      <section className="ob__sec">
        <p className="ob__label">Arrangement and section</p>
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

      {/* ---- Material and light -------------------------------------------- */}
      <section className="ob__sec">
        <p className="ob__label">Material and light</p>
        <dl className="ob__material">
          {option.material.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.body}</dd>
            </div>
          ))}
        </dl>
        <div className="ob__light">
          <p className="ob__light-label">Lighting</p>
          <p>{option.lighting}</p>
        </div>
        <p className="ob__atmos">{option.atmosphere}</p>
      </section>

      {/* ---- Footprints ---------------------------------------------------- */}
      <section className="ob__sec">
        <p className="ob__label">Compact and expanded</p>
        <p className="ob__note">
          The same programme at two sizes, made from the same parts. No footprint is
          proposed: what is shown is which relationships survive when there is less room.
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

      {/* ---- Where it came from ---------------------------------------------- */}
      {option.earlier && (
        <details className="ob__earlier">
          <summary>
            Earlier building-scale study — {option.earlier.name}
            <span aria-hidden>+</span>
          </summary>
          <div className="ob__earlier-body">
            <p className="ob__note">{option.earlier.note}</p>
            <figure className="ob__fig ob__fig--axon">
              <Axon view={option.earlier.view} label="Earlier exploration / building scale / superseded">
                {option.earlier.node}
              </Axon>
            </figure>
          </div>
        </details>
      )}
    </article>
  );
}
