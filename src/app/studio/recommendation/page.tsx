import type { Metadata } from "next";
import Link from "next/link";

import { getFramework, objectiveByKey } from "@/strategy/framework/package";
import { derive } from "@/strategy/engine/derive";
import {
  decodeInput,
  encodeInput,
  isRunnable,
  missingFields,
  type SearchParams,
  type StrategyInput,
} from "@/strategy/engine/input";
import { confirmedContext } from "@/studio/steps";

/* ===========================================================================
   The recommendation.

   THE ORDER IS THE POINT, AND IT IS NOT THE ORDER THE METHOD RUNS IN.

   `/strategy/configuration` deliberately puts layers before format, because
   the approved package warns that a format chosen before the layers are
   decided is a format chosen for how it looks. That ordering is a
   methodological commitment and it has not been touched.

   This screen is downstream of the method having already run. By the time a
   reader arrives the layers were decided first — so leading with the
   recommendation here reverses the reading order, not the reasoning order,
   which is exactly what the finished demonstration does with its Hero case.

   SEVEN BLOCKS, IN THE APPROVED HIERARCHY

     1 the client's own question        5 evidence
     2 recommended strategic direction  6 measurement
     3 why this recommendation          7 creative / spatial handoff
     4 experience configuration

   FOUR THINGS THAT MUST NEVER BE CONFUSED

   Engine analysis, consultant interpretation, creative proposition, and an
   unknown or unsupported condition are drawn differently and labelled every
   time. A consultant's judgement rendered like a derived output is the most
   damaging thing this screen could do, so the marks are structural: the
   label comes from which part of the system produced the value, never from
   how the sentence reads.

   This page derives nothing of its own. Every value is `derive()`'s, every
   sentence beside a value is the approved one the engine carried with it.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Recommendation",
  description:
    "The strategic direction TLR's decision framework returns for a given client question, with the rule behind every step.",
};

function Mark({ kind }: { kind: "engine" | "consultant" | "creative" | "unknown" }) {
  const text = {
    engine: "Engine analysis",
    consultant: "Consultant interpretation",
    creative: "Creative proposition",
    unknown: "Unknown / unsupported",
  }[kind];
  return <span className={`st-mark st-mark--${kind}`}>{text}</span>;
}

function Block({
  n,
  title,
  mark,
  children,
}: {
  n: string;
  title: string;
  mark?: "engine" | "consultant" | "creative" | "unknown";
  children: React.ReactNode;
}) {
  return (
    <section className="st-block">
      <div className="st-block__head">
        <span className="st-block__n">{n}</span>
        <h2 className="st-block__title">{title}</h2>
        {mark && <Mark kind={mark} />}
      </div>
      <div className="st-block__body">{children}</div>
    </section>
  );
}

function backHref(input: StrategyInput, cq: string, step: string) {
  const q = new URLSearchParams(encodeInput(input));
  if (cq.trim()) q.set("cq", cq.trim());
  q.set("step", step);
  return `/studio?${q.toString()}`;
}

export default async function Recommendation({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const input = decodeInput(params);
  const cq = typeof params.cq === "string" ? params.cq : "";
  const pkg = getFramework();
  const objectiveName = (key: string | null) => objectiveByKey(pkg, key)?.name ?? null;

  const shell = (children: React.ReactNode) => (
    <div className="tlr st-page">
      <div className="tlr-shell">{children}</div>
    </div>
  );

  if (pkg.state.kind === "absent") {
    return shell(
      <>
        <h1 className="st-title">The framework is not installed here</h1>
        <p className="tlr-body">
          The Studio applies an owner-approved decision framework and will not
          improvise one.
        </p>
      </>,
    );
  }

  /* No objective, no derivation — and the system says so rather than
     choosing one. This is the same gate `isRunnable()` enforces everywhere
     else; it is repeated here because a recommendation screen reached by a
     shared link must never render an empty frame. */
  if (!isRunnable(input)) {
    return shell(
      <>
        <p className="st-eyebrow">TLR Studio</p>
        <h1 className="st-title">The consultation is not complete</h1>
        <div className="st-gap">
          <p className="st-gap__label">Missing</p>
          <ul>
            {missingFields(input).map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <p className="st-gap__note">
            A primary strategic objective decides which layers lead, and the layers
            decide the format. Without one there is nothing to derive, and the
            framework will not choose an objective on a client&rsquo;s behalf.
          </p>
        </div>
        <p className="st-nav">
          <Link href={backHref(input, cq, "objective")} className="tlr-btn">
            Answer that question
          </Link>
        </p>
      </>,
    );
  }

  const out = derive(pkg, input);
  const context = confirmedContext(input, cq, objectiveName);

  /* The Commercial Support guard. The engine withholds the configuration,
     the format, the journey, the programme and the Brief rather than
     choosing an experience mechanism nobody asked for. The screen reports
     the withholding; it does not fill it. */
  if (out.needsExperienceObjective) {
    const g = out.needsExperienceObjective;
    return shell(
      <>
        <p className="st-eyebrow">TLR Studio · recommendation withheld</p>
        {cq && <ClientQuestion text={cq} />}
        <div className="st-gap">
          <p className="st-gap__label">
            <Mark kind="unknown" /> No recommendation can be made
          </p>
          <p className="st-gap__statement">{g.message}</p>
          <p className="st-gap__note">{g.explanation}</p>
          {g.offer.length > 0 && (
            <>
              <p className="st-gap__label">An experience objective would resolve it</p>
              <ul>
                {g.offer.map((o) => (
                  <li key={o.key}>{o.name}</li>
                ))}
              </ul>
            </>
          )}
        </div>
        <p className="st-nav">
          <Link href={backHref(input, cq, "objective")} className="tlr-btn">
            Revisit the objective
          </Link>
        </p>
      </>,
    );
  }

  if (!out.ok || !out.configuration || !out.format) {
    return shell(
      <>
        <p className="st-eyebrow">TLR Studio · recommendation withheld</p>
        {cq && <ClientQuestion text={cq} />}
        <div className="st-gap">
          <p className="st-gap__label">
            <Mark kind="unknown" /> No recommendation can be made
          </p>
          <p className="st-gap__statement">
            {out.blocked ?? "The framework does not cover this combination."}
          </p>
        </div>
        <p className="st-nav">
          <Link href={backHref(input, cq, "objective")} className="tlr-btn">
            Revisit the consultation
          </Link>
        </p>
      </>,
    );
  }

  const fmt = out.format;
  const cfg = out.configuration;
  const primary = cfg.layers.filter((l) => l.role === "Primary");
  const supporting = cfg.layers.filter((l) => l.role === "Supporting");
  const notNeeded = cfg.layers.filter((l) => l.role === "Not needed");

  const query = (() => {
    const q = new URLSearchParams(encodeInput(input));
    return q.toString();
  })();

  return shell(
    <>
      <p className="st-eyebrow">TLR Studio · recommendation</p>

      {/* ---- 1 The client's question -------------------------------------- */}
      <Block n="01" title="The client's question">
        {cq ? (
          <ClientQuestion text={cq} />
        ) : (
          <p className="st-none">
            No client question was recorded.{" "}
            <Link href={backHref(input, cq, "brief")} className="tlr-link">
              Record it
            </Link>
          </p>
        )}
        <dl className="st-brief">
          {context
            .filter((r) => r.step !== "brief" && r.supplied)
            .slice(0, 6)
            .map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
        </dl>
      </Block>

      {/* ---- 2 Recommended strategic direction ---------------------------- */}
      <Block n="02" title="Recommended strategic direction" mark="engine">
        {fmt.notSpecified ? (
          /* Fail closed, and name the missing decision rule. A format
             invented to fill the hole would plot with exactly the same
             confidence as a derived one. */
          <div className="st-gap">
            <p className="st-gap__statement">{fmt.notSpecified.statement}</p>
            <p className="st-gap__label">The decision rule that is missing</p>
            <p className="st-gap__rule">{fmt.notSpecified.missingRule}</p>
            {fmt.nearest.length > 0 && (
              <>
                <p className="st-gap__label">The framework covers this one step away</p>
                <ul>
                  {fmt.nearest.map((n) => (
                    <li key={n.rule}>
                      <strong>{n.candidates.join(", ")}</strong> — if {n.ifChanged}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        ) : (
          <>
            <p className="st-direction">{fmt.candidates.join(" / ")}</p>
            <p className="st-direction__why">{fmt.why}</p>
            <p className="st-permanence">
              <span>{fmt.permanence.value}</span>
              <span className="st-because">{fmt.permanence.because}</span>
            </p>
            {fmt.ownerRule && (
              /* An owner addendum is never reported as something the
                 Framework says. */
              <p className="st-owner">
                <span className="st-owner__tag">Owner-approved rule</span>
                {fmt.ownerRule.statedAs}
                <span className="st-owner__gap">
                  Approved {fmt.ownerRule.approved} — {fmt.ownerRule.gap}
                </span>
              </p>
            )}
          </>
        )}
        <p className="st-guard">{fmt.guard}</p>
      </Block>

      {/* ---- 3 Why this recommendation ------------------------------------ */}
      <Block n="03" title="Why this recommendation" mark="engine">
        {out.experienceStrategy && <p className="st-strategy">{out.experienceStrategy}</p>}

        {out.rationale.length > 0 && (
          <div className="st-table-wrap">
            <table className="st-table">
              <thead>
                <tr>
                  <th>Decision</th>
                  <th>Chosen</th>
                  <th>Rejected</th>
                  <th>Why</th>
                </tr>
              </thead>
              <tbody>
                {out.rationale.map((r) => (
                  <tr key={r.decision}>
                    <td>{r.decision}</td>
                    <td className="st-table__chosen">{r.chosen}</td>
                    <td className="st-table__rejected">{r.rejected}</td>
                    <td>{r.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {fmt.rejected.length > 0 && (
          <details className="st-details">
            <summary>Formats tested and not recommended ({fmt.rejected.length})</summary>
            <ul className="st-rejected">
              {fmt.rejected.map((r) => (
                <li key={r.format}>
                  <span className="st-rejected__format">{r.format}</span>
                  <span className="st-rejected__why">{r.why}</span>
                </li>
              ))}
            </ul>
          </details>
        )}
      </Block>

      {/* ---- 4 Experience configuration ----------------------------------- */}
      <Block n="04" title="Experience configuration" mark="engine">
        <ul className="st-layers">
          {cfg.layers.map((l) => (
            <li key={l.layer} className={`st-layer st-layer--${l.role.toLowerCase().replace(/\s+/g, "-")}`}>
              <span className="st-layer__name">{l.layer}</span>
              <span className="st-layer__role">{l.role}</span>
              <span className="st-layer__why">{l.because}</span>
              {l.conditional && <span className="st-layer__cond">{l.conditional}</span>}
            </li>
          ))}
        </ul>
        <p className="st-counts">
          {primary.length} primary · {supporting.length} supporting · {notNeeded.length} not
          needed
          {cfg.coPrimary ? " · co-primary" : ""}
        </p>
        {cfg.rules.length > 0 && (
          <details className="st-details">
            <summary>The ceiling rules this configuration was checked against</summary>
            <ul className="st-rules">
              {cfg.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </details>
        )}
      </Block>

      {/* ---- 5 Evidence ---------------------------------------------------
          What the research does and does not support. The unknowns are the
          honest half and are not folded away. */}
      <Block n="05" title="Evidence" mark="engine">
        {out.thinEvidence && (
          <p className="st-thin">
            <Mark kind="unknown" /> The research records this objective family as thin:{" "}
            {out.thinEvidence}
          </p>
        )}
        {out.unknowns.length > 0 ? (
          <ul className="st-unknowns">
            {out.unknowns.map((u) => (
              <li key={u.what}>
                <span className="st-unknown__what">{u.what}</span>
                <span className="st-unknown__why">{u.why}</span>
                <span className="st-unknown__resolve">Resolved by: {u.resolve}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="st-none">No unresolved unknowns were recorded.</p>
        )}
        <p className="st-more">
          <Link href={`/strategy/diagnosis?${query}`} className="tlr-link">
            The full diagnosis →
          </Link>
          <Link href="/research" className="tlr-link">
            The research layer →
          </Link>
        </p>
      </Block>

      {/* ---- 6 Measurement ------------------------------------------------ */}
      <Block n="06" title="Measurement" mark="engine">
        {out.measurement ? (
          <>
            <p className="st-stage">
              <span>{out.measurement.stage.value}</span>
              <span className="st-because">{out.measurement.stage.because}</span>
            </p>
            <ul className="st-kpis">
              {out.measurement.kpis.map((k) => (
                <li key={k.text} className={`st-kpi st-kpi--${k.slot}`}>
                  <span className="st-kpi__slot">{k.slot}</span>
                  <span className="st-kpi__text">{k.text}</span>
                  {/* The package forbids replacing an unmeasurable outcome
                      with a proxy, so it is shown, labelled, and left. */}
                  {k.planned && <span className="st-kpi__planned">Planned — not yet measurable</span>}
                </li>
              ))}
            </ul>
            <p className="st-limit">{out.measurement.interpretationLimit}</p>
            <p className="st-more">
              <Link href={`/strategy/measurement?${query}`} className="tlr-link">
                The full measurement plan →
              </Link>
            </p>
          </>
        ) : (
          <p className="st-none">No measurement plan could be derived.</p>
        )}
      </Block>

      {/* ---- 7 Creative / spatial handoff ---------------------------------
          Marked as a creative proposition, not as analysis. The handoff is
          what a designer builds from, and the framework's contribution to it
          stops at the principle. No renderings, no plan geometry. */}
      <Block n="07" title="Creative and spatial handoff" mark="creative">
        {out.designHandoff ? (
          <>
            <p className="st-principle">{out.designHandoff.principle}</p>
            <div className="st-handoff">
              <div>
                <p className="st-handoff__label">Primary</p>
                <p>{out.designHandoff.primary}</p>
              </div>
              <div>
                <p className="st-handoff__label">Supporting</p>
                <p>{out.designHandoff.supporting}</p>
              </div>
              <div>
                <p className="st-handoff__label">Enable</p>
                <ul>
                  {out.designHandoff.enable.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="st-handoff__label">Avoid</p>
                <ul>
                  {out.designHandoff.avoid.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="st-handoff__note">
              A brief for a designer, not a design. No plan geometry, no materials and
              no renderings are produced by the framework.
            </p>
          </>
        ) : (
          <p className="st-none">No design handoff could be derived.</p>
        )}
      </Block>

      {/* ---- What would change it ----------------------------------------- */}
      {out.whatCouldChange.length > 0 && (
        <Block n="08" title="What would change this recommendation" mark="engine">
          <ul className="st-change">
            {out.whatCouldChange.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </Block>
      )}

      <div className="st-foot">
        <p className="st-foot__note">
          Every value above was derived by the approved decision framework from the
          answers given, and each carries the rule it came from. Consultant
          interpretation and creative propositions are marked where they appear.
          Nothing on this screen is stored.
        </p>
        <p className="st-more">
          <Link href={backHref(input, cq, "brief")} className="tlr-link">
            ← Edit the consultation
          </Link>
          <Link href={`/strategy/brief?${query}`} className="tlr-link">
            The ten-block Brief →
          </Link>
        </p>
      </div>
    </>,
  );
}

function ClientQuestion({ text }: { text: string }) {
  return (
    <blockquote className="st-cq">
      <p className="st-cq__label">Asked by the client</p>
      <p className="st-cq__text">{text}</p>
    </blockquote>
  );
}
