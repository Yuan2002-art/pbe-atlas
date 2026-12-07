import type { Metadata } from "next";

import { ALL_FONT_VARS } from "./fonts";
import { DIRECTIONS, SCALE, SPECIMEN, type Direction } from "./directions";
import s from "./specimen.module.css";

/* ===========================================================================
   /type-directions — four typography directions, set in real webfonts.

   THIS ROUTE IS A DECISION AID, NOT A PAGE OF THE SITE.

   It is not linked from anywhere, it is excluded from search engines, and it
   exists on its own branch until the owner picks a direction. Nothing in
   Production changes before then — that is the brief's own condition, and
   building the specimen as a separate route rather than as a theme switch on
   the live pages is what guarantees it.

   WHAT THE PAGE IS ARGUING

   Two things, kept apart on purpose:

   1. The size problem, settled once, by the baseline specimen and the audit
      table. The same words are set at the site's real current values and at
      the proposed scale, so the gap is visible rather than described.
   2. The typeface question, four ways, all at the proposed scale. A reader
      comparing them is comparing letterforms and nothing else.

   Every direction carries the argument against it as well as the argument
   for it. A specimen page that only sells is a specimen page that decides
   for the owner.
   =========================================================================== */

export const metadata: Metadata = {
  title: { absolute: "Typography directions — TLR" },
  description:
    "Four typography directions and a type-scale audit, for selection. Not part of the public site.",
  robots: { index: false, follow: false },
};

