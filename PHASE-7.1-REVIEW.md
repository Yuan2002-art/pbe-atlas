# Phase 7.1 — Market Complete refresh: review package

**Not deployed, not merged, not pushed. No Research Core data committed —
`research-snapshot/` is gitignored and still untracked. `main` untouched.**

Live at `/research/market/overview`. The Evidence Explorer is still at
`/research/market`, untouched, so the two open side by side.

---

## 1. Snapshot verification (STEP 0)

The old `research-snapshot/` was deleted outright and replaced. Nothing merged.

| check | result |
|---|---|
| bundle | `research-core-v1.2-market-complete-snapshot-2026-11-15` |
| snapshot taken | 2026-11-15 12:24:26 EST |
| schema version | **1.2** — matches what the loader supports |
| checksums | **118 of 118 files OK**, zero failures (`sha256sum -c`) |
| manifest vs files | market 142, sources 325, brand 246, experience 82, agency 52, signal 60 — **every count matches the file's own line count** |
| validator, run by me | `0 errors, 102 notices, 17 manual checks` — **reproduces the manifest's claim exactly** |
| supersedes | `research-core-v1.2-market-final-snapshot-2026-11-15` |

The bundled validator needs `jsonschema`, which this machine's Python does not
have; I built a throwaway venv and ran `tools/validate.py --root .` myself
rather than quoting the bundled report.

**Two schema changes were needed before the loader would accept the bundle**,
and both were silent failures worth knowing about:

1. `value_status` is absent on the 18 `claim_type: statement` records. It was
   required; now optional.
2. `value` is **omitted** on 19 records, where OTC-01 wrote `value: null`. The
   reader accepted only `null`, so 18 of 142 records were rejected, the parsed
   count then failed the manifest cross-check, and the page rendered every lens
   as "0 figures". The count cross-check is what caught it — exactly what it
   was written for.

---

## 2. Final four-lens evidence counts

| lens | figures | documents | period | proposition |
|---|---|---|---|---|
| 01 Performance and participation | **36** | 12 | 2012–2025 | `emerging` |
| 02 Fashion, luxury and premium | **37** | 13 | 2017–2030 | `emerging` |
| 03 Consumer value and credibility | **21** | 7 | 2018–2026 | `emerging` |
| 04 Retail and digital | **46** | 14 | 2016–2027 | `sufficiently-supported-for-review` |
| Market Context (not a lens) | 2 | 2 | 2024 | — |
| **filed nowhere** | **0** | | | |

**The assignment is no longer only mine.** Ninety-six of the 142 records name a
lens inside `notes_limitations` ("Lens B. Role: supporting"). `lensAgreement()`
reads those letters and compares them with the lists in
[lenses.ts](src/research/view/lenses.ts): **96 of 96 agree, zero
disagreements.** One record was moved on the strength of it — MKT-000185,
secondhand fashion growth, which reads like Lens B and which the research files
under Lens D. The 36 performance records carry no letter; they predate the
lettering and are the list's own judgement.

**Market Context holds MKT-000004 (BEA) and MKT-000043 (GWI) only.** It has no
question, no finding and no status, and it is drawn as a plain two-item list at
the foot — deliberately not a fifth lens.

### The two statuses are printed separately and never merged

Every one of the 142 records is `source_supported`. That is a property of a
record. `emerging` / `sufficiently-supported-for-review` rate a *proposition*,
and the snapshot's own README says the t71u/t78u status decisions are excluded
from the bundle and "must never be treated or displayed as Evidence". So each
lens shows an **Evidence** row (badge + counts) and a separate **Proposition**
row (an outlined chip + a sentence saying it is the research workstream's
reading, not part of the snapshot). They are in different type and different
shapes: evidence badges are filled, proposition chips are outlined.

---

## 3. Visualization inventory

### Drawn

| # | lens | graphic | built from | why it is defensible |
|---|---|---|---|---|
| 1 | 01 | Running/jogging 2018–2023, line, `PEAK` / `LOW` annotated | MKT-000071 transcription | see §4 — the positional reading is now checked against Core |
| 2 | 01 | Trail running total / casual / core 2018–2023, three strokes | MKT-000075 | same record, same survey, same unit; told apart by stroke not hue |
| 3 | 01 | Casual vs core 2022→23 delta, two bars from zero | MKT-000072 | subtraction of two years stated in **one** record, both levels printed in the row label |
| 4 | 02 | US footwear 2025, four categories, diverging from zero | MKT-000120/121/122/123 | one source, one year, one measure, four categories — the only arrangement where side-by-side is an observation |
| 5 | 02 | Personal luxury goods 2020–2025 | `bain_personal_luxury_goods_eur` | 6 points; projections hollow on a dashed approach, 2024's restatement drawn as a span |
| 6 | 03 | "Most environmental claims are reliable", EU27, 4 waves | `eu_ccs_env_claims_reliable` | one instrument, one question, four waves |
| 7 | 03 | 53% / 40% / 62%, as three stats with their bases, no shared scale | MKT-000125/126/135 | three percentages of three different bases — a shared axis would invent a comparison |
| 8–10 | 04 | US Census, ONS J4MC, Eurostat — **three charts, three axes** | three `series_key` groups | kept separate by definition and geography; the page says drawing them on one axis would be a claim |

