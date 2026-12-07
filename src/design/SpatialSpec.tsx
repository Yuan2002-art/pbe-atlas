import {
  BANDS,
  LIGHT,
  SPEC_BASIS,
  lightingFor,
  materialsIn,
  scheduleFor,
  type Material,
} from "@/design/materials";
import type { Scene } from "@/design/scene";

/* ===========================================================================
   Materiality, furniture and light — the specification under the drawing.

   WHAT A CLIENT GETS FROM THIS THAT THEY DO NOT GET FROM THE DRAWINGS

   The three views say where things are, how they go together and what it
   is like to stand there. None of them says what anything is made of, how
   high it is in the terms a body uses, or what is lit. Those are the next
   three questions in every design review, and answering them in a
   rendering would be answering them with a picture of a finish nobody has
   specified.

   So they are answered as a specification: a short palette, a schedule of
   every piece, and three lighting conditions. Every row is derived from
   the scene — see `materials.ts` — so this section cannot describe an
   arrangement the drawings above it do not have.

   THE SWATCHES ARE DRAWN, NOT PHOTOGRAPHED. A photograph of birch ply is
   a promise about a sample nobody has held, and this project has already
   learned once what a convincing photograph does to a claim. A hatch says
   "mill-finished metal" without claiming to be a particular piece of it.
   =========================================================================== */

