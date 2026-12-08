import type { Metadata } from "next";
import Link from "next/link";

import { getAtlas } from "@/lib/queries";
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
import { decodeV02 } from "@/strategy/v02/input";
import { routeV02 } from "@/strategy/v02/route";
import { V02ReadingBlock, stateTitle } from "@/strategy/v02/Reading";
import { departuresV02, briefV02, V02_FIELD_LABEL } from "@/studio/materiality";
import { StrategyBoard } from "@/strategy/board/Board";
import { CaseBoard } from "@/scenarios/CaseBoard";
import { developedById } from "@/scenarios/developed";
import { assess, FIELD_LABEL } from "@/studio/assessment";
import { briefHref, demoById, departuresFrom, matchesBrief } from "@/studio/demos";
import { strategicStatement } from "@/studio/statement";
import { PROOF_RULE, classify } from "@/studio/v4";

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
  /* Framework v0.2's three optional public inputs. An approved brief sets
     none of them, so a link written before v0.2 decodes to the same empty
     half every brief carries. */
  const v02In = decodeV02(params);
  const cq = typeof params.cq === "string" ? params.cq : "";
  const pkg = getFramework();

  /* ---- TWO PATHWAYS, AND WHICH ONE IS OPEN IS DECIDED HERE -------------

     PATH A — EXPLORE A DEVELOPED EXAMPLE. The user picked an existing
     scenario, reviewed its pre-filled brief and pressed Review & analyse
     example. They expected the developed proposal, and until now they got
     "Further information required" with the proposal tucked into an
     accordion underneath — which is the disconnect the owner reported.
     The engine is not wrong; the engine is answering a different question
     from the one the user asked. So the developed case leads, and the
     engine's own assessment is kept in full inside the case's supporting
     method section.

     PATH B — A CUSTOM BRIEF. One strategically material change and the
     authored answer stops being an answer to this question. The engine
     runs exactly as it always did, every information requirement and the
     fail-closed behaviour included, and the example is offered beside it
     as something to look at — never as the result.

     The two are decided by `matchesBrief`, which is recomputed on every
     request. Restore the original values and Path A becomes available
     again, which is the owner's instruction and falls out of comparing
     rather than remembering. */
  const brief = demoById(typeof params.demo === "string" ? params.demo : null);
  const onBrief =
    !!brief &&
    matchesBrief(brief, input) &&
    departuresV02(briefV02(), v02In).length === 0;
  const caseId = brief?.caseHref?.startsWith("/scenarios/")
    ? brief.caseHref.slice("/scenarios/".length)
    : null;
  const developedCase = onBrief && caseId ? developedById(caseId) : null;

  /* An approved brief whose developed answer is not a case page of its own
     — the Arc'teryx demonstration is the whole Final Demonstration — keeps
     the link card it has always had. The owner's instruction is to
     preserve the existing UTMB and Arc'teryx paths. */
  const developed =
    brief && brief.caseHref && onBrief && !developedCase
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
              </>
            ),
          },
        ]
      : [];

  /* Path B's offer. Named, muted, and explicitly not the answer. */
  /* Named from the same comparison that chose the pathway, so the banner
     cannot list one thing and the pathway rest on another. */
  const changed =
    brief && !onBrief
      ? [
          ...departuresFrom(brief, input).map((k) => FIELD_LABEL[k] ?? String(k)),
          ...departuresV02(briefV02(), v02In).map((k) => V02_FIELD_LABEL[k]),
        ]
      : [];
  const inspiration =
    brief && !onBrief && brief.caseHref
      ? [
          {
            title: `You started from the ${brief.label} example`,
            body: (
              <>
                <p className="sb__para">
                  You changed {changed.join(", ")}, so this is a custom brief and the
                  answer above is the Decision Tool&rsquo;s own, run on what you
                  supplied. The {brief.label} proposal was written for the original
                  context and is <strong>not</strong> the answer to this one.
                </p>
                <p className="sb__para">
                  <Link href={brief.caseHref} className="sb__link">
                    Look at it as an example anyway →
                  </Link>
                </p>
                <p className="sb__para sb__para--quiet">
                  <Link href={briefHref(brief, "discover")} className="sb__link">
                    Restore the original example
                  </Link>{" "}
                  and the developed proposal becomes available again.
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

  /* A brief loaded from the Atlas carries the brand's slug, which is an
     identifier and not a name. The register has the name; printing
     "nike-running-acg" to a client would be showing them the plumbing. */
  const brandName = input.brandFromAtlas
    ? getAtlas().brands.find((b) => b.slug === input.brand)?.name ?? input.brand
    : input.brand;

  /* ---- PATH A — the developed consultancy example ----------------------
     Rendered before the engine's own screens, because the user asked for
     this and the engine is answering a different question. Nothing is
     duplicated: it is the same `CaseBoard` and the same authoritative case
     data the Strategy & Design route renders, so Studio holds no second
     copy of the proposal to drift. */
  if (developedCase && brief) {
    const a = assess(pkg, input);
    /* `sv-light` is what hides the site chrome on a Studio screen —
       `body:has(.sv-light) > header` in globals.css. Without it this page
       would carry the site header and the Studio bar at once. */
    return (
      <div className="tlr s12-page sv-light sx-example">
        <header className="sx-example__bar">
          <a href="/" className="sv-word">TLR. / Decision Tool</a>
          <span className="sx-example__stage">03 / Developed example</span>
        </header>

        <div className="s12-shell">
          <div className="sx-example__flag">
            <p className="sx-example__label">A developed consultancy example</p>
            <dl className="sx-example__brief">
              <div>
                <dt>Brand</dt>
                <dd>{brandName || "—"}</dd>
              </div>
              <div>
                <dt>Market</dt>
                <dd>{input.market || "—"}</dd>
              </div>
              <div>
                <dt>Activity</dt>
                <dd>{input.activity || "—"}</dd>
              </div>
              <div>
                <dt>Objective</dt>
                <dd>{objectiveByKey(pkg, input.objective)?.name ?? "—"}</dd>
              </div>
            </dl>
            <p className="sx-example__q">{cq || brief.question}</p>
            <p className="sx-example__links">
              <Link href={back(input, cq, brief.id)} className="sb__link">
                ← Change the context and run a custom analysis
              </Link>
              <Link href={brief.caseHref ?? "/scenarios"} className="sb__link">
                Open this proposal on its own page →
              </Link>
            </p>
          </div>

          <CaseBoard c={developedCase} />

          {/* ---- The Decision Tool's own assessment, retained --------------
              The owner's instruction, kept literally: the engine's real
              assessment and its missing-information conditions stay with
              the case. It used to run as five paragraphs at the foot of
              the page, which ended a proposal on a long explanation of
              what the system cannot do. It is the same text, from the
              same `assess()` call, closed. Nothing is softened and the
              engine is untouched. */}
          <details className="sx-example__engine">
            <summary>What the Decision Tool itself returns for this brief</summary>
            <p className="sx-example__headline">{a.headline}</p>
            <p className="sx-example__body">{a.body}</p>
            {a.missing.length > 0 && (
              <p className="sx-example__missing">
                <span>Still needed</span>
                {a.missing.join(" · ")}
              </p>
            )}
            {a.rule && (
              <p className="sx-example__rule">
                <span>The rule this rests on</span>
                {a.rule}
              </p>
            )}
          </details>

          {/* The one optional step out of the Decision Tool and into the
              design vocabulary. It is a link, not a stage: nothing in the
              analysis depends on it having been followed. */}
          <p className="sb__onward sb__onward-line sx-example__onward">
            From strategy to experience.{" "}
            <Link href="/scenarios/methods" className="sb__link">
              Explore the Five Ways →
            </Link>
          </p>
        </div>
      </div>
    );
  }

  const objectiveName = (k: string | null) => objectiveByKey(pkg, k)?.name ?? null;

  /* ---- THE v0.2 READING -------------------------------------------------
     Two readings kept apart — does it serve the objective, and is it ready
     to be carried out — and the output state DR-7 routes to over them. It
     reads the SAME `Derivation` the screen below it prints; v0.1 derives,
     v0.2 reads what was derived, and neither rewrites the other.

     `reading(null)` is the honest answer where the engine returned
     nothing: a reading of an input that produced no configuration, which
     is Further Research with what can still be done listed under it. */
  const reading = (d: Parameters<typeof routeV02>[2]) => routeV02(input, v02In, d);
  const v02Block = (d: Parameters<typeof routeV02>[2]) => {
    const r = reading(d);
    return {
      title: "The strategic reading",
      body: <V02ReadingBlock r={r} />,
    };
  };

  const clientLines = [
    brandName || "Brand not supplied",
    input.market || "Market not supplied",
    input.activity || "Activity not supplied",
  ];

  /* ---- Incomplete: no objective, nothing to derive --------------------- */
  if (!isRunnable(input)) {
    return shell(
      <StrategyBoard
        kicker={[brandName, input.market].filter(Boolean).join(" — ") || "New consultation"}
        title={stateTitle(reading(null))}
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
        detail={[v02Block(null), ...developed, ...inspiration]}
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
        kicker={[brandName, input.market].filter(Boolean).join(" — ")}
        title={stateTitle(reading(out))}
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
          v02Block(out),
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
          ...developed,
          ...inspiration,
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
        kicker={[brandName, input.market].filter(Boolean).join(" — ")}
        title={stateTitle(reading(out))}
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
          v02Block(out),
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
          ...inspiration,
        ]}
        footerRight={
          <Link href={back(input, cq, brief?.id)} className="sb__link">
            Revisit the context →
          </Link>
        }
      />,
    );
  }

  /* ---- Withheld: the configuration has no leading layer -----------------
     The engine now refuses to make Proof primary on an undocumented
     capability, which is what the package's layer rule and its Brand
     `if_unknown` record both require. What comes back is a configuration
     with nothing leading it and a format rule that still matches on the
     remaining facts.

     That is not a recommendation and is not shown as one. The engine says
     so itself — `configurationUnsupported` is set only where the matched
     rule does not contemplate a missing lead — and this branch prints the
     reason and the missing input in the engine's own words. The format
     candidates are kept, under a disclosure, labelled as what the rule set
     matches rather than as an answer. */
  if (out.configurationUnsupported) {
    const u = out.configurationUnsupported;
    return shell(
      <StrategyBoard
        kicker={[brandName, input.market].filter(Boolean).join(" — ")}
        title={stateTitle(reading(out))}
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
          headline: "No supported configuration exists for this context.",
          body: u.why,
        }}
        experience={null}
        measurement={null}
        detail={[
          v02Block(out),
          {
            title: "The rule this rests on, and what would resolve it",
            body: (
              <>
                <p className="sb__para">
                  <strong>Layer rule · Proof.</strong> {PROOF_RULE}
                </p>
                <p className="sb__para">
                  <strong>What would resolve it.</strong> {u.resolve}
                </p>
                <p className="sb__para sb__para--quiet">
                  Quoted from the approved decision framework. The engine
                  withholds the lead rather than assuming it, so no format is
                  recommended from a configuration with nothing leading it.
                </p>
              </>
            ),
          },
          ...(fmt.candidates.length > 0
            ? [
                {
                  title: `Unresolved format candidates (${fmt.candidates.length})`,
                  body: <Candidates fmt={fmt} why="the configuration it would sit in has no leading layer" />,
                },
              ]
            : []),
          ...developed,
          ...inspiration,
        ]}
        footerRight={
          <Link href={back(input, cq, brief?.id)} className="sb__link">
            Revisit the context →
          </Link>
        }
      />,
    );
  }

  /* ---- Withheld: the matched rule has a clause we cannot test -----------
     One approved format rule names "Participation class-based", and the
     package's participation vocabulary has no such value — so the predicate
     tests the proof half and nothing else. A format matched that way is an
     unresolved candidate, and the owner's decision is explicit that it must
     never appear as a definitive client-facing answer.

     Nothing is reinterpreted here and no vocabulary value is invented. The
     engine still returns the candidates and the limitation is carried with
     them; this screen declines to call them the answer. */
  if (fmt.unresolved) {
    const u = fmt.unresolved;
    return shell(
      <StrategyBoard
        kicker={[brandName, input.market].filter(Boolean).join(" — ")}
        title={stateTitle(reading(out))}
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
          headline: "No supported recommendation — the matching rule is only half testable.",
          body: `The rule that matches this configuration states a condition the system cannot evaluate: “${u.untested}”. What it offers is therefore a set of unresolved candidates, not a recommendation, and it is not presented as one.`,
        }}
        experience={null}
        measurement={null}
        detail={[
          v02Block(out),
          {
            title: "The limitation, stated",
            body: (
              <>
                <p className="sb__para">
                  <strong>Format rule.</strong> “{u.rule}”
                </p>
                <p className="sb__para">
                  <strong>Clause not tested.</strong> {u.untested}
                </p>
                <p className="sb__para sb__para--quiet">{u.why}</p>
              </>
            ),
          },
          {
            title: `Unresolved format candidates (${fmt.candidates.length})`,
            body: <Candidates fmt={fmt} why="one clause of the matching rule cannot be tested" />,
          },
          ...developed,
          ...inspiration,
        ]}
        footerRight={
          <Link href={back(input, cq, brief?.id)} className="sb__link">
            Revisit the context →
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
      kicker={[
        reading(out).state,
        [input.brand, input.market].filter(Boolean).join(" — "),
      ]
        .filter(Boolean)
        .join(" · ")}
      title={statement ? statement.text : fmt.candidates[0] ?? "Recommended direction"}
      image={null}
      client={{
        label: "The client",
        lines: [
          brandName || "Not supplied",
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
        v02Block(out),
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
        /* THE ONE SCREEN THAT FORGOT WHERE THE USER CAME FROM. Every other
           outcome carries these two cards; the screen that actually
           resolves to a recommendation did not, so a user who departed
           from an approved example and got a real answer was never told
           which example they had left. It only became reachable once an
           added value started counting as a departure. */
        ...developed,
        ...inspiration,
        {
          title: "The full analysis",
          body: (
            <p className="sb__para">
              The diagnosis, the configuration, the evaluation plan and the ten-block
              Design Brief are unchanged and open in their own pages:{" "}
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
                evaluation plan
              </Link>
              {" · "}
              <Link href={`/strategy/brief?${encodeInput(input)}`} className="sb__link">
                Design Brief
              </Link>
            </p>
          ),
        },
        ...developed,
      ]}
      /* The transition the presenter uses: the tool has produced a
         strategic direction, and the Five Ways is how that direction
         becomes something physical. Optional, and after the analysis —
         it is not a step in the consultation. */
      onward={
        <p className="sb__onward-line">
          From strategy to experience.{" "}
          <Link href="/scenarios/methods" className="sb__link">
            Explore the Five Ways →
          </Link>
        </p>
      }
      footerRight={
        <Link href={back(input, cq, brief?.id)} className="sb__link">
          ← Edit the context
        </Link>
      }
    />,
  );
}

function Candidates({
  fmt,
  why,
}: {
  fmt: { candidates: string[]; matchedRule: string | null };
  why: string;
}) {
  return (
    <>
      <ul className="sb__list">
        {fmt.candidates.map((c) => (
          <li key={c}>{c}</li>
        ))}
      </ul>
      <p className="sb__para sb__para--quiet">
        Matched by {fmt.matchedRule ? `\u201c${fmt.matchedRule}\u201d` : "the rule set"} on
        the facts that could be tested. Shown because what the framework matches is
        worth seeing. They are unresolved candidates and not a recommendation,
        because {why}.
      </p>
    </>
  );
}
