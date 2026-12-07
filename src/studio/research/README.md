# Opportunity Research — experimental

**This directory and the `/studio/research` route exist on the
`feature/decision-tool-experimental` branch only. They are not promoted to
Production.** The route is excluded from search engines and is reachable
only from a link on the consultation's Refine screen, which is flagged.

## What is actually new

Every other screen in the Decision Tool reasons over material that is
already on the machine: the Atlas, the approved packages, and the brief in
the query string. This one makes a network request while the consultation
is open. That is the whole experiment.

It answers one question the framework asks and the consultation currently
takes on trust — *does this brand already have something on the ground in
this market?* — and it answers it as leads, never as findings.

## The discipline, which was written before the code

`sources.ts` holds the register, and a source is used only where all three
of these hold:

1. The operator publishes an interface meant to be called, and terms that
   permit it. Not "robots.txt does not forbid it".
2. The licence permits showing what comes back, with attribution, and the
   attribution is printed where the result is printed.
3. One request answers one question a consultation actually asked. No
   crawling, no walking a list, no second request to enrich the first.

Two sources pass and are live: **Wikidata** (CC0) and **OpenStreetMap via
Nominatim** (ODbL). Two fail and are listed with the reason rather than
quietly left out: trade press needs a search API with terms that permit
automated queries and a key, and neither exists here; social accounts stay
closed because the picture rule lifted the ban on *using* a post as a
source and did not lift the access limit — one post, opened once, by hand.

## What it will not do

- Write anything into `data/`. Nothing retrieved here is research, and a
  lead becomes a case only by being researched from the brand, the
  organiser, the agency or the press.
- Change a value in the consultation. The step sits outside the form on
  purpose: a step that cannot alter the brief cannot quietly become
  evidence for it.
- Send anything about the visitor. The query is the brand and the market
  from the brief; the User-Agent identifies the application, not a person;
  and the lookup runs on the server so no visitor address or referrer
  reaches either operator.
- Run on a schedule. Nominatim's usage policy is written for human-scale
  use, and a scheduled or bulk version of this would be outside it. Rule 7
  applies here exactly as it applies to marathon-weekend.com.

## Before this could be promoted

- Nominatim's policy discourages serverless callers at volume. A
  production version needs either a self-hosted instance or a commercial
  geocoder, and the choice is the owner's.
- A trade-press source would need a search API key and a reading of its
  terms.
- Results are cached for a day by the platform's fetch cache. That is
  enough for a prototype and is not a rate limiter.
