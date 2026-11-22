import { permanentRedirect } from "next/navigation";

/* ===========================================================================
   The old "Future demonstration" route.

   That label is obsolete: the demonstration is approved at v0.1 and built,
   and the three scenarios that lived here as owner decisions about what to
   demonstrate later are now the cases of a finished demonstration.

   A redirect rather than a deletion, because the route was linked from the
   Strategy landing and may be in somebody's notes. It keeps the Scenario
   Input labelling where it belongs — on the cases themselves, which still
   carry it on every page.
   =========================================================================== */

export default function ScenariosRedirect(): never {
  permanentRedirect("/strategy/demonstration");
}
