# Phase 2 creative development — asset and pending-content checklist

Preview: <https://pbe-atlas-217ohiilp-yuan-66ba.vercel.app>
Branch: `feature/research-visualization-v0.1` · commits `0073f93`, `dc7cffc`
`main` untouched · Production untouched · every earlier preview still live

---

## 1 · The Phase 2 research package

**It did not arrive.** §1 of the brief says to use "the supplied Phase 2
research package, persona cards, brand profiles, comparative overviews, case
documents and diagram specifications". Nothing of the kind is on this machine
and nothing was attached. The handoff directories hold what they held before
(`research-handoff/`, `framework-handoff/`, `demonstration-handoff/`,
`research-snapshot/`).

So what has been integrated is **what the brief itself states** — the five
client names, the five concept titles, the five spatial principles, the three
Model 02 design directions, the three Model 03 project names and the four
access routes. Those are quoted as the owner's wording. Nothing else was
inferred from them.

**The eleven-case portfolio is therefore still four developed cases**
(S01-2, S02-1, S02-2, S02-3) plus seven named and reserved. Integrating the
other seven needs the package.

---

## 2 · What is built and complete

| Deliverable | Where | State |
|---|---|---|
| Five interactive client cards | `/scenarios/model-01` | Built. 1 of 5 has a commission |
| Five spatial principles, compared | `/scenarios/model-01` | Built, as diagrams |
| Visual-first Model 02 comparison | `/scenarios/model-02` | Built, three drawn expressions |
| Detailed comparison table | `/scenarios/model-02` (Layer B) | Retained, secondary |
| Three HOKA architectural options | `/scenarios/exploration/cutaway-lab` | Built, all ten required outputs each |
| Three Field Notes approaches | `/scenarios/exploration/field-notes` | Built |
| Day 1 / 2 / 3 interactive sequence | same page | Built, geometry changes |
| Four access routes | `/scenarios/model-03` | Built, as a structure |
| Seven-stage Strategy-to-Space | every case page | Built |
| Method-combination demonstration | `/scenarios/methods` | Built |
| Corrected company copy | `/` | Applied verbatim |

---

## 3 · Pending content, by owner

### Awaiting the research team

| What | Where it is reserved | Blocks |
|---|---|---|
| Business question, objective, recommendation × 4 desks | Model 01 card backs | Four of five flashcards |
| S01-4 Season One — female F1 audience intelligence | Sofia Brandt's card | Marked *under refinement* |
| LA brand infrastructure, stores, athlete relationships, rights | Model 03 · Wall to Rock | Which access route applies |
| Innsbruck local market rationale | Model 03 · Care & Conditions | The whole proposal |
| Squamish 2027 research handoff | Model 03 · Field Notes | The strategy behind the design |
| Event context · access position · strategic opportunity · experience concept | All three Model 03 cards (12 fields) | Model 03's strategic content |
| Approved brand-identity handoff | Model 02 comparison row; every case; chain input 2 | Brand identity everywhere |
| Experience Translation method assignment per case | Model 02 row; chain step 02 | Method assignment on cases |
| Approved spatial principles per case | Model 02 row; chain step 05 | Spatial principle on cases |
| Desired visitor behaviour statement | Chain step 03 | Behaviour on every case |
| Model 02 owner-decision correction delta | ids already in the data | A merge when supplied |
| The seven undeveloped cases | Portfolio | The eleven-case portfolio |

### Awaiting the owner

| What | Where |
|---|---|
| Which HOKA architectural ideas to develop | `/scenarios/exploration/cutaway-lab`, closing section |
| "Read the Wear" creative reconsideration | Named, not reproduced, in two places |
| Persona portraits — fictional or licensed | Five portrait slots on Model 01 |

### Image slots still reserved

- Five Model 01 persona portraits (4:5, consistent across all five)
- Model 02 model hero; three product plates
- Three Model 03 opportunity plates
- S02-3 concept slots: sectioned shoe, exploded component, component-to-function
- Case hero slots on S02-1 / S02-2 / S02-3

None has been filled with stock, a stand-in or an AI-generated plate.

---

## 4 · What the drawings do and do not claim

Every conceptual drawing carries its stamp **inside the viewBox**, so a
cropped screenshot still carries it:

- `CONCEPTUAL AXONOMETRIC / NO SCALE`
- `CONCEPTUAL SECTION / NO DIMENSIONS / HEIGHTS RELATIVE TO A STANDING FIGURE`
- `ORGANISATION DIAGRAM / RELATIONAL / NOT A PLAN / NO DIMENSIONS`

Not claimed anywhere: a venue, a footprint, a dimension, an engineering
position, a UTMB venue allocation, a 2027 Climb Academy programme, athlete
participation, Olympic affiliation, a federation relationship, or any
agreement between a brand and an organiser.

The four access routes are a structure describing what each kind of
relationship generally grants and forbids. Which one is available to
Arc'teryx at any of the three opportunities is unresearched and unstated.

---

## 5 · Validation and accessibility

- `npx tsc --noEmit` — clean
- `npm run validate` — all five checks pass (data · fixture isolation ·
  strategy engine archetypes A/B/C · Final Demonstration · public-runtime)
- `npm run build` — clean; both new routes prerendered static
- 16 routes return 200 on the deployed preview; 22 content checks pass
- No horizontal page scroll at 375px on any page touched
- Both tab lists are proper `tablist` / `tab` / `tabpanel`; arrow keys, Home
  and End work; focus follows the selection; inactive panels are unmounted,
  not hidden
- Flashcards: the away face is `inert` and `aria-hidden`; focus follows the
  flip; navigation and flipping never share a target
- `prefers-reduced-motion` removes the card-flip transition and the day
  cross-fade, and nothing else — both still change, instantly
- The map, the Atlas, the Research UI, the Engine and the Research Core are
  untouched

---

## 6 · Two bugs found and fixed on the way

- A tone class placed on the same element as its mark class never matched its
  own descendant selector, so dashed unfilled footprints rendered solid black.
  The tone now goes on a wrapping `<g>`.
- Layer B keyed blocks and statements by title and id, so a block quoting one
  approved statement twice silently dropped the second. Both keys are now
  positional.
