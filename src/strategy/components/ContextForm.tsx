"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import {
  CAPABILITY_LABEL,
  COMMITMENT_LABEL,
  PAID_LABEL,
  PREMIUM_LABEL,
  PRICE_LABEL,
  encodeInput,
  missingFields,
  type Capability,
  type Commitment,
  type PaidStance,
  type PremiumIntent,
  type PriceStance,
  type StrategyInput,
} from "@/strategy/engine/input";

/* ===========================================================================
   The input layer.

   WHY THIS IS THE ONLY CLIENT COMPONENT IN THE SYSTEM

   Everything downstream of it is a server component reading the query
   string. The form's whole job is to build that query string, so it is the
   one place that needs to hold state in a browser — and the framework
   records, the engine and every derivation stay on the server.

   WHAT THE FORM IS CAREFUL ABOUT

   **Unknown is a first-class answer.** Every field offers it, it is the
   default on the four that the package says must never be inferred, and
   choosing it is not a failure to complete the form — the Brief carries it
   into 09 Uncertainty, by name, with what would resolve it.

   **The context conditions are switches, not statements.** They arrive on,
   because the package marks five of them accepted, and the reader can turn
   any of them off. Value Tension cannot be switched because it has no
   direction to be switched into; it shows its invariant instead. Presenting
   a watch variable as an immovable truth is the thing this screen is most
   at risk of doing.
   =========================================================================== */

export interface ConditionOption {
  key: string;
  name: string;
  meaning: string;
  status: string;
  directional: boolean;
  invariant: string;
}

export interface ObjectiveOption {
  key: string;
  name: string;
  isDefault: boolean;
  status: string | null;
  thinEvidence: boolean;
  defaultSuccessStage: string | null;
}

export interface BrandOption {
  slug: string;
  name: string;
}

function Choice<T extends string>({
  name,
  value,
  current,
  onChange,
  children,
}: {
  name: string;
  value: T;
  current: T;
  onChange: (v: T) => void;
  children: React.ReactNode;
}) {
  const on = current === value;
  return (
    <label className={`schoice${on ? " schoice--on" : ""}`}>
      <input
        type="radio"
        name={name}
        value={value}
        checked={on}
        onChange={() => onChange(value)}
      />
      {children}
    </label>
  );
}

