import Link from "next/link";
import type { ReactNode } from "react";

import type { FrameworkManifest } from "@/strategy/framework/types";
import { STRATEGY_STEPS, stepHref, type StrategyInput } from "@/strategy/engine/input";
import type { Derived } from "@/strategy/engine/types";
import { ARCHETYPE_WARNING, SCENARIO_WARNING } from "@/strategy/public-copy";

/* ===========================================================================
   The pieces every Strategy page is built from.

   One idea runs through all of them: a derived value is never shown without
   the rule that produced it. `DerivedValue` is the shape — a quiet label, an
   editorial line, and the approved sentence set smaller behind a vertical
   mark. Everything else on these pages is a variation of it.
   =========================================================================== */

/** The step rail. Sequence, not progress — see the note in globals.css. */
export function StepRail({
  current,
  input,
}: {
  current: string;
  input: StrategyInput;
}) {
  return (
    <nav className="sflow" aria-label="Decision steps">
      {STRATEGY_STEPS.map((step, i) => {
        const now = step.href === current;
        const index = STRATEGY_STEPS.findIndex((s) => s.href === current);
        const done = i < index;
        return (
          <span key={step.href} className="flex items-center">
            {i > 0 && (
              <span aria-hidden className="sflow__sep">
                ▸
              </span>
            )}
            {now ? (
              <span className="sflow__step sflow__step--now" aria-current="step">
                {step.short}
              </span>
            ) : (
              <Link
                href={stepHref(step.href, input)}
                className={`sflow__step${done ? " sflow__step--done" : ""}`}
              >
                {step.short}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

/** A numbered block. The numbering is the Brief's own, so a block on the
 *  Diagnosis page and the same block inside the Brief carry one number. */
export function Block({
  num,
  title,
  note,
  children,
  id,
}: {
  num?: string;
  title: string;
  note?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section className="sblock" id={id}>
      <header className="sblock__head">
        {num && <span className="sblock__num">{num}</span>}
        <h2 className="sblock__title">{title}</h2>
        {note && <span className="sblock__note">{note}</span>}
      </header>
      {children}
    </section>
  );
}

/** The quoted rule under a derived value. */
export function Rule({ children, from }: { children: ReactNode; from?: string }) {
  if (!children) return null;
  return (
    <p className="srule">
      {children}
      {from && <span className="srule__from">{from}</span>}
    </p>
  );
}

export function DerivedValue({
  label,
  value,
  mono = false,
  children,
}: {
  label: string;
  value: ReactNode;
  mono?: boolean;
  children?: ReactNode;
}) {
  return (
    <div className="sderived">
      <span className="sderived__label">{label}</span>
      <p className={`sderived__value${mono ? " sderived__value--mono" : ""}`}>{value}</p>
      {children}
    </div>
  );
}

/** The commonest case: a `Derived<T>` straight from the engine. */
export function DerivedField<T extends ReactNode>({
  label,
  field,
  mono = false,
}: {
  label: string;
  field: Derived<T>;
  mono?: boolean;
}) {
  return (
    <DerivedValue label={label} value={field.value} mono={mono}>
      <Rule from={field.source}>{field.because}</Rule>
    </DerivedValue>
  );
}

/** The two warnings. They say different things and must never blur into one
 *  another, so they are drawn differently and worded in full every time. */
export function TestArchetypeBanner() {
  return (
    <div className="sbanner" role="note">
      <span className="sbanner__label">System test · no final brand assigned</span>
      <p className="sbanner__text">{ARCHETYPE_WARNING}</p>
    </div>
  );
}

export function ScenarioBanner() {
  return (
    <div className="sbanner sbanner--scenario" role="note">
      <span className="sbanner__label">Scenario Input · future demonstration</span>
      <p className="sbanner__text">{SCENARIO_WARNING}</p>
    </div>
  );
}

/** What a step shows when there is nothing to derive. Never an empty
 *  framework and never a half-drawn one. */
export function Blocked({
  reason,
  input,
}: {
  reason: string | null;
  input: StrategyInput;
}) {
  return (
    <div className="rounded-[var(--radius-card)] border border-dashed border-rule-strong bg-paper-sunk px-6 py-12 text-center">
      <p className="label-lg" style={{ color: "var(--ink)" }}>
        Nothing to derive yet
      </p>
      <p className="mx-auto mt-3 max-w-[52ch] text-[13.5px] leading-relaxed text-graphite">
        {reason ?? "No primary strategic objective has been chosen."}
      </p>
      <p className="mt-6">
        <Link href={stepHref("/strategy/new", input)} className="btn-primary">
          Define the context
        </Link>
      </p>
    </div>
  );
}

/** The provenance disclosure at the foot of every derived page.
 *
 *  It carries the package version and the framework's standing invariants.
 *  It is the only place on these pages where package metadata appears —
 *  everything above it is in the reader's language. */
export function FrameworkProvenance({
  manifest,
  invariants,
  problems = [],
  children,
}: {
  manifest: FrameworkManifest | null;
  invariants: string[];
  problems?: string[];
  children?: ReactNode;
}) {
  return (
    <details className="rounded-[var(--radius-card)] border border-rule bg-paper-sunk px-5 py-4">
      <summary className="label-lg cursor-pointer" style={{ color: "var(--ink)" }}>
        Where this comes from
      </summary>
      <div className="mt-4 grid gap-5 text-[13px] leading-relaxed text-graphite">
        {children}

        {invariants.length > 0 && (
          <div>
            <p className="label mb-2">What holds on every page of this system</p>
            <ul className="slist">
              {invariants.map((i) => (
                <li key={i.slice(0, 40)}>{i}</li>
              ))}
            </ul>
          </div>
        )}

        {manifest && (
          <div>
            <p className="label mb-2">Framework version</p>
            <p className="data">{manifest.packageVersion}</p>
            <p className="mt-2">
              {Object.entries(manifest.versions).map(([, v]) => (
                <span key={v} className="mr-4 inline-block">
                  {v}
                </span>
              ))}
            </p>
            <p className="mt-2">
              Research Core was not modified to produce it, and no new research was
              performed for it.
            </p>
          </div>
        )}

        {problems.length > 0 && (
          <div>
            <p className="label mb-2">Problems reading the package</p>
            <ul className="slist">
              {problems.map((p) => (
                <li key={p.slice(0, 40)}>{p}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </details>
  );
}

/** The shared page container. Written out rather than wrapped in a class,
 *  because the rest of the Atlas writes it out too and one invented utility
 *  class would be the start of two layout systems. */
export const SHELL =
  "mx-auto flex w-full max-w-[1400px] flex-col gap-12 px-4 py-8 sm:px-6 sm:py-10";

export const SHELL_TIGHT =
  "mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8";
