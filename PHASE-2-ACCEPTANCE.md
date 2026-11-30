# Phase 2 — final acceptance report

**Preview:** <https://pbe-atlas-isbk03hki-yuan-66ba.vercel.app>
**Branch:** `feature/research-visualization-v0.1` · commits `6256ef6`, `c488bf9`
`main` untouched · Production untouched · every earlier preview still live
For the one-on-one with Michael, 2 December 2026, 1–2 PM.

---

## 1 · Package integrity

| Check | Result |
|---|---|
| Entries in the ZIP | 305 |
| Path-traversal entries | none |
| Checksums listed in `SHA256SUMS` | 304 |
| **Verified** | **304 ok · 0 mismatched · 0 missing** |
| Files on disk not covered | 1 — `SHA256SUMS` itself |

Installed at `phase2-handoff/`, **not committed**, exactly as the research,
framework and demonstration packages are. `npm run build-portfolio` reads
it once and writes `src/data/portfolio-v2.json`, which **is** committed and
is what the deployed site renders. `npm run validate` fails if the package
is newer than the export.

Authority read in the order the README sets: work contract → t167u brief →
t168u decisions → overviews → personas and brand profiles → per-case Layer
A, Layer B, spatial, diagrams → sources and provenance. `09-`, `10-` and
`historical/` were used for provenance only; **no older delta was
reapplied over v2 content.**

---

## 2 · All eleven cases are integrated

Every one is reachable from the portfolio register, from its model landing
page, and at its own route. No existing link changed.

| # | Stem | Route | Model |
|---|---|---|---|
| 1 | S01-1 | `/scenarios/s01-1` | Model 01 |
| 2 | S01-2 | `/scenarios/s01-2` | Model 01 |
| 3 | S01-3 | `/scenarios/s01-3` | Model 01 |
| 4 | S01-4 | `/scenarios/s01-4` | Model 01 |
| 5 | S01-5 | `/scenarios/s01-5` | Model 01 |
| 6 | M02-ACG | `/scenarios/s02-1` | Model 02 |
| 7 | M02-ARCTERYX | `/scenarios/s02-2` | Model 02 |
| 8 | M02-HOKA | `/scenarios/s02-3` | Model 02 |
| 9 | M03-C1 | `/scenarios/m03-c1` | Model 03 |
| 10 | M03-C2 | `/scenarios/m03-c2` | Model 03 |
| 11 | M03-C3 | `/scenarios/m03-c3` | Model 03 |

Stems map to the website ids that already existed (S02-1/2/3 keep their
routes) and the three new Model 03 ids follow the handoff's own naming.

---

## 3 · Completeness matrix

Measured on the **deployed** build, by parsing each page.

| Case | Layer A §1–8 | Commission | Insights | Brand identity | Methods | Journey nodes | Adjacency | Spatial principle | Supplied drawings | Layer B blocks | **Reserved blocks** |
|---|---|---|---|---|---|---|---|---|---|---|---|
| s01-1 | 8 | 3 | 3 | yes | 5 | 5 | 4 | yes | 0 | 10 | **0** |
| s01-2 | 8 | 3 | 3 | yes | 4 | 6 | 5 | yes | 0 | 12 | **0** |
| s01-3 | 8 | 3 | 3 | yes | 4 | 7 | 6 | yes | 0 | 10 | **0** |
| s01-4 | 8 | 3 | 3 | yes | 5 | 8 | 7 | yes | 1 | 15 | **0** |
| s01-5 | 8 | 3 | 3 | yes | 4 | 7 | 6 | yes | 0 | 10 | **0** |
| s02-1 | 8 | 3 | 3 | yes | 5 | 6 | 5 | yes | 0 | 12 | **0** |
| s02-2 | 8 | 3 | 3 | yes | 5 | 6 | 5 | yes | 0 | 12 | **0** |
| s02-3 | 8 | 3 | 3 | yes | 5 | 6 | 5 | yes | 2 | 12 | **0** |
| m03-c1 | 8 | 3 | 3 | yes | 4 | 6 | 5 | yes | 4 | 8 | **0** |
| m03-c2 | 8 | 3 | 3 | yes | 5 | 6 | 5 | yes | 4 | 8 | **0** |
| m03-c3 | 8 | 3 | 3 | yes | 5 | 10 | 9 | yes | 4 | 9 | **0** |

