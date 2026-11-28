import type { Metadata } from "next";

import { pick } from "@/company/imagery";
import { getFramework } from "@/strategy/framework/package";
import { Describe, type Example } from "@/studio/components/Describe";
import type { SearchParams } from "@/strategy/engine/input";

/* ===========================================================================
   STAGE 01 — DESCRIBE.

   The eight-step consultation is gone. What replaces it is three stages,
   and this is the first: one question, one input, three approved briefs.

   The engine is untouched — this route collects a sentence and a preset and
   hands both to Refine as query parameters in the existing encoding.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Describe a business question and TLR guides the consultation that turns it into a structured experience strategy.",
};

/* Approved demonstration briefs. Each carries context that Refine shows for
   confirmation — loading one fills the form, it does not skip the step. */
function examples(): Example[] {
  const utmb = pick("ultra-trail-village-chamonix", 0);
  const arc = pick("arcteryx-echoes", 0);

  return [
    {
      id: "s01-2",
      label: "Nike × F1",
      sub: "Race-week retail, Las Vegas",
      question:
        "Following the launch of the Nike × F1 partnership, how can Nike turn its Las Vegas retail presence into an experience that communicates the relationship between sport, speed and product innovation, rather than simply selling race-weekend merchandise?",
      input: {
        brand: "Nike",
        activity: "Formula 1 race-week retail",
        market: "Las Vegas",
        commitment: "onboarding",
        objective: "OBJ-PRODUCT-UNDERSTANDING",
      },
      /* The Atlas holds no Formula 1 photography and the frozen Core has no
         F1 records. The slot stays reserved rather than borrowing an
         unrelated picture's credit. */
      image: null,
      reserved: "F1 image slot reserved",
    },
    {
      id: "utmb",
      label: "UTMB",
      sub: "Race week, Chamonix",
      question:
        "How should a trail brand build into UTMB race week so that runners leave understanding what the product does?",
      input: {
        brand: "arcteryx",
        brandFromAtlas: true,
        activity: "Trail running",
        market: "Chamonix",
        commitment: "core",
        objective: "OBJ-TECH-CREDIBILITY",
      },
      image: utmb ? { src: utmb.src, credit: utmb.credit } : null,
    },
    {
      id: "arcteryx",
      label: "Arc'teryx",
      sub: "Climbing opportunities",
      question:
        "Which climbing-related opportunity should we build an experience around, and what would it have to prove?",
      input: {
        brand: "arcteryx",
        brandFromAtlas: true,
        activity: "Climbing",
        market: "Vancouver",
        commitment: "core",
        objective: "OBJ-CULTURAL-RELEVANCE",
      },
      image: arc ? { src: arc.src, credit: arc.credit } : null,
    },
  ];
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

  return <Describe examples={examples()} initialQuestion={initialQuestion} />;
}
