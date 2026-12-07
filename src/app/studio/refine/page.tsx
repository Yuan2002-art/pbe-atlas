import type { Metadata } from "next";
import Link from "next/link";

import { getAtlas } from "@/lib/queries";
import { getFramework } from "@/strategy/framework/package";
import { decodeInput, encodeInput, type SearchParams } from "@/strategy/engine/input";
import { decodeV02 } from "@/strategy/v02/input";
import { briefInput, demoById } from "@/studio/demos";
import { Refine } from "@/studio/components/Refine";
import { plainFor } from "@/studio/v4";

/* ===========================================================================
   STAGE 02 — REFINE.

   Seven screens become one. The objectives come from the installed package
   rather than from a list in this file, so an objective added upstream
   appears here without an edit — and none can quietly disappear.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Refine the context",
  description: "Confirm the essential context before TLR's framework analyses it.",
};

export default async function StudioRefine({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const input = decodeInput(params);
  /* Framework v0.2's three optional public inputs ride in the same query
     string under their own keys. A link written before v0.2 decodes to the
     empty v0.2 half, which is what every approved brief carries. */
  const v02 = decodeV02(params);
  const clientQuestion = typeof params.cq === "string" ? params.cq : "";
  const demo = typeof params.demo === "string" ? params.demo : null;
  /* The brief's own values travel with it, so the form can tell — on every
     keystroke — whether what is on screen is still the approved example or
     has become a custom brief. The two pathways are decided by comparison,
     not by remembering which button was pressed. */
  const brief = demoById(demo);
  const pkg = getFramework();

  if (pkg.state.kind === "absent") {
    return (
      <div className="sv-dark sv-dark--flat">
        <div className="sv-describe">
          <h1 className="sv-ask">The framework is not installed here</h1>
        </div>
      </div>
    );
  }

  const atlas = getAtlas();

  return (
    <>
    <Refine
      initial={input}
      initialV02={v02}
      clientQuestion={clientQuestion}
      demo={demo}
      example={
        brief
          ? {
              label: brief.label,
              sub: brief.sub,
              /* The COMPLETE brief, empty fields included: a field the
                 brief left blank is part of the context the developed
                 answer was written for. */
              values: briefInput(brief),
              hasCase: !!brief.caseHref,
            }
          : null
      }
      objectives={pkg.objectives.map((o) => ({
        key: o.key,
        name: o.name,
        plain: plainFor(o),
        exploratory: !o.isDefault,
        thinEvidence: o.thinEvidence,
      }))}
      brands={atlas.brands
        .map((b) => ({ slug: b.slug, name: b.name }))
        .sort((a, b) => a.name.localeCompare(b.name))}
    />

    {/* ---- The experimental step ---------------------------------------
        EXPERIMENTAL BRANCH ONLY. Every other screen in this system
        reasons over material that is already on the machine. This one
        goes and looks the brief's brand and market up in two public
        databases while the consultation is open, and returns unverified
        leads with their urls and the moment they were retrieved.

        It sits outside the form rather than inside it on purpose: it
        changes no value, the consultation does not wait for it, and a
        step that cannot alter the brief cannot quietly become evidence
        for it. The link carries the context as it stands, so what is
        looked up is what the consultant is actually looking at. */}
    <p className="opr__step">
        <span className="opr__step-flag">Experimental</span>
        <Link href={`/studio/research?${encodeInput(input)}`}>
          Look this brand and market up in public sources →
        </Link>
        <em>
          Two databases, unverified leads, nothing written into the Atlas.
          It changes nothing in this consultation.
      </em>
    </p>
    </>
  );
}
