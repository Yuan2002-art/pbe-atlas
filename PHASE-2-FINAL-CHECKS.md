# Four final checks

**Preview** — https://pbe-atlas-rah5wil2o-yuan-66ba.vercel.app
**Commit** — `842b549` *Take the drawing record off the page, and compare the empty fields too*
**Branch** — `feature/research-visualization-v0.1`. `main` and Production untouched.

---

## 1. Drawing specifications and programme-adjacency matrices — off the page

Removed from all eleven rendered case pages, collapsed sections included.
Four things went, not two, because the first two were not the whole of it:

| | Was |
|---|---|
| **Drawing specifications** | a disclosure at the foot of the case |
| **Programme relations** (the matrix) | a disclosure at the foot of the case |
| **Visual and diagram specifications** / **Diagram specifications** | a Layer B block on **eight** cases, holding the handoff's ID · Diagram · Specification · Caption table |
| **Programme-adjacency flowcharts** | inside the supplied-drawings gallery on M03-C1, C2 and C3 |

All of it now renders in full at **`/methodology/drawings`** — eleven
cases on one page, which is the arrangement a reviewer actually wants and
a page-at-a-time one could not give. The archive is linked from
Methodology and from the foot of each case; the Strategy-to-Space chain's
last link, which used to jump to a disclosure on the same page, now points
at that case's archive entry.

`src/scenarios/drawing-record.ts` holds **one predicate, read by both
sides** — the case page filters these blocks out, the archive renders them
in. Two separate decisions is how a block falls between them and
disappears, or appears twice and drifts.

**Verified on the deployed build:** all eleven case pages return 200 and
none contains a specification table, a matrix or an adjacency flowchart.
The archive carries 11 specification lists, 10 matrices (M03-C3 states no
relations), 8 Layer B specification blocks and the 3 flowcharts.

What stayed on the proposal: the conceptual plan, the axonometric, the
illustrated journey, the spatial principle, the programme in the
handoff's own words, and the other supplied drawings.

---

## 2. The blue-line alignment, rechecked — and the caps were wrong

They were. Measured on the live page, the "one measure" was seven
measures:

| | Right edge |
|---|---|
| note (12.5px) | 520px |
| disclosure (13px) | 541px |
| notes list (ul at 16px, items at 13.8px) | 624px |
| body (17px) | 708px |
| strategy paragraph (18px) | 749px |
| spatial principle | uncapped, 924px |
| caption | uncapped, 944px |

**`ch` is the width of a "0" in the element's own font size.** One number
written in seven places lands in seven places, so what was written down as
one measure was a ragged right edge with up to 230px of empty paper beside
it. The notes list was the clearest case: `72ch` resolved against the
list's inherited 16px, not the 13.8px its items are set in, so Project
notes stopped 80px short of every paragraph above them.

**The two measures are in rem now**, in `tokens.css` with the rest of the
measurements — `--s12-text: 44rem` for text read at length, `--s12-fine:
34rem` for fine print, which has to stay shorter because it is set
smaller. Display text is capped by neither: a 34px lead runs 55 characters
across the full column and capping it would manufacture exactly the empty
space this corrects.

On the deployed build, S01-2 at a 1024px shell:

```
display  (lead, title)             207 → 1151    the full column
text     (body, principle, notes)  207 →  911
fine     (disclosure, note, cap)   207 →  751
strategy headline                  279 → 1079
strategy paragraph                 279 → 1079    the same edges
```

Three edges, not seven, and nothing wraps before it has to.

**Inside the green panel the headline and the paragraph really do share
both edges now.** They did not before: the headline had no cap and the
paragraph had `72ch`, so it stopped 107px short. Both are uncapped and the
panel's inset does the work instead — which is what "the same internal
padding" means on a panel whose only structure is its padding. Mobile is
unchanged: 24px each side, no horizontal page scroll at 375px.

---

## 3. Adding a value to an unset field now opens custom analysis

It did not. The comparison ran over **the fields a brief set**, so a brief
that named no market handed back its developed answer however that field
was filled in. **S01-4 is the case that shows it** — the approved record
says the room is the client's to choose, so the brief leaves the market
empty on purpose, and typing "Miami" into it is new strategic context, not
a detail.

