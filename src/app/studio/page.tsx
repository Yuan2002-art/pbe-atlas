import type { Metadata } from "next";

import { pick } from "@/company/imagery";
import { getFramework } from "@/strategy/framework/package";
import { Describe, type Example } from "@/studio/components/Describe";
import { DEMO_GROUPS, DEMOS, demosInGroup } from "@/studio/demos";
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

/* Approved demonstration briefs. The context itself lives in
   `studio/demos.ts`, which Discover also reads — so the brief that fills
   the form and the brief Discover checks against can never drift apart.
   What is added here is the picture, which only this screen uses. */
const PLATES: Record<string, [string, number]> = {
  utmb: ["ultra-trail-village-chamonix", 0],
  arcteryx: ["arcteryx-echoes", 0],
};

function examples(): Example[] {
  /* Grouped briefs are offered behind one card, not as cards of their own:
     see `studio/demos.ts`. */
  return DEMOS.filter((d) => !d.group).map((d) => {
    const ref = PLATES[d.id];
    const plate = ref ? pick(...ref) : null;
    return {
      id: d.id,
      label: d.label,
      sub: d.sub,
      question: d.question,
      input: d.input,
      image: plate ? { src: plate.src, credit: plate.credit } : null,
      /* The Atlas holds no Formula 1 photography and the frozen Core has no
         F1 records. The slot stays reserved rather than borrowing an
         unrelated picture's credit. */
      reserved: plate ? undefined : "F1 image slot reserved",
    };
  });
}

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
      examples={examples()}
      groups={DEMO_GROUPS.map((g) => ({
        ...g,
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
