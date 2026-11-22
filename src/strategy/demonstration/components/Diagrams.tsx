import type {
  CaseDecision,
  CompareRow,
  JourneyMoment,
  Relationship,
  RelationshipType,
  Requirement,
  SensitivityRow,
} from "@/strategy/demonstration/types";
import { HypothesisMark } from "@/strategy/demonstration/components/Marks";
import {
  COMPARE_NOTE,
  JOURNEY_LANES,
  JOURNEY_NOTE,
  SENSITIVITY_NOTE,
  ZONING_NOTE,
} from "@/strategy/demonstration/public-copy";

/* ===========================================================================
   The seven analytical diagrams the handoff asks for.

   Journey · Zoning · Configuration comparison · Programme hierarchy ·
   KPI chain · Why-this-not-that · Sensitivity comparison.

   All seven are decision-support visuals and none is an architectural
   drawing. The zoning diagram is the one that could most easily drift into
   being one, so it draws relationships and nothing else: no coordinates
   that mean anything, no scale, no enclosure, no materials. Where a node
   sits on screen is a layout convenience and the caption says so.

   WHAT NONE OF THEM DOES

   Narrow. Every sequence here is drawn as equal steps, because a tapering
   shape is a claim that each stage loses people and no consumer data exist
   for any of these experiences. The same reason the measurement chains
   elsewhere in Strategy are rails rather than funnels.
   =========================================================================== */

/* ---------------------------------------------------------------------------
   1 · Journey swimlane
   ------------------------------------------------------------------------ */

