import Link from "next/link";

import type { CaseCard } from "@/lib/card";
import type { Brand } from "@/lib/schema";
import {
  CAPABILITY_LABEL,
  COMMITMENT_LABEL,
  PAID_LABEL,
  PREMIUM_LABEL,
  PRICE_LABEL,
  stepHref,
  type StrategyInput,
} from "@/strategy/engine/input";
import { EVIDENCE_CONTEXT_NOTE, SCENARIO_INPUT_NOTE } from "@/strategy/public-copy";

/* ===========================================================================
   What the reader supplied, shown back to them.

   Two panels that must never merge. The first is the Scenario Input: values
   somebody typed, labelled as such. The second is evidence the Atlas holds
   about a brand that was picked from its register — which is shown because
   it is useful context, and is kept visibly apart because the engine does
   not read it.

   That separation is the whole reason the second panel is dotted-edged and
   carries its own sentence. A decision-support system that quietly folded a
   brand's existing cases into its recommendation would be turning a
   description of what a brand has done into a rule about what it should do,
   which is the error the research layer spent its whole life avoiding.
   =========================================================================== */

export function ScenarioSummary({ input }: { input: StrategyInput }) {
  const rows: { label: string; value: string }[] = [
    { label: "Brand", value: input.brand || "not supplied" },
    { label: "Activity", value: input.activity || "not supplied" },
    { label: "Commitment", value: COMMITMENT_LABEL[input.commitment] },
    { label: "Market", value: input.market || "not supplied" },
    { label: "Proof capability", value: CAPABILITY_LABEL[input.proofCapability] },
    { label: "Price stance", value: PRICE_LABEL[input.price] },
    { label: "Participation", value: PAID_LABEL[input.paid] },
    { label: "Premium intent", value: PREMIUM_LABEL[input.premiumIntent] },
  ];
  return (
    <div>
      <div className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
        {rows.map((r) => (
          <div key={r.label}>
            <p className="label">{r.label}</p>
            <p className="mt-0.5 text-[14px] leading-snug">{r.value}</p>
          </div>
        ))}
      </div>
      {(input.brandRole || input.marketNote || input.culturalRole) && (
        <div className="mt-5 grid gap-3">
          {input.brandRole && (
            <p className="text-[13.5px] leading-relaxed text-graphite">
              <span className="label mr-2">Brand role</span>
              {input.brandRole}
            </p>
          )}
          {input.culturalRole && (
            <p className="text-[13.5px] leading-relaxed text-graphite">
              <span className="label mr-2">Cultural role</span>
              {input.culturalRole}
            </p>
          )}
          {input.marketNote && (
            <p className="text-[13.5px] leading-relaxed text-graphite">
              <span className="label mr-2">Market context</span>
              {input.marketNote}
            </p>
          )}
        </div>
      )}
      <p className="srule mt-5">
        {SCENARIO_INPUT_NOTE}{" "}
        <Link
          href={stepHref("/strategy/new", input)}
          className="underline"
          style={{ color: "var(--blue)" }}
        >
          Change it
        </Link>
        .
      </p>
    </div>
  );
}

/** Evidence the Atlas already holds about the selected brand. Context only. */
export function EvidenceContext({
  brand,
  cards,
}: {
  brand: Brand;
  cards: CaseCard[];
}) {
  return (
    <aside className="sevidence">
      <p className="label mb-2">Evidence context · {brand.name}</p>
      {cards.length === 0 ? (
        <p className="text-[13.5px] leading-relaxed text-graphite">
          The Atlas holds a record for {brand.name} but no documented spaces for it yet.
          That is a gap in the research, not a finding about the brand.
        </p>
      ) : (
        <>
          <p className="text-[14px] leading-relaxed">
            {cards.length} documented {cards.length === 1 ? "space" : "spaces"} in the
            Atlas.
          </p>
          <ul className="slist mt-3">
            {cards.slice(0, 5).map((c) => (
              <li key={c.slug} className="!text-[13px]">
                <Link href={`/cases/${c.slug}`} className="underline decoration-rule-strong">
                  {c.title}
                </Link>
                <span className="label ml-2">{c.spatialTypeSummary}</span>
              </li>
            ))}
          </ul>
          {cards.length > 5 && (
            <p className="label mt-2">
              <Link href={`/brands/${brand.slug}`}>and {cards.length - 5} more →</Link>
            </p>
          )}
        </>
      )}
      <p className="srule mt-4">{EVIDENCE_CONTEXT_NOTE}</p>
    </aside>
  );
}
