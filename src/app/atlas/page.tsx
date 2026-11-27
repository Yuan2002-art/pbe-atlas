import type { Metadata } from "next";

import { RecentEditions } from "@/components/event/RecentEditions";
import { MapExplorer } from "@/components/map/MapExplorer";
import type { FilterGroupDef } from "@/components/filters/FilterRail";
import { datedEditions, getAtlas, tagLabels } from "@/lib/queries";

/* ===========================================================================
   The Map Explorer — moved here from `/` when the consultancy became the
   site's primary identity.

   The map is one feature of the Research Atlas, not the front door. Nothing
   inside it changed: this file is the same wiring it always was, at a new
   address. `/` keeps every legacy filtered link working by forwarding any
   request that carries map filters here, query string intact — see the note
   in `src/app/page.tsx`.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Map Explorer",
  description:
    "Every researched case in the TLR Atlas, on one map. Filter by brand, spatial type, place, event or classification.",
};

export default function AtlasMapPage() {
  const atlas = getAtlas();

  /* The filter rail is built from the data, not hard-coded: add a spatial
     type or a tag to data/vocab/ and it appears here automatically. */
  /* Rail order, top to bottom: brand, spatial type, then place at two scales
     (country, city), then event. Place comes before event because an event is
     the most specific thing here — one edition, one week — so it reads as the
     last narrowing rather than an early one. Classification stays last: it is
     the research lens laid over a space, not a property of it. */
  const groups: FilterGroupDef[] = [
    {
      group: "brand",
      legend: "Brand",
      defaultOpen: true,
      options: atlas.brands.map((brand) => ({ value: brand.slug, label: brand.name })),
    },
    {
      group: "type",
      legend: "Spatial type",
      hint: "The physical form of the case.",
      defaultOpen: true,
      options: atlas.spatialTypes.map((type) => ({
        value: type.id,
        label: type.label,
        shape: type.pinShape,
        accent: type.accent,
      })),
    },
    {
      group: "country",
      legend: "Country",
      options: atlas.countries.map((country) => ({
        value: country.code,
        label: country.name,
      })),
    },
    {
      group: "city",
      legend: "City",
      options: atlas.cities.map((city) => ({ value: city, label: city })),
    },
    {
      group: "event",
      legend: "Event",
      options: atlas.events.map((event) => ({ value: event.slug, label: event.name })),
    },
    {
      group: "tag",
      legend: "Classification",
      hint: "The research lens. A case can carry several.",
      options: atlas.tags.map((tag) => ({ value: tag.id, label: tag.label })),
    },
  ];

  /* No intro strip and no editions band any more. The description moved into
     the header, where it reads as the Atlas's standing line rather than a
     caption on the map, and the editions float over the map instead of sitting
     in a slab above it. Both changes give the map the whole area under the
     header. */
  return (
    <div>
      <MapExplorer
        hero={
          <RecentEditions editions={datedEditions()} />
        }
        cards={atlas.cards}
        groups={groups}
        types={atlas.spatialTypes.map((type) => ({
          id: type.id,
          accent: type.accent,
          pinShape: type.pinShape,
        }))}
        /* The key takes the short form of each label, so the strip stays
           narrow. The full labels live on the Method page. */
        legend={atlas.spatialTypes.map((type) => ({
          id: type.id,
          label: type.short,
          shape: type.pinShape,
          accent: type.accent,
        }))}
        tagLabels={tagLabels()}
        countryBounds={atlas.countryBounds}
      />
    </div>
  );
}
