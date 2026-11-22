import Link from "next/link";
import type { ReactNode } from "react";

import type {
  Claim,
  ClaimLabel,
  DemoManifest,
  ScenarioRow,
  SourceLegend,
} from "@/strategy/demonstration/types";
import {
  DEMO_CAVEAT,
  DEMO_ROUTES,
  LABEL_KEY,
  PAC_FAMILY_NOTE,
  REPAIR_HYPOTHESIS,
  SCENARIO_NOTE,
  SOURCE_KEY,
} from "@/strategy/demonstration/public-copy";

/* ===========================================================================
   The marks that keep the four kinds of statement apart.

   This file exists for one reason. A demonstration is persuasive by
   construction — it is a finished document about a named brand in a named
   city, and a reader will take it at face value. The thing that stops it
   being read as research is that every statement in it carries what kind of
   statement it is, and that the four kinds look different.

   So: FACT is a filled square, SIGNAL a half-filled one, STRATEGIC
   INFERENCE a dashed hollow one, and SCENARIO INPUT a hatched red one. The
   shapes differ before the colours do, like the map's pins, so the
   distinction survives greyscale printing in a thesis.
   =========================================================================== */

const LABEL_CLASS: Record<ClaimLabel, string> = {
  FACT: "dlabel dlabel--fact",
  SIGNAL: "dlabel dlabel--signal",
  "STRATEGIC INFERENCE": "dlabel dlabel--inference",
  "SCENARIO INPUT / ASSUMPTION": "dlabel dlabel--scenario",
  other: "dlabel",
};

/** One evidence label. `raw` keeps a qualifier the package wrote — "FACT
 *  (DVS, not Core)" — because dropping it would hide which records are
 *  demonstration validation rather than Core. */
export function LabelMark({ label, raw }: { label: ClaimLabel; raw?: string }) {
  return <span className={LABEL_CLASS[label]}>{raw || label}</span>;
}

/** The legend a claim was cited under, plus the same-family note where the
 *  package flags it. The note never appears on ATRA. */
export function SourceMark({
  legend,
  pacFamily = false,
}: {
  legend: SourceLegend;
  pacFamily?: boolean;
}) {
  const scenario = legend === "Scenario Validation";
  return (
    <span
      className={`dsource${scenario ? " dsource--scenario" : ""}${pacFamily ? " dsource--family" : ""}`}
      title={pacFamily ? PAC_FAMILY_NOTE : undefined}
    >
      {legend}
      {pacFamily && " · same family"}
    </span>
  );
}

/** A claim, as it appears in an evidence disclosure: its label, its text and
 *  the legends it was cited under. */
export function ClaimRow({ claim }: { claim: Claim }) {
  return (
    <div className="border-b border-rule py-3">
      <p className="flex flex-wrap items-center gap-2">
        <LabelMark label={claim.label} raw={claim.rawLabel} />
        {claim.legends.map((l) => (
          <SourceMark key={l} legend={l} pacFamily={claim.pacFamily && l === "Industry-affiliated"} />
        ))}
      </p>
      <p className="mt-2 max-w-[80ch] text-[13.5px] leading-relaxed text-ink">{claim.text}</p>
      {claim.pacFamily && (
        <p className="mt-1.5 text-[12px] leading-relaxed text-graphite">{PAC_FAMILY_NOTE}</p>
      )}
    </div>
  );
}

/** The standing mark on anything the demonstration calls a hypothesis.
 *  Visible repair carries it in five places; the wording is one constant so
 *  the five cannot drift. */
export function HypothesisMark({ children }: { children?: ReactNode }) {
  return <span className="dhypothesis">{children ?? REPAIR_HYPOTHESIS}</span>;
}

/* ---------------------------------------------------------------------------
   The scenario band
   ------------------------------------------------------------------------ */

/** Every demonstration case opens with one of these: the five supplied
 *  values, hatched and red-edged, in the language the Atlas already uses for
 *  a record that must not be cited. */
