import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { TranslationMark } from "@/design/TranslationMark";
import { METHODS, METHODS_HEADING } from "@/design/translation";
import {
  APPLICATIONS,
  ARC,
  AUDIT,
  COMPANY,
  FOUNDER,
  INTRODUCTION,
  PERSPECTIVE,
  PROCESS,
  TOOLS,
  WHAT_WE_DO,
} from "@/company/public-copy";
import {
  ATLAS_STRIP,
  HERO_PLATE,
  MASTHEAD,
  STUDIO_SHOT,
  modelPlate,
  pick,
  plates,
  type Plate,
} from "@/company/imagery";
import { ModelPlateArt } from "@/company/ModelPlateArt";
import { FILTER_GROUPS } from "@/lib/filters";
import { researchedCount } from "@/lib/queries";

/* ===========================================================================
   The Company Profile — TLR's front door.

   The consultancy is the site's primary identity; the map, which used to be
   this route, is now one feature of the Research Atlas at `/atlas`.

   LEGACY FILTERED MAP LINKS

   Filter state lives in the query string, so links like `/?brand=arcteryx`
   exist in notes, in the thesis and in whatever anyone has bookmarked. Those
   must keep working. An ordinary visit to `/` must NOT be bounced to the map.

   The rule is therefore the query string and nothing else: a request
   carrying a known map filter is a map link and is forwarded with its query
   intact; a request carrying none is a visitor and gets the company page.

   THE VISUAL ARGUMENT

   This page used to be a column of text with rules between the sections,
   which read as a research document rather than as a practice. Three things
   changed it, and none of them is decoration:

   1. The masthead is asymmetric and carries a photograph of a built space.
      A consultancy that designs physical experiences should show one before
      it describes one.
   2. The process section is inverted onto Carbon Black. The contrast is
      structural — it separates "what we do" from "how we do it" without a
      heading having to say so.
   3. The Atlas section shows the Atlas: six real cases with their real
      credits, not an illustration of a map.

   Every photograph is a researched Atlas record and carries its credit,
   read from the record rather than written here. See `company/imagery.ts`.
   =========================================================================== */

export const metadata: Metadata = {
  title: { absolute: "TLR — Technical Luxury Research" },
  description:
    "An independent research and strategy consultancy specializing in performance brands and physical experiences.",
};

type Params = Record<string, string | string[] | undefined>;

function mapQuery(params: Params): string | null {
  const q = new URLSearchParams();
  for (const group of [...FILTER_GROUPS, "q"] as const) {
    const value = params[group];
    const text = Array.isArray(value) ? value.join(",") : value;
    if (text) q.set(group, text);
  }
  const out = q.toString();
  return out ? out : null;
}