All ten are shape- and stroke-coded, carry their evidence ids in `data-evidence`,
print their vertical range, and state that the axis does not start at zero.

### Removed since the Phase 7 prototype

`FigureBars` and `LoneReading`, with their CSS. Both existed because the old
25-record snapshot had nothing but single points in three of four lenses. With
real series they are dead weight, and leaving a "big number in a box" component
in the codebase is how a KPI grid gets built later.

### Built by the transformer but deliberately not drawn

`buildSeries()` produced 14 series. `asChartSeries()` **returns null** for any
that may not be drawn, so a caller has to handle the refusal rather than
remember the rule:

| series | points | refused because |
|---|---|---|
| `euromonitor_global_sportswear_usd_via_mckinsey` | 2 | 272bn in 2017 and a 548bn forecast for 2029 — a line would draw twelve years of smooth growth nobody measured |
| `bain_luxury_online_share` | 3 | nothing read between 2020 and 2024, a 4-year gap a straight segment would paper over |
| `pac_*` (six keys) | 2 each | two readings; a line needs three. They are used **only** for the corroboration check in §4 |
| `circana_us_footwear_category_growth` | — | four records, all 2025: not a time series at all. `buildSeries` refuses it before drawability is even asked |

`euromonitor_incumbent_share_via_mckinsey` (27→26→24%, 2019/2022/2024) **is**
drawable and is not drawn — three points carrying a four-point fall is thin for
a headline, and lens 02 already has two graphics. It is in the Evidence
Explorer.

---

## 4. The running series, and why it can now be trusted

Four of the six years (2018, 2019, 2020, 2023) still exist only inside a
transcribed string, placed by position. The Market-complete export broke 2021
and 2022 out into records of their own — which means the placement can be
**checked** instead of trusted.

`corroborationOf()` does that comparison in code, across all six PAC series,
and the page prints whatever comes back. Today it reads:

> **Reading confirmed** — **12 of 12** years where Core now holds a discrete
> figure match the value read out of the transcription.

If one ever disagreed, the heading would read "Reading contested" and the
mismatched years would be printed instead.

MKT-000077 is still denylisted by id, with the reason written out: its own
notes say its chart labels may be misaligned with its years and that it must
not be used as a clean series.

**MP-01 is drawn exactly as worded, and nothing extends past 2023.** The three
2024/2025 readings sit in a dashed block beside the chart, unjoined, each with
the reason it cannot be the next point:

- MKT-000076 — "surpassed 50 million" is a floor, not a level
- MKT-000077 — label/year misalignment, unresolved
- MKT-000080 — the source prints **"a million"**, shown as the source's
  wording in italic under a red flag reading *the source's wording, not a
  measured value*. It is never normalised into a number.

---

## 5. Canonical findings that cannot be visualised safely

| finding | why not |
|---|---|
| **Performance × luxury convergence** | Nothing measures a crossover. The records that touch it (MKT-000099, 100, 101, 118) are published *statements* with no figure. Drawn instead as a labelled block: *hypothesis, not supported by current Market Evidence.* |
| **Willingness to pay a premium for proof** | Scepticism is measured; willingness to pay is not, and cannot be inferred from it. Same block treatment under lens 03. |
| **Physical-retail decline / experiential growth / community retail** | No figure measures physical retail in general, and nothing connects an online share to what a store becomes. Same block under lens 04. The luxury channel declines (MKT-000175/176/177) are *luxury* channels and are ranges, not points. |
| **The four stated ranges** (MKT-000103, 175, 176, 177) | `value_high` is now read, but a range is not a point and none of these sits in a series. They stay in the Evidence Explorer as ranges. |
| **The nineteen records with no figure at all** | Statements. They support wording, not marks. |
| **Fifteen conflict pairs** | Including four *inside* lens 02's own sources (Bain restating 2023 and 2024; Euromonitor's two different 2025–30 CAGRs, 2% vs 5%). Restatements are drawn as spans; the rest are left unreconciled, because reconciling them is a research decision and none has been made. |
| **Running participation after 2023** | The brief's own instruction, and the data agrees: 2024 is non-harmonised and the 2025 OIA road-running figure is not the same quantitative series. |

---

## 6. Old prototype vs Market-complete prototype

