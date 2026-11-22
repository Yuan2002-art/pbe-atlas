import type {
  CaseDecision,
  Contrast,
  FormatVerdict,
  MeasurementRow,
  RationaleRow,
  Requirement,
  TraceStep,
} from "@/strategy/demonstration/types";
import { HypothesisMark } from "@/strategy/demonstration/components/Marks";
import { REPAIR_NOTE } from "@/strategy/demonstration/public-copy";

/* ===========================================================================
   The Hero's own parts.

   Everything here renders the approved document. Nothing recomputes it, and
   nothing in this file decides anything — if a value looks wrong, the place
   to change it is the package, not a component.
   =========================================================================== */

/* ---------------------------------------------------------------------------
   The recommendation
   ------------------------------------------------------------------------ */

export function Recommendation({ decision }: { decision: CaseDecision }) {
  const layers: [string, string][] = [
    ["Proof", decision.primaryLayer.includes("Proof") ? "Primary" : "—"],
    ["Participation", decision.supporting.includes("Participation") ? "Supporting" : "—"],
    ["Culture", decision.culture || "Not needed"],
  ];
  /* The format string carries the fallback after a semicolon. The headline
     takes the recommendation; the fallback is stated beneath it, because a
     fallback shown at headline size reads as a second recommendation. */
  const [headline, ...rest] = decision.format.split(/;\s*/);
  return (
    <div className="drec">
      <p className="sderived__label">Recommendation</p>
      <p className="drec__format">{headline}</p>
      {rest.length > 0 && (
        <p className="mt-3 max-w-[48ch] text-[14px] leading-relaxed text-graphite">
          {rest.join("; ")}
        </p>
      )}

      <div className="drec__layers">
        {layers.map(([name, role]) => {
          const cls =
            role === "Primary"
              ? "slayer slayer--primary"
              : role === "Supporting"
                ? "slayer slayer--supporting"
                : "slayer slayer--off";
          return (
            <div key={name} className={cls}>
              <p className="slayer__name">{name}</p>
              <p className="slayer__role">
                <span aria-hidden className="slayer__mark" />
                {role === "—" ? "Not needed" : role}
              </p>
            </div>
          );
        })}
      </div>

      <dl className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-4">
        {(
          [
            ["Proof level", decision.proofLevel],
            ["Participation structure", decision.participationStructure],
            ["Permanence", decision.permanence],
            ["Success stage", decision.successStage],
          ] as const
        ).map(([label, value]) => (
          <div key={label}>
            <dt className="label">{label}</dt>
            <dd className="mt-0.5 text-[14px] leading-snug text-ink">{value || "—"}</dd>
          </div>
        ))}
      </dl>

      {decision.repair && (
        <p className="mt-6 flex flex-wrap items-center gap-3">
          <span className="label">Visible repair</span>
          <HypothesisMark />
          <span className="text-[13px] text-graphite">{decision.repair}</span>
        </p>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Decision trace
   ------------------------------------------------------------------------ */

export function DecisionTrace({ steps }: { steps: TraceStep[] }) {
  if (!steps.length) return null;
  return (
    <div>
      <div className="dtrace__head">
        <span className="label">Step</span>
        <span className="label">Chosen</span>
        <span className="label">Why</span>
        <span className="label">What would have changed it</span>
      </div>
      <div className="dtrace">
        {steps.map((s) => (
          <div key={s.step} className="dtrace__row">
            <p className="dtrace__step">{s.step}</p>
            <p className="dtrace__decision">
              <span className="dtrace__minilabel">Chosen</span>
              {s.decision}
            </p>
            <p className="dtrace__why">
              <span className="dtrace__minilabel">Why</span>
              {s.why}
            </p>
            <p className="dtrace__change">
              <span className="dtrace__minilabel">What would have changed it</span>
              {s.whatWouldChange}
            </p>
          </div>
        ))}
      </div>
      <p className="srule mt-4">
        The fourth column is the one that matters. A trace without it is a story about
        a decision; with it, a reader can see which input to change to get a different
        answer — which is the whole claim the system makes.
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Why this, not that — formats tested
   ------------------------------------------------------------------------ */

function verdictTone(verdict: string): string {
  const v = verdict.toLowerCase();
  if (v.startsWith("recommended")) return "sreject__item sreject__item--kept";
  return "sreject__item";
}

export function FormatsTested({ formats }: { formats: FormatVerdict[] }) {
  if (!formats.length) return null;
  return (
    <div className="sreject">
      {formats.map((f) => {
        const rejected = /^rejected/i.test(f.verdict);
        return (
          <div key={f.format} className={verdictTone(f.verdict)}>
            <p className="sreject__q">
              <span
                style={
                  rejected
                    ? { textDecoration: "line-through", color: "var(--pencil)" }
                    : undefined
                }
              >
                {f.format}
              </span>
              <span className="label ml-3">{f.verdict}</span>
            </p>
            <p className="sreject__a">{f.reason}</p>
          </div>
        );
      })}
    </div>
  );
}

export function RationaleTable({ rows }: { rows: RationaleRow[] }) {
  if (!rows.length) return null;
  return (
    <div className="swhy">
      {rows.map((r) => (
        <div key={r.decision} className="swhy__block">
          <p className="swhy__decision">{r.decision}</p>
          <div className="swhy__pair">
            <p className="swhy__chosen">
              <span className="swhy__mini">Chosen</span>
              {r.chosen}
            </p>
            <p className="swhy__rejected">
              <span className="swhy__mini">Rejected</span>
              {r.rejected}
            </p>
          </div>
          <p className="swhy__why">{r.why}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Programme requirements
   ------------------------------------------------------------------------ */

const MARK: Record<string, string> = {
  Required: "sprog__mark sprog__mark--required",
  Optional: "sprog__mark sprog__mark--optional",
  "Not needed": "sprog__mark sprog__mark--off",
};

export function RequirementMatrix({ requirements }: { requirements: Requirement[] }) {
  if (!requirements.length) return null;
  const order = ["Required", "Optional", "Not needed"];
  const sorted = [...requirements].sort(
    (a, b) => order.indexOf(a.status) - order.indexOf(b.status),
  );
  return (
    <div>
      <div className="sprog">
        {sorted.map((r) => (
          <div
            key={r.requirement}
            className={`sprog__row${r.status === "Not needed" ? " sprog__row--off" : ""}`}
          >
            <span aria-hidden className={MARK[r.status] ?? "sprog__mark"} />
            <p className="sprog__name">
              {r.requirement}
              <span className="label ml-2 sm:hidden">{r.status}</span>
              {r.hypothesis && (
                <span className="mt-1.5 block">
                  <HypothesisMark />
                </span>
              )}
            </p>
            <p className="sprog__why">{r.why}</p>
          </div>
        ))}
      </div>
      <div className="sprog__key">
        <span className="label">■ required</span>
        <span className="label">□ optional</span>
        <span className="label">⬚ not needed</span>
      </div>
      <p className="srule mt-4">{REPAIR_NOTE}</p>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Measurement — the approved plan, as a register
   ------------------------------------------------------------------------ */

/** Rows the handoff asks to lead with. Everything else stays in the plan
 *  below them, in the package's own order. */
const LEAD_FIELDS = ["intended success stage", "primary kpi"];

export function MeasurementPlan({ rows }: { rows: MeasurementRow[] }) {
  if (!rows.length) return null;
  const lead = rows.filter((r) => LEAD_FIELDS.some((f) => r.field.toLowerCase().includes(f)));
  const rest = rows.filter((r) => !lead.includes(r));
  return (
    <div>
      <div className="skpi">
        {lead.map((r) => {
          const planned = /planned — not yet measurable/i.test(r.content);
          return (
            <div key={r.field} className="skpi__row">
              <p className="skpi__slot">{r.field}</p>
              <div>
                {planned && <span className="skpi__planned">Planned — not yet measurable</span>}
                <p className="skpi__text">{r.content}</p>
              </div>
            </div>
          );
        })}
      </div>

      <details className="sread__full mt-6">
        <summary className="sread__full-summary">
          <span className="label">The full measurement plan</span>
          <span className="sread__full-hint">
            {rest.length} further fields · method, windows, comparison design, limits,
            privacy and what would count as failure
          </span>
        </summary>
        <div className="sread__full-body">
          <dl className="grid gap-4">
            {rest.map((r) => (
              <div key={r.field}>
                <dt className="label">{r.field}</dt>
                <dd className="mt-0.5 max-w-[80ch] text-[13.5px] leading-relaxed text-ink">
                  {r.content}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </details>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   Condensed contrast
   ------------------------------------------------------------------------ */

/** The contrast briefs are prose under bold block headings. They render as
 *  written, condensed — the handoff is explicit that A and C are comparison
 *  cases and must not be given the Hero's treatment. */
export function ContrastCard({ contrast }: { contrast: Contrast }) {
  return (
    <article className="dcontrast">
      <p className="label">Contrast {contrast.key}</p>
      <h3 className="mt-2 text-[20px] leading-tight tracking-[-0.015em]">
        {contrast.title.replace(/^Contrast [AC]\s*—\s*/, "")}
      </h3>
      {contrast.blocks.map((b) => (
        <div key={b.heading} className="dcontrast__block">
          <p className="dcontrast__heading">{b.heading}</p>
          <div className="dcontrast__body">
            {b.body.split(/\n(?=- )/).length > 1 ? (
              <ul>
                {b.body
                  .split("\n")
                  .filter((l) => l.trim().startsWith("- "))
                  .map((l) => (
                    <li key={l.slice(0, 40)}>{l.replace(/^-\s*/, "")}</li>
                  ))}
              </ul>
            ) : (
              <p>{b.body}</p>
            )}
          </div>
        </div>
      ))}
    </article>
  );
}