"Methods" counts the methods each case **selects**; where it is 4, the
handoff records the fifth as *not selected* and the page shows it unselected
rather than omitting it. **No page anywhere on the site now shows a
pending-content message.**

### Seven generated, four not

S01-2, S02-1, S02-2 and S02-3 were hand-authored before the package, with
Layer B dossiers richer than the package's own. Generating over them would
have lost that, so they keep their modules and take only the v2 fields that
used to render reserved — brand identity, Experience Translation, visitor
behaviour, spatial principle, and adjacency where they had none. The other
seven are generated in full. Both kinds are the same `DevelopedCase` on the
same board.

---

## 4 · Owner decisions applied

| Decision | Where it shows |
|---|---|
| S01-4 — C + B lead, A optional | S01-4 §5 and its journey branch |
| S01-4 — objective is *participation in motorsport culture*, distinct from the frozen Engine family | S01-4 §2, printed with the Engine distinction intact |
| S01-3 — Las Vegas as the hypothetical demonstration market | S01-3 §1, persona card, and the register's market line |
| Wall to Rock — A as the base, B and C conditional | M03-C1 §5 and the access-route positions on `/scenarios/model-03` |
| HOKA — Exploded Display + Motion Loop lead, Terrain Modules supporting | M02-HOKA §5 and §7 |
| Field Notes — Growing Landscape + Living Map | M03-C3 §5 and §7 |
| Field Notes — next-morning review, non-geographic knowledge map | M03-C3 §5 and the spatial record |
| Spatial installations inside existing venues, not standalone buildings | Every case's design-scale line, and the scale rule on `/scenarios` |

The required sentence — *"Official event activation is not recommended
under the currently documented access conditions."* — appears on every case
without a documented organiser partnership, and **not on HOKA**, which is a
documented title partner. Rights, safety, source and operational conditions
are reproduced in each case's section 8 and Layer B.

One correction worth naming: reading the first bold run of section 5 naively
made that required sentence the **recommendation headline** on three Model
03 pages. It is a standing condition, not a recommendation, so it is set
aside before the recommendation is read — and still printed in full where it
belongs.

---

## 5 · Spatial diagrams

**Supplied and published** — 15 SVGs, in `public/images/portfolio/<stem>/`:
S01-4 (spatial principle), M02-HOKA (compact and expanded arrangements),
M03-C1 and M03-C2 (strategy, journey, principle, adjacency each), M03-C3
(Day 1, Day 2, Day 3, adjacency).

**Rendered from specification** — every case, including the six with no
supplied graphics, draws its **experience journey** (with the handoff's own
conditional branches) and its **programme adjacency matrix** from the
`spatial-v2.json` record, through the existing kit. The Strategy-to-Space
chain is drawn from the same record on all eleven.

The section carries the package's own caveat on its face: the drawings were
produced by script rather than by a renderer, so **box positions are drawing
layout and never site positions or dimensions**. The distinction between
conceptual spatial design and a measured plan is stated on every drawing,
every matrix and every organisation diagram.

The earlier building-scale explorations remain where they were — in a closed
disclosure at the foot of each HOKA option, labelled as superseded history.
None is presented as a current recommendation.

---

## 6 · Welcome hero and Five Ways

Both accepted and untouched. The hero keeps its approved company copy, its
CC BY-SA 4.0 attribution, its overlay and its responsive behaviour; the five
plain-language names keep their methodological labels underneath.

---

## 7 · Visual references and visual search