| | Phase 7 (2026-11-13 snapshot) | Phase 7.1 (Market complete) |
|---|---|---|
| market figures | 25 | **142** |
| sources | 261 | **325** |
| evidence total | 435 | **582** |
| lens 01 / 02 / 03 / 04 | 18 / 2 / 1 / 2 | **36 / 37 / 21 / 46** |
| outside the lenses | 2, called "outside all four lenses" | 2, called **Market Context** |
| series in Core | none — `series_key` did not exist | **15 keys, 66 records** |
| charts drawn from parsed strings | 2 of 2 | **2 of 10** |
| charts drawn from records | 0 | **8 of 10** |
| overview height, 1440px | 5,672px | **7,727px** |
| overview height, 375px | 8,067px | 10,256px |
| everything above the fold at 950px | lede + strip | lede + strip + **a finding and a rating per lens** |

### Findings that are now obsolete, and what replaced them

| Phase 7 said | why it was wrong | Phase 7.1 says |
|---|---|---|
| "Nothing in this snapshot measures trust, credibility or willingness to pay" | true of the 25-figure export, **false now** | the European Commission series: belief that most environmental claims are reliable fell 61% (2020) → 50% (2024), and the Commission's own 2020 audit found 53% of green claims vague, misleading or unfounded |
| "E-commerce stands at 17.1% in one quarter of 2026 — a level, not a movement" | true of the old export, **false now** | ten years of Q4 Census readings, 8.2% → 16.7%, plus two further official series |
| "The snapshot sizes sports footwear and apparel once, for 2020, at second hand. Nothing measures luxury" | **false now** | eight Bain readings of the personal luxury goods market, Circana's 2025 US footwear categories, Euromonitor's sportswear series |
| "Three of the four lenses are nearly empty, and that is the finding" | **no longer the finding at all** | all four lenses carry between 21 and 46 figures |
| "Two figures sit outside all four lenses — does the frame need a fifth?" | answered: no | they are Market Context, with no question, finding or status |

---

## 7. Opening hierarchy, per §4 of the brief

The first viewport now carries, in this order: one paragraph of market framing
→ the four lenses, each with a one-line finding, a proposition chip and a count
bar → nothing else. The strip's bottom edge sits at **929px** on a 950px
viewport.

Everything that used to explain the research database — the snapshot banner,
the two statuses, the lens-assignment audit, what is left out — moved into a
`<details>` note titled **"How to read this page"**, which sits *below* the
lenses and is closed by default.

**On mobile** the opening paragraph is set smaller and the second paragraph
(which explains where the chips come from) is dropped; the method note still
says it at length. Each lens row puts its chip on its own line so a 33-character
rating never breaks the title over three lines. Per-figure provenance
(`series__trace`, the raw transcription string) is hidden on phones. The order
on a phone is headline → status → visual → takeaway → limitation → evidence
link.

---

## 8. One regression you should decide about

**The Evidence Explorer at `/research/market` now throws React errors under the
new snapshot**, and I have not fixed it because §8 of the brief says to apply
Evidence Explorer fixes later. But this is not polish:

- **Duplicate React keys.** `toTrends()` groups by metric label + unit +
  geography, and Bain's eight personal-luxury records include two for 2023 and
  two for 2024. `TrendChart` keys its points by year, so the duplicates collide.
- **A hydration mismatch follows from it**, in `TrendChart` inside
  §"Change over time". React regenerates that subtree on the client.
- The page is also now **143,885px tall** at 1440px — 4.6× what it was with 25
  records. That is the Evidence Explorer doing its job, and it is exactly why
  the overview exists, but it is worth knowing before anyone links to it.

The Overview page itself is clean: **zero console errors**, no horizontal
overflow at 1440 or 375.

Say the word and I will fix the duplicate keys and the hydration error as a
contained change, without touching the Evidence Explorer's structure.

---

## 9. Files

```
new   src/app/research/market/overview/page.tsx
new   src/research/view/lenses.ts        four lenses, enumerated + checked against the research's own letters
new   src/research/view/series.ts        buildSeries() from series_key, + the transcription reader and its corroboration check
new   src/research/components/LensStrip.tsx
new   src/research/components/LensPanel.tsx
new   src/research/components/SeriesChart.tsx   annotations, forecasts, restatement spans, gutter labels
new   src/research/components/DeltaBars.tsx
new   src/research/components/StatRow.tsx
edit  src/research/core/schema.ts         + series_key, + value_high, value/value_status now optional
edit  src/research/view/transform.ts      valueLabel exported; handles value absent as well as null
edit  src/research/components/ReadingsInTime.tsx   lane packing (Phase 7 fix, still in)
edit  src/app/research/page.tsx           dynamic domain counts (Phase 7 fix, now reads 246 / 52)
edit  src/app/globals.css                 inside @layer components; dead .figbars/.lone removed
```

`npx tsc --noEmit` clean · `npm run validate` clean · fixture isolation OK ·
`research-snapshot/` untracked.