function Sample({ variant }: { variant: string }) {
  return (
    <div className={`${s.sample} ${variant}`}>
      <div className={s.sampleNav}>
        <span className={s.wordmark}>TLR</span>
        {SPECIMEN.nav.map((item) => (
          <span key={item} className={s.navLink}>
            {item}
          </span>
        ))}
      </div>

      <p className={s.eyebrow}>{SPECIMEN.eyebrow}</p>
      <h3 className={s.heroTitle}>{SPECIMEN.title}</h3>
      <p className={s.lede}>{SPECIMEN.lede}</p>
      <p className={s.helps}>{SPECIMEN.helps}</p>
      <span className={s.action}>{SPECIMEN.action} →</span>

      <div className={s.divider} />

      <p className={s.sectionNumber}>{SPECIMEN.sectionNumber} — The practice</p>
      <h4 className={s.sectionTitle}>{SPECIMEN.sectionTitle}</h4>
      <p className={s.sectionLede}>{SPECIMEN.sectionLede}</p>

      <p className={s.subTitle}>{SPECIMEN.subTitle}</p>

      <div className={s.cards}>
        {SPECIMEN.stages.map((stage) => (
          <div key={stage.n} className={s.card}>
            <p className={s.cardNumber}>{stage.n}</p>
            <p className={s.cardTitle}>{stage.name}</p>
            <p className={s.cardRole}>{stage.role}</p>
            <p className={s.cardBody}>{stage.body}</p>
          </div>
        ))}
      </div>

      <div className={s.block}>
        <p className={s.blockLabel}>Five ways to design an experience</p>
        <div className={s.methods}>
          {SPECIMEN.methods.map(([name, ask]) => (
            <div key={name} className={s.method}>
              <p className={s.methodName}>{name}</p>
              <p className={s.methodAsk}>{ask}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={`${s.block} ${s.pair}`}>
        <div>
          <p className={s.blockLabel}>Research Atlas — case card</p>
          <div className={s.atlasCard}>
            <span className={s.status}>{SPECIMEN.atlasCard.status}</span>
            <p className={s.atlasTitle}>{SPECIMEN.atlasCard.title}</p>
            <p className={s.atlasPlace}>
              {SPECIMEN.atlasCard.place} · {SPECIMEN.atlasCard.form}
            </p>
            <p className={s.atlasBody}>{SPECIMEN.atlasCard.body}</p>
          </div>
        </div>
        <div>
          <p className={s.blockLabel}>{SPECIMEN.tool.label}</p>
          <p className={s.toolQ}>{SPECIMEN.tool.question}</p>
          <span className={s.toolA}>{SPECIMEN.tool.answer}</span>
          <p className={s.toolRule}>{SPECIMEN.tool.rule}</p>
          <p className={s.toolWithheld}>{SPECIMEN.tool.withheld}</p>
        </div>
      </div>

      <div className={s.block}>
        <p className={s.blockLabel}>{SPECIMEN.proposal.label}</p>
        <div className={s.proposal}>
          <p className={s.proposalRec}>{SPECIMEN.proposal.recommendation}</p>
          <p className={s.proposalConcept}>{SPECIMEN.proposal.concept}</p>
          <p className={s.proposalPrinciple}>{SPECIMEN.proposal.principle}</p>
        </div>
      </div>

      <div className={s.plateRow}>
        <div>
          <p className={s.caption}>{SPECIMEN.caption}</p>
          <p className={s.credit}>{SPECIMEN.credit}</p>
        </div>
        <div className={s.metaList}>
          {SPECIMEN.metaRow.map(([key, value]) => (
            <div key={key} className={s.metaRow}>
              <p className={s.metaKey}>{key}</p>
              <p className={s.metaValue}>{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Specimen({ direction }: { direction: Direction }) {
  const variant = s[direction.className] ?? "";
  return (
    <section
      className={`${s.specimen} ${direction.chosen ? s.chosenRule : ""}`}
      id={`direction-${direction.id}`}
    >
      <div className={s.specimenHead}>
        <span className={s.letter}>{direction.letter}</span>
        <h2 className={s.specimenName}>{direction.name}</h2>
        <span className={s.stack}>
          {[direction.headings, direction.body, direction.reading, direction.meta]
            .filter(Boolean)
            .join(" / ")}
        </span>
        {direction.chosen && <span className={s.chosen}>Chosen · the site is set in this</span>}
      </div>

      <div className={s.verdictRow}>
        <p className={`${s.reading} ${s.for}`}>
          <span className={s.readingLabel}>What it does</span>
          {direction.character}
        </p>
        <p className={`${s.reading} ${s.against}`}>
          <span className={s.readingLabel}>The argument against</span>
          {direction.against}
        </p>
      </div>

      <div style={{ height: "1.75rem" }} />
      <Sample variant={variant} />
    </section>
  );
}

/** The three the brief asks to be set against each other directly. */
const TRIO: Direction[] = ["b", "e", "f"]
  .map((id) => DIRECTIONS.find((d) => d.id === id))
  .filter((d): d is Direction => d !== undefined);

export default function TypeDirectionsPage() {
  const tooSmall = SCALE.filter((step) => step.verdict !== null).length;

  return (
    <div className={`${s.page} ${ALL_FONT_VARS}`}>
      <div className={s.shell}>
        <header className={s.intro}>
          <p className={s.kicker}>Track 01 · for selection · not public</p>
          <h1 className={s.introTitle}>Seven ways the practice could speak</h1>
          <p className={s.introBody}>
            Two separate questions, kept apart so that each one can actually be
            answered. <strong>How big</strong> the type should be is settled
            once, below, by the audit and by the baseline specimen.{" "}
            <strong>Which typeface</strong> it should be set in is then asked
            seven times, with every direction at the same proposed scale — so
            a direction cannot win for being larger.
          </p>
          <p className={s.introBody}>
            All seven families are loaded as real webfonts, the same way the
            site loads its own three. The words, the line lengths and the
            awkward long nouns come from the live home page rather than being
            written for the specimen, and the sample runs the whole way through
            — hero, navigation, the practice arc, the five design methods, an
            Atlas case card, the Decision Tool and a developed case proposal.
          </p>
          {/* THIS PAGE OUTLIVED ITS OWN PURPOSE, AND THAT IS WHY IT IS
              STILL HERE. It was built to be deleted once a direction was
              chosen. G was chosen, the site is set in it, and deleting
              the comparison would leave the decision with no record of
              what it was decided against — which, for a thesis, is the
              part worth keeping. So the page stays and the note tells
              the truth about where things now stand, rather than going
              on asking a question that has been answered. */}
          <p className={s.note}>
            <strong>G was chosen, and the whole site is now set in it.</strong>{" "}
            This page stays as the record of what that decision was made
            against: six alternatives, every one with its argument and its
            argument against, all at one scale. It is still linked from
            nowhere and still excluded from search engines.
          </p>
        </header>

        <section className={s.tableWrap}>
          <h2 className={s.specimenName} style={{ marginBottom: "0.75rem" }}>
            The audit
          </h2>
          <p className={s.introBody}>
            <code>globals.css</code> carries <strong>1,104</strong> separate
            font-size declarations across 17,213 lines, and{" "}
            <strong>no typography tokens at all</strong> — there is no scale to
            adjust, only individual values. Of the sizes written in pixels,{" "}
            <strong>503 are 12.5px or smaller</strong> and only 21 are 15.5px or
            larger. The largest fixed size anywhere in the file is 20px, used
            twice. {tooSmall} of the 11 steps below sit under their target.
          </p>
          <table className={s.table}>
            <thead>
              <tr>
                <th>Role</th>
                <th>Target</th>
                <th>Today</th>
                <th>Reading</th>
              </tr>
            </thead>
            <tbody>
              {SCALE.map((step) => (
                <tr key={step.prop}>
                  <td>{step.role}</td>
                  <td className={s.num}>{step.desktop}</td>
                  <td className={`${s.num} ${step.verdict ? s.bad : s.ok}`}>
                    {step.current}
                  </td>
                  <td className={s.verdict}>
                    {step.verdict ?? "Already inside the range."}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className={s.specimen}>
          <div className={s.specimenHead}>
            <span className={s.letter} style={{ background: "var(--graphite)", color: "var(--paper)" }}>
              0
            </span>
            <h2 className={s.specimenName}>Today, at today&rsquo;s sizes</h2>
            <span className={s.stack}>Inter Tight / Newsreader / IBM Plex Mono</span>
          </div>
          <p className={s.introBody}>
            The baseline. Same words, same layout, every size read out of{" "}
            <code>globals.css</code> rather than estimated. This is the only
            specimen on the page not set in the proposed scale, and it is where
            the size argument is made.
          </p>
          <div style={{ height: "1.75rem" }} />
          <Sample variant={`${s.dirNow} ${s.now}`} />
        </section>

        <section className={s.specimen}>
          <h2 className={s.specimenName}>B, E and F, side by side</h2>
          <p className={s.introBody}>
            The three the brief asks to be compared directly, in one row, at
            the same sizes. B reaches for the reference site&rsquo;s
            personality with the nearest free relative; E is the reference
            site&rsquo;s actual combination; F lets one family do both jobs.
            Full specimens for all six follow.
          </p>
          <div style={{ height: "1.5rem" }} />
          <div className={s.trio}>
            {TRIO.map((direction) => {
              const variant = s[direction.className] ?? "";
              return (
                <div key={direction.id} className={`${s.trioCol} ${variant}`}>
                  <div className={s.trioHead}>
                    <span className={s.trioLetter}>{direction.letter}</span>
                    <p className={s.trioName}>{direction.name}</p>
                  </div>
                  <p className={s.trioStack}>
                    {direction.headings} / {direction.body} / {direction.meta}
                  </p>
                  <div className={s.trioSample}>
                    <div className={s.trioNav}>
                      {SPECIMEN.nav.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                    <p className={s.trioTitle}>{SPECIMEN.title}</p>
                    <p className={s.trioBody}>{SPECIMEN.lede}</p>
                    <p className={s.trioSmall}>{SPECIMEN.stages[0].body}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {DIRECTIONS.map((direction) => (
          <Specimen key={direction.id} direction={direction} />
        ))}

        <section className={s.specimen}>
          <h2 className={s.specimenName}>What happens after you choose</h2>
          <p className={s.introBody}>
            The scale moves into <code>tokens.css</code> as eleven custom
            properties, and the 1,104 font-size declarations are migrated onto
            them component by component — shared components and inner pages
            included, not page-specific overrides. The chosen families replace
            Inter Tight and, if you want it, Newsreader in{" "}
            <code>layout.tsx</code>. IBM Plex Mono stays in all six
            directions; whether Newsreader stays for the editorial ledes is a
            separate decision and I have kept it in the baseline so you can see
            what would be lost.
          </p>
        </section>
      </div>
    </div>
  );
}
