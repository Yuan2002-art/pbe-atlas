import type {
  DesignHandoff,
  JourneyMoment,
  ProgrammeElement,
  RationaleRow,
  Unknown,
} from "@/strategy/engine/types";

/* ===========================================================================
   Brief parts — journey, programme, why-this-not-that, uncertainty, handoff.

   THE TWO THAT CARRY THE MOST WEIGHT

   `WhyNotTable` is the product's answer to "why should I believe this".
   It is never collapsed, never moved into methodology, and on a phone it
   stacks into blocks rather than scrolling sideways — a client reading a
   Brief on a train is exactly who that table is for.

   `Unknowns` is the other. Every recommendation carries one, it is drawn
   hatched like the Atlas's own placeholder mark, and nothing in it is
   rounded to zero. A decision-support system that hides what it does not
   know is worse than no system, because it is confidently wrong in a format
   that looks researched.
   =========================================================================== */

export function JourneyList({ moments }: { moments: JourneyMoment[] }) {
  return (
    <div className="sjourney">
      {moments.map((m) => {
        const conditional = m.because !== "Always in the journey.";
        return (
          <div
            key={m.moment}
            className={`sjourney__moment${conditional ? " sjourney__moment--cond" : ""}`}
          >
            <p className="sjourney__name">{m.moment}</p>
            <p className="sjourney__purpose">{m.purpose}</p>
            <p className="srule">{m.because}</p>
          </div>
        );
      })}
    </div>
  );
}

const PROG_MARK: Record<string, string> = {
  Required: "sprog__mark sprog__mark--required",
  Optional: "sprog__mark sprog__mark--optional",
  "Not needed": "sprog__mark sprog__mark--off",
};

export function ProgrammeList({ elements }: { elements: ProgrammeElement[] }) {
  const order = ["Required", "Optional", "Not needed"];
  const sorted = [...elements].sort(
    (a, b) => order.indexOf(a.status) - order.indexOf(b.status),
  );
  return (
    <div>
      <div className="sprog">
        {sorted.map((e) => (
          <div
            key={e.element}
            className={`sprog__row${e.status === "Not needed" ? " sprog__row--off" : ""}`}
          >
            <span aria-hidden className={PROG_MARK[e.status] ?? "sprog__mark"} />
            <p className="sprog__name">
              {e.element}
              <span className="label ml-2 sm:hidden">{e.status}</span>
            </p>
            <p className="sprog__why">{e.why}</p>
          </div>
        ))}
      </div>
      <div className="sprog__key">
        <span className="label">■ required</span>
        <span className="label">□ optional</span>
        <span className="label">⬚ not needed</span>
      </div>
      <p className="srule mt-4">
        A programme, not a floor plan. Each line says whether the experience needs that
        capability and why; where it goes, how big it is and what it looks like are
        design questions this system does not answer.
      </p>
    </div>
  );
}

export function WhyNotTable({ rows }: { rows: RationaleRow[] }) {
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

export function Unknowns({
  unknowns,
  whatCouldChange,
}: {
  unknowns: Unknown[];
  whatCouldChange: string[];
}) {
  return (
    <div className="spair">
      <div>
        <p className="label mb-3">What is unknown</p>
        {unknowns.length === 0 && (
          <p className="text-[14px] text-graphite">
            Nothing was left unknown by the inputs — which is itself worth checking
            against the market rather than taken as completeness.
          </p>
        )}
        {unknowns.map((u) => (
          <div key={u.what} className="sunknown">
            <p className="sunknown__what">{u.what}</p>
            <p className="sunknown__why">{u.why}</p>
            <p className="sunknown__resolve">Resolved by: {u.resolve}</p>
          </div>
        ))}
      </div>
      <div>
        <p className="label mb-3">What would change the recommendation</p>
        <ul className="slist">
          {whatCouldChange.map((c) => (
            <li key={c.slice(0, 50)} className="!text-[13.5px] !text-graphite">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function DesignHandoffView({ handoff }: { handoff: DesignHandoff }) {
  return (
    <div>
      <p className="sderived__label">Experience principle</p>
      <p className="sbrief__principle">{handoff.principle}</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <p className="label mb-1">Primary layer</p>
          <p className="text-[16px]">{handoff.primary}</p>
        </div>
        <div>
          <p className="label mb-1">Supporting layer</p>
          <p className="text-[16px]">{handoff.supporting}</p>
        </div>
      </div>

      <div className="spair mt-8">
        <div>
          <p className="label mb-3">Design must enable</p>
          <ul className="slist">
            {handoff.enable.map((e) => (
              <li key={e.slice(0, 50)}>{e}</li>
            ))}
          </ul>
        </div>
        <div>
          <p className="label mb-3">Design must avoid</p>
          <ul className="slist slist--avoid">
            {handoff.avoid.map((a) => (
              <li key={a.slice(0, 50)}>{a}</li>
            ))}
          </ul>
        </div>
      </div>

      {handoff.atmosphere.length > 0 && (
        <div className="mt-8">
          <p className="label mb-3">Atmosphere and expression</p>
          <ul className="slist">
            {handoff.atmosphere.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <p className="srule mt-4">
            Strategic qualities only. No colours, materials, furniture, architectural
            style or moodboard language — those are design decisions, they come later,
            and the framework lists aesthetic direction arriving before strategic logic
            as a failure mode.
          </p>
        </div>
      )}
    </div>
  );
}
