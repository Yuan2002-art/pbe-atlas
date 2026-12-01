import Link from "next/link";

import { Plan } from "@/design/Plan";
import { SceneAxon } from "@/design/SceneAxon";
import { sceneFor } from "@/design/scenes";

/* ===========================================================================
   A case, as a picture.

   The owner's brief asks the three model landing pages to be visual-first,
   with the detailed comparisons available as secondary information. This
   is the picture: the case's own conceptual plan or axonometric, the
   concept title, and its one spatial rule.

   DRAWN FROM THE CASE, NOT STORED HERE. The scene is the case's own, so a
   landing page cannot show an arrangement the case page does not. That is
   the same discipline the three model pages already keep for their text —
   every value is read from the portfolio export.

   A CASE WITH NO SCENE RENDERS NOTHING RATHER THAN A FRAME. There is no
   such case today and `npm run validate` fails if one appears, but a row
   of empty boxes is a worse answer than a shorter row.
   =========================================================================== */

export function SceneCard({
  caseId,
  href,
  title,
  sub,
  principle,
  view = "plan",
}: {
  caseId: string;
  href: string;
  title: string;
  sub?: string;
  /** The one rule the space obeys, where the case states one. */
  principle?: string;
  view?: "plan" | "axon";
}) {
  const scene = sceneFor(caseId);
  if (!scene) return null;

  return (
    <li className="sc">
      <Link href={href} className="sc__link">
        <span className="sc__plate">
          {view === "axon" ? (
            <SceneAxon scene={scene} compact label={null} />
          ) : (
            <Plan scene={scene} compact />
          )}
        </span>
        <span className="sc__title">{title}</span>
        {sub && <span className="sc__sub">{sub}</span>}
        {principle && <span className="sc__principle">{principle}</span>}
        <span className="sc__go" aria-hidden>
          Open the proposal →
        </span>
      </Link>
    </li>
  );
}

/** Both views of one case, side by side. Used where a page compares a few
 *  cases rather than listing many — three fit, five do not. */
export function ScenePair({
  caseId,
  href,
  title,
  sub,
  principle,
}: {
  caseId: string;
  href: string;
  title: string;
  sub?: string;
  principle?: string;
}) {
  const scene = sceneFor(caseId);
  if (!scene) return null;

  return (
    <li className="sc sc--pair">
      <Link href={href} className="sc__link">
        <span className="sc__plates">
          <span className="sc__plate">
            <Plan scene={scene} compact />
          </span>
          <span className="sc__plate">
            <SceneAxon scene={scene} compact label={null} />
          </span>
        </span>
        <span className="sc__title">{title}</span>
        {sub && <span className="sc__sub">{sub}</span>}
        {principle && <span className="sc__principle">{principle}</span>}
        <span className="sc__go" aria-hidden>
          Open the proposal →
        </span>
      </Link>
    </li>
  );
}

export const SCENE_CARD_NOTE =
  "Conceptual plans and axonometrics, drawn by TLR from each case's approved programme and spatial principle. Not measured drawings, and not a venue survey — every room is an indicative extent.";
