"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { encodeInput, type StrategyInput } from "@/strategy/engine/input";
import { truncateConfirmed, type StepField, type StepKey } from "@/studio/steps";

/* ===========================================================================
   One question on screen, and nothing else.

   THE ONLY CLIENT CODE IN THE STUDIO.

   Everything else — the transcript, the missing-information panel, the
   recommendation — is a server component reading the query string, which is
   what keeps the consultation shareable and keeps the engine on the server.
   This component exists because a question needs controls, and it holds
   exactly one step's answers before handing them back to the URL.

   It never calls the engine and never decides anything. It collects, then
   navigates.
   =========================================================================== */

export interface BrandOption {
  slug: string;
  name: string;
}

export interface ObjectiveOption {
  key: string;
  name: string;
  isDefault: boolean;
  thinEvidence: boolean;
  note: string | null;
}

export interface ConditionOption {
  key: string;
  name: string;
  meaning: string;
  directional: boolean;
  invariant: string | null;
}

/* `fields` rather than the whole `Step`: a Step carries its own `answered`
   predicate, and a function cannot cross the server/client boundary. Passing
   the serialisable half is also the honest interface — this component needs
   the controls to render and nothing else about the step. */

export function StepForm({
  fields,
  stepKey,
  initial,
  clientQuestion,
  confirmed,
  nextKey,
  brands,
  objectives,
  conditions,
}: {
  fields: StepField[];
  stepKey: StepKey;
  initial: StrategyInput;
  clientQuestion: string;
  /** Steps the consultant has walked through so far. */
  confirmed: StepKey[];
  /** Null on the last step, which goes to the recommendation instead. */
  nextKey: StepKey | null;
  brands: BrandOption[];
  objectives: ObjectiveOption[];
  conditions: ConditionOption[];
}) {
  const router = useRouter();
  const [input, setInput] = useState<StrategyInput>(initial);
  const [question, setQuestion] = useState(clientQuestion);

  const set = <K extends keyof StrategyInput>(key: K, value: StrategyInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: value }));

  /* Did this step's answer actually change? Comparing the encodings is the
     honest test: it is the same string the engine reads, so anything the
     engine would see differently counts, and a re-typed identical value
     does not. */
  const changed = () =>
    encodeInput(input) !== encodeInput(initial) || question.trim() !== clientQuestion.trim();

  /* Confirming this step, and — where an earlier answer has just changed —
     dropping every later step from the confirmed list so the consultant
     walks through them again rather than carrying them silently. */
  const nextConfirmed = (): StepKey[] => {
    const base = changed() ? truncateConfirmed(confirmed, stepKey) : confirmed;
    return base.includes(stepKey) ? base : [...base, stepKey];
  };

  const params = (opts: { confirm: boolean }) => {
    const p = new URLSearchParams(encodeInput(input));
    if (question.trim()) p.set("cq", question.trim());
    const list = opts.confirm ? nextConfirmed() : confirmed;
    if (list.length) p.set("confirmed", list.join(","));
    return p;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = params({ confirm: true });
    if (nextKey) {
      p.set("step", nextKey);
      router.push(`/studio?${p.toString()}`);
    } else {
      /* The recommendation reads the engine's own parameters only — the
         transcript's bookkeeping does not travel with it. */
      const r = new URLSearchParams(encodeInput(input));
      if (question.trim()) r.set("cq", question.trim());
      router.push(`/studio/recommendation?${r.toString()}`);
    }
  };

  const go = (to: string) => {
    const r = new URLSearchParams(encodeInput(input));
    if (question.trim()) r.set("cq", question.trim());
    router.push(`${to}?${r.toString()}`);
  };

  return (
    <form className="st-form" onSubmit={submit}>
      {fields.map((field) => {
        const id = `f-${field.name}`;

        /* ---- the client's question -------------------------------------
           A brief field. It is recorded and displayed verbatim and is never
           read by the engine, which is why it is the one textarea here that
           does not map to a `StrategyInput` key. */
        if (field.name === "cq") {
          return (
            <div key={field.name} className="st-field">
              <label className="st-field__label" htmlFor={id}>
                {field.label}
              </label>
              {field.plain && <p className="st-field__plain">{field.plain}</p>}
              <textarea
                id={id}
                className="st-input st-input--area"
                rows={5}
                value={question}
                placeholder={field.placeholder}
                onChange={(e) => setQuestion(e.target.value)}
              />
            </div>
          );
        }

        if (field.kind === "brand") {
          return (
            <div key={field.name} className="st-field">
              <label className="st-field__label" htmlFor={id}>
                {field.label}
              </label>
              {field.plain && <p className="st-field__plain">{field.plain}</p>}
              <input
                id={id}
                className="st-input"
                list="studio-brands"
                value={input.brand}
                placeholder={field.placeholder}
                onChange={(e) => {
                  const value = e.target.value;
                  const match = brands.find((b) => b.name === value);
                  setInput((prev) => ({
                    ...prev,
                    brand: match ? match.slug : value,
                    brandFromAtlas: !!match,
                  }));
                }}
              />
              <datalist id="studio-brands">
                {brands.map((b) => (
                  <option key={b.slug} value={b.name} />
                ))}
              </datalist>
              <p className="st-field__hint">
                A brand already in the Atlas brings its research records with it, shown
                beside the diagnosis as context. Any other name is treated identically
                by the engine.
              </p>
            </div>
          );
        }

        if (field.kind === "text" || field.kind === "textarea") {
          const value = String(input[field.name as keyof StrategyInput] ?? "");
          return (
            <div key={field.name} className="st-field">
              <label className="st-field__label" htmlFor={id}>
                {field.label}
                {field.optional && <span className="st-field__opt">optional</span>}
              </label>
              {field.plain && <p className="st-field__plain">{field.plain}</p>}
              {field.kind === "textarea" ? (
                <textarea
                  id={id}
                  className="st-input st-input--area"
                  rows={3}
                  value={value}
                  placeholder={field.placeholder}
                  onChange={(e) =>
                    set(field.name as keyof StrategyInput, e.target.value as never)
                  }
                />
              ) : (
                <input
                  id={id}
                  className="st-input"
                  value={value}
                  placeholder={field.placeholder}
                  onChange={(e) =>
                    set(field.name as keyof StrategyInput, e.target.value as never)
                  }
                />
              )}
            </div>
          );
        }

        if (field.kind === "choice") {
          const value = String(input[field.name as keyof StrategyInput] ?? "");
          return (
            <fieldset key={field.name} className="st-field">
              <legend className="st-field__label">{field.label}</legend>
              {field.plain && <p className="st-field__plain">{field.plain}</p>}
              <div className="st-choices">
                {(field.options ?? []).map((o) => (
                  <label
                    key={o.value}
                    className={`st-choice${value === o.value ? " st-choice--on" : ""}`}
                  >
                    <input
                      type="radio"
                      name={field.name}
                      value={o.value}
                      checked={value === o.value}
                      onChange={() =>
                        set(field.name as keyof StrategyInput, o.value as never)
                      }
                    />
                    <span>{o.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          );
        }

        if (field.kind === "objective") {
          const primary = field.name === "objective";
          const value = (primary ? input.objective : input.objectiveSecondary) ?? "";
          return (
            <fieldset key={field.name} className="st-field">
              <legend className="st-field__label">
                {field.label}
                {field.optional && <span className="st-field__opt">optional</span>}
              </legend>
              {field.plain && <p className="st-field__plain">{field.plain}</p>}
              <div className="st-objectives">
                {field.optional && (
                  <label className={`st-choice${value === "" ? " st-choice--on" : ""}`}>
                    <input
                      type="radio"
                      name={field.name}
                      checked={value === ""}
                      onChange={() => set("objectiveSecondary", null)}
                    />
                    <span>None</span>
                  </label>
                )}
                {objectives.map((o) => {
                  const on = value === o.key;
                  /* The same objective cannot be both primary and secondary;
                     offering it twice would produce a contradiction the
                     engine would then have to resolve silently. */
                  const taken = !primary && input.objective === o.key;
                  return (
                    <label
                      key={o.key}
                      className={`st-objective${on ? " st-objective--on" : ""}${
                        taken ? " st-objective--off" : ""
                      }`}
                    >
                      <input
                        type="radio"
                        name={field.name}
                        value={o.key}
                        checked={on}
                        disabled={taken}
                        onChange={() =>
                          primary
                            ? setInput((prev) => ({
                                ...prev,
                                objective: o.key,
                                objectiveSecondary:
                                  prev.objectiveSecondary === o.key
                                    ? null
                                    : prev.objectiveSecondary,
                              }))
                            : set("objectiveSecondary", o.key)
                        }
                      />
                      <span className="st-objective__name">{o.name}</span>
                      {!o.isDefault && (
                        <span className="st-objective__flag">exploratory only</span>
                      )}
                      {o.thinEvidence && (
                        <span className="st-objective__flag">thin evidence</span>
                      )}
                      {o.note && <span className="st-objective__note">{o.note}</span>}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          );
        }

        if (field.kind === "conditions") {
          return (
            <fieldset key={field.name} className="st-field">
              <legend className="st-field__label">{field.label}</legend>
              <div className="st-conditions">
                {conditions.map((c) => {
                  /* A non-directional condition has no state to be in. The
                     package marks one "weak / open"; printing a switch for
                     it would invite a choice that means nothing. */
                  if (!c.directional) {
                    return (
                      <div key={c.key} className="st-condition st-condition--fixed">
                        <p className="st-condition__name">{c.name}</p>
                        <p className="st-condition__meaning">{c.invariant ?? c.meaning}</p>
                        <p className="st-condition__fixed">
                          No direction to switch — carried as an invariant.
                        </p>
                      </div>
                    );
                  }
                  const off = input.conditionsOff.includes(c.key);
                  return (
                    <label
                      key={c.key}
                      className={`st-condition${off ? " st-condition--off" : ""}`}
                    >
                      <input
                        type="checkbox"
                        checked={!off}
                        onChange={() =>
                          set(
                            "conditionsOff",
                            off
                              ? input.conditionsOff.filter((k) => k !== c.key)
                              : [...input.conditionsOff, c.key],
                          )
                        }
                      />
                      <span className="st-condition__name">{c.name}</span>
                      <span className="st-condition__meaning">{c.meaning}</span>
                      <span className="st-condition__state">
                        {off ? "Does not apply here" : "Applies"}
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          );
        }

        return null;
      })}

      <div className="st-actions">
        <button type="submit" className="tlr-btn">
          {nextKey ? "Continue" : "See the recommendation"}
        </button>
        {nextKey && (
          <button type="button" className="st-skip" onClick={() => go("/studio/recommendation")}>
            Skip ahead to the recommendation
          </button>
        )}
      </div>
    </form>
  );
}