export default async function CompanyProfile({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const legacy = mapQuery(await searchParams);
  if (legacy) redirect(`/atlas?${legacy}`);

  /* The owner's own masthead image when it arrives; a researched Atlas
     plate, with its credit, until then. */
  const hero = MASTHEAD ?? pick(...HERO_PLATE);
  const strip = plates(ATLAS_STRIP);
  /* The Studio's preview is the Studio, not a photograph of a building. */
  const researched = researchedCount();

  return (
    <div className="tlr">
      {/* ---- Welcome hero -------------------------------------------------
          Full width, full bleed, left aligned. The split-screen masthead it
          replaces put one brand's store beside TLR's own name, which made
          that brand the first thing a visitor met on this page.

          Three things hold the text legible over a photograph and they are
          separate on purpose: the picture is desaturated, a gradient scrim
          darkens the left where the type sits, and the type itself carries
          no transparency. Lose any one of them and a bright frame in a
          replacement photograph takes the headline with it.

          The credit is on the hero, not in a colophon, and it links to
          the source. The present frame is a still from a third party's
          video and carries no reuse grant — see the note on MASTHEAD in
          `company/imagery.ts`. */}
      <header className="mast">
        {hero && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="mast__bg" src={hero.src} alt="" aria-hidden />
            <span className="mast__scrim" aria-hidden />
          </>
        )}

        <div className="mast__inner">
          <p className="mast__eyebrow">
            Independent research &amp; strategy consultancy
          </p>
          <h1 className="mast__title">Technical Luxury Research</h1>
          <span className="mast__rule" aria-hidden />

          {/* The approved opening, in full and in order. */}
          <p className="mast__lede">{INTRODUCTION.lede}</p>
          <p className="mast__helps">{INTRODUCTION.helps}</p>

          {/* THE DECISION TOOL LEADS. It was the Research Atlas, in solid
              Signal Green, with the tool beside it in outline. The Atlas is
              the research this practice stands on; the Decision Tool is the
              way into what it sells, and the owner's December 2026 ruling is
              that the masthead should say so. The Atlas keeps its place and
              loses the green. */}
          <nav className="mast__links" aria-label="Main">
            <Link href="/studio" className="mast__btn mast__btn--lead">
              Decision Tool
              <span className="mast__btn-go" aria-hidden>
                →
              </span>
            </Link>
            <Link href="/atlas" className="mast__btn mast__btn--quiet">
              Research Atlas
            </Link>
            <Link href="/scenarios" className="mast__btn mast__btn--quiet">
              Strategy &amp; Design
            </Link>
          </nav>

          {/* Stated, not implied. A company page that stays silent on this
              lets a reader assume a trading business with clients. */}
          <p className="mast__standing">{INTRODUCTION.standing}</p>
        </div>

        {hero && "licence" in hero && (
          <p className="mast__credit">
            <a href={hero.sourceUrl} target="_blank" rel="noreferrer noopener">
              {hero.credit} · {hero.licence}
            </a>
          </p>
        )}
      </header>

      {/* ---- The practice arc, unnumbered ---------------------------------
          Phase 2 §10. The eight approved sections keep their numbers and
          their wording; this is the line that runs through them, put where
          a visitor meets it before the detail rather than assembling it
          afterwards. The Decision Gap is stated as a gap — the thing the
          practice is for, not a problem it claims to have solved — and
          measurement is named as a capability under development, because
          every KPI in this system is planned and none has been run. */}
      <section className="tlr-band tlr-arc-band" id="practice">
        <div className="tlr-shell">
          <div className="tlr-band__head">
            <span className="tlr-section__n">{ARC.eyebrow}</span>
            <h2 className="tlr-arc__title">{ARC.title}</h2>
            <p className="tlr-band__lede">{ARC.lede}</p>
          </div>

          <ol className="tlr-arc">
            {ARC.stages.map((s) => (
              <li key={s.n} className="tlr-arc__stage">
                <span className="tlr-arc__n">{s.n}</span>
                <span className="tlr-arc__name">{s.name}</span>
                <span className="tlr-arc__role">{s.role}</span>
                <span className="tlr-arc__body">{s.body}</span>
                <span
                  className={`tlr-arc__state${
                    s.state === "built" ? " tlr-arc__state--on" : ""
                  }`}
                >
                  {s.state}
                </span>
                <Link href={s.href} className="tlr-arc__cta">
                  {s.cta} →
                </Link>
              </li>
            ))}
          </ol>

          <div className="tlr-gap">
            <div className="tlr-gap__main">
              <p className="tlr-gap__label">{ARC.gap.label}</p>
              <p className="tlr-gap__statement">{ARC.gap.statement}</p>
            </div>
            <div className="tlr-gap__side">
              <p className="tlr-gap__label">{ARC.evaluation.label}</p>
              <p className="tlr-gap__side-text">{ARC.evaluation.statement}</p>
              <Link href={ARC.evaluation.href} className="tlr-link">
                {ARC.evaluation.cta} →
              </Link>
            </div>
          </div>

          {/* The five methods, drawn, so "how a strategy becomes a space"
              is shown rather than asserted. */}
          <div className="tlr-arc__methods">
            <p className="tlr-arc__methods-label">{METHODS_HEADING}</p>
            <ul className="tlr-arc__marks">
              {METHODS.map((m) => (
                <li key={m.id}>
                  <TranslationMark method={m.id} size="mark" />
                  <span>{m.plain}</span>
                  <em>{m.question}</em>
                </li>
              ))}
            </ul>
            <p className="tlr-more">
              <Link href="/scenarios/methods" className="tlr-link">
                Experience Translation →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <div className="tlr-shell tlr-sections">
        {/* ---- 01 Introduction ------------------------------------------ */}
        {/* The approved opening's second sentence stays in the masthead,
            where the opening is. Printing it here as well would put it
            two sections above the near-identical line in What We Do, and
            a reader meets the same sentence twice. */}
        <Section number={INTRODUCTION.number} title={INTRODUCTION.title}>
          <p className="tlr-lead">{INTRODUCTION.lede}</p>
          <p className="tlr-body">{INTRODUCTION.body}</p>
        </Section>

        {/* ---- 02 Our Perspective --------------------------------------- */}
        <Section number={PERSPECTIVE.number} title={PERSPECTIVE.title}>
          {/* The opening line is set largest: it names the assumption the
              perspective argues against, and the proposition only reads as
              a position once that assumption is on the page. */}
          <p className="tlr-opening">{PERSPECTIVE.opening}</p>
          <p className="tlr-statement">
            <mark className="tlr-mark">{PERSPECTIVE.lens}</mark>{" "}
            {PERSPECTIVE.statement.replace(`${PERSPECTIVE.lens} is `, "is ")}
          </p>
          <p className="tlr-body">{PERSPECTIVE.application}</p>
          {/* The caveat is set as a note, not as body text, because its job
              is to stop the statement above being read as a finding. */}
          <p className="tlr-caveat">{PERSPECTIVE.caveat}</p>
          <p className="tlr-more">
            <Link href={PERSPECTIVE.readingHref} className="tlr-link">
              {PERSPECTIVE.readingLabel} →
            </Link>
          </p>
        </Section>

        {/* ---- 03 What We Do -------------------------------------------- */}
        <Section number={WHAT_WE_DO.number} title={WHAT_WE_DO.title}>
          <p className="tlr-lead">{WHAT_WE_DO.statement}</p>
          <ol className="tlr-expertise">
            {WHAT_WE_DO.expertise.map((item, i) => (
              <li key={item.name} className="tlr-expertise__item">
                <span className="tlr-expertise__n">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="tlr-expertise__name">{item.name}</span>
                <span className="tlr-expertise__note">{item.note}</span>
              </li>
            ))}
          </ol>
        </Section>
      </div>

      {/* ---- 04 Research Intelligence ------------------------------------
          Carbon Black, and the only inverted section on the page. The figures
          are the claim this section exists to make, so they are set at
          display scale and given the ground to themselves.

          NO PROPORTIONAL BARS. There were bars here, scaled against the
          largest figure, and they implied a comparison between counts that
          are not comparable: a source record, an evidence record, a metric
          record and a publisher key are four different units, and drawing
          them on one axis says they are one. The figures stand as figures.

          Signal Green is used three times and no more — the section number,
          the rule under the title, and the links. Across a black ground it
          is a pointer, and pointing at everything points at nothing. */}
      <section className="tlr-band tlr-band--dark" id="section-04">
        <div className="tlr-shell">
          <div className="tlr-dark__head">
            <span className="tlr-dark__n">{AUDIT.number}</span>
            {/* S-003's label is rendered as a title and its date rather
                than as one string under a heading that already says the
                first half of it. On screen it reads exactly as approved. */}
            <h2 className="tlr-dark__title">{AUDIT.title}</h2>
            <p className="tlr-dark__lede">{AUDIT.statement}</p>
          </div>

          <dl className="tlr-figs">
            {AUDIT.figures.map((f) => (
              <div key={f.unit} className="tlr-fig">
                <dt className="tlr-fig__value">{f.value}</dt>
                <dd className="tlr-fig__unit">{f.unit}</dd>
              </div>
            ))}
          </dl>

          {/* The provenance line is not decoration and is not optional:
              these are audited figures from a stated date, and without the
              label they would read as a live count of the installed data. */}
          <p className="tlr-dark__prov">{AUDIT.provenance} · Research Core</p>

          {/* Counted under different definitions, so set apart below a heavy
              rule rather than added to the four above. */}
          <div className="tlr-figs-sep">
            {AUDIT.separate.map((sep) => (
              <div key={sep.unit} className="tlr-fig-sep">
                <p className="tlr-fig-sep__value">{sep.value}</p>
                <p className="tlr-fig-sep__unit">{sep.unit}</p>
                <p className="tlr-fig-sep__src">
                  {sep.source} · counted under its own definition
                </p>
              </div>
            ))}
          </div>

          <p className="tlr-dark__links">
            {AUDIT.links.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label} →
              </Link>
            ))}
          </p>
        </div>
      </section>

      {/* ---- 05 Our Tools -------------------------------------------------
          The Atlas section shows the Atlas. Six researched cases, six real
          credits — an actual preview rather than an illustration of one. */}
      <section className="tlr-band" id="section-05">
        <div className="tlr-shell">
          <div className="tlr-band__head">
            <span className="tlr-section__n">{TOOLS.number}</span>
            <h2 className="tlr-band__title">{TOOLS.title}</h2>
            <p className="tlr-band__lede">{TOOLS.statement}</p>
          </div>

          <article className="tlr-tool-feature">
            <div className="tlr-tool-feature__text">
              <p className="tlr-tool__role">{TOOLS.items[0].role}</p>
              <h3 className="tlr-tool__name">{TOOLS.items[0].name}</h3>
              <p className="tlr-tool__body">{TOOLS.items[0].body}</p>
              <p className="tlr-tool__count">
                <strong>{researched}</strong> researched cases in the register today
              </p>
              <p className="tlr-tool__cta">
                <Link href={TOOLS.items[0].href} className="tlr-btn">
                  {TOOLS.items[0].cta}
                </Link>
              </p>
              <p className="tlr-tool__links">
                {TOOLS.items[0].secondary.map((s) => (
                  <Link key={s.href} href={s.href} className="tlr-link">
                    {s.label}
                  </Link>
                ))}
              </p>
            </div>

            {strip.length > 0 && (
              <div className="tlr-strip">
                {strip.map((p) => (
                  <figure key={p.src} className="tlr-strip__plate">
                    <Link href={`/cases/${p.caseSlug}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.src} alt={p.caption} loading="lazy" />
                    </Link>
                    <figcaption>
                      <span className="tlr-strip__case">{p.caseTitle}</span>
                      <span className="tlr-strip__credit">{p.credit}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </article>

          <article className="tlr-tool-feature tlr-tool-feature--flip">
            <div className="tlr-tool-feature__text">
              <p className="tlr-tool__role">{TOOLS.items[1].role}</p>
              <h3 className="tlr-tool__name">{TOOLS.items[1].name}</h3>
              <p className="tlr-tool__body">{TOOLS.items[1].body}</p>
              <p className="tlr-tool__cta">
                <Link href={TOOLS.items[1].href} className="tlr-btn">
                  {TOOLS.items[1].cta}
                </Link>
              </p>
              <p className="tlr-tool__links">
                {TOOLS.items[1].secondary.map((s) => (
                  <Link key={s.href} href={s.href} className="tlr-link">
                    {s.label}
                  </Link>
                ))}
              </p>
            </div>

            <figure className="tlr-tool-feature__plate tlr-tool-feature__plate--ui">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={STUDIO_SHOT.src} alt={STUDIO_SHOT.caption} loading="lazy" />
              <figcaption>{STUDIO_SHOT.caption}</figcaption>
            </figure>
          </article>
        </div>
      </section>

      {/* ---- 06 How We Work -----------------------------------------------
          Inverted. The contrast is the structure: it separates what we do
          from how we do it without a heading having to announce the change,
          and it is where Signal Green is at full strength, which is on a
          carbon ground rather than on paper. */}
      <section className="tlr-band tlr-band--invert" id="section-06">
        <div className="tlr-shell">
          <div className="tlr-band__head">
            <span className="tlr-section__n">{PROCESS.number}</span>
            <h2 className="tlr-band__title">{PROCESS.title}</h2>
          </div>

          <ol className="tlr-process tlr-process--five">
            {PROCESS.steps.map((s) => (
              <li key={s.n} className="tlr-step">
                <span className="tlr-step__n">{s.n}</span>
                <span className="tlr-step__name">{s.name}</span>
                <span className="tlr-step__note">{s.detail}</span>
              </li>
            ))}
          </ol>
          <p className="tlr-emphasis">{PROCESS.emphasis}</p>
          {/* The detailed process is accessible, not hidden: it is the
              Studio's own eight-step consultation. */}
          <p className="tlr-more">
            <Link href={PROCESS.detailHref} className="tlr-link">
              {PROCESS.detailLabel} →
            </Link>
          </p>
        </div>
      </section>

      {/* ---- 07 Selected Applications ------------------------------------
          Each model leads with a documentary visual, because the models are
          about built experiences and a list of three titles is not. */}
      <section className="tlr-band" id="section-07">
        <div className="tlr-shell">
          <div className="tlr-band__head">
            <span className="tlr-section__n">{APPLICATIONS.number}</span>
            <h2 className="tlr-band__title">{APPLICATIONS.title}</h2>
            <p className="tlr-band__lede">{APPLICATIONS.statement}</p>
          </div>

          <div className="tlr-models">
            {APPLICATIONS.models.map((m, i) => {
              /* The model id is the last segment of the link. It used to be
                 read as the fragment of "/scenarios#model-01"; when those
                 links became pages of their own the fragment went away and
                 every model card on this page quietly lost its picture. */
              const plate = modelPlate(m.href.split("/").pop() ?? "");
              return (
                <Link key={m.code} href={m.href} className="tlr-model">
                  {plate && (
                    <span className="tlr-model__plate">
                      <ModelPlateArt plate={plate} />
                      <span className="tlr-model__credit">{plate.credit}</span>
                    </span>
                  )}
                  <span className="tlr-model__code">{m.code}</span>
                  <span className="tlr-model__pattern">{m.pattern}</span>
                  <span className="tlr-model__subject">{m.subject}</span>
                  <span className="tlr-model__note">{m.note}</span>
                  <span className="tlr-model__go" aria-hidden>
                    {String(i + 1).padStart(2, "0")} →
                  </span>
                </Link>
              );
            })}
          </div>

          <p className="tlr-more">
            <Link href={APPLICATIONS.cta.href} className="tlr-link">
              {APPLICATIONS.cta.label} →
            </Link>
          </p>
        </div>
      </section>

      {/* ---- 08 Founder --------------------------------------------------
          Built and deliberately empty. Nothing here invents a name, a
          credential or a history; the gap is printed instead. */}
      <section className="tlr-band tlr-band--sunk" id="section-08">
        <div className="tlr-shell">
          <div className="tlr-band__head">
            <span className="tlr-section__n">{FOUNDER.number}</span>
            <h2 className="tlr-band__title">{FOUNDER.title}</h2>
          </div>

          {/* THE RESERVED PORTRAIT FRAME IS GONE, AND SO IS THE AWAITING
              LINE. Both were honest while there was nowhere else to send a
              reader; since December 2026 there is — `/company/about` carries
              the founder, her competition photograph and the
              acknowledgements. A dashed box next to a live link to the real
              thing is not a gap being shown, it is a gap being advertised.

              `FOUNDER.portrait` stays null and stays wired: a portrait has
              still not been supplied, and the competition frame on the About
              page is not one. Supply one and this section shows it again. */}
          <div
            className={`tlr-founder${FOUNDER.portrait ? "" : " tlr-founder--solo"}`}
          >
            {FOUNDER.portrait && (
              <figure className="tlr-founder__portrait">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={FOUNDER.portrait.src} alt={FOUNDER.portrait.alt} />
                {FOUNDER.portrait.credit && (
                  <figcaption>{FOUNDER.portrait.credit}</figcaption>
                )}
              </figure>
            )}
            <div>
              <h3 className="tlr-founder__name">
                {FOUNDER.name}
                {FOUNDER.knownAs && (
                  <span className="tlr-founder__known"> ({FOUNDER.knownAs})</span>
                )}
              </h3>
              <p className="tlr-founder__role">{FOUNDER.role}</p>
              {FOUNDER.standfirst && (
                <p className="tlr-founder__standfirst">{FOUNDER.standfirst}</p>
              )}
              {FOUNDER.biography ? (
                FOUNDER.biography.map((p) => (
                  <p key={p.slice(0, 24)} className="tlr-body">
                    {p}
                  </p>
                ))
              ) : null}
              {/* The biography is owner-supplied and reproduced as written.
                  What used to sit here was `FOUNDER.awaiting` — a line saying
                  the portrait and contact details were still to come. The
                  About page is the better answer to the same question. */}
              <p className="tlr-more">
                <Link href="/company/about#founder" className="tlr-link">
                  Meet the founder &rarr;
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- Colophon ----------------------------------------------------- */}
      <div className="tlr-shell">
        <p className="tlr-colophon">
          {COMPANY.name} — {COMPANY.short}
        </p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   The credit line. Read from the record, linked to its source where there is
   one, and never written by hand.
   ------------------------------------------------------------------------ */

function Credit({ plate }: { plate: Plate }) {
  return (
    <>
      <span className="tlr-credit__case">
        <Link href={`/cases/${plate.caseSlug}`}>{plate.caseTitle}</Link>
      </span>
      <span className="tlr-credit__by">
        {plate.sourceUrl ? (
          <a href={plate.sourceUrl} target="_blank" rel="noreferrer noopener">
            {plate.credit}
          </a>
        ) : (
          plate.credit
        )}
      </span>
    </>
  );
}

/* ---------------------------------------------------------------------------
   One section shape for the text column. The number is part of the identity,
   not an ornament: it is the same numbered-section furniture the research
   pages use, which is what keeps this reading as a research practice rather
   than as a brand site.
   ------------------------------------------------------------------------ */

function Section({
  number,
  title,
  children,
}: {
  number: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="tlr-section" id={`section-${number}`}>
      <div className="tlr-section__head">
        <span className="tlr-section__n">{number}</span>
        <h2 className="tlr-section__title">{title}</h2>
      </div>
      <div className="tlr-section__body">{children}</div>
    </section>
  );
}