export function SpatialSpec({ scene }: { scene: Scene }) {
  const materials = materialsIn(scene);
  const schedule = scheduleFor(scene);
  const lighting = lightingFor(scene);
  /* The height bands this proposal uses, in the order a body meets them,
     and only those. */
  const bands = BANDS.filter((b) => schedule.some((p) => p.band.id === b.id));

  return (
    <section className="s12__sec s12__sec--major spec">
      <p className="s12__label">Materials, furniture and light</p>
      <p className="spec__lede">
        What the proposal is made of, how high each piece stands in the terms
        a body uses, and what is lit. A specification rather than a rendering:
        it says what kind of thing each part is and why that follows from what
        the part does.
      </p>

      {/* ---- The palette ------------------------------------------------- */}
      <h3 className="spec__h">The palette</h3>
      <ul className="spec__mats">
        {materials.map((m) => (
          <li key={m.id} className="spec__mat">
            <Swatch material={m} />
            <div className="spec__mat-body">
              <p className="spec__mat-name">{m.name}</p>
              <p className="spec__mat-is">{m.is}</p>
              <p className="spec__mat-finish">{m.finish}</p>
              <p className="spec__mat-why">{m.why}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* ---- The schedule ------------------------------------------------
          Numbered from the same list, by the same function, as the key
          under the drawings. Two numberings of one set of elements is one
          numbering nobody can follow. */}
      <h3 className="spec__h">Every piece, and how high it stands</h3>

      {/* THE BANDS ARE EXPLAINED ONCE, ABOVE THE TABLE, NOT ONCE PER ROW.
          Printed per row, "handled standing, without stooping" appeared
          six times on one case — true every time and unreadable by the
          third. Only the bands this proposal actually uses are listed,
          computed from the schedule. */}
      <ul className="spec__bands">
        {bands.map((b) => (
          <li key={b.id}>
            <span className="spec__band-label">{b.label}</span>
            <span className="spec__band-use">{b.use}</span>
          </li>
        ))}
      </ul>

      <div className="spec__scroll">
        <table className="spec__table">
          <thead>
            <tr>
              <th>#</th>
              <th>Piece</th>
              <th>Height</th>
              <th>Material</th>
              <th>Finish</th>
              <th>Footprint</th>
            </tr>
          </thead>
          <tbody>
            {schedule.map((p) => (
              <tr key={p.n} className={p.el.accent ? "spec__row--on" : undefined}>
                <td className="spec__n">{String(p.n).padStart(2, "0")}</td>
                <td className="spec__piece">
                  <span>{p.el.name}</span>
                  <em>{p.form}</em>
                </td>
                <td>{p.band.label}</td>
                <td>{p.material.name}</td>
                <td className="spec__use">{p.material.finish}</td>
                <td className="spec__num">{p.footprint}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* The footprints are proportions, not measurements, and the column
          would read as a survey without this. The same sentence the plan
          and the axonometric carry inside their own viewBoxes. */}
      <p className="spec__note">
        Footprints are conceptual proportions in the drawings&rsquo; own units,
        not dimensions. Nothing on this page has been measured on a site.
      </p>

      {/* ---- Light -------------------------------------------------------- */}
      <h3 className="spec__h">Three lighting conditions</h3>
      <ol className="spec__light">
        {lighting.map(({ condition, elements }, i) => (
          <li key={condition.id}>
            <span className="spec__light-n">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <p className="spec__light-label">{condition.label}</p>
              <p className="spec__light-what">{condition.what}</p>
              <p className="spec__light-why">{condition.why}</p>
              <p className="spec__light-on">
                <span>Applies to</span> {elements.join(" · ")}
              </p>
            </div>
          </li>
        ))}
      </ol>
      {lighting.length < LIGHT.length && (
        <p className="spec__note">
          {LIGHT.length - lighting.length === 1
            ? "One condition is not used in this proposal, because nothing in it calls for that kind of light."
            : `${LIGHT.length - lighting.length} conditions are not used in this proposal, because nothing in it calls for that kind of light.`}
        </p>
      )}

      <p className="spec__basis">{SPEC_BASIS}</p>
    </section>
  );
}

/* ---- The swatch ------------------------------------------------------------
   One square, one hatch, drawn. The pattern ids are suffixed with the
   material id because two swatches on one page with the same pattern id
   is one pattern, and the second swatch would silently borrow the
   first. */

function Swatch({ material }: { material: Material }) {
  const id = `sw-${material.hatch}-${material.id}`;
  return (
    <svg
      className={`sw sw--${material.hatch}`}
      viewBox="0 0 64 64"
      role="img"
      aria-label={`${material.name}: ${material.finish}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <Hatch id={id} kind={material.hatch} />
      </defs>
      <rect
        className="sw__face"
        x="0.75"
        y="0.75"
        width="62.5"
        height="62.5"
        fill={material.hatch === "none" ? "none" : `url(#${id})`}
      />
    </svg>
  );
}

function Hatch({ id, kind }: { id: string; kind: Material["hatch"] }) {
  if (kind === "grain") {
    /* Plywood read end-on: laminations, unevenly spaced because they are. */
    return (
      <pattern id={id} width="64" height="11" patternUnits="userSpaceOnUse">
        <rect width="64" height="11" className="sw__bg sw__bg--warm" />
        <path className="sw__ink" d="M0 2.5 H64 M0 6 H64 M0 9.5 H64" />
      </pattern>
    );
  }
  if (kind === "mesh") {
    /* An open weave. The gaps are the point: it is the one surface in the
       palette you can see the proposal through. */
    return (
      <pattern id={id} width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" className="sw__bg" />
        <path className="sw__ink" d="M0 0 H8 M0 4 H8 M0 0 V8 M4 0 V8" />
      </pattern>
    );
  }
  if (kind === "mill") {
    /* Mill-finished aluminium: fine directional lines, one way only. */
    return (
      <pattern id={id} width="5" height="5" patternUnits="userSpaceOnUse">
        <rect width="5" height="5" className="sw__bg sw__bg--cool" />
        <path className="sw__ink sw__ink--fine" d="M0 0 V5 M2.5 0 V5" />
      </pattern>
    );
  }
  if (kind === "grit") {
    /* A fine-texture coating and a rubber mat are the same mark at two
       values — scattered, directionless, dense. */
    return (
      <pattern id={id} width="9" height="9" patternUnits="userSpaceOnUse">
        <rect width="9" height="9" className="sw__bg sw__bg--dark" />
        <circle className="sw__dot" cx="2" cy="2.5" r="0.9" />
        <circle className="sw__dot" cx="6.5" cy="5" r="0.75" />
        <circle className="sw__dot" cx="3.8" cy="7.4" r="0.6" />
      </pattern>
    );
  }
  if (kind === "cast") {
    /* Cast translucent: light goes through it, so the mark is a gradient
       of nothing rather than a texture. */
    return (
      <pattern id={id} width="64" height="64" patternUnits="userSpaceOnUse">
        <rect width="64" height="64" className="sw__bg sw__bg--clear" />
        <path className="sw__ink sw__ink--fine" d="M-10 54 L54 -10 M-10 74 L74 -10" />
      </pattern>
    );
  }
  /* "none" is the venue's own surface, and the swatch is the ghost mark
     the drawings already use for it. A reader has learned it once. */
  return (
    <pattern id={id} width="64" height="64" patternUnits="userSpaceOnUse">
      <rect width="64" height="64" fill="none" />
    </pattern>
  );
}
