/* ===========================================================================
   The Opportunity Research sources, and the terms each one is used under.

   EXPERIMENTAL. This directory exists only on the experimental Decision
   Tool branch and is not promoted to Production. Nothing it returns is
   written into `data/`, and nothing it returns is research.

   WHY A REGISTER BEFORE ANY CODE THAT FETCHES

   The Atlas already has a rule about third-party listings — rule 7, and
   the whole of `research/README.md`: an aggregator is not a source, a
   lead is not a case, and a site that says no is answered by stopping.
   A tool that goes and looks things up during a consultation is an
   aggregator by construction, so it gets the same discipline written
   down before it gets a network call.

   Three conditions, and a source that fails any of them is listed here
   as unavailable with the reason rather than quietly left out:

     1. The operator publishes an interface meant to be called, and
        terms that permit it. Not "robots.txt does not forbid it".
     2. The licence permits showing what comes back, with attribution,
        and the attribution is printed where the result is printed.
     3. One request answers one question a consultation actually asked.
        No crawling, no walking a list, no second request to enrich the
        first.

   WHAT COMES BACK IS A LEAD. It carries the url it came from and the
   moment it was retrieved, it is drawn as a lead rather than as a case,
   and the page it appears on says in the open that none of it has been
   verified and none of it may be cited. That is the same shape the UTMB
   reported-activity section already has, which is the precedent this
   follows rather than a new idea.
   =========================================================================== */

export interface Source {
  id: string;
  name: string;
  /** What question it can answer inside a consultation. */
  answers: string;
  /** The licence the results come under, printed with them. */
  licence: string;
  /** Where that is stated. */
  termsUrl: string;
  /** Off means the reason is printed instead of a result. */
  state: "live" | "unavailable";
  /** For an unavailable source, what is missing. Named precisely enough
   *  that the owner can decide whether to supply it. */
  note?: string;
}

export const SOURCES: Source[] = [
  {
    id: "wikidata",
    name: "Wikidata",
    answers:
      "Who the brand is as an entity: its own identifier, its parent, what it is described as. The thing a brief gets wrong first is treating a product line as its parent company.",
    licence: "CC0 1.0 — no rights reserved",
    termsUrl: "https://www.wikidata.org/wiki/Wikidata:Licensing",
    state: "live",
  },
  {
    id: "osm",
    name: "OpenStreetMap (Nominatim)",
    answers:
      "What the brand already has on the ground in the market the brief names. The framework asks whether an existing venue is available and today the answer is a client input; this is the first time the tool can go and look.",
    licence: "ODbL 1.0 — © OpenStreetMap contributors",
    termsUrl: "https://operations.osmfoundation.org/policies/nominatim/",
    state: "live",
    note:
      "One request per lookup, cached for a day, with an application User-Agent and no personal data in the query. The usage policy is written for exactly this scale and would not permit a bulk or scheduled version of it.",
  },
  {
    id: "press",
    name: "Trade and brand press",
    answers:
      "Whether the brand has announced anything in this market recently, which is the question a consultant actually asks first.",
    licence: "Varies by publisher; mostly all rights reserved",
    termsUrl: "",
    state: "unavailable",
    note:
      "Needs a search API with terms that permit automated queries, and a key. None is configured. Fetching publisher pages directly would be scraping sites whose terms forbid it, which rule 7 settles.",
  },
  {
    id: "social",
    name: "Brand and organiser social accounts",
    answers:
      "Where an activation was actually photographed, which is often the only place it was.",
    licence: "All rights reserved; platform terms forbid automated access",
    termsUrl: "",
    state: "unavailable",
    note:
      "The picture rule lifted the ban on using a post as a source. It did not lift the access limit: one post, opened once, by hand. A tool that looks posts up during a consultation is the automated collection that limit is about, so this source stays closed however useful it would be.",
  },
];

export function sourceById(id: string): Source {
  const s = SOURCES.find((x) => x.id === id);
  if (!s) throw new Error(`sources.ts: no source "${id}"`);
  return s;
}

/** One thing retrieved. Never a finding, never a fact about the subject —
 *  a statement that a named source said something at a named time, with
 *  the url to go and read it. */
export interface Lead {
  sourceId: string;
  /** What the record is called where it lives. */
  title: string;
  /** The source's own description, quoted, not paraphrased. Null where
   *  the source published none — an empty line is honest and an invented
   *  one is the failure this project keeps catching. */
  detail: string | null;
  url: string;
  /** ISO instant the request was made. A lead without a time is a claim
   *  about the present tense that will quietly stop being true. */
  retrievedAt: string;
}

export interface LookupResult {
  /** Echoed so the page can say what was actually asked. */
  query: { brand: string; market: string };
  leads: Lead[];
  /** Sources that were not called, and why. */
  skipped: { sourceId: string; reason: string }[];
  /** A source that was called and failed. An error is a result. */
  failed: { sourceId: string; reason: string }[];
}

export const LOOKUP_CAVEAT =
  "None of this is research. It is what two public databases returned for the brand and market in this brief, at the moment shown, with the link to each record. Nothing here has been checked against the brand, the organiser or the press; nothing here may be cited; and nothing here is written into the Atlas. A lead becomes a case only by being researched from the brand, the organiser, the agency or the press — never by being copied.";
