import type { Metadata } from "next";
import Link from "next/link";

import { BackLink } from "@/components/ui/BackLink";
import { TranslationMark } from "@/design/TranslationMark";
import { METHODS } from "@/design/translation";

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
          <h1 className="s12__title">Five ways a strategy becomes a space.</h1>
          <p className="s12__subtitle">
            A strategy says what an experience has to achieve. A design method
            says how that becomes something a visitor can see, touch or join.
          </p>
          <p className="s12__disclosure">
            Design methods, not decision rules. Nothing here is an input to the
            Decision Tool, nothing derives a method from an objective, and no
            method is assigned to a project on this page. A project carries the
            methods its approved handoff gives it.
          </p>

          <section className="xmp">
            {METHODS.map((m, i) => (
              <article key={m.id} className="xmp__row" id={m.id}>
                <div className="xmp__plate">
                  <TranslationMark
                    method={m.id}
                    size="plate"
                    title={`${m.name}: ${m.figure}`}
                  />
                  <p className="xmp__figure">{m.figure}</p>
                </div>

                <div className="xmp__text">
                  <p className="xmp__n">{String(i + 1).padStart(2, "0")}</p>
                  <h2 className="xmp__name">{m.name}</h2>
                  <p className="xmp__line">{m.line}</p>
                  <dl className="xmp__detail">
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
              A cutaway bench is product-driven and behaviour-driven at once: the
              product is opened up, and the visitor&rsquo;s own hands do the
              explaining. Which methods a project uses — and which it deliberately
              does not — comes from that project&rsquo;s approved handoff. None has
              been supplied yet, so every project page currently shows the
              Experience Translation step as reserved rather than filled.
            </p>
            <p className="tlr-more">
              <Link href="/scenarios" className="tlr-link">
                The projects →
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
