import type { Metadata } from "next";
import Link from "next/link";

import { BackLink } from "@/components/ui/BackLink";
import { Axon } from "@/design/Axon";
import { CUTAWAY_LAB_OPTIONS } from "@/design/concepts/cutaway-lab";
import { TranslationMark } from "@/design/TranslationMark";
import {
  METHODS,
  METHODS_HEADING,
  METHODS_NOTE,
  methodById,
} from "@/design/translation";

/* ===========================================================================
   Experience Translation — the five methods, in one place.

   This page is the vocabulary, not an application of it. It defines the
   five, draws each one once, and says what each is prone to getting wrong.
   A case that uses a method links back here; this page never claims a case.

   AND IT SAYS WHAT THESE ARE NOT, TWICE

   Not engine inputs. Not framework rules. Nothing on this site derives a
   method from an objective, and no method here has been assigned to a case
   yet, because the handoff that would assign them has not arrived.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Experience Translation",
  description:
    "Five design methods for turning a strategic recommendation into something physical: product-driven, behaviour-driven, brand-driven, context-driven and social-driven.",
};

export default function MethodsPage() {
  return (
    <div className="tlr xmp-page">
      <div className="s12-shell">
        <div className="s12-nav">
          <BackLink fallback={{ href: "/scenarios", label: "Strategy & Design" }} />
        </div>

        <article className="s12">
          <header className="s12__bar">
            <span className="s12__series">Design system / Experience Translation</span>
            <span className="s12__model">Five methods</span>
          </header>

          <p className="s12__kicker">Strategy &amp; Design</p>
          <h1 className="s12__title">{METHODS_HEADING}</h1>
          <p className="s12__subtitle">
            A strategy says what an experience has to achieve. These five are the
            starting points a designer works from to turn that into something a
            visitor can see, touch or join.
          </p>
          <p className="s12__disclosure">
            {METHODS_NOTE} Nothing here is an input to the Decision Tool, nothing
            derives a method from an objective, and no method is assigned to a
            project on this page — a project carries the methods its approved
            handoff gives it.
          </p>

          <section className="xmp">
            {METHODS.map((m, i) => (
              <article key={m.id} className="xmp__row" id={m.id}>
                <div className="xmp__plate">
                  <TranslationMark
                    method={m.id}
                    size="plate"
                    title={`${m.plain} (${m.name}): ${m.figure}`}
                  />
                  <p className="xmp__figure">{m.figure}</p>
                </div>

                <div className="xmp__text">
                  <p className="xmp__n">{String(i + 1).padStart(2, "0")}</p>
                  <h2 className="xmp__name">{m.plain}</h2>
                  <p className="xmp__q">{m.question}</p>
                  <p className="xmp__line">{m.line}</p>
                  <p className="xmp__label">{m.name}</p>
                  <dl className="xmp__detail">
                    <div>
                      <dt>For example</dt>
                      <dd className="xmp__eg">{m.example}</dd>
                    </div>
                    <div>
                      <dt>In a space</dt>
                      <dd>{m.how}</dd>
                    </div>
                    <div>
                      <dt>What it is prone to</dt>
                      <dd>{m.risk}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </section>

          <section className="s12__sec">
            <p className="s12__label">How a project uses them</p>
            <p className="s12__lead">
              More than one at a time, and the combination is the design decision.
            </p>
            <p className="s12__note">
              A cutaway bench is The Product and The Person at once: the product is
              opened up, and the visitor&rsquo;s own hands do the explaining. They are
              not layers and they are not exclusive. Which ones a project uses — and
              which it deliberately does not — comes from that project&rsquo;s approved
              handoff. None has been supplied yet, so every project page currently
              shows the Experience Translation step as reserved rather than filled.
            </p>
            <p className="tlr-more">
              <Link href="/scenarios" className="tlr-link">
                The projects →
              </Link>
            </p>
          </section>

          {/* ---- The demonstration ------------------------------------
              The strongest argument that a method is a real choice rather
              than a label is three buildings that differ only because the
              method differed. That exists, so it is shown rather than
              described. */}
          <section className="s12__sec s12__sec--major">
            <p className="s12__label">One recommendation, three methods, three installations</p>
            <p className="s12__lead">
              Same brand, same event, same approved recommendation, same six-step
              journey. Change which method does the translating and the installation
              changes with it.
            </p>

            <ul className="mc">
              {CUTAWAY_LAB_OPTIONS.map((o) => (
                <li key={o.id} className="mc__item">
                  <Axon view={o.axonView} label={null} className="ax--thumb">
                    {o.axon}
                  </Axon>
                  <p className="mc__methods">
                    {o.methods.ids.map((id) => (
                      <span key={id} className="mc__m">
                        <TranslationMark method={id} size="mark" />
                        {methodById(id).plain}
                      </span>
                    ))}
                  </p>
                  <p className="mc__name">
                    {o.letter} · {o.name}
                  </p>
                  <p className="mc__read">{o.axonReading}</p>
                </li>
              ))}
            </ul>

            <p className="s12__note">
              Nothing derived these. The methods were named by the owner for each
              option and the installations were designed against them — which is the only
              direction this works in. No engine maps an objective to a method, and no
              method produces a building on its own.
            </p>
            <p className="tlr-more">
              <Link href="/scenarios/exploration/cutaway-lab" className="tlr-link">
                The three in full →
              </Link>
            </p>
          </section>

          {/* ---- Out of the methodology, into the tool ------------------
              A way on, not another screen. The four-stage consultancy
              workflow is Research → Strategy → Experience → Space and it
              is not reordered by this: the presentation sequence and the
              methodology sequence are different things, and this link
              serves the first. It is the last thing on the page, after
              the methods and the demonstration, so a reader who has
              finished the vocabulary steps straight into the tool that
              uses it rather than going back out through the register.

              The Decision Tool's other entry points are unchanged — the
              masthead, the practice arc's Strategy stage, and the nav. */}
          <section className="s12__next">
            <p className="s12__next-label">Next</p>
            <p className="s12__next-lead">
              These five are where a designer starts. The Decision Tool is where
              the strategy they translate comes from.
            </p>
            {/* TWO WAYS ON, and the second is the presentation path: a
                presenter who has just introduced the five methods goes
                straight into the three models rather than back out
                through the Describe screen. Equal weight is wrong — the
                Decision Tool is still the lead — so the second is a
                quiet link beside the button. */}
            <p className="s12__next-pair">
              <Link href="/studio" className="btn-primary">
                Explore the Decision Tool →
              </Link>
              <Link href="/scenarios" className="s12__next-alt">
                Explore all projects →
              </Link>
            </p>
          </section>

          <footer className="s12__foot">
            <span>TLR / Design system · Experience Translation</span>
            <Link href="/scenarios" className="s12b__link">
              ← Strategy &amp; Design
            </Link>
          </footer>
        </article>
      </div>
    </div>
  );
}
