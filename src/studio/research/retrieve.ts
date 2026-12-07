import { SOURCES, type Lead, type LookupResult } from "@/studio/research/sources";

/* ===========================================================================
   The retrieval itself. Server only.

   EXPERIMENTAL — see `sources.ts` for the terms each source is used
   under, which were written down before this file was.

   THREE PROPERTIES THIS FILE HAS TO HAVE

   1. **It never throws.** A consultation that goes blank because a
      database was slow is worse than one that says the database was
      slow. Every source is called inside its own try, and a failure is a
      row in the result rather than an exception.
   2. **It sends nothing about the user.** The query is the brand and the
      market from the brief and nothing else: no session, no referrer, no
      address, and an application User-Agent that identifies the tool
      rather than a person. Both operators ask for a contactable
      identifier; neither asks for the user's.
   3. **One request answers one question.** No enrichment pass, no
      pagination, no second call to resolve the first. That is the third
      condition in the source register, and it is what keeps this inside
      a usage policy written for human-scale use.

   Results are cached for a day by the platform's own fetch cache, which
   is also what keeps a page reload from being a second request.
   =========================================================================== */

const UA = "TLR-Decision-Tool/0.1 (experimental research prototype)";
const DAY = 60 * 60 * 24;

async function getJson(url: string, signal: AbortSignal): Promise<unknown> {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, Accept: "application/json" },
    signal,
    next: { revalidate: DAY },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/* ---- Wikidata ------------------------------------------------------------
   Who the brand is as an entity. The first thing a brief gets wrong is
   treating a product line as its parent company — the Atlas has a whole
   rule about it, because Nike Running carried Nike's founding date and
   adidas Terrex carried adidas's. This is the cheapest possible check
   against that, and it is a check rather than an answer: it returns what
   Wikidata calls the thing, and a consultant decides. */

interface WdHit {
  id?: string;
  label?: string;
  description?: string;
  concepturi?: string;
}

async function wikidata(brand: string, at: string, signal: AbortSignal): Promise<Lead[]> {
  const url =
    "https://www.wikidata.org/w/api.php?action=wbsearchentities&format=json&origin=*" +
    `&language=en&uselang=en&type=item&limit=5&search=${encodeURIComponent(brand)}`;
  const data = (await getJson(url, signal)) as { search?: WdHit[] };
  return (data.search ?? [])
    .filter((h) => h.id && h.label)
    .map((h) => ({
      sourceId: "wikidata",
      title: h.label as string,
      /* Quoted, not paraphrased, and null where there is none. An
         invented description is the failure this project keeps catching,
         and it would be invented one word at a time. */
      detail: h.description ?? null,
      url: h.concepturi ?? `https://www.wikidata.org/wiki/${h.id}`,
      retrievedAt: at,
    }));
}

/* ---- OpenStreetMap -------------------------------------------------------
   What the brand already has on the ground in the market the brief
   names. The framework asks whether an existing venue is available and
   today that is a client input the consultation simply accepts; this is
   the first time the tool can go and look for itself.

   It is a lead and not an answer, and the gap matters: OSM is contributed
   data, a shop may have closed, a name may be a franchise, and a result
   is a statement that somebody once mapped a thing with that name there.
   The page says so. */

interface OsmHit {
  display_name?: string;
  name?: string;
  type?: string;
  category?: string;
  osm_type?: string;
  osm_id?: number;
}

async function openstreetmap(
  brand: string,
  market: string,
  at: string,
  signal: AbortSignal,
): Promise<Lead[]> {
  const q = `${brand} ${market}`.trim();
  const url =
    "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=8&addressdetails=0" +
    `&q=${encodeURIComponent(q)}`;
  const data = (await getJson(url, signal)) as OsmHit[];
  return (Array.isArray(data) ? data : [])
    .filter((h) => h.osm_type && h.osm_id)
    .map((h) => ({
      sourceId: "osm",
      title: h.name || (h.display_name ?? "").split(",")[0] || "Unnamed record",
      detail: h.display_name ?? null,
      url: `https://www.openstreetmap.org/${h.osm_type}/${h.osm_id}`,
      retrievedAt: at,
    }));
}

/* ---- The lookup ---------------------------------------------------------- */

export async function lookup(
  brand: string,
  market: string,
  signal?: AbortSignal,
): Promise<LookupResult> {
  const at = new Date().toISOString();
  const leads: Lead[] = [];
  const skipped: { sourceId: string; reason: string }[] = [];
  const failed: { sourceId: string; reason: string }[] = [];

  for (const s of SOURCES) {
    if (s.state === "unavailable") {
      skipped.push({ sourceId: s.id, reason: s.note ?? "Not available." });
    }
  }

  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 9000);
  const sig = signal ?? ctl.signal;

  if (brand.trim()) {
    try {
      leads.push(...(await wikidata(brand.trim(), at, sig)));
    } catch (e) {
      failed.push({ sourceId: "wikidata", reason: message(e) });
    }
  } else {
    skipped.push({ sourceId: "wikidata", reason: "The brief names no brand to look up." });
  }

  if (brand.trim() && market.trim()) {
    try {
      leads.push(...(await openstreetmap(brand.trim(), market.trim(), at, sig)));
    } catch (e) {
      failed.push({ sourceId: "osm", reason: message(e) });
    }
  } else {
    skipped.push({
      sourceId: "osm",
      reason:
        "A presence check needs both a brand and a market. Several approved briefs name no market on purpose, because the room is the client's to choose — so this is a gap in the brief rather than a gap in the lookup.",
    });
  }

  clearTimeout(timer);
  return { query: { brand, market }, leads, skipped, failed };
}

function message(e: unknown): string {
  if (e instanceof Error) {
    if (e.name === "AbortError") return "The source did not answer within nine seconds.";
    return e.message;
  }
  return "Unknown failure.";
}