An unset field is now compared against empty like any other, and **the
exemption is explicit rather than implied by absence**. Two fields are
named in `src/studio/materiality.ts`, each with its reason:

- `brandFromAtlas` — whether the brand name came from the Atlas register
  or was typed. It changes how the name is rendered, never what is derived
  from it.
- `marketNote` — the free-text note beside the market. The engine reads it
  only to decide whether to list the local baseline as an open question;
  it enters no decision rule.

Everything else is material, **including a field no brief has ever set** —
a new field is material until someone decides otherwise, which is the safe
direction for that list to fail in.

One file holds the rule because two screens have to agree about it: Refine
decides on every keystroke whether the button still says *Review & analyse
example*, Discover decides on arrival which pathway to render. If those
could differ, a button would promise one thing and deliver another.

**A second hole this exposed.** Every withheld outcome carried the *"You
started from the … example"* card; the screen that actually **resolves to a
recommendation** did not. A user who departed from an approved example and
got a real answer was never told which example they had left. It only
became reachable once an added value started counting. The card is on
every outcome screen now.

**Verified on the deployed build**, S01-4:

| | |
|---|---|
| brief as approved (no market) | developed example |
| **+ market Miami** | **custom analysis**, "You started from the Season One example" |
| + market note | developed example — the exemption holds |
| clear the market again | developed example returns |

All eleven still open their developed proposal from their own card.
`npm run validate` now also checks that **every brief survives its own
link** — an encoder that dropped an empty field and a decoder that
restored it as something else would close Path A for all eleven with no
other symptom.

The engine is untouched. `derive()` is unchanged and so is its fail-closed
behaviour; what changed is which question the tool decides it is being
asked.

---

## 4. The S01-2 condition is S01-2's own

> *"Official event activation is not recommended under the currently
> documented access conditions."*

**Traced in the package.** It appears in S01-2's own record twice — under
**B5. Access and operational constraints** in its Layer B, and as its
fifth spatial condition. Nothing about it is read from Model 03 or from
any other case.

**And it applies.** B5 records that Nike has no documented access to
activate officially at the event, and notes that S01-2 shares a city and a
race week with S01-3, which sits outside the store programme. That
condition is *why* the recommendation is a store programme rather than an
event activation — it is load-bearing on this case, not inherited scope
from a climbing case in Los Angeles.

**Why it looked inherited:** ten of the eleven print the same sentence.
They each state it in their own record — two of the M03 cases as the
opening line of their section 5, the Nike and Chamonix cases under their
own access constraints. **M02-HOKA does not state it and does not print
it**, which is the control.

Rather than leave that as a claim, `npm run validate` now traces **all 81
project notes** to their own case's record, glossing that record the same
way the page does before comparing. A note that belonged to another case
fails the build and names both. Spot-checked in both directions: M03-C1's
Olympic-marks condition is in M03-C1's record and not in S01-2's; S01-2's
product-brief condition is in S01-2's and not in S01-5's.

---

## Disclosure and conditions, preserved

The concise visible disclosure is unchanged and on every case, above the
fold:

> *Hypothetical project. Partnership facts are cited to public sources.*
> *Hypothetical project. Facts are cited to public sources. No event names or marks in activation branding.*
> *Hypothetical project. Facts are cited to public sources. 2027 dates, hub, site and permits are unknown.*

Project notes are unchanged in wording and in count — 81 across the eleven,
each in the handoff's own words.

---

## Build and checks

```
npx tsc --noEmit                 clean
npm run build                    clean · 155 static pages
npm run validate                 8 suites, all pass

  81 project notes, each traced to its own case's record
  11 conceptual scenes: all checks pass
  11 example cards in 3 groups · 11 developed cases, all reachable
  Unset fields · adding a market to a brief that names none opens custom
    analysis; a market note and the brand source do not
  Both pathways behave as specified
```

28 deployed routes, all 200. Research Core, Framework, the frozen Engine
and the Atlas are untouched; no research was reopened, no engine rule
changed, and no functionality added beyond the archive page the removed
content moved to. `main` is not merged and Production is not promoted.
