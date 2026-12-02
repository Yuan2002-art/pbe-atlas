"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  CAPABILITY_LABEL,
  COMMITMENT_LABEL,
  PAID_LABEL,
  PREMIUM_LABEL,
  PRICE_LABEL,
  encodeInput,
  missingFields,
  type StrategyInput,
} from "@/strategy/engine/input";
import {
  BOOKING_LABEL,
  ELIGIBILITY_LABEL,
  EMPTY_V02,
  encodeV02,
  V02_FIELD_LABEL,
  type V02Input,
} from "@/strategy/v02/input";
import { departures, departuresV02 } from "@/studio/materiality";
import { needsTechnicalSubstance, technicalSubstanceOutstanding } from "@/studio/v4";

/* ===========================================================================
   STAGE 02 — REFINE

   One compact screen: five fields, the objective as chips, and everything
   else behind Advanced Context.

   WHY THESE FIVE

   `isRunnable()` gates on the objective alone; `missingFields()` adds
   brand, activity and market, which are reported and carried as recorded
   unknowns rather than enforced. Those four plus audience are the whole of
   what the framework needs asked up front. The remaining nine fields have a
   legitimate unknown state the package is explicit about preserving, so
   they sit under the disclosure and stay unknown unless answered.

   NOTHING IS SILENTLY DEFAULTED. An untouched field keeps the value the
   engine reads as "not supplied", and the screen says what is missing
   rather than filling it.

   THE ONE PROMOTED FIELD

   Technical substance moves up beside the objective for the three
   Proof-typical objectives — Product Understanding, Trial and Technical
   Credibility. See the note in `v4.ts`: this is a disclosure rule only, and
   `derive()` reads the field exactly as it always did.
   =========================================================================== */

export interface ObjectiveChip {
  key: string;
  name: string;
  plain: string;
  exploratory: boolean;
  thinEvidence: boolean;
}

export interface ExampleBrief {
  label: string;
  sub: string;
  /** The brief as a COMPLETE input, not only the fields it set. A field
   *  the brief left empty is part of the context the developed answer was
   *  written for, so filling one in is a departure like any other. */
  values: StrategyInput;
  /** Whether a developed proposal exists for it. */
  hasCase: boolean;
}