export function JourneySwimlane({ moments }: { moments: JourneyMoment[] }) {
  if (!moments.length) return null;
  return (
    <div>
      <div className="dswim">
        {moments.map((m) => {
          const hypothesis = /hypothesis/i.test(m.moment);
          return (
            <div
              key={m.moment}
              className={`dswim__moment${hypothesis ? " dswim__moment--hypothesis" : ""}`}
            >
              <p className="dswim__name">{m.moment.replace(/\s*\(hypothesis\)\s*/i, "")}</p>
              <div className="dswim__cell">
                <span className="dswim__lane">{JOURNEY_LANES.action}</span>
                {m.action}
                {hypothesis && (
                  <span className="mt-2 block">
                    <HypothesisMark />
                  </span>
                )}
              </div>
              <div className="dswim__cell dswim__cell--space">
                <span className="dswim__lane">{JOURNEY_LANES.space}</span>
                {m.spatialNeed || "—"}
              </div>
              <div className="dswim__cell dswim__cell--measure">
                <span className="dswim__lane">{JOURNEY_LANES.measure}</span>
                {m.measurement || "—"}
              </div>
            </div>
          );
        })}
      </div>
      <p className="srule mt-4">{JOURNEY_NOTE}</p>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   2 · Zoning / adjacency diagram
   ------------------------------------------------------------------------ */

const EDGE_STYLE: Record<RelationshipType, { dash: string; width: number; label: string }> = {
  "must be adjacent": { dash: "", width: 2, label: "must be adjacent" },
  "should be visible": { dash: "1 4", width: 1.4, label: "should be visible" },
  "should be separated": { dash: "7 4", width: 1.2, label: "should be separated" },
  "can be shared": { dash: "3 3", width: 1.2, label: "can be shared" },
  "must connect outdoors": { dash: "", width: 2.4, label: "must connect outdoors" },
  other: { dash: "2 2", width: 1, label: "other" },
};

/** Short node labels, so a 16-character capability name fits a bubble. The
 *  full requirement text sits in the matrix directly below the diagram. */
function shortName(name: string): string {
  return name
    .replace(/\s*\/\s*/g, " / ")
    .replace(/Briefing \/ technical education/i, "Briefing")
    .replace(/Product issue \/ fitting/i, "Product issue")
    .replace(/Immediate outdoor \/ trail access/i, "Route access")
    .replace(/Visible repair \/ service/i, "Visible repair")
    .replace(/Small-group debrief/i, "Debrief")
    .replace(/Booking \/ check-in/i, "Check-in")
    .replace(/Storage \/ gear handling/i, "Storage")
    .replace(/Changing \/ preparation/i, "Changing")
    .replace(/Feedback point/i, "Feedback")
    .replace(/Simulated terrain/i, "Sim. terrain")
    .replace(/Retail adjacency/i, "Retail")
    .replace(/^./, (c) => c.toUpperCase())
    .trim();
}

/**
 * The relationship table and the requirement table name the same
 * capabilities slightly differently, and two relationship ends name a pair
 * of them at once.
 *
 * So: an explicit table, keyed on the exact wording the package uses, in the
 * same spirit as the engine's bindings. A wording the table does not cover
 * falls through and becomes a node under its own label — which is visible
 * and checkable, where a clever fuzzy matcher silently merges the wrong two
 * things. "route start", "field route", "return path" and "exit" are
 * deliberately absent: they are points on the journey, not capabilities in
 * the requirement list, and drawing them as their own nodes is correct.
 */
const END_ALIASES: Record<string, string[]> = {
  "check-in": ["Booking / check-in"],
  "booking / check-in": ["Booking / check-in"],
  "storage / changing": ["Storage / gear handling", "Changing / preparation"],
  "return / gear handling": ["Storage / gear handling"],
  changing: ["Changing / preparation"],
  briefing: ["Briefing / technical education"],
  "briefing / debrief": ["Briefing / technical education", "Small-group debrief"],
  debrief: ["Small-group debrief"],
  "product issue": ["Product issue / fitting"],
  "product issue / fitting": ["Product issue / fitting"],
  "repair / inspection": ["Visible repair / service"],
  "repair / inspection point": ["Visible repair / service"],
  "test zone (optional)": ["Test zone"],
  "feedback point": ["Feedback point"],
};

/** The capability or capabilities a relationship end names. */
function endsFor(end: string): string[] {
  const key = end.trim().toLowerCase();
  return END_ALIASES[key] ?? [end.trim()];
}

function matchRequirement(end: string, requirements: Requirement[]): Requirement | null {
  const names = endsFor(end);
  for (const n of names) {
    const hit = requirements.find((r) => r.requirement.toLowerCase() === n.toLowerCase());
    if (hit) return hit;
  }
  return null;
}

export function ZoningDiagram({
  relationships,
  requirements,
}: {
  relationships: Relationship[];
  requirements: Requirement[];
}) {
  if (!relationships.length) return null;

  /* Every distinct capability becomes a node, laid out on a ring. The ring is
     a layout convenience and carries no spatial meaning — position says
     nothing, only the lines do.

     Ends are canonicalised against the requirement list first. The package
     names the same capability differently in its two tables — "Check-in" in
     one relationship and "Booking / check-in" in another — and matching on
     the raw string drew it as two separate nodes with the edges split
     between them. */
  /* An end that names two capabilities becomes two edges, because that is
     what the package means: "check-in must be adjacent to storage / changing"
     is a statement about both. */
  const edges: { a: string; b: string; type: RelationshipType }[] = [];
  for (const r of relationships) {
    for (const a of endsFor(r.a)) {
      for (const b of endsFor(r.b)) {
        if (a.toLowerCase() !== b.toLowerCase()) edges.push({ a, b, type: r.type });
      }
    }
  }

  const names: string[] = [];
  for (const e of edges) {
    for (const n of [e.a, e.b]) {
      if (n && !names.some((x) => x.toLowerCase() === n.toLowerCase())) names.push(n);
    }
  }

  const W = 760;
  const H = 440;
  const cx = W / 2;
  const cy = H / 2;
  const rx = W / 2 - 92;
  const ry = H / 2 - 52;

  const pos = new Map<string, { x: number; y: number }>();
  names.forEach((n, i) => {
    const a = (i / names.length) * Math.PI * 2 - Math.PI / 2;
    pos.set(n.toLowerCase(), { x: cx + rx * Math.cos(a), y: cy + ry * Math.sin(a) });
  });

  const usedTypes = Array.from(new Set(edges.map((r) => r.type)));

  return (
    <div>
      <svg
        className="dzone"
        viewBox={`0 0 ${W} ${H}`}
        role="img"
        aria-label={`Adjacency diagram: ${relationships
          .map((r) => `${r.a} ${r.type} ${r.b}`)
          .join("; ")}`}
      >
        {edges.map((r, i) => {
          const a = pos.get(r.a.toLowerCase());
          const b = pos.get(r.b.toLowerCase());
          if (!a || !b) return null;
          const style = EDGE_STYLE[r.type];
          /* A gentle arc rather than a straight chord, so two lines between
             neighbouring nodes stay distinguishable. */
          const mx = (a.x + b.x) / 2;
          const my = (a.y + b.y) / 2;
          const qx = mx + (cx - mx) * 0.3;
          const qy = my + (cy - my) * 0.3;
          return (
            <path
              key={`${r.a}-${r.b}-${r.type}-${i}`}
              className="dzone__edge"
              d={`M ${a.x} ${a.y} Q ${qx} ${qy} ${b.x} ${b.y}`}
              strokeDasharray={style.dash || undefined}
              strokeWidth={style.width}
            />
          );
        })}

        {names.map((n) => {
          const p = pos.get(n.toLowerCase())!;
          const req =
            requirements.find((x) => x.requirement.toLowerCase() === n.toLowerCase()) ??
            matchRequirement(n, requirements);
          const cls = req?.hypothesis
            ? "dzone__node dzone__node--hypothesis"
            : req?.status === "Not needed"
              ? "dzone__node dzone__node--off"
              : req?.status === "Optional"
                ? "dzone__node dzone__node--optional"
                : "dzone__node";
          const label = shortName(n);
          const w = Math.max(68, label.length * 5.6 + 18);
          return (
            <g key={n}>
              <rect
                className={cls}
                x={p.x - w / 2}
                y={p.y - 13}
                width={w}
                height={26}
                rx={13}
              />
              <text x={p.x} y={p.y + 3.5} textAnchor="middle">
                {label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="dzone-key">
        {usedTypes.map((t) => {
          const s = EDGE_STYLE[t];
          return (
            <p key={t} className="dzone-key__row">
              <span
                aria-hidden
                className="dzone-key__line"
                style={{
                  borderTopStyle: s.dash === "" ? "solid" : s.dash === "1 4" ? "dotted" : "dashed",
                  borderTopWidth: `${s.width}px`,
                  borderTopColor: "var(--graphite)",
                }}
              />
              <span className="label">{s.label}</span>
            </p>
          );
        })}
      </div>
      <p className="srule mt-4">{ZONING_NOTE}</p>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   3 · Configuration comparison
   ------------------------------------------------------------------------ */

function layerRole(decision: CaseDecision, layer: "Proof" | "Participation" | "Culture"): string {
  const primary = decision.primaryLayer.toLowerCase();
  const supporting = decision.supporting.toLowerCase();
  const l = layer.toLowerCase();
  if (primary.includes(l)) return "Primary";
  if (supporting.includes(l)) return "Supporting";
  if (layer === "Proof" && /^(none|not needed)/i.test(decision.proofLevel)) return "Not needed";
  if (layer === "Culture" && decision.culture) return decision.culture;
  return "Not needed";
}

const ROLE_CLASS: Record<string, string> = {
  Primary: "dconfig__layer dconfig__layer--primary",
  Supporting: "dconfig__layer dconfig__layer--supporting",
};

export function ConfigurationComparison({
  cases,
}: {
  cases: { key: string; name: string; objective: string; decision: CaseDecision }[];
}) {
  return (
    <div>
      <div className="dconfig">
        {cases.map((c) => (
          <div key={c.key} className="dconfig__case">
            <p className="dconfig__name">{c.key}</p>
            <p className="dconfig__brand">{c.name}</p>
            <p className="dconfig__objective">{c.objective}</p>
            <div className="dconfig__stack">
              {(["Proof", "Participation", "Culture"] as const).map((layer) => {
                const role = layerRole(c.decision, layer);
                return (
                  <p
                    key={layer}
                    className={ROLE_CLASS[role] ?? "dconfig__layer dconfig__layer--off"}
                  >
                    <span>{layer}</span>
                    <span>{role}</span>
                  </p>
                );
              })}
            </div>
            <p className="dconfig__format">{c.decision.format}</p>
            <p className="label mt-3">{c.decision.successStage}</p>
          </div>
        ))}
      </div>
      <p className="srule mt-4">{COMPARE_NOTE}</p>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   4 · Programme hierarchy
   ------------------------------------------------------------------------ */

/** Priority order drawn as shortening bars. An ordinal, not a score — there
 *  is no number on it and none behind it. */
export function ProgrammeHierarchy({ priorities }: { priorities: string[] }) {
  if (!priorities.length) return null;
  return (
    <div>
      <div className="dpriority">
        {priorities.map((p, i) => (
          <div
            key={p}
            className="dpriority__row"
            style={{ ["--w" as string]: `${100 - (i * 70) / Math.max(1, priorities.length)}%` }}
          >
            <span className="dpriority__n">{String(i + 1).padStart(2, "0")}</span>
            <span className="dpriority__text">{p}</span>
          </div>
        ))}
      </div>
      <p className="srule mt-3">
        Priority order, as the handoff states it. The bars show rank and nothing else:
        there is no score behind them, and a lower rank is not a smaller space.
      </p>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   5 · Sensitivity comparison
   ------------------------------------------------------------------------ */

export function SensitivityComparison({
  rows,
  result,
  heroObjective,
  variantObjective,
}: {
  rows: SensitivityRow[];
  result: string;
  heroObjective: string;
  variantObjective: string;
}) {
  if (!rows.length) return null;
  return (
    <div>
      <div className="dsens">
        <div className="dsens__head">
          <div className="dsens__col">
            <p className="dsens__coltitle">Held constant</p>
            <p className="dsens__colvalue">Brand · market · activity</p>
          </div>
          <div className="dsens__col">
            <p className="dsens__coltitle">Objective</p>
            <p className="dsens__colvalue">{heroObjective}</p>
          </div>
          <div className="dsens__col dsens__col--changed">
            <p className="dsens__coltitle">Objective — changed</p>
            <p className="dsens__colvalue">{variantObjective}</p>
          </div>
        </div>

        {rows.map((r) => (
          <div key={r.dimension} className="dsens__row">
            <p className="dsens__cell dsens__cell--dim">{r.dimension}</p>
            <p className="dsens__cell">{r.hero}</p>
            <p className="dsens__cell dsens__cell--variant">{r.variant}</p>
            {r.whatChanged && <p className="dsens__note">{r.whatChanged}</p>}
          </div>
        ))}
      </div>

      {result && (
        <p className="mt-6 max-w-[72ch] text-[15.5px] leading-relaxed text-ink">{result}</p>
      )}
      <p className="srule mt-4">{SENSITIVITY_NOTE}</p>
    </div>
  );
}

/* ---------------------------------------------------------------------------
   6 · Cross-case comparison
   ------------------------------------------------------------------------ */

/** The dimensions the handoff asks to prioritise. Rows are shown in the
 *  package's own order; these are the ones drawn bold. */
const KEY_DIMENSIONS = [
  "primary layer",
  "format",
  "primary kpi",
  "success stage",
  "objective",
];

export function CompareTable({ rows }: { rows: CompareRow[] }) {
  if (!rows.length) return null;
  return (
    <div>
      <div className="dcompare-wrap quiet-scroll">
        <table className="dcompare">
          <thead>
            <tr>
              <th className="dcompare__dim">Dimension</th>
              <th>Hero — Arc&rsquo;teryx</th>
              <th>Contrast A — New Balance</th>
              <th>Contrast C — adidas</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const key = KEY_DIMENSIONS.some((d) => r.dimension.toLowerCase().includes(d));
              return (
                <tr key={r.dimension}>
                  <th scope="row" className="dcompare__dim">
                    {r.dimension}
                  </th>
                  <td className={key ? "dcompare__key" : undefined}>{r.hero}</td>
                  <td className={key ? "dcompare__key" : undefined}>{r.contrastA}</td>
                  <td className={key ? "dcompare__key" : undefined}>{r.contrastC}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="label mt-3">Scrolls sideways · the dimension column stays pinned</p>
    </div>
  );
}