**Not reopened as a feature.** The component stands as accepted. What it now
reports is the rights position, which has not changed and should be read
before anything is republished:

- Seven of the eight curated references are brand-, organiser- or
  agency-published material held as a **research reference**. No licence is
  granted and none is cleared for republication. Each card says so.
- The hero photograph is the only image on the site currently cleared for
  publication, because it is Creative Commons.
- **An image being in the Atlas does not make it publishable.** The usage
  line is derived from each record's own credit, so this cannot drift.

Local-first retrieval and the separation of research references from design
inspiration are **not built** — they were P7 in the previous round's brief
and are not in this one's P0–P4. The keyword derivation and the provider
hand-off remain as delivered. Dependencies are unchanged and recorded in
`VISUAL-REFERENCE-FEASIBILITY.md`.

---

## 8 · Build, validation and regression

| Check | Result |
|---|---|
| `npx tsc --noEmit` | clean |
| `npm run validate` | **all five suites pass**, plus a sixth added this round |
| `npm run build` | clean · **154 static pages** (was 147) |
| Routes on the deployed build | 11 case pages + 15 others — **all 200** |
| Horizontal scroll at 375px | none on any page checked |
| Engine archetypes A/B/C | unchanged, still pass |
| Final Demonstration | unchanged, still passes |
| Public-runtime export | unchanged, still passes |
| Research Core, Framework, Engine, Atlas | untouched |

The sixth suite is `scripts/check-portfolio.ts`: it fails if the export is
older than the package, if any case loses its eight sections, its journey,
its five method assignments, its principle or its design scale, or if fewer
than five persona cards resolve. It caught two real gaps while I worked —
M03-C1 and M03-C2 state the design scale inside the spatial-principle object
rather than at top level, and the normaliser was dropping it.

---

## 9 · Remaining limitations

**Image rights.** The eight curated visual references are research
references, not licensed assets. Clearing any of them for a printed or
distributed deck is a per-image permission.

**Reserved image slots.** Five Model 01 persona portraits; three Model 03
opportunity plates; the Model 02 model hero and three product plates; hero
slots on the seven generated cases. None has been filled with stock, a
stand-in or a generated plate.

**Six cases have no supplied drawing.** S01-1, S01-2, S01-3, S01-5, M02-ACG
and M02-ARCTERYX have specifications in JSON only. Their journey, adjacency
and Strategy-to-Space diagrams are rendered from those specifications; no
spatial-principle or arrangement drawing exists for them, and none was
invented.

**Insight headings.** Where the handoff's section 4 bullets carry their own
short label (`**Identity.**`), the page uses it. Where they do not — the
Model 01 cases — the page prints *Insight 1 / 2 / 3* rather than a label I
would have had to write.

**Genuine uncertainties** stay as the package records them, on each case and
in `tlr-phase2-v2-remaining-uncertainties-zh-TW-2026-11-30.md`: 2027 dates,
venues, footprints and permits; LA28 Rule 40; repair capability in Austria;
the Squamish hub and the Nation's referral process; August 2027 product
availability.

---

## 10 · For the demonstration

A route through it, in the order §8 lists:

1. `/` — what TLR is, the practice arc, the Decision Gap.
2. `/atlas` — the Research Atlas.
3. `/studio` — the Decision Tool, and where it fails closed.
4. `/scenarios` — the three models, the scale rule, all eleven cases.
5. `/scenarios/model-01` — five flashcards, all five backs complete.
6. `/scenarios/model-02` — six filled comparison rows.
7. `/scenarios/model-03` — three proposals and four access routes.
8. `/scenarios/methods` — Five ways to design an experience.
9. Any case page — the Strategy-to-Space chain end to end.
10. `/scenarios/exploration/cutaway-lab` and `…/field-notes` — the spatial
    concepts.

**Every recommendation in the portfolio is consultant-led and labelled as
such.** The Engine was not run to produce any of them, each case page says
so in words as well as in its provenance, and nothing was altered to make
the Engine agree.