export function Refine({
  initial,
  initialV02,
  clientQuestion,
  demo,
  example,
  objectives,
  brands,
}: {
  initial: StrategyInput;
  /** Framework v0.2's three optional public inputs. They travel in the same
   *  query string under their own keys and the frozen v0.1 Engine never
   *  sees them. */
  initialV02: V02Input;
  clientQuestion: string;
  /** Set when an approved demonstration brief was loaded. */
  demo: string | null;
  /** The brief itself, where one was loaded, so this screen can tell what
   *  is still the approved example and what has become a custom brief. */
  example?: ExampleBrief | null;
  objectives: ObjectiveChip[];
  brands: { slug: string; name: string }[];
}) {
  const router = useRouter();
  const [input, setInput] = useState<StrategyInput>(initial);
  const [v02, setV02] = useState<V02Input>(initialV02);
  /* Eleven chips each with its own help button was still eleven of each.
     The common five show first, the rest are one control away, and the
     explanation appears once — for whichever objective is selected. */
  const [showAll, setShowAll] = useState(
    () => !!initial.objective && !COMMON.includes(initial.objective),
  );

  const set = <K extends keyof StrategyInput>(key: K, value: StrategyInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: value }));

  const setV = <K extends keyof V02Input>(key: K, value: V02Input[K]) =>
    setV02((prev) => ({ ...prev, [key]: value }));

  const missing = missingFields(input);

  /* WHICH PATHWAY THIS BUTTON OPENS, RECOMPUTED ON EVERY KEYSTROKE.

     A developed consultancy example answers the question its brief asked.
     Change a strategically material value and it stops answering the
     question on screen, so the button stops promising it: it becomes a
     custom analysis, and the Decision Tool runs on what was actually
     supplied. Put the value back and the example pathway returns — which
     falls out of comparing rather than out of remembering what was
     pressed.

     ADDING a value counts too. A brief that leaves the market empty was
     written about a case with no market named; typing one in is new
     strategic context, not a detail. The two fields that are genuinely
     presentation are named in `materiality.ts`, and nowhere else. */
  const changed = example
    ? [
        ...departures(example.values, input).map((k) => FIELD_NAME[k] ?? String(k)),
        /* An approved brief answers none of the v0.2 three, so answering
           one is new strategic context by the same rule. */
        ...departuresV02(EMPTY_V02, v02).map((k) => V02_FIELD_LABEL[k]),
      ]
    : [];
  const onExample = !!example && example.hasCase && changed.length === 0;
  const selected = objectives.find((o) => o.key === input.objective) ?? null;
  const askProof = needsTechnicalSubstance(input);
  const proofOutstanding = technicalSubstanceOutstanding(input);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(encodeInput(input));
    for (const [k, v] of Object.entries(encodeV02(v02))) params.set(k, v);
    if (clientQuestion.trim()) params.set("cq", clientQuestion.trim());
    /* Carried so Discover can check the context against the approved
       brief. It is an identifier, not an answer: Discover compares the
       values and offers nothing if they have changed. */
    if (demo) params.set("demo", demo);
    router.push(`/studio/discover?${params.toString()}`);
  };

  return (
    <div className="sv-dark">
      <header className="sv-bar">
        <a href="/" className="sv-word">TLR.</a>
        <span className="sv-bar__right">
          <a
            className="sv-back"
            href={`/studio${clientQuestion ? `?cq=${encodeURIComponent(clientQuestion)}` : ""}`}
          >
            ← Describe
          </a>
          02 / Refine
        </span>
      </header>

      <form className="sv-refine" onSubmit={submit}>
        <h1 className="sv-h2">Let&rsquo;s define the opportunity.</h1>
        <p className="sv-sub">Confirm the essential context before analysis.</p>

        {/* A loaded brief is shown for confirmation, not treated as fact. */}
        {example && (
          <div className={`sv-demo${onExample ? " sv-demo--example" : " sv-demo--custom"}`}>
            {onExample ? (
              <>
                <strong>A developed example — {example.label}.</strong> These fields are
                the approved brief for a proposal the practice has already developed.
                Review them, then open that proposal. Change any of them and this
                becomes a custom brief that the Decision Tool will analyse itself.
              </>
            ) : example.hasCase ? (
              <>
                <strong>A custom brief.</strong> You changed{" "}
                {changed.join(", ")} from the{" "}
                {example.label} example, so the Decision Tool will analyse what you have
                supplied. The developed proposal was written for the original context
                and is not the answer to this one.
                <button
                  type="button"
                  className="sv-demo__restore"
                  onClick={() => {
                    setInput((p) => ({ ...p, ...example.values }));
                    setV02({ ...EMPTY_V02 });
                  }}
                >
                  Restore the example
                </button>
              </>
            ) : (
              <>
                Context preloaded from an approved demonstration brief. Confirm or
                change anything below — nothing is treated as confirmed until you
                continue.
              </>
            )}
          </div>
        )}

        {clientQuestion && (
          <blockquote className="sv-cq">
            <span>The question</span>
            <p>{clientQuestion}</p>
          </blockquote>
        )}

        <div className="sv-fields">
          <Field label="Brand">
            <input
              className="sv-box"
              list="sv-brands"
              value={input.brand}
              onChange={(e) => {
                const value = e.target.value;
                const match = brands.find((b) => b.name === value);
                setInput((p) => ({
                  ...p,
                  brand: match ? match.slug : value,
                  brandFromAtlas: !!match,
                }));
              }}
              placeholder="Brand or scenario name"
            />
            <datalist id="sv-brands">
              {brands.map((b) => (
                <option key={b.slug} value={b.name} />
              ))}
            </datalist>
          </Field>

          <Field label="Market">
            <input
              className="sv-box"
              value={input.market}
              onChange={(e) => set("market", e.target.value)}
              placeholder="City or region"
            />
          </Field>

          <Field label="Sport / activity">
            <input
              className="sv-box"
              value={input.activity}
              onChange={(e) => set("activity", e.target.value)}
              placeholder="Trail running, motorsport…"
            />
          </Field>

          <Field label="Audience">
            <select
              className="sv-box"
              value={input.commitment}
              onChange={(e) => set("commitment", e.target.value as StrategyInput["commitment"])}
            >
              {(["unknown", "onboarding", "repeat", "core"] as const).map((k) => (
                <option key={k} value={k}>
                  {COMMITMENT_LABEL[k]}
                </option>
              ))}
            </select>
          </Field>
        </div>

        {/* ---- Objective, as chips ---------------------------------------
            Every supported objective is here. The plain-English line is one
            tap away rather than printed under all eleven, which is what
            made the previous screen long. */}
        <p className="sv-qlabel">What should the experience achieve?</p>
        <div className="sv-chips">
          {(showAll ? objectives : objectives.filter((o) => COMMON.includes(o.key))).map(
            (o) => {
              const on = input.objective === o.key;
              return (
                <button
                  key={o.key}
                  type="button"
                  className={`sv-chip${on ? " sv-chip--on" : ""}`}
                  aria-pressed={on}
                  onClick={() => set("objective", on ? null : o.key)}
                >
                  {o.name}
                  {o.exploratory && <i className="sv-chip__flag">exploratory</i>}
                  {o.thinEvidence && <i className="sv-chip__flag">thin evidence</i>}
                </button>
              );
            },
          )}
          {!showAll && (
            <button
              type="button"
              className="sv-chip sv-chip--more"
              onClick={() => setShowAll(true)}
            >
              More objectives
              <i className="sv-chip__flag">
                +{objectives.length - objectives.filter((o) => COMMON.includes(o.key)).length}
              </i>
            </button>
          )}
        </div>

        {/* One explanation, for the objective actually chosen — rather than
            eleven help buttons for eleven options nobody has picked yet. */}
        {selected && (
          <p className="sv-selected">
            <span>{selected.name}</span>
            {selected.plain}
          </p>
        )}

        {/* ---- The one conditional field ------------------------------- */}
        {askProof && (
          <div className={`sv-conditional${proofOutstanding ? " sv-conditional--open" : ""}`}>
            <p className="sv-conditional__q">
              Is there documented technical substance behind the product?
            </p>
            <p className="sv-conditional__why">
              This objective rests on proof, so the framework reads this directly. If it
              is not documented, leave it unknown — it will not be assumed.
            </p>
            <div className="sv-choices">
              {(["yes", "no", "unknown"] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  className={`sv-chip${input.proofCapability === k ? " sv-chip--on" : ""}`}
                  aria-pressed={input.proofCapability === k}
                  onClick={() => set("proofCapability", k)}
                >
                  {CAPABILITY_LABEL[k]}
                </button>
              ))}
            </div>
            {proofOutstanding && (
              <p className="sv-conditional__flag">
                Unanswered — the framework will not make proof the leading layer on
                an assumption, so no configuration can be recommended until this is
                documented.
              </p>
            )}
          </div>
        )}

        {/* ---- Advanced context ---------------------------------------- */}
        <details className="sv-advanced">
          <summary>
            Advanced context
            <span className="sv-advanced__count">
              optional · left unknown unless answered
            </span>
          </summary>
          <div className="sv-advanced__body">
            <div className="sv-fields">
              <Field label="Known for">
                <input
                  className="sv-box"
                  value={input.brandRole}
                  onChange={(e) => set("brandRole", e.target.value)}
                />
              </Field>
              <Field label="Cultural role">
                <input
                  className="sv-box"
                  value={input.culturalRole}
                  onChange={(e) => set("culturalRole", e.target.value)}
                />
              </Field>
              <Field label="Price point">
                <select
                  className="sv-box"
                  value={input.price}
                  onChange={(e) => set("price", e.target.value as StrategyInput["price"])}
                >
                  {(["unknown", "accessible", "mid", "premium"] as const).map((k) => (
                    <option key={k} value={k}>{PRICE_LABEL[k]}</option>
                  ))}
                </select>
              </Field>
              <Field label="Secondary objective">
                <select
                  className="sv-box"
                  value={input.objectiveSecondary ?? ""}
                  onChange={(e) => set("objectiveSecondary", e.target.value || null)}
                >
                  <option value="">None</option>
                  {objectives
                    .filter((o) => o.key !== input.objective)
                    .map((o) => (
                      <option key={o.key} value={o.key}>{o.name}</option>
                    ))}
                </select>
              </Field>
            </div>
            <Field label="Brand positioning">
              <input
                className="sv-box"
                placeholder="How the brand describes its own position"
                value={v02.brandPositioning}
                onChange={(e) => setV("brandPositioning", e.target.value)}
              />
            </Field>
            <p className="sv-note">
              Quoted as the brand&rsquo;s own statement, never inferred from the store,
              the price or the culture. Where the research or an agent run already has
              it, it is carried across rather than asked again.
            </p>

            <fieldset className="sv-group">
              <legend className="sv-group__legend">Experience access</legend>
              <p className="sv-note">
                Three separate questions, not three alternatives. Free entry with
                optional booked slots is an ordinary answer.
              </p>
              <div className="sv-fields">
                <Field label="Who may take part">
                  <select
                    className="sv-box"
                    value={v02.accessEligibility}
                    onChange={(e) =>
                      setV("accessEligibility", e.target.value as V02Input["accessEligibility"])
                    }
                  >
                    {(["unknown", "open", "member", "invited", "qualified"] as const).map(
                      (k) => (
                        <option key={k} value={k}>{ELIGIBILITY_LABEL[k]}</option>
                      ),
                    )}
                  </select>
                </Field>
                <Field label="How a place is reserved">
                  <select
                    className="sv-box"
                    value={v02.accessBooking}
                    onChange={(e) =>
                      setV("accessBooking", e.target.value as V02Input["accessBooking"])
                    }
                  >
                    {(["unknown", "walk-up", "booked", "both"] as const).map((k) => (
                      <option key={k} value={k}>{BOOKING_LABEL[k]}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Free or paid">
                  <select
                    className="sv-box"
                    value={input.paid}
                    onChange={(e) => set("paid", e.target.value as StrategyInput["paid"])}
                  >
                    {(["unknown", "free", "paid", "mixed"] as const).map((k) => (
                      <option key={k} value={k}>{PAID_LABEL[k]}</option>
                    ))}
                  </select>
                </Field>
                <Field label="A premium space inside it">
                  <select
                    className="sv-box"
                    value={input.premiumIntent}
                    onChange={(e) =>
                      set("premiumIntent", e.target.value as StrategyInput["premiumIntent"])
                    }
                  >
                    {(["unknown", "yes", "no"] as const).map((k) => (
                      <option key={k} value={k}>{PREMIUM_LABEL[k]}</option>
                    ))}
                  </select>
                </Field>
              </div>
            </fieldset>

            <Field label="Anything specific about this market">
              <textarea
                className="sv-box sv-box--area"
                rows={2}
                value={input.marketNote}
                onChange={(e) => set("marketNote", e.target.value)}
              />
            </Field>
            {!askProof && (
              <Field label="Documented technical substance">
                <select
                  className="sv-box"
                  value={input.proofCapability}
                  onChange={(e) =>
                    set("proofCapability", e.target.value as StrategyInput["proofCapability"])
                  }
                >
                  {(["unknown", "yes", "no"] as const).map((k) => (
                    <option key={k} value={k}>{CAPABILITY_LABEL[k]}</option>
                  ))}
                </select>
              </Field>
            )}
          </div>
        </details>

        {/* ---- What is still missing, in the user's words -------------- */}
        {missing.length > 0 && (
          <p className="sv-missing">
            <span>Still needed</span>
            {missing.join(" · ")}
            {!input.objective && (
              <i>
                An objective is required before anything can be derived — the framework
                will not choose one.
              </i>
            )}
          </p>
        )}

        <button type="submit" className="sv-go" disabled={!input.objective}>
          {onExample ? "Review & analyse example" : "Review & analyse"}
          <span aria-hidden>→</span>
        </button>
      </form>
    </div>
  );
}

/** The fields a brief sets, named the way the form names them. Kept here
 *  rather than imported, because `assessment.ts` reaches the framework
 *  package and therefore `node:fs`, which a client bundle cannot. The same
 *  reason `visual-search.ts` is split from `references.ts`. */
const FIELD_NAME: Partial<Record<keyof StrategyInput, string>> = {
  brand: "the brand",
  brandFromAtlas: "the brand source",
  activity: "the activity",
  commitment: "the audience commitment",
  market: "the market",
  marketNote: "the market note",
  objective: "the objective",
  objectiveSecondary: "the secondary objective",
  proofCapability: "documented technical substance",
  price: "the price position",
  paid: "paid or free",
  premiumIntent: "the premium intent",
  brandRole: "the brand's role",
  culturalRole: "the cultural role",
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="sv-field">
      <span className="sv-field__label">{label}</span>
      {children}
    </label>
  );
}

/* The five a consultant reaches for most. The other six stay one control
   away — every supported objective remains selectable, which matters more
   than the tidiness of the first row. */
const COMMON = [
  "OBJ-PRODUCT-UNDERSTANDING",
  "OBJ-TECH-CREDIBILITY",
  "OBJ-PARTICIPATION",
  "OBJ-CULTURAL-RELEVANCE",
  "OBJ-TRIAL",
];
