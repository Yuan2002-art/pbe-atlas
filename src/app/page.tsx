import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import {
  APPLICATIONS,
  AUDIT,
  COMPANY,
  FOUNDER,
  INTRODUCTION,
  PERSPECTIVE,
  PROCESS,
  TOOLS,
  WHAT_WE_DO,
} from "@/company/public-copy";
import { FILTER_GROUPS } from "@/lib/filters";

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
   Any other test — a referrer, a cookie, a header — would be guessing.
   =========================================================================== */

export const metadata: Metadata = {
  title: {
    absolute: "TLR — Technical Luxury Research",
  },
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

  return (
    <div className="tlr">
      {/* ---- Masthead ----------------------------------------------------
          No tagline: the owner has not decided one, and a stand-in line
          under a wordmark is the most quoted thing on a company site. */}
      <header className="tlr-mast">
        <div className="tlr-shell">
          <p className="tlr-mast__eyebrow">
            Independent research &amp; strategy consultancy
          </p>
          <h1 className="tlr-mast__title">
            {INTRODUCTION.lede.split(" is ")[0]}
            <span className="tlr-mast__rule" aria-hidden />
          </h1>
          <p className="tlr-mast__lede">{INTRODUCTION.body}</p>
          <p className="tlr-mast__links">
            <Link href={TOOLS.items[1].href} className="tlr-btn">
              {TOOLS.items[1].cta}
            </Link>
            <Link href={APPLICATIONS.cta.href} className="tlr-btn tlr-btn--quiet">
              {APPLICATIONS.cta.label}
            </Link>
          </p>
        </div>
      </header>

      <div className="tlr-shell tlr-sections">
        {/* ---- 01 Introduction ------------------------------------------ */}
        <Section number={INTRODUCTION.number} title={INTRODUCTION.title}>
          <p className="tlr-lead">{INTRODUCTION.lede}</p>
          <p className="tlr-body">{INTRODUCTION.body}</p>
        </Section>

        {/* ---- 02 Our Perspective --------------------------------------- */}
        <Section number={PERSPECTIVE.number} title={PERSPECTIVE.title}>
          <p className="tlr-statement">
            <mark className="tlr-mark">{PERSPECTIVE.lens}</mark>{" "}
            {PERSPECTIVE.statement.replace(`${PERSPECTIVE.lens} is `, "is ")}
          </p>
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

        {/* ---- 04 Research Intelligence ---------------------------------- */}
        <Section number={AUDIT.number} title={AUDIT.title}>
          <p className="tlr-lead">{AUDIT.statement}</p>

          <dl className="tlr-figures">
            {AUDIT.figures.map((f) => (
              <div key={f.unit} className="tlr-figure">
                <dt className="tlr-figure__value">{f.value}</dt>
                <dd className="tlr-figure__unit">{f.unit}</dd>
                <dd className="tlr-figure__scope">{f.scope}</dd>
              </div>
            ))}
          </dl>

          {/* The provenance line is not decoration and is not optional: these
              are audited figures from a stated date, and without the label
              they would read as a live count of the installed data. */}
          <p className="tlr-provenance">{AUDIT.provenance}</p>

          <div className="tlr-scope">
            {AUDIT.scopeNote.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <p className="tlr-more">
            {AUDIT.links.map((l) => (
              <Link key={l.href} href={l.href} className="tlr-link">
                {l.label} →
              </Link>
            ))}
          </p>
        </Section>

        {/* ---- 05 Our Tools ---------------------------------------------- */}
        <Section number={TOOLS.number} title={TOOLS.title}>
          <p className="tlr-lead">{TOOLS.statement}</p>
          <div className="tlr-tools">
            {TOOLS.items.map((tool) => (
              <article key={tool.name} className="tlr-tool">
                <p className="tlr-tool__role">{tool.role}</p>
                <h3 className="tlr-tool__name">{tool.name}</h3>
                <p className="tlr-tool__body">{tool.body}</p>
                <p className="tlr-tool__cta">
                  <Link href={tool.href} className="tlr-btn">
                    {tool.cta}
                  </Link>
                </p>
                <p className="tlr-tool__links">
                  {tool.secondary.map((s) => (
                    <Link key={s.href} href={s.href} className="tlr-link">
                      {s.label}
                    </Link>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </Section>

        {/* ---- 06 How We Work -------------------------------------------- */}
        <Section number={PROCESS.number} title={PROCESS.title}>
          <ol className="tlr-process">
            {PROCESS.steps.map((s) => (
              <li key={s.n} className="tlr-step">
                <span className="tlr-step__n">{s.n}</span>
                <span className="tlr-step__name">{s.name}</span>
                <span className="tlr-step__note">{s.note}</span>
              </li>
            ))}
          </ol>
          <p className="tlr-emphasis">{PROCESS.emphasis}</p>
        </Section>

        {/* ---- 07 Selected Applications ---------------------------------- */}
        <Section number={APPLICATIONS.number} title={APPLICATIONS.title}>
          <p className="tlr-lead">{APPLICATIONS.statement}</p>
          <div className="tlr-models">
            {APPLICATIONS.models.map((m) => (
              <Link key={m.code} href={m.href} className="tlr-model">
                <span className="tlr-model__code">{m.code}</span>
                <span className="tlr-model__pattern">{m.pattern}</span>
                <span className="tlr-model__subject">{m.subject}</span>
                <span className="tlr-model__note">{m.note}</span>
              </Link>
            ))}
          </div>
          <p className="tlr-more">
            <Link href={APPLICATIONS.cta.href} className="tlr-link">
              {APPLICATIONS.cta.label} →
            </Link>
          </p>
        </Section>

        {/* ---- 08 Founder ------------------------------------------------
            Built and deliberately empty. Nothing here invents a name, a
            credential or a history; the gap is printed instead. */}
        <Section number={FOUNDER.number} title={FOUNDER.title}>
          {FOUNDER.name ? (
            <div className="tlr-founder">
              {FOUNDER.portrait && (
                <figure className="tlr-founder__portrait">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={FOUNDER.portrait.src} alt={FOUNDER.portrait.alt} />
                  <figcaption>{FOUNDER.portrait.credit}</figcaption>
                </figure>
              )}
              <div>
                <h3 className="tlr-founder__name">{FOUNDER.name}</h3>
                {FOUNDER.role && <p className="tlr-founder__role">{FOUNDER.role}</p>}
                {(FOUNDER.biography ?? []).map((p) => (
                  <p key={p.slice(0, 24)} className="tlr-body">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          ) : (
            <div className="tlr-awaiting">
              <p className="tlr-awaiting__label">Awaiting owner content</p>
              <p className="tlr-awaiting__body">{FOUNDER.awaiting}</p>
            </div>
          )}
        </Section>
      </div>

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
   One section shape, used eight times. The number is part of the identity,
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
