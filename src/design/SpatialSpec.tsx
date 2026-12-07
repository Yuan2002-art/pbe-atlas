import { languageBasis, languageFor, type BrandLanguage } from "@/design/brand-language";
import {
  BANDS,
  LIGHT,
  SPEC_BASIS,
  lightingFor,
  materialsIn,
  scheduleFor,
  type Hatch,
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
  /* The brand's language, if this case has one. Everything below is
     derived with it, so the palette, the schedule and the swatches cannot
     describe a material the argument above them did not make. */
  const lang = languageFor(scene.caseId);
  const materials = materialsIn(scene, lang);
  const schedule = scheduleFor(scene, lang);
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

      {lang && <Language lang={lang} />}

      {/* ---- The palette -------------------------------------------------
          Listed after the language, because what the room is made of is
          now partly an argument about this brand and partly the
          practice's standing palette, and the reader needs to know which
          is which before reading six materials. */}
      <h3 className="spec__h">The palette</h3>
      <ul className="spec__mats">
        {materials.map((m) => (
          <li
            key={m.id}
            className={
              lang?.additions.some((a) => a.id === m.id)
                ? "spec__mat spec__mat--brand"
                : "spec__mat"
            }
          >
            <Swatch material={m} />
            <div className="spec__mat-body">
              <p className="spec__mat-name">
                {m.name}
                {lang?.additions.some((a) => a.id === m.id) && (
                  <span className="spec__mat-tag">{lang.brand}</span>
                )}
              </p>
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

      {/* NOTHING IN THIS TABLE IS EXPLAINED PER ROW. The band sentences
          are printed once above it, and there is no Finish column at
          all — both for the same reason, and the reason is worth
          keeping.

          Printed per row, one band's sentence ("handled standing,
          without stooping") appeared six times on a single case. The
          Finish column was what replaced it, and the moment a brand
          language made most of a room one material it repeated the same
          way: three consecutive rows of "oiled, unsealed, and expected
          to mark". A finish belongs to a material rather than to a
          piece, and the palette directly above gives it once. The
          Material column repeating is not the same problem — it IS the
          finding, that the room is made of one thing. */}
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
      {/* The footprints are proportions, not measurements, and the column
          would read as a survey without this. The same sentence the plan
          and the axonometric carry inside their own viewBoxes. */}
      <p className="spec__note">
        Footprints are conceptual proportions in the drawings&rsquo; own units,
        not dimensions. Nothing on this page has been measured on a site.
      </p>

      {/* ---- Light --------------------------------------------------------
          These three say WHAT is lit; the brand language above says what
          the light is LIKE. Two statements about lighting on one page
          read as a contradiction unless the page says which is which,
          so the sub-line does. */}
      <h3 className="spec__h">Three lighting conditions</h3>
      {lang && (
        <p className="spec__sub">
          Which elements are lit, and how much is being done to the venue&rsquo;s
          own scheme. The character of that light &mdash; its temperature and
          where it comes from &mdash; is set by {lang.brand}&rsquo;s material
          language above.
        </p>
      )}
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

/* ---- The brand's material language ------------------------------------------
   The practice's palette makes eleven proposals one body of work. Run
   across four brands on its own it also made four rooms out of the same
   six things, which is the opposite of what a brand argues about itself.

   So this block goes FIRST, above the palette, and it is an argument
   before it is a specification: the headline, then why it follows from
   the case's own approved principle (quoted), then the one material it
   adds, what it changes, and how the room is lit, furnished and felt.

   WHAT IT ADDS AND CHANGES IS COUNTED AND PRINTED. A reader who can see
   that this language adds one material and remakes two kinds of element
   can tell at a glance that the rest of the specification below is the
   practice's and unchanged — which is the only thing that keeps this
   from reading as eleven unconnected mood boards. The counts come from
   the language rather than from a sentence somebody typed, so a brand
   that earns a third override is reported as having one. */

function Language({ lang }: { lang: BrandLanguage }) {
  return (
    <div className="lang">
      <p className="lang__who">{lang.brand} — material language</p>
      <p className="lang__headline">{lang.headline}</p>
      <p className="lang__argument">{lang.argument}</p>

      <div className="lang__grid">
        <div className="lang__cell">
          <p className="lang__k">
            {lang.additions.length === 1 ? "Adds one material" : `Adds ${lang.additions.length} materials`}
          </p>
          {lang.additions.map((a) => (
            <div key={a.id}>
              <p className="lang__v">{a.name}</p>
              <p className="lang__why">{a.why}</p>
            </div>
          ))}
        </div>
        <div className="lang__cell">
          <p className="lang__k">
            {lang.overrides.length === 1
              ? "Changes one kind of element"
              : `Changes ${lang.overrides.length} kinds of element`}
          </p>
          <ul className="lang__ovr">
            {lang.overrides.map((o) => (
              <li key={o.form}>
                <span className="lang__form">{o.form}</span>
                <span className="lang__why">{o.why}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lang__cell">
          <p className="lang__k">Light</p>
          <p className="lang__v">{lang.light.temperature}</p>
          <p className="lang__v lang__v--plain">{lang.light.character}</p>
          <p className="lang__why">{lang.light.why}</p>
        </div>
        <div className="lang__cell">
          <p className="lang__k">Furniture</p>
          <p className="lang__v">{lang.furniture.posture}</p>
          <p className="lang__why">{lang.furniture.why}</p>
        </div>
      </div>

      {/* Atmosphere is the one line here that is not a specification, and
          it is kept to one line for exactly that reason. */}
      <p className="lang__atmos">
        <span>Atmosphere</span> {lang.atmosphere}
      </p>
      <p className="lang__basis">{languageBasis(lang)}</p>
    </div>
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
