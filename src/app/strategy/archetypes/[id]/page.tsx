import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHeader } from "@/components/ui/Primitives";
import { getFramework } from "@/strategy/framework/package";
import type { ArchetypeBrief } from "@/strategy/framework/types";
import { encodeInput } from "@/strategy/engine/input";
import { presetFor } from "@/strategy/engine/presets";
import { Block, SHELL, TestArchetypeBanner } from "@/strategy/components/Parts";

/* ===========================================================================
   One approved archetype Brief, rendered as written.

   NOTHING ON THIS PAGE IS GENERATED. The framework's authors applied their
   own rules by hand to produce these three, and that is exactly what makes
   them useful: they are the control the engine is checked against, so
   regenerating them would destroy the only independent reading of the rules
   the project has.

   The one control that leaves the page loads the archetype's context into
   the engine, which produces a separate, derived Brief. The two are never
   presented as the same document.
   =========================================================================== */

export function generateStaticParams() {
  return getFramework().archetypes.map((a) => ({ id: a.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const a = getFramework().archetypes.find((x) => x.id === id);
  return {
    title: a ? `${a.archetype} — system test` : "System test",
    description: a?.configuration?.experienceStrategy.slice(0, 160),
  };
}

function List({ items, label }: { items: string[]; label: string }) {
  if (!items.length) return null;
  return (
    <div>
      <p className="label mb-2">{label}</p>
      <ul className="slist">
        {items.map((i) => (
          <li key={i.slice(0, 50)} className="!text-[14px]">
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function LayerPanel({ a }: { a: ArchetypeBrief }) {
  const layers = a.configuration?.layers ?? {};
  return (
    <div className="slayers">
      {["PROOF", "PARTICIPATION", "CULTURE"].map((name) => {
        const l = layers[name];
        const role = l?.role ?? "Not needed";
        const cls =
          role === "Primary"
            ? "slayer slayer--primary"
            : role === "Supporting"
              ? "slayer slayer--supporting"
              : "slayer slayer--off";
        const detail = Object.entries(l?.detail ?? {});
        return (
          <div key={name} className={cls}>
            <p className="slayer__name">{name}</p>
            <p className="slayer__role">
              <span aria-hidden className="slayer__mark" />
              {role}
            </p>
            {detail.length > 0 && (
              <dl className="mt-3 grid gap-2">
                {detail.map(([k, v]) => (
                  <div key={k}>
                    <dt className="label">{k.replace(/_/g, " ")}</dt>
                    <dd className="mt-0.5 text-[13px] leading-relaxed text-graphite">
                      {String(v)}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default async function ArchetypePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pkg = getFramework();
  const a = pkg.archetypes.find((x) => x.id === id);
  if (!a) notFound();

  const preset = presetFor(a.id);
  const loadHref = preset ? `/strategy/diagnosis?${encodeInput(preset.input)}` : null;

  return (
    <>
      <PageHeader
        eyebrow="Decision system · system test"
        title={a.archetype}
        lede={a.label}
        ledeMax="62ch"
        back={{ href: "/strategy/archetypes", label: "System tests" }}
      />

      <div className={SHELL}>
        <TestArchetypeBanner />

        {loadHref && (
          <section className="sevidence">
            <p className="label mb-2">Run the system on this context</p>
            <p className="max-w-[72ch] text-[13.5px] leading-relaxed text-graphite">
              Everything below was written by the framework&rsquo;s authors applying
              their own rules by hand. The control loads this archetype&rsquo;s context
              into the engine, which produces a separate derived Brief. Comparing the
              two is how the engine is checked — the approved Brief is the control, not
              the output.
            </p>
            <p className="mt-4">
              <Link href={loadHref} className="btn-primary">
                Load this context into the system
              </Link>
            </p>
          </section>
        )}

        {/* ---- 01 CONTEXT ------------------------------------------------ */}
        {a.inputs && (
          <Block num="01" title="Context" note="as written in the framework package">
            <div className="grid gap-8 lg:grid-cols-3">
              <List items={a.inputs.brand} label="Brand" />
              <List items={a.inputs.activity} label="Activity" />
              <List items={a.inputs.market} label="Market" />
              <List items={a.inputs.objective} label="Objective" />
              <List items={a.inputs.value} label="Value position" />
              <List items={a.inputs.context} label="Context conditions" />
            </div>
          </Block>
        )}

        {/* ---- 02 DIAGNOSIS ---------------------------------------------- */}
        {a.diagnosis && (
          <Block num="02" title="Diagnosis">
            <div className="grid gap-x-12 gap-y-6 lg:grid-cols-2">
              {(
                [
                  ["Participation profile", a.diagnosis.profile],
                  ["Baseline", a.diagnosis.baseline],
                  ["Differentiation", a.diagnosis.differentiation],
                  ["Proof need", a.diagnosis.proof],
                  ["Culture need", a.diagnosis.culture],
                  ["Participation structure", a.diagnosis.structure],
                ] as const
              ).map(([label, text]) => (
                <div key={label} className="sderived">
                  <span className="sderived__label">{label}</span>
                  <p className="sderived__value !text-[15px]">{text}</p>
                </div>
              ))}
            </div>
          </Block>
        )}

        {/* ---- 03 + 04 ---------------------------------------------------- */}
        {a.configuration && (
          <>
            <Block num="03" title="Experience strategy">
              <p className="sbrief__statement">{a.configuration.experienceStrategy}</p>
            </Block>
            <Block num="04" title="Configuration">
              <LayerPanel a={a} />
            </Block>
          </>
        )}

        {/* ---- 05 FORMAT & JOURNEY ---------------------------------------- */}
        {a.format && (
          <Block num="05" title="Format and journey">
            <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
              <div>
                <p className="sderived__label">Chosen format</p>
                <p className="sbrief__statement">{a.format.chosen}</p>
                <p className="srule">{a.format.why}</p>
                {a.format.permanence && (
                  <div className="mt-8">
                    <p className="sderived__label">Permanence</p>
                    <p className="sderived__value">{a.format.permanence.chosen}</p>
                    <p className="srule">{a.format.permanence.why}</p>
                    <ul className="slist mt-3">
                      {Object.entries(a.format.permanence.layers).map(([layer, needs]) => (
                        <li key={layer} className="!text-[13px]">
                          <span className="label mr-2">{layer}</span>
                          {needs.join("; ")}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              <div>
                <p className="label mb-3">Why not the obvious alternative</p>
                <div className="sreject">
                  {a.format.whyNot.map((w) => (
                    <div key={w.q} className="sreject__item">
                      <p className="sreject__q">{w.q}</p>
                      <p className="sreject__a">{w.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {a.journey.length > 0 && (
              <div className="mt-10">
                <p className="label mb-4">Participant journey</p>
                <div className="sjourney">
                  {a.journey.map((j) => (
                    <div key={j.moment} className="sjourney__moment">
                      <p className="sjourney__name">{j.moment}</p>
                      <p className="sjourney__purpose">{j.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Block>
        )}

        {/* ---- 06 PROGRAMME ------------------------------------------------ */}
        {a.requirements && (
          <Block num="06" title="Programme and spatial requirements" note="not a floor plan">
            <div className="sprog">
              {(
                [
                  ["Required", a.requirements.required],
                  ["Optional", a.requirements.optional],
                  ["Not needed", a.requirements.notNeeded],
                ] as const
              ).flatMap(([status, items]) =>
                items.map((e) => (
                  <div
                    key={`${status}-${e.element}`}
                    className={`sprog__row${status === "Not needed" ? " sprog__row--off" : ""}`}
                  >
                    <span
                      aria-hidden
                      className={`sprog__mark${
                        status === "Required"
                          ? " sprog__mark--required"
                          : status === "Optional"
                            ? " sprog__mark--optional"
                            : " sprog__mark--off"
                      }`}
                    />
                    <p className="sprog__name">
                      {e.element}
                      <span className="label ml-2 sm:hidden">{status}</span>
                    </p>
                    <p className="sprog__why">{e.why}</p>
                  </div>
                )),
              )}
            </div>
            {a.requirements.spatialRelationships.length > 0 && (
              <div className="mt-6">
                <p className="label mb-2">Spatial relationships</p>
                <ul className="slist">
                  {a.requirements.spatialRelationships.map((s) => (
                    <li key={s.slice(0, 40)} className="!text-[13.5px] !text-graphite">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Block>
        )}

        {/* ---- 07 MEASUREMENT ---------------------------------------------- */}
        {a.measurement && (
          <Block num="07" title="Measurement" note={a.measurement.stage}>
            <div className="skpi">
              <div className="skpi__row">
                <p className="skpi__slot">Primary KPI</p>
                <div>
                  {/planned — not yet measurable/i.test(a.measurement.primary) && (
                    <span className="skpi__planned">Planned — not yet measurable</span>
                  )}
                  <p className="skpi__text">{a.measurement.primary}</p>
                </div>
              </div>
              {a.measurement.process.map((p) => (
                <div key={p} className="skpi__row">
                  <p className="skpi__slot">Process KPI</p>
                  <p className="skpi__text">{p}</p>
                </div>
              ))}
              <div className="skpi__row">
                <p className="skpi__slot">Diagnostic</p>
                <p className="skpi__text">{a.measurement.diagnostic}</p>
              </div>
              <div className="skpi__row">
                <p className="skpi__slot">Commercial linkage</p>
                <p className="skpi__text">{a.measurement.commercial}</p>
              </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              <div>
                <p className="sderived__label">Method</p>
                <p className="sderived__value !text-[15px]">{a.measurement.method}</p>
                <p className="sderived__label mt-6">Time window</p>
                <p className="sderived__value !text-[15px]">{a.measurement.window}</p>
                <p className="sderived__label mt-6">Privacy and consent</p>
                <p className="sderived__value !text-[15px]">{a.measurement.privacy}</p>
              </div>
              <div>
                <p className="sderived__label">Interpretation limit</p>
                <p className="sderived__value !text-[15px]">{a.measurement.limit}</p>
                <p className="sderived__label mt-6">Consumer validation</p>
                <p className="sderived__value !text-[15px]">{a.measurement.cv}</p>
                <p className="sderived__label mt-6">What would count as failure</p>
                <p className="sderived__value !text-[15px]">{a.measurement.failure}</p>
              </div>
            </div>

            <div className="saxes mt-8">
              {Object.entries(a.measurement.quality).map(([axis, value]) => (
                <div key={axis} className="saxis">
                  <p className="saxis__name">{axis}</p>
                  <p className="saxis__scale">
                    <span className="saxis__opt saxis__opt--on">{value}</span>
                  </p>
                </div>
              ))}
            </div>
          </Block>
        )}

        {/* ---- 08 + 09 + 10 ------------------------------------------------ */}
        {a.rationale.length > 0 && (
          <Block num="08" title="Why this, not that">
            <div className="swhy">
              {a.rationale.map((r) => (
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
          </Block>
        )}

        {a.unknowns && (
          <Block num="09" title="Uncertainty">
            <div className="spair">
              <div>
                <div className="sunknown">
                  <p className="sunknown__what">What the records show</p>
                  <p className="sunknown__why">{a.unknowns.basis}</p>
                </div>
                <div className="sunknown">
                  <p className="sunknown__what">What is inferred</p>
                  <p className="sunknown__why">{a.unknowns.inference}</p>
                </div>
              </div>
              <div>
                <div className="sunknown">
                  <p className="sunknown__what">What is unknown</p>
                  <p className="sunknown__why">{a.unknowns.unknown}</p>
                </div>
                <div className="sunknown">
                  <p className="sunknown__what">What could change the recommendation</p>
                  <p className="sunknown__why">{a.unknowns.change}</p>
                </div>
              </div>
            </div>
          </Block>
        )}

        {a.designHandoff && (
          <Block num="10" title="Design handoff" note="strategic qualities only">
            <p className="sderived__label">Experience principle</p>
            <p className="sbrief__principle">{a.designHandoff.principle}</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="label mb-1">Primary layer</p>
                <p className="text-[16px]">{a.designHandoff.primary}</p>
              </div>
              <div>
                <p className="label mb-1">Supporting layer</p>
                <p className="text-[16px]">{a.designHandoff.supporting}</p>
              </div>
            </div>
            <div className="spair mt-8">
              <div>
                <p className="label mb-3">Design must enable</p>
                <ul className="slist">
                  {a.designHandoff.enable.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="label mb-3">Design must avoid</p>
                <ul className="slist slist--avoid">
                  {a.designHandoff.avoid.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-8">
              <p className="label mb-3">Atmosphere and expression</p>
              <ul className="slist">
                {a.designHandoff.atmosphere.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          </Block>
        )}

        <TestArchetypeBanner />
      </div>
    </>
  );
}
