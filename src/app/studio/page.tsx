import type { Metadata } from "next";

import { modelPlate } from "@/company/imagery";
import { getFramework } from "@/strategy/framework/package";
import { Describe } from "@/studio/components/Describe";
import { DEMO_GROUPS, demosInGroup } from "@/studio/demos";
import type { SearchParams } from "@/strategy/engine/input";

/* ===========================================================================
   STAGE 01 — DESCRIBE.

   The eight-step consultation is gone. What replaces it is three stages,
   and this is the first: one question, one input, three approved briefs.

   The engine is untouched — this route collects a sentence and a preset and
   hands both to Refine as query parameters in the existing encoding.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Decision Tool",
  description:
    "Describe a business question and the TLR Decision Tool guides the consultation that turns it into a strategy, a design brief and an evaluation plan.",
};

/* ---------------------------------------------------------------------------
   Every example is grouped now — eleven briefs behind three cards, one per
   model. The ungrouped-card path is gone with them; the context itself
   still lives in `studio/demos.ts`, which Discover also reads, so the
   brief that fills the form and the brief Discover checks against can
   never drift apart.
   ------------------------------------------------------------------------ */

export default async function StudioDescribe({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const initialQuestion = typeof params.cq === "string" ? params.cq : "";
  const pkg = getFramework();

  if (pkg.state.kind === "absent") {
    return (
      <div className="sv-dark sv-dark--flat">
        <div className="sv-describe">
          <h1 className="sv-ask">The framework is not installed here</h1>
          <p className="sv-sub">
            The Studio applies an owner-approved decision framework and will not
            improvise one.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Describe
      examples={[]}
      groups={DEMO_GROUPS.map((g) => ({
        ...g,
        /* The group ids are the model ids, so this is the same path the
           Strategy & Design register's "Open Model 0X" link uses. Built
           the same way in both places rather than written down twice. */
        href: `/scenarios/${g.id}`,
        /* A group is one model, and the group ids are the model ids, so
           the sample card shows the same picture as that model's page
           and its entry in the register. Null where no hero has been
           supplied; the card has always worked without one. */
        image: (() => {
          const plate = modelPlate(g.id);
          return plate?.src ? { src: plate.src, credit: plate.credit } : null;
        })(),
        options: demosInGroup(g.id).map((d) => ({
          id: d.id,
          label: d.label,
          sub: d.sub,
          question: d.question,
          input: d.input,
        })),
      }))}
      initialQuestion={initialQuestion}
    />
  );
}
