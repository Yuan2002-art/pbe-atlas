import { languageFor, type BrandLanguage } from "@/design/brand-language";
import {
  LIGHT,
  lightingFor,
  materialsIn,
  scheduleFor,
  type Hatch,
  type Material,
} from "@/design/materials";
import type { Scene } from "@/design/scene";

/* ===========================================================================
   Materials, furniture and light — the specification under the drawing.

   A SPECIFICATION, NOT AN ESSAY

   The three views say where things are and what it is like to stand
   there. None of them says what anything is made of, what the furniture
   is, or what is lit. Those are the next questions in every design
   review, and this section answers them in the shortest form that is
   still useful: a material language in one line, a palette, a furniture
   schedule, lighting, atmosphere.

   WHAT WAS HERE UNTIL DECEMBER 2026, AND WHY IT IS NOT

   Every row used to carry its own justification — why this material, why
   this override, why this light, what the section does not claim, what
   each height band means, how many materials the brand language adds.
   The owner struck all of it on the editorial review: a specification
   that argues with itself on every line is a research note, not a
   specification. The reasoning is unchanged in `materials.ts` and
   `brand-language.ts`, where it belongs; it is no longer printed.

   THE SWATCHES ARE DRAWN, NOT PHOTOGRAPHED. A photograph of birch ply is
   a promise about a sample nobody has held, and this project has already
   learned once what a convincing photograph does to a claim. A hatch says
   "mill-finished metal" without claiming to be a particular piece of it.

   NOTHING HERE HAS BEEN MEASURED. Lighting levels are proposed targets
   and are printed as such; footprints are proportions in the drawings'
   own units.
   =========================================================================== */

export function SpatialSpec({ scene }: { scene: Scene }) {
  const lang = languageFor(scene.caseId);
  const materials = materialsIn(scene, lang);
  const schedule = scheduleFor(scene, lang);
  const lighting = lightingFor(scene);
  const added = (m: Material) => Boolean(lang?.additions.some((a) => a.id === m.id));

  return (
    <section className="s12__sec s12__sec--major spec">
      <p className="s12__label">Materials, furniture and light</p>

      {lang && (
        <p className="spec__lang">
          <span className="spec__lang-k">Material language</span>
          {lang.headline}
        </p>
      )}

      <h3 className="spec__h">Material palette</h3>
      <ul className="spec__mats">
        {materials.map((m) => (
          <li key={m.id} className={added(m) ? "spec__mat spec__mat--brand" : "spec__mat"}>
            <Swatch material={m} />
            <div className="spec__mat-body">
              <p className="spec__mat-name">
                {m.name}
                {added(m) && lang && <span className="spec__mat-tag">{lang.brand}</span>}
              </p>
              <p className="spec__mat-finish">{m.finish}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* ---- Furniture ---------------------------------------------------
          Numbered from the same list, by the same function, as the key
          under the drawings. Two numberings of one set of elements is one
          numbering nobody can follow. No Finish column: a finish belongs
          to a material, and the palette directly above gives it once. */}
      <h3 className="spec__h">Furniture</h3>
      {lang && <p className="spec__one">{lang.furniture.posture}</p>}
      <div className="spec__scroll">
        <table className="spec__table">
          <thead>
            <tr>
              <th>#</th>
              <th>Piece</th>
              <th>Height</th>
              <th>Material</th>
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
                <td className="spec__num">{p.footprint}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="spec__h">Lighting</h3>
      {lang && (
        <p className="spec__one">
          {lang.light.temperature} · {lang.light.character}
        </p>
      )}
      <ul className="spec__light">
        {lighting.map(({ condition, elements }) => (
          <li key={condition.id}>
            <p className="spec__light-label">{condition.label}</p>
            <p className="spec__light-what">{condition.what}</p>
            <p className="spec__light-target">{condition.target}</p>
            <p className="spec__light-on">
              <span>Applies to</span> {elements.join(" · ")}
            </p>
          </li>
        ))}
      </ul>
      {/* Rule 10's corollary: the count comes from the data, not from a
          sentence somebody typed. */}
      {lighting.length < LIGHT.length && (
        <p className="spec__one spec__one--quiet">
          {LIGHT.length - lighting.length === 1
            ? "One of the three conditions is not used here."
            : `${LIGHT.length - lighting.length} of the three conditions are not used here.`}
        </p>
      )}

      {lang && (
        <p className="spec__atmos">
          <span>Atmosphere</span> {lang.atmosphere}
        </p>
      )}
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

function Hatch({ id, kind }: { id: string; kind: Hatch }) {
  if (kind === "strap") {
    /* Ply with two webbing straps across it. The strap is the mark
       because the strap is the argument: this piece leaves on Monday. */
    return (
      <pattern id={id} width="64" height="64" patternUnits="userSpaceOnUse">
        <rect width="64" height="64" className="sw__bg sw__bg--warm" />
        <path className="sw__ink sw__ink--fine" d="M0 8 H64 M0 20 H64 M0 44 H64 M0 56 H64" />
        <rect className="sw__band" x="14" y="0" width="7" height="64" />
        <rect className="sw__band" x="43" y="0" width="7" height="64" />
      </pattern>
    );
  }
  if (kind === "perf") {
    /* Perforated sheet: the holes are the material. Drawn as voids in a
       field rather than as dots on it, which is the opposite mark from
       `grit` and has to stay that way. */
    return (
      <pattern id={id} width="12" height="12" patternUnits="userSpaceOnUse">
        <rect width="12" height="12" className="sw__bg sw__bg--cool" />
        <circle className="sw__void" cx="3" cy="3" r="2.1" />
        <circle className="sw__void" cx="9" cy="9" r="2.1" />
      </pattern>
    );
  }
  if (kind === "cut") {
    /* A cut face: section hatch, and a brighter core behind it, because
       the section in this proposal is lit from inside. */
    return (
      <pattern id={id} width="64" height="64" patternUnits="userSpaceOnUse">
        <rect width="64" height="64" className="sw__bg sw__bg--lit" />
        <path
          className="sw__ink sw__ink--fine"
          d="M-16 16 L16 -16 M-16 48 L48 -16 M-16 80 L80 -16 M16 80 L80 16 M48 80 L80 48"
        />
        <path className="sw__ink" d="M0 26 H64 M0 40 H64" />
      </pattern>
    );
  }
  if (kind === "worn") {
    /* A work-top that has been used: grain, and marks across it that do
       not line up with anything. Nothing here is regular, because the
       point of the material is that the wear is not designed. */
    return (
      <pattern id={id} width="64" height="64" patternUnits="userSpaceOnUse">
        <rect width="64" height="64" className="sw__bg sw__bg--warm" />
        <path className="sw__ink sw__ink--fine" d="M0 14 H64 M0 33 H64 M0 52 H64" />
        <path className="sw__scar" d="M9 44 L31 21 M38 54 L57 39 M22 9 L30 13" />
      </pattern>
    );
  }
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
