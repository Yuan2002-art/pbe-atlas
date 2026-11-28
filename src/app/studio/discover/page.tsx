import type { Metadata } from "next";
import Link from "next/link";

import { getFramework, objectiveByKey } from "@/strategy/framework/package";
import { derive } from "@/strategy/engine/derive";
import {
  COMMITMENT_LABEL,
  decodeInput,
  encodeInput,
  isRunnable,
  missingFields,
  type SearchParams,
  type StrategyInput,
} from "@/strategy/engine/input";
import { StrategyBoard } from "@/strategy/board/Board";
import { demoById, matchesBrief } from "@/studio/demos";
import { strategicStatement } from "@/studio/statement";
import {
  PROOF_IF_UNKNOWN,
  PROOF_RULE,
  classify,
  proofPrimaryOnAssumption,
} from "@/studio/v4";

/* ===========================================================================
   STAGE 03 — DISCOVER.

   The working environment was dark; the answer comes back on paper. The
   same Strategy Board the scenario cases use, so a client cannot tell a
   derived answer from an authored one by its layout — only by its label,
   which is explicit.

   THE ENGINE IS CALLED HERE AND NOWHERE ELSE IN THE THREE STAGES.
   `derive()`, the encoding, `isRunnable()`, `missingFields()` and the
   fail-closed behaviour are exactly as they were.

   FOUR OUTCOMES, AND THE FAILED ONES ARE NOT DRESSED AS ANSWERS

   - No objective → the consultation is incomplete, and the screen says what
     is missing rather than deriving from a guess.
   - Commercial Support alone → the engine withholds the configuration and
     asks for an experience objective. Reported, not filled.
   - No rule for the combination → the standing sentence and the name of the
     missing decision rule. Candidate formats are shown as what they are —
     formats one changed fact away — and never as a recommendation.
   - A derived format → an engine recommendation, marked conditional where
     an assumption it rests on is unconfirmed.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Recommendation",
  description: "TLR's strategic recommendation for a described opportunity.",
};

function back(input: StrategyInput, cq: string, demo?: string | null) {
  const q = new URLSearchParams(encodeInput(input));
  if (cq.trim()) q.set("cq", cq.trim());
  if (demo) q.set("demo", demo);
  return `/studio/refine?${q.toString()}`;
}

export default async function Discover({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const input = decodeInput(params);
  const cq = typeof params.cq === "string" ? params.cq : "";
  const pkg = getFramework();

  /* ---- The developed consultancy case, offered only where it applies ----
     An approved brief may have a consultant-authored case written for it.
     It is offered ONLY while every value that brief set is unchanged: a
     fixed authored recommendation attached to an edited context would be
     answering a question nobody asked. The engine's own answer below is
     unaffected either way — the two are shown as two things. */
  const brief = demoById(typeof params.demo === "string" ? params.demo : null);
  const developed =
    brief && brief.caseHref && matchesBrief(brief, input)
      ? [
          {
            title: "The developed consultancy case for this brief",
            body: (
              <>
                <p className="sb__para">
                  This context is an approved demonstration brief, and the research
                  team has written a consultancy case for it. That case is
                  consultant-led: it was authored by reading the framework, not
                  derived by running it, and it is a separate answer from the one
                  above.
                </p>
                <p className="sb__para">
                  <Link href={brief.caseHref} className="sb__link">
                    {brief.caseLabel ?? "Open the developed case"} →
                  </Link>
                </p>
                <p className="sb__para sb__para--quiet">
                  Shown because the context still matches the approved brief
                  exactly. Change any value the brief set and this offer
                  disappears — an authored recommendation is not transferable to a
                  different question.
                </p>
              </>
            ),
          },
        ]
      : [];

  const shell = (children: React.ReactNode) => (
    <div className="sv-light">
      <header className="sv-light__bar">
        <a href="/" className="sv-word">TLR. / Strategy</a>
        <span className="sv-light__bar-right">03 / Discover</span>
      </header>
      <div className="sv-light__inner">{children}</div>
    </div>
  );

  if (pkg.state.kind === "absent") {
    return shell(
      <p className="sb__note">The approved framework package is not installed here.</p>,
    );
  }

  const objectiveName = (k: string | null) => objectiveByKey(pkg, k)?.name ?? null;
  const clientLines = [
    input.brand || "Brand not supplied",
    input.market || "Market not supplied",
    input.activity || "Activity not supplied",
  ];

  /* ---- Incomplete: no objective, nothing to derive --------------------- */
  if (!isRunnable(input)) {
    return shell(
      <StrategyBoard
        kicker={[input.brand, input.market].filter(Boolean).join(" — ") || "New consultation"}
        title="Further information required."
        image={null}
        client={{ label: "The client", lines: clientLines }}
        objective={{ label: "The objective", lines: ["Not supplied"] }}
        question={cq || "No business question was recorded."}
        intelligence={null}
        recommendation={{
          provenance: "incomplete",
          headline: "No recommendation can be made from what has been supplied.",
          body: `Still needed: ${missingFields(input).join(", ")}. A primary objective decides which layers lead, and the layers decide the format — the framework will not choose one on a client's behalf.`,
        }}
        experience={null}
        measurement={null}
        footerRight={
          <Link href={back(input, cq, brief?.id)} className="sb__link">
            Complete the context →
          </Link>
        }
      />,
    );
  }

  const out = derive(pkg, input);

  /* ---- Withheld: an experience objective is required ------------------- */
  if (out.needsExperienceObjective) {
    const g = out.needsExperienceObjective;
    return shell(
      <StrategyBoard
        kicker={[input.brand, input.market].filter(Boolean).join(" — ")}
        title="Further information required."
        image={null}
        client={{ label: "The client", lines: clientLines }}
        objective={{
          label: "The objective",
          lines: [objectiveName(input.objective) ?? "—"],
        }}
        question={cq || "No business question was recorded."}
        intelligence={null}
        recommendation={{
          provenance: "incomplete",
          headline: g.message,
          body: g.explanation,
        }}
        experience={null}
        measurement={null}
        detail={[
          {
            title: "Objectives that would resolve it",
            body: (
              <ul className="sb__list">
                {g.offer.map((o) => (
                  <li key={o.key}>{o.name}</li>
                ))}
              </ul>
            ),
          },
        ]}
        footerRight={
          <Link href={back(input, cq, brief?.id)} className="sb__link">
            Add an experience objective →
          </Link>
        }
      />,
    );
  }

  const fmt = out.format;
  const cfg = out.configuration;

  /* ---- Fail closed: the framework has no rule for this ----------------- */
  if (!out.ok || !cfg || !fmt || fmt.notSpecified) {
    const ns = fmt?.notSpecified;
    return shell(
      <StrategyBoard
        kicker={[input.brand, input.market].filter(Boolean).join(" — ")}
        title="Further information required."
        image={null}
        client={{ label: "The client", lines: clientLines }}
        objective={{
          label: "The objective",
          lines: [objectiveName(input.objective) ?? "—"],
        }}
        question={cq || "No business question was recorded."}
        intelligence={null}
        recommendation={{
          provenance: "incomplete",
          headline:
            ns?.statement ??
            out.blocked ??
            "The framework does not specify a recommendation for this combination.",
          body: ns ? `The decision rule that is missing: ${ns.missingRule}` : undefined,
        }}
        experience={null}
        measurement={null}
        detail={[
          ...(fmt && fmt.nearest.length > 0
            ? [
                {
                  title: "Rules that would apply if one fact were different",
                  body: (
                    <ul className="sb__list">
                      {fmt.nearest.map((n) => (
                        <li key={n.rule}>
                          <strong>{n.candidates.join(", ")}</strong> — if {n.ifChanged}
                        </li>
                      ))}
                    </ul>
                  ),
                },
              ]
            : []),
          ...developed,
        ]}
        footerRight={
          <Link href={back(input, cq, brief?.id)} className="sb__link">
            Revisit the context →
          </Link>
        }
      />,
    );
  }

  /* ---- Withheld: Proof made primary on a forbidden assumption ----------
     The package permits a primary Proof layer only where the brand HAS
     substance to make operable, and states that an undocumented capability
     must not select the layer on assumption. The engine does it anyway, so
     the recommendation is withheld here rather than presented as
     conditional. See the long note in `v4.ts`. */
  const proofRole = cfg.layers.find((l) => l.layer === "PROOF")?.role;
  if (proofPrimaryOnAssumption(input, proofRole)) {
    return shell(
      <StrategyBoard
        kicker={[input.brand, input.market].filter(Boolean).join(" — ")}
        title="Further information required."
        image={null}
        client={{ label: "The client", lines: clientLines }}
        objective={{
          label: "The objective",
          lines: [objectiveName(input.objective) ?? "—", input.market || "—"],
        }}
        question={cq || "No business question was recorded."}
        intelligence={null}
        recommendation={{
          provenance: "incomplete",
          headline:
            "No supported configuration exists until the product's technical substance is documented.",
          body: "This objective rests on the Proof layer, and the framework permits Proof as the primary layer only where the brand has substance that can be made operable. Without it there is no supported configuration to recommend, so none is shown.",
        }}
        experience={null}
        measurement={null}
        detail={[
          {
            title: "The rule this rests on",
            body: (
              <>
                <p className="sb__para">
                  <strong>Layer rule · Proof.</strong> {PROOF_RULE}
                </p>
                <p className="sb__para">
                  <strong>Input field · Brand, if unknown.</strong> {PROOF_IF_UNKNOWN}
                </p>
                <p className="sb__para sb__para--quiet">
                  Both are quoted from the approved decision framework. Supplying the
                  technical substance, or choosing an objective that does not rest on
                  Proof, resolves it.
                </p>
              </>
            ),
          },
          ...developed,
        ]}
        footerRight={
          <Link href={back(input, cq, brief?.id)} className="sb__link">
            Supply the technical substance →
          </Link>
        }
      />,
    );
  }

  /* ---- A derived recommendation ---------------------------------------- */
  const proofOutstanding = false;
  const provenance = classify({
    ok: out.ok,
    hasFormat: true,
    notSpecified: false,
    needsExperienceObjective: false,
    outstandingConditions: proofOutstanding ? 1 : 0,
  });

  const primary = cfg.layers.filter((l) => l.role === "Primary").map((l) => l.layer);
  const supporting = cfg.layers.filter((l) => l.role === "Supporting").map((l) => l.layer);
  const kpis = out.measurement?.kpis ?? [];
  const primaryKpi = kpis.find((k) => k.slot === "primary");

  /* The format is a classification; this turns it into a sentence using
     only values the engine returned. Where it cannot be assembled the
     classification stands unchanged — nothing is invented to fill it. */
  const statement = strategicStatement(cfg, fmt, out.diagnosis?.proofNeed.value ?? null);

  return shell(
    <StrategyBoard
      kicker={[input.brand, input.market].filter(Boolean).join(" — ")}
      title={statement ? statement.text : fmt.candidates[0] ?? "Recommended direction"}
      image={null}
      client={{
        label: "The client",
        lines: [
          input.brand || "Not supplied",
          input.activity || "Activity not supplied",
          COMMITMENT_LABEL[input.commitment],
        ],
      }}
      objective={{
        label: "The objective",
        lines: [
          objectiveName(input.objective) ?? "—",
          input.market || "Market not supplied",
        ],
      }}
      question={cq || "No business question was recorded."}
      intelligence={null}
      recommendation={{
        provenance,
        headline: statement ? statement.text : fmt.candidates.join(" / "),
        body: `${statement ? `Format: ${statement.classification}. ` : ""}${fmt.why}`,
        condition: proofOutstanding
          ? "Conditional on documented product substance, which has not been confirmed"
          : undefined,
      }}
      experience={
        out.journey.length > 0
          ? {
              steps: out.journey.slice(0, 6).map((m, i) => ({
                n: String(i + 1).padStart(2, "0"),
                name: m.moment,
              })),
              note: "Derived sequence · not a store plan and not spatial geometry.",
            }
          : null
      }
      measurement={
        out.measurement
          ? {
              primary: [
                {
                  value: out.measurement.stage.value,
                  label: "Target success stage",
                },
                ...(primaryKpi
                  ? [
                      {
                        value: primaryKpi.planned ? "Planned" : "Measurable",
                        label: primaryKpi.planned
                          ? "Primary outcome — not yet measurable"
                          : "Primary outcome",
                      },
                    ]
                  : []),
              ],
              note: out.measurement.interpretationLimit,
            }
          : null
      }
      detail={[
        {
          title: "Why this direction",
          body: (
            <>
              <p className="sb__para">{fmt.permanence.because}</p>
              <p className="sb__para">
                Layers — primary: {primary.join(", ") || "none"}; supporting:{" "}
                {supporting.join(", ") || "none"}.
              </p>
              {fmt.ownerRule && (
                <p className="sb__para">
                  <strong>Owner-approved rule.</strong> {fmt.ownerRule.statedAs}
                </p>
              )}
              <p className="sb__para sb__para--quiet">{fmt.guard}</p>
            </>
          ),
        },
        ...(fmt.rejected.length > 0
          ? [
              {
                title: `Formats tested and not recommended (${fmt.rejected.length})`,
                body: (
                  <ul className="sb__list">
                    {fmt.rejected.map((r) => (
                      <li key={r.format}>
                        <strong>{r.format}</strong> — {r.why}
                      </li>
                    ))}
                  </ul>
                ),
              },
            ]
          : []),
        ...(out.unknowns.length > 0
          ? [
              {
                title: `Recorded unknowns (${out.unknowns.length})`,
                body: (
                  <ul className="sb__list">
                    {out.unknowns.map((u) => (
                      <li key={u.what}>
                        <strong>{u.what}</strong> — {u.why}. Resolved by: {u.resolve}
                      </li>
                    ))}
                  </ul>
                ),
              },
            ]
          : []),
        {
          title: "The full analysis",
          body: (
            <p className="sb__para">
              The diagnosis, the configuration, the measurement plan and the ten-block
              Brief are unchanged and open in their own pages:{" "}
              <Link href={`/strategy/diagnosis?${encodeInput(input)}`} className="sb__link">
                diagnosis
              </Link>
              {" · "}
              <Link
                href={`/strategy/configuration?${encodeInput(input)}`}
                className="sb__link"
              >
                configuration
              </Link>
              {" · "}
              <Link
                href={`/strategy/measurement?${encodeInput(input)}`}
                className="sb__link"
              >
                measurement
              </Link>
              {" · "}
              <Link href={`/strategy/brief?${encodeInput(input)}`} className="sb__link">
                Brief
              </Link>
            </p>
          ),
        },
        ...developed,
      ]}
      footerRight={
        <Link href={back(input, cq, brief?.id)} className="sb__link">
          ← Edit the context
        </Link>
      }
    />,
  );
}
