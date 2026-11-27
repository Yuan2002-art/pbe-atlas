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
import {
  confirmedContext,
  confirmedSteps,
  needsReconfirm,
  nextStep,
  rowsForStep,
  stepAt,
  STEPS,
} from "@/studio/steps";

/* ===========================================================================
   TLR Studio — the consultation, as a transcript.

   WHAT CHANGED FROM THE STEP FORM

   It asked one question per screen and threw the previous one away. A
   consultation is not a form: what was asked and answered stays on the page,
   in order, so the consultant can see the shape of the brief forming and a
   client can read it back. The current question sits at the end of the
   transcript, where the next thing to say belongs.

   WHAT DID NOT CHANGE

   The engine. This route still produces a `StrategyInput` and stops;
   `derive.ts`, the encoding, `isRunnable()`, `missingFields()` and the
   fail-closed behaviour are untouched. The transcript is an interaction
   layer over the same deterministic system.

   Still a scripted interview: every question is written in advance, the
   sequence is fixed, and the client's own question is recorded verbatim and
   never parsed. No model is in the loop. See `src/studio/steps.ts`.

   RE-EVALUATING DOWNSTREAM ANSWERS

   `confirmed` carries the steps the consultant has walked through. Editing
   an earlier answer drops everything after it from that list, so later
   answers are kept but marked as given before the change. Silently carrying
   them would let a constraint answered under one objective stand unexamined
   under another.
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
  const confirmed = confirmedSteps(
    typeof params.confirmed === "string" ? params.confirmed : null,
  );
  const pkg = getFramework();

  const stepParam = typeof params.step === "string" ? params.step : null;
  const step = stepAt(stepParam);
  const next = nextStep(step.key);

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

  const qs = (extra: Record<string, string> = {}) => {
    const q = new URLSearchParams(encodeInput(input));
    if (clientQuestion.trim()) q.set("cq", clientQuestion.trim());
    if (confirmed.length) q.set("confirmed", confirmed.join(","));
    for (const [k, v] of Object.entries(extra)) q.set(k, v);
    return q.toString();
  };

  const hrefFor = (key: string) => `/studio?${qs({ step: key })}`;
  const recommendationHref = () => {
    const q = new URLSearchParams(encodeInput(input));
    if (clientQuestion.trim()) q.set("cq", clientQuestion.trim());
    return `/studio/recommendation?${q.toString()}`;
  };

  const currentIndex = STEPS.findIndex((s) => s.key === step.key);
  /* The transcript is everything before the current question that has an
     answer. A step skipped past without answering simply is not in it. */
  const past = STEPS.slice(0, currentIndex).filter((s) =>
    s.answered(input, clientQuestion),
  );
  /* Only steps already walked past can be un-re-confirmed. A step further
     down the consultation has not been given an answer to carry forward,
     and several of them read as "answered" by default because unknown is a
     legitimate recorded state — flagging those would report a problem the
     consultant has not had the chance to create. */
  const stale = STEPS.slice(0, currentIndex).filter((s) =>
    needsReconfirm(s, input, clientQuestion, confirmed),
  );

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
            {/* ---- The transcript ------------------------------------
                Chronological. Consultant asks, client answers, and both
                stay on the page. */}
            {past.length > 0 && (
              <ol className="st-transcript" aria-label="What has been asked and answered">
                {past.map((s) => {
                  const rows = rowsForStep(context, s.key).filter((r) => r.supplied);
                  const unconfirmed = !confirmed.includes(s.key);
                  return (
                    <li key={s.key} className="st-turn">
                      <div className="st-turn__ask">
                        <span className="st-turn__who">TLR</span>
                        <p className="st-turn__q">{s.question}</p>
                      </div>

                      <div className="st-turn__reply">
                        <span className="st-turn__who st-turn__who--client">Recorded</span>
                        <div className="st-turn__a">
                          {s.key === "brief" ? (
                            <p className="st-turn__quote">{clientQuestion}</p>
                          ) : rows.length > 0 ? (
                            <dl className="st-turn__rows">
                              {rows.map((r) => (
                                <div key={r.label}>
                                  <dt>{r.label}</dt>
                                  <dd>{r.value}</dd>
                                </div>
                              ))}
                            </dl>
                          ) : (
                            <p className="st-turn__none">Left unknown, and recorded as unknown.</p>
                          )}
                          <p className="st-turn__tools">
                            <Link href={hrefFor(s.key)} className="st-turn__edit">
                              Edit this answer
                            </Link>
                            {unconfirmed && (
                              <span className="st-turn__stale">
                                Given before a later edit — not re-confirmed
                              </span>
                            )}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}

            {/* ---- The current question ------------------------------- */}
            <div className="st-current">
              <p className="st-step-n">
                Step {step.number}
                {step.frameworkName && <span> · {step.frameworkName}</span>}
              </p>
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

              <StepForm
                fields={step.fields}
                stepKey={step.key}
                initial={input}
                clientQuestion={clientQuestion}
                confirmed={confirmed}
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
            </div>
          </main>

          {/* ---- Confirmed context -------------------------------------
              A secondary panel on desktop; a collapsed disclosure on a
              phone, where a sticky column would take the screen the
              question needs. */}
          <aside className="st-aside" aria-label="Confirmed context">
            <details className="st-aside__box" open>
              <summary className="st-aside__title">
                Confirmed context
                <span className="st-aside__count">
                  {context.filter((r) => r.supplied).length}/{context.length}
                </span>
              </summary>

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

              {stale.length > 0 && (
                <div className="st-restale">
                  <p className="st-missing__label">Not re-confirmed</p>
                  <p className="st-restale__note">
                    {stale.length} answer{stale.length === 1 ? "" : "s"} were given before
                    a later edit. They are kept, and marked in the transcript, until you
                    walk through them again.
                  </p>
                </div>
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
                Step {currentIndex + 1} of {STEPS.length}. Nothing is stored — the
                consultation is the address bar.
              </p>
            </details>
          </aside>
        </div>
      </div>
    </div>
  );
}