export function ScenarioBand({ row }: { row: ScenarioRow }) {
  const cells: [string, string][] = [
    ["Brand", row.brand],
    ["Activity", row.activity],
    ["Market", row.market],
    ["Objective", row.objective],
    ["Value position", row.valuePosition],
  ];
  return (
    <div className="dscenario" role="note">
      <span className="dscenario__label">Scenario Input — not a research finding</span>
      <div className="dscenario__grid">
        {cells.map(([label, value]) => (
          <div key={label}>
            <p className="label">{label}</p>
            <p className="mt-0.5 text-[14px] leading-snug text-ink">{value || "not supplied"}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[12.5px] leading-relaxed" style={{ color: "var(--red)" }}>
        {SCENARIO_NOTE}
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Page furniture
   ------------------------------------------------------------------------ */

/** The caveat that sits at the top of every demonstration page. It is the
 *  sentence that has to survive a reader skimming, so it is never folded
 *  away and never shortened. */
export function DemoCaveat({ whatThisIsNot }: { whatThisIsNot?: string[] }) {
  return (
    <div>
      <p className="dcaveat">{DEMO_CAVEAT}</p>
      {whatThisIsNot && whatThisIsNot.length > 0 && (
        <p className="mt-3 max-w-[72ch] text-[12.5px] leading-relaxed text-pencil">
          It is also not: {whatThisIsNot.join("; ")}.
        </p>
      )}
    </div>
  );
}

export function DemoRail({ current }: { current: string }) {
  return (
    <nav className="sflow" aria-label="Demonstration sections">
      {DEMO_ROUTES.map((r, i) => {
        const now = r.href === current;
        return (
          <span key={r.href} className="flex items-center">
            {i > 0 && (
              <span aria-hidden className="sflow__sep">
                ▸
              </span>
            )}
            {now ? (
              <span className="sflow__step sflow__step--now" aria-current="page">
                {r.short}
              </span>
            ) : (
              <Link href={r.href} className="sflow__step sflow__step--done">
                {r.short}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}

/** The two keys, printed where a reader first meets a label or a legend. */
export function LabelKey() {
  return (
    <div className="grid gap-2">
      {LABEL_KEY.map((l) => (
        <p key={l.label} className="flex flex-wrap items-baseline gap-2">
          <LabelMark label={l.label as ClaimLabel} />
          <span className="text-[12.5px] leading-relaxed text-graphite">{l.meaning}</span>
        </p>
      ))}
    </div>
  );
}

export function SourceKey() {
  return (
    <div className="dsource-key">
      {SOURCE_KEY.map((s) => (
        <div key={s.legend} className="dsource-key__row">
          <p>
            <SourceMark legend={s.legend as SourceLegend} />
          </p>
          <p className="text-[12.5px] leading-relaxed text-graphite">
            {s.meaning}
            {s.legend === "Industry-affiliated" && (
              <>
                {" "}
                <strong style={{ color: "var(--ink)" }}>{PAC_FAMILY_NOTE}</strong> That note
                applies to SFIA / OIA / PAC only — ATRA is Industry-affiliated and a separate
                source family, so it does not carry it.
              </>
            )}
          </p>
        </div>
      ))}
    </div>
  );
}

/** The provenance disclosure at the foot of every demonstration page. */
export function DemoProvenance({
  manifest,
  problems = [],
  children,
}: {
  manifest: DemoManifest | null;
  problems?: string[];
  children?: ReactNode;
}) {
  return (
    <details className="rounded-[var(--radius-card)] border border-rule bg-paper-sunk px-5 py-4">
      <summary className="label-lg cursor-pointer" style={{ color: "var(--ink)" }}>
        Where this comes from
      </summary>
      <div className="mt-4 grid gap-6 text-[13px] leading-relaxed text-graphite">
        <p>
          An owner-approved demonstration package, presented as written. The
          recommendations, configurations, formats and KPIs are the approved ones; the
          Atlas renders them and derives none of them. Nothing here is written back
          into Evidence, Reading or the Framework.
        </p>

        <div>
          <p className="label mb-3">Source legend</p>
          <SourceKey />
        </div>

        <div>
          <p className="label mb-3">Evidence labels</p>
          <LabelKey />
        </div>

        {children}

        {manifest && (
          <div>
            <p className="label mb-2">Package version</p>
            <p className="data">
              {manifest.packageVersion} · {manifest.sourceVersion}
            </p>
            <p className="mt-2">
              Canonical Research Core, the Framework, the KPI architecture and the Brief
              system were not modified to produce it, and no new research was performed.
              No renderings or floor plans are included.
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