export function ContextForm({
  initial,
  objectives,
  conditions,
  brands,
  hints,
}: {
  initial: StrategyInput;
  objectives: ObjectiveOption[];
  conditions: ConditionOption[];
  brands: BrandOption[];
  /** The package's own `if_unknown` sentence per input field. */
  hints: Record<string, string>;
}) {
  const router = useRouter();
  const [input, setInput] = useState<StrategyInput>(initial);

  const set = <K extends keyof StrategyInput>(key: K, value: StrategyInput[K]) =>
    setInput((prev) => ({ ...prev, [key]: value }));

  const missing = useMemo(() => missingFields(input), [input]);
  const defaults = objectives.filter((o) => o.isDefault);
  const exploratory = objectives.filter((o) => !o.isDefault);

  const toggleCondition = (key: string) => {
    setInput((prev) => ({
      ...prev,
      conditionsOff: prev.conditionsOff.includes(key)
        ? prev.conditionsOff.filter((k) => k !== key)
        : [...prev.conditionsOff, key],
    }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/strategy/diagnosis?${encodeInput(input)}`);
  };

  return (
    <form className="sform" onSubmit={submit}>
      {/* ---- BRAND ------------------------------------------------------- */}
      <fieldset className="sfieldset">
        <legend className="sfieldset__legend">Brand</legend>
        <p className="sfieldset__hint">
          Pick a brand the Atlas holds records for, or type a scenario brand. Either
          way the framework sees only what you enter here — selecting an Atlas brand
          shows its evidence beside the diagnosis as context, and never turns that
          evidence into a rule.
        </p>

        <div className="sfield">
          <label className="sfield__label" htmlFor="brand-atlas">
            From the Atlas
          </label>
          <select
            id="brand-atlas"
            className="sselect"
            value={input.brandFromAtlas ? input.brand : ""}
            onChange={(e) => {
              const slug = e.target.value;
              if (!slug) {
                setInput((p) => ({ ...p, brand: "", brandFromAtlas: false }));
              } else {
                setInput((p) => ({ ...p, brand: slug, brandFromAtlas: true }));
              }
            }}
          >
            <option value="">— a scenario brand instead —</option>
            {brands.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.name}
              </option>
            ))}
          </select>
        </div>

        {!input.brandFromAtlas && (
          <div className="sfield">
            <label className="sfield__label" htmlFor="brand-name">
              Scenario brand name
            </label>
            <input
              id="brand-name"
              className="sinput"
              value={input.brand}
              placeholder="A specialty running brand"
              onChange={(e) => set("brand", e.target.value)}
            />
          </div>
        )}

        <div className="sfield">
          <label className="sfield__label" htmlFor="brand-role">
            Current role and existing experience baseline
          </label>
          <input
            id="brand-role"
            className="sinput"
            value={input.brandRole}
            placeholder="One established retail hub; free weekly store runs"
            onChange={(e) => set("brandRole", e.target.value)}
          />
        </div>

        <div className="sfield">
          <span className="sfield__label">
            Proof capability — technical substance that could be made operable
          </span>
          <div className="schoices">
            {(["yes", "no", "unknown"] as Capability[]).map((c) => (
              <Choice
                key={c}
                name="proof"
                value={c}
                current={input.proofCapability}
                onChange={(v) => set("proofCapability", v)}
              >
                {CAPABILITY_LABEL[c]}
              </Choice>
            ))}
          </div>
          <p className="srule mt-2">{hints.Brand}</p>
        </div>

        <div className="sfield">
          <label className="sfield__label" htmlFor="brand-culture">
            Cultural role — local, global, collaboration, archive, identity
          </label>
          <input
            id="brand-culture"
            className="sinput"
            value={input.culturalRole}
            placeholder="Leave blank where it is not documented"
            onChange={(e) => set("culturalRole", e.target.value)}
          />
        </div>
      </fieldset>

      {/* ---- ACTIVITY ---------------------------------------------------- */}
      <fieldset className="sfieldset">
        <legend className="sfieldset__legend">Activity</legend>
        <p className="sfieldset__hint">
          Participation differs by activity and by commitment, and there is no single
          performance consumer. Where the split is not known it stays unknown — the
          system will not import another activity&rsquo;s profile.
        </p>

        <div className="sfield">
          <label className="sfield__label" htmlFor="activity">
            Activity type
          </label>
          <input
            id="activity"
            className="sinput"
            value={input.activity}
            placeholder="Trail running"
            onChange={(e) => set("activity", e.target.value)}
          />
        </div>

        <div className="sfield">
          <span className="sfield__label">Commitment profile</span>
          <div className="schoices">
            {(["onboarding", "repeat", "core", "unknown"] as Commitment[]).map((c) => (
              <Choice
                key={c}
                name="commit"
                value={c}
                current={input.commitment}
                onChange={(v) => set("commitment", v)}
              >
                {COMMITMENT_LABEL[c]}
              </Choice>
            ))}
          </div>
          <p className="srule mt-2">{hints.Activity}</p>
        </div>
      </fieldset>

      {/* ---- MARKET ------------------------------------------------------ */}
      <fieldset className="sfieldset">
        <legend className="sfieldset__legend">Market</legend>
        <p className="sfieldset__hint">
          Anything you supply here is a Scenario Input. The Atlas does not hold market
          baselines, so this is yours to state and the Brief labels it as such.
        </p>

        <div className="sfield">
          <label className="sfield__label" htmlFor="market">
            Geography or market
          </label>
          <input
            id="market"
            className="sinput"
            value={input.market}
            placeholder="Vancouver"
            onChange={(e) => set("market", e.target.value)}
          />
        </div>

        <div className="sfield">
          <label className="sfield__label" htmlFor="market-note">
            Local retail, participation or cultural context
          </label>
          <input
            id="market-note"
            className="sinput"
            value={input.marketNote}
            placeholder="Several brands already run free weekly store runs"
            onChange={(e) => set("marketNote", e.target.value)}
          />
          <p className="srule mt-2">{hints.Market}</p>
        </div>
      </fieldset>

      {/* ---- OBJECTIVE --------------------------------------------------- */}
      <fieldset className="sfieldset">
        <legend className="sfieldset__legend">Strategic objective</legend>
        <p className="sfieldset__hint">
          One primary objective, and optionally one secondary. Never three — the
          framework allows at most two explicit objectives, and only two layers can be
          co-primary.
        </p>

        <div className="sfield">
          <label className="sfield__label" htmlFor="objective">
            Primary objective
          </label>
          <select
            id="objective"
            className="sselect"
            value={input.objective ?? ""}
            onChange={(e) => set("objective", e.target.value || null)}
          >
            <option value="">— choose one —</option>
            <optgroup label="Default objective families">
              {defaults.map((o) => (
                <option key={o.key} value={o.key}>
                  {o.name}
                  {o.thinEvidence ? "  (thin evidence)" : ""}
                </option>
              ))}
            </optgroup>
            <optgroup label="Custom / Exploratory — no evidence base">
              {exploratory.map((o) => (
                <option key={o.key} value={o.key}>
                  {o.name}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <div className="sfield">
          <label className="sfield__label" htmlFor="objective2">
            Secondary objective — optional
          </label>
          <select
            id="objective2"
            className="sselect"
            value={input.objectiveSecondary ?? ""}
            onChange={(e) => set("objectiveSecondary", e.target.value || null)}
          >
            <option value="">— none —</option>
            {objectives
              .filter((o) => o.key !== input.objective)
              .map((o) => (
                <option key={o.key} value={o.key}>
                  {o.name}
                </option>
              ))}
          </select>
          <p className="srule mt-2">
            Awareness sits under Custom / Exploratory. It can be chosen, and the Brief
            will say that no evidence base exists for typical configurations under it.
          </p>
        </div>
      </fieldset>

      {/* ---- VALUE POSITION ---------------------------------------------- */}
      <fieldset className="sfieldset">
        <legend className="sfieldset__legend">Value position</legend>
        <p className="sfieldset__hint">
          An open input. Premium is never an outcome of proof or culture, and nothing
          here is inferred from either — unknown is the honest answer wherever the
          brand has not stated a position.
        </p>

        <div className="sfield">
          <span className="sfield__label">Price / accessibility stance</span>
          <div className="schoices">
            {(["accessible", "mid", "premium", "unknown"] as PriceStance[]).map((c) => (
              <Choice key={c} name="price" value={c} current={input.price} onChange={(v) => set("price", v)}>
                {PRICE_LABEL[c]}
              </Choice>
            ))}
          </div>
        </div>

        <div className="sfield">
          <span className="sfield__label">Paid or free participation</span>
          <div className="schoices">
            {(["free", "paid", "mixed", "unknown"] as PaidStance[]).map((c) => (
              <Choice key={c} name="paid" value={c} current={input.paid} onChange={(v) => set("paid", v)}>
                {PAID_LABEL[c]}
              </Choice>
            ))}
          </div>
        </div>

        <div className="sfield">
          <span className="sfield__label">Premium-space intent</span>
          <div className="schoices">
            {(["yes", "no", "unknown"] as PremiumIntent[]).map((c) => (
              <Choice
                key={c}
                name="space"
                value={c}
                current={input.premiumIntent}
                onChange={(v) => set("premiumIntent", v)}
              >
                {PREMIUM_LABEL[c]}
              </Choice>
            ))}
          </div>
          <p className="srule mt-2">{hints["Value Position"]}</p>
        </div>
      </fieldset>

      {/* ---- CONTEXT CONDITIONS ------------------------------------------ */}
      <fieldset className="sfieldset">
        <legend className="sfieldset__legend">Context conditions</legend>
        <p className="sfieldset__hint">
          Watch variables, not universal truths. They arrive switched on because the
          research treats them as accepted, and switching one off changes what the
          system treats as baseline. Turn off anything that does not describe this
          market.
        </p>

        <div className="scond">
          {conditions.map((c) => {
            const off = input.conditionsOff.includes(c.key);
            const cls = !c.directional
              ? "scond__item scond__item--weak"
              : off
                ? "scond__item scond__item--off"
                : "scond__item scond__item--on";
            if (!c.directional) {
              return (
                <div key={c.key} className={cls}>
                  <span aria-hidden className="scond__box" />
                  <span className="scond__name">{c.name}</span>
                  <span className="scond__meaning">{c.invariant}</span>
                  <span className="scond__status">{c.status}</span>
                </div>
              );
            }
            return (
              <label key={c.key} className={cls}>
                <input
                  type="checkbox"
                  checked={!off}
                  onChange={() => toggleCondition(c.key)}
                />
                <span aria-hidden className="scond__box" />
                <span className="scond__name">{c.name}</span>
                <span className="scond__meaning">{c.meaning}</span>
                <span className="scond__status">
                  {off ? "switched off for this scenario" : c.status}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* ---- SUBMIT ------------------------------------------------------ */}
      <div className="border-t border-rule pt-6">
        {missing.length > 0 && (
          <p className="mb-4 max-w-[60ch] text-[13px] leading-relaxed text-graphite">
            Still to supply: {missing.join(", ")}.{" "}
            {input.objective
              ? "Everything except the objective may be left blank — the system records it as unknown and carries it into the Brief."
              : "A primary objective is the one field the system cannot work without."}
          </p>
        )}
        <button type="submit" className="btn-primary" disabled={!input.objective}>
          Diagnose
        </button>
      </div>
    </form>
  );
}
