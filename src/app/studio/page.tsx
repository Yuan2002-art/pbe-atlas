import type { Metadata } from "next";
import Link from "next/link";

import { getAtlas } from "@/lib/queries";
import { getFramework, objectiveByKey } from "@/strategy/framework/package";
import {
  decodeInput,
  encodeInput,
  isRunnable,
  missingFields,
  type SearchParams,
} from "@/strategy/engine/input";
import { StepForm } from "@/studio/components/StepForm";
import { confirmedContext, nextStep, prevStep, stepAt, STEPS } from "@/studio/steps";

/* ===========================================================================
   TLR Studio — the guided consultation.

   One question at a time, in the consultant's language, each answer written
   straight into the `StrategyInput` encoding the decision engine already
   reads. The engine is not touched: this route produces an input and nothing
   else, and `/strategy/*` keeps rendering the same analysis it always did.

   WHY THE WHOLE CONSULTATION LIVES IN THE QUERY STRING

   Because it makes every screen after the controls a server component. The
   engine stays on the server, a consultation can be reopened exactly as it
   was, and there is no store and no database to keep in step.

   The cost is that the answers are in the address bar, which is why the
   confidentiality notice below is not a footnote. This is a prototype for
   demonstration inputs; a real client brief does not belong in a URL, and
   the page says so where the consultant is typing rather than in a policy
   page nobody opens.

   WHAT THIS IS NOT

   Not a chatbot. Every question is written in advance, the sequence is
   fixed, and the client's own question is recorded verbatim and never
   parsed. See the long note at the top of `src/studio/steps.ts`.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Studio",
  description:
    "A guided consultation that turns a client question into a structured experience strategy, using TLR's approved decision framework.",
};

export default async function Studio({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const input = decodeInput(params);
  const clientQuestion = typeof params.cq === "string" ? params.cq : "";
  const pkg = getFramework();

  const stepParam = typeof params.step === "string" ? params.step : null;
  const step = stepAt(stepParam);
  const next = nextStep(step.key);
  const back = prevStep(step.key);

  if (pkg.state.kind === "absent") {
    return (
      <div className="tlr st-page">
        <div className="tlr-shell">
          <p className="st-eyebrow">TLR Studio</p>
          <h1 className="st-title">The framework is not installed here</h1>
          <p className="tlr-body">
            The Studio applies an owner-approved decision framework. Without it there
            is nothing to apply, and the Studio will not improvise one.
          </p>
        </div>
      </div>
    );
  }

  const atlas = getAtlas();
  const objectiveName = (key: string | null) => objectiveByKey(pkg, key)?.name ?? null;
  const context = confirmedContext(input, clientQuestion, objectiveName);
  const missing = missingFields(input);

  /* A link back to any step, carrying everything answered so far. This is
     what "support editing previous answers" is: a step is a URL, so going
     back to one is a link and not a state machine. */
  const hrefFor = (key: string) => {
    const q = new URLSearchParams(encodeInput(input));
    if (clientQuestion.trim()) q.set("cq", clientQuestion.trim());
    q.set("step", key);
    return `/studio?${q.toString()}`;
  };

  const recommendationHref = () => {
    const q = new URLSearchParams(encodeInput(input));
    if (clientQuestion.trim()) q.set("cq", clientQuestion.trim());
    return `/studio/recommendation?${q.toString()}`;
  };

  const index = STEPS.findIndex((s) => s.key === step.key);

  return (
    <div className="tlr st-page">
      <div className="tlr-shell">
        <header className="st-head">
          <p className="st-eyebrow">TLR Studio · guided consultation</p>
          <ol className="st-rail" aria-label="Consultation steps">
            {STEPS.map((s, i) => {
              const done = s.answered(input, clientQuestion);
              const current = s.key === step.key;
              return (
                <li key={s.key}>
                  <Link
                    href={hrefFor(s.key)}
                    aria-current={current ? "step" : undefined}
                    className={`st-rail__item${current ? " st-rail__item--on" : ""}${
                      done ? " st-rail__item--done" : ""
                    }`}
                  >
                    <span className="st-rail__n">{s.number}</span>
                    <span className="st-rail__label">
                      {s.frameworkName ?? "Client question"}
                    </span>
                  </Link>
                  {i < STEPS.length - 1 && <span aria-hidden className="st-rail__gap" />}
                </li>
              );
            })}
          </ol>
        </header>

        <div className="st-body">
          <main className="st-main">
            <p className="st-step-n">Step {step.number}</p>
            <h1 className="st-question">{step.question}</h1>
            <p className="st-why">{step.why}</p>

            {step.key === "brief" && (
              /* Where the consultant is actually typing, not in a policy
                 page. The consultation travels in the address bar, and a
                 real client brief does not belong there. */
              <p className="st-confidential">
                <strong>Demonstration inputs only.</strong> Everything answered here
                travels in the address bar so the consultation can be reopened and
                shared. Do not enter confidential client information.
              </p>
            )}

            {!step.frameworkName && step.key !== "brief" ? null : (
              <StepForm
                fields={step.fields}
                initial={input}
                clientQuestion={clientQuestion}
                nextKey={next}
                brands={atlas.brands
                  .map((b) => ({ slug: b.slug, name: b.name }))
                  .sort((a, b) => a.name.localeCompare(b.name))}
                objectives={pkg.objectives.map((o) => ({
                  key: o.key,
                  name: o.name,
                  isDefault: o.isDefault,
                  thinEvidence: o.thinEvidence,
                  note: o.note,
                }))}
                conditions={pkg.contextConditions.map((c) => ({
                  key: c.key,
                  name: c.name,
                  meaning: c.meaning,
                  directional: c.directional,
                  invariant: c.invariant,
                }))}
              />
            )}

            <p className="st-nav">
              {back && (
                <Link href={hrefFor(back)} className="st-back">
                  ← {stepAt(back).frameworkName ?? "Client question"}
                </Link>
              )}
            </p>
          </main>

          {/* ---- Confirmed context -------------------------------------
              The transcript. Every row names the step it came from and
              links back to it, so an answer can be corrected where it is
              read rather than by starting again. */}
          <aside className="st-aside" aria-label="Confirmed context">
            <p className="st-aside__title">Confirmed context</p>

            {missing.length > 0 ? (
              <div className="st-missing">
                <p className="st-missing__label">Still needed</p>
                <ul>
                  {missing.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
                <p className="st-missing__note">
                  {isRunnable(input)
                    ? "The framework can run without these. They are carried into the Brief as recorded unknowns rather than guessed."
                    : "A primary strategic objective is required before anything can be derived. The framework will not choose one."}
                </p>
              </div>
            ) : (
              <p className="st-missing__complete">
                Every question has an answer. Unknowns are recorded as unknowns.
              </p>
            )}

            <dl className="st-context">
              {context.map((row) => (
                <div
                  key={`${row.step}-${row.label}`}
                  className={`st-context__row${row.supplied ? "" : " st-context__row--empty"}`}
                >
                  <dt>{row.label}</dt>
                  <dd>
                    {row.value}
                    <Link href={hrefFor(row.step)} className="st-context__edit">
                      edit
                    </Link>
                  </dd>
                </div>
              ))}
            </dl>

            {isRunnable(input) && (
              <p className="st-aside__cta">
                <Link href={recommendationHref()} className="tlr-btn">
                  See the recommendation
                </Link>
              </p>
            )}

            <p className="st-aside__foot">
              Step {index + 1} of {STEPS.length}. Nothing is stored — the consultation
              is the address bar.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
