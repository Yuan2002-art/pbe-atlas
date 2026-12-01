# Complete spatial design portfolio, and the Decision Tool connected to it

**Preview** — https://pbe-atlas-30jx8wvi3-yuan-66ba.vercel.app
**Commits** — `179cf57` *Draw all eleven cases, and connect the Decision Tool to them* · `9185fb9` *Let the approved proposal lead each Model 02 card*
**Branch** — `feature/research-visualization-v0.1`. `main` and Production untouched.

---

## 1. One scene per case, three drawings out of it

The brief asks for a conceptual plan, a conceptual axonometric and an
illustrated journey on all eleven cases. Drawn separately that is
thirty-three drawings, and the first time one is edited the three stop
agreeing — a plan with four plinths beside an axonometric with three is
worse than either alone, because a reader cannot tell which is the
proposal.

So each case authors **one scene**: what stands on the floor, where, how
big, and what a visitor does there. `src/design/scene.ts` holds the model.
`Plan.tsx` draws it from above, `SceneAxon.tsx` at the one 30° projection
the whole site uses, and `JourneyScenes.tsx` crops a vignette per approved
step. They cannot disagree, in the same way the Field Notes day sequence
cannot state a panel count the drawing contradicts.

**What the geometry is.** The arrangement, the relative sizes, the
circulation and the drawing are TLR's, authored from each case's approved
programme, adjacency relations, spatial principle and principle-diagram
spec. That is the creative development the brief authorises.

**What it is not.** No venue dimension, no site plan, no permission, no
technical specification, no engineering. Every room is drawn **ghost** and
captioned as an indicative extent, because every one of these venues is
recorded as unknown or as a client input. Every drawing carries its stamp
*inside* the viewBox — *proposed conceptual layout · not a measured plan ·
no dimensions* — because a caption can be cropped out of a screenshot and a
line in the picture cannot.

### Rules the drawings keep, and `npm run validate` enforces

| Rule | Why | Enforced by |
|---|---|---|
| The figures are measured, in scene units | A figure that is not measured is decoration, not a scale reference. This is how the first round became buildings. | `check-scenes.ts`, and the tallest proposed element is printed in figure heights on every case |
| Nothing proposed exceeds 2.6 units | Above that a thing stops being furniture or a display and becomes structure. Ghost venue elements and light gantries excepted, both named. | `check-scenes.ts` |
| A step with no element gets no picture | Field Notes' clinic at the crag is outside the installation. The card says so rather than inventing a frame. | the vignette returns nothing and the card prints the mark |
| Signal Green marks at most three elements | Green on everything marks nothing — the same drift the activation-logic vocabulary exists to stop, in a drawing. | `check-scenes.ts` |
| Every node a scene names must exist in the approved journey | A mistyped id would look like a gap in the handoff rather than a typo here. | `check-scenes.ts` |
| Numbers are spread when they collide | The way `card.ts` spreads map pins that share a coordinate. | `spread()` in `scene.ts` |

### Two things the approved specs asked for that needed new primitives

- **A band that bends.** HOKA's Motion Loop is "one gentle curve" and Field
  Notes' accessible route is "continuous"; neither is a rectangle, and
  drawing either as one loses the only thing it states.
- **Arrangements.** Three specs ask for more than one state of the same
  room — S01-1's "three variants side by side", S01-4's "round mode vs
  between rounds", HOKA's compact and expanded, Field Notes' three days.
  Drawn as separate scenes they would drift; drawn as arrangements of one
  scene they share the room, the scale and the viewpoint, which is the only
  way a reader can see what actually changed.

---

## 2. The eleven-case spatial completeness matrix

Computed from the scenes themselves — `npm run validate` prints the same
numbers, so this table cannot go stale the way a written-down count does.

| Case | Title | Plan | Axon | Journey steps drawn | Named elements | Rooms | Arrangements | Tallest (figures) | Supplied diagrams |
|---|---|---|---|---|---|---|---|---|---|
| s01-1 | One Frame, Many Doors | yes | yes | 5/5 | 7 | 1 | 3 | 1.5 | — |
| s01-2 | Engineered for the Human. | yes | yes | 6/6 | 7 | 1 | 1 | 1.3 | — |
| s01-3 | The Fan Commons | yes | yes | 7/7 | 9 | 1 | 1 | 1.4 | — |
| s01-4 | Season One | yes | yes | 8/8 | 8 | 1 | 2 | 1.2 | 1 |
| s01-5 | Home Straight Austin | yes | yes | 7/7 | 7 | **6** | 1 | 1.2 | — |
| s02-1 | Built to Drain. | yes | yes | 6/6 | 12 | 1 | 1 | 1.2 | — |
| s02-2 | Three Layers, One Descent. | yes | yes | 6/6 | 9 | 1 | 1 | 1.4 | — |
| s02-3 | Open the Race Shoe. | yes | yes | 6/6 | 12 | 1 | 2 | 0.7 | 2 |
| m03-c1 | Wall to Rock | yes | yes | 6/6 | 7 | 1 | 2 | 0.9 | 4 |
| m03-c2 | Care & Conditions | yes | yes | 6/6 | 8 | 1 | 1 | 1.3 | 4 |
| m03-c3 | Field Notes | yes | yes | **9/10** | 12 | 1 | 3 | 1.1 | 4 |

**The two cells that are not a full score are both correct.**

- **s01-5 has six rooms, not one.** Home Straight Austin is distributed:
  four partner spaces, one finale venue, and a circuit nothing connects to.
  Forcing it into a single fictional venue would invent the thing the
  research is careful not to claim, and the brief says not to.
- **m03-c3 draws 9 of 10 steps.** The tenth is the clinic at the crag,
  which the approved record states is unchanged and outside the
  installation. Its card says *outside the proposal — nothing is designed
  here* rather than showing an invented scene.

Every "tallest" figure is below 1.5 except S01-1's core frame at 1.5. All
eleven pass the drawing test in `scale.ts`.

---

## 3. What each case's drawings say

| Case | The principle, drawn as geometry |
|---|---|
| **One Frame, Many Doors** | The core is an open frame — the kit's mark for the one fixed thing — identical in all three doors; the local edge around it is a different set of movable modules in each. Three arrangements. |
| **Engineered for the Human.** | Nested bands from the entrance inward: people and needs, then the Decision Table, then retail at the far side. Nothing is a partition. |
| **The Fan Commons** | A large open field with gaps facing the street, satellites on the rim, retail outside the boundary. The threshold is two panels and a gap, not a door. |
| **Season One** | One familiar room, with a round arrangement and a between-rounds arrangement. The archive is the accented element because it is the one thing that stays in both. |
| **Home Straight Austin** | Six separate extents. The partner welcome comes first at every threshold, which is the approved adjacency relation stated as geometry. |
| **Built to Drain.** | Street, contained wet zone, rough, dry Base Camp — the largest shape — separated by two thresholds. A threshold is a floor line between two slim posts, because drawn as a panel it became a black wall. |
| **Three Layers, One Descent.** | A calm corner of a store: question rail, a wall-mounted reading wall with three bands, material samples at its foot, a table that opens onto the store floor. The descent is a wall and is drawn as one. |
| **Open the Race Shoe.** | The selected direction, drawn as the proposal: three displays on one gentle curve, the Motion Loop accented, Terrain Modules gathering just off the route. Compact and expanded arrangements, both hypothetical. |
| **Wall to Rock** | The workbench stands between the entrance and the existing wall, so the route cannot reach the wall without passing it. Second arrangement: the handoff's own wall-less version, which nothing had yet drawn. |
| **Care & Conditions** | The bench is literally in the middle of the room, under a light gantry, with everything else facing it. |
| **Field Notes** | A fixed core and a changing panel set, on a continuous accessible route drawn as a band. Three arrangements: Day 1 seed, Day 2 first reviewed notes, Day 3 fullest state — the panel counts are the geometry. |

---

## 4. The illustrated journey

Each approved step gets a small scene: the element that step happens at,
drawn in the same projection as the case's axonometric, with a figure
beside it at the same height in every card. Then the action title, then one
sentence.

**The sequence is the approved programme.** Nodes, order, optional flags
and rejoin points all come from the case's own `journey.nodes`. Nothing
here adds a step, reorders one, or merges two.

Where a step happens at a zone rather than an object — the wet zone, Base
Camp, the commons — whatever stands inside that zone comes with it. Drawn
alone a zone is a picture of a floor.

---

## 5. Programme adjacency, demoted

The public heading is **Spatial Layout**, in your words. "Programme
adjacency" is a phrase from the research register and a brand client does
not use it.

- The **plan and the axonometric lead** every case.
- The **supplied programme-adjacency flowcharts** move below them into a
  disclosure, *The diagrams supplied with the approved handoff (n)*. They
  are approved content and they stay; they no longer lead.
- The **matrix keeps its place** in the research band, with one line saying
  what it does that a plan does not: a matrix states which zones belong
  together and nothing about where or how big.
- **Model 03's cards lead with the plan** rather than with the supplied
  principle diagram.

---

## 6. The three model pages

- **Model 01** gains *Five desks, five spatial explorations* — the five
  plans side by side, each linking to its proposal. They are visibly five
  different shapes, which is the model's whole claim.
- **Model 02's three expressions** are now drawn at one projection and one
  graphic scale, with figures, so the three can be compared. The 16-row
  comparison was already secondary, in a Layer B disclosure, and stays
  there.
- **Model 03's three cards** lead with each case's plan.

**One correction this exposed.** The three Model 02 expression studies
describe a geometry the v2 package superseded — *two free-standing display
walls* for HOKA where the approved case has displays on a curve, *three
gates and a mat* for ACG where the approved case has a contained wet zone,
a rough zone and a dry Base Camp. Putting the new drawings beside that
prose would have printed a caption of one thing next to a picture of
another. Each card now leads with the case's own approved reading — concept
title, spatial principle, plan, axonometric, approved design scale and
approved visitor behaviour — and the whole earlier study, its drawing and
its material direction with it, is kept below under its own heading.

`EXPRESSIONS_NOTE` also said the brand-identity handoff and the spatial
principles had not arrived. The v2 package supplies both, for all three.
That was a standing claim outliving what it described — rule 10's
corollary — and it is gone.

---

## 7. Four reserved image slots deleted

Not hidden: deleted, because the drawings now supply what they were
reserving.

| Slot | Case | Why it is gone |
|---|---|---|
| Journey diagram | s02-1, s02-2, s01-2 | The journey is illustrated step by step from the case's own scene |
| Experience journey | s02-3 | same |
| Spatial adjacency | s02-3, s01-2 | Stated as a matrix in Layer B and as an arrangement in the Spatial Layout |
| Temporary venue concept / Store-based experience concept | s02-1, s02-2 | The plan and the axonometric are the conceptual venue intervention |

The Layer B asset register still records OP-048 and OP-049 as the slots
they were.

---

## 8. The Decision Tool — two explicit pathways

You reported the disconnect precisely: selecting Nike × F1 pre-fills the
brief, pressing Review & Analyze returns *Further Information Required*,
and the developed case the user expected sits in an accordion underneath.

The engine is not wrong. **The engine is answering a different question
from the one the user asked.** For that brief it genuinely withholds —
*Product Understanding takes Proof as its primary layer only where the
brand has substance that can be made operable, and that capability is not
documented* — and bending it would be the one thing the fail-closed rule
exists to prevent.

### Path A — Explore a developed example

1. The user selects an existing scenario. Its current approved v2 brief
   loads.
2. The pre-filled fields show for review, under a banner that names it:
   **A developed example — Nike × F1.**
3. The button reads **Review & analyse example**.
4. Pressing it opens the **developed consultancy recommendation** —
   imagery, spatial plan, axonometric, illustrated journey, supporting
   research — on the same `CaseBoard` the Strategy & Design route renders.
   Studio keeps no second copy of the proposal.
5. It is stated at the top: *a proposal the practice developed and approved
   for this brief. It was not generated by the Decision Tool.*
6. The **engine's real assessment is retained in full** at the foot of the
   case, with what is still needed and the rule it rests on.

Nike × F1 → Las Vegas → S01-2 *Engineered for the Human*, as specified.
UTMB and Arc'teryx keep their existing model and case selection paths — the
Arc'teryx card still links out to the Final Demonstration, which is not a
case page.

### Path B — Start a custom brief

Change any value the brief set and the banner switches live, names what you
changed, and offers **Restore the example**. The button reverts to *Review
& analyse*. The engine runs exactly as before, with every information
requirement and the fail-closed behaviour intact. The example is offered
beside the answer, under *You started from the Nike × F1 example*, saying
in those words that it is **not** the answer to this brief.

Restore the value and Path A reopens — which falls out of comparing on
every render rather than remembering which button was pressed.

### Example integrity

The Nike card carried a **superseded business question**. It now carries
the approved v2 wording, and `npm run validate` compares the card against
the package so a reworded question upstream cannot leave a stale one on the
card.

---

## 9. Tests

`npm run validate` runs eight suites. Two are new.

**`check-scenes.ts`** — every case has a scene; every node a scene names
exists in its approved journey; the scale ceiling; at least two figures;
at least four named elements; one to three accents; no empty arrangement;
no ribbon without a path. Prints the matrix in section 2.

**`check-studio-paths.ts`** — the regression you named, run as a test:

```
Nike × F1 → Las Vegas → Product Understanding
  the unchanged brief is recognised as the example          ok
  it resolves to s01-2, Engineered for the Human            ok
  the engine still produces its own assessment              ok  (withheld: no supported configuration)

change the market to Miami
  the brief no longer matches                               ok
  the changed field is reported as "the market"             ok
  the engine runs on the custom brief                       ok  (withheld: no supported configuration)

restore Las Vegas
  the developed-example pathway reopens                     ok
an empty consultation
  does not match the approved brief                         ok
```

Also checked: every example card resolves to a real target; every card
claiming a developed case has one.

**Verified in the browser on the deployed build.** Changing the market to
Miami flips the banner to *A custom brief* and the button to *Review &
analyse*; pressing *Restore the example* puts Las Vegas back and the button
returns to *Review & analyse example*.

**Other checks.** `npx tsc --noEmit` clean · `npm run build` clean, 154
static pages · 26 deployed routes 200 · no horizontal page scroll at 375px
on any of the three model pages or on a case page (`window.scrollX` stays
0, `body.scrollWidth` 375).

---

## 10. Graphic language

Paper White, Carbon Black, Archive Grey, Signal Green, all from
`tokens.css`. The plan shares the axonometric's four tones exactly — carbon
is fixed, outlined is movable, Signal Green is the element the concept
turns on, dashed and unfilled is absent — because a plan with its own
colour code would be a second language on the same page.

**Labels became numbers.** The first version hung a leader and a sentence
off every element; on a drawing with ten elements the sentences crossed
each other and the room caption. The drawing now carries numbers and the
names go in a key underneath — which is how an architectural drawing has
always solved this, and which has the side effect that the plan and the
axonometric share one numbering and can be read against each other.

Figures are measured in both views: 1.7 scene units standing, 0.46 across
in plan.

---

## 11. Remaining asset and rights limitations

Unchanged from the last round, and none of them is work this side can do.

1. **Image rights on seven of eight visual references.** Brand-, organiser-
   and agency-published pictures carry no licence. The reference stays with
   its credit and a link to the Atlas record; the picture is not
   reproduced. Where nothing in a set is cleared the section becomes a list
   and says the approved drawings carry the proposal.
2. **The reserved portrait and product slots.** Five fictional-persona
   portraits on Model 01, the product plates on Model 02, the Model 02 hero.
   A persona portrait is exactly the thing that cannot be invented.
3. **Photography of the proposals does not exist**, because the proposals
   do not. The conceptual drawings are the proposal's pictures, and they
   say so on their face.
4. **Local Atlas image retrieval is still not implemented** and is named on
   the page as a future feature. What exists is a user-triggered keyword
   derivation that opens the provider's own search. See
   `VISUAL-REFERENCE-FEASIBILITY.md`.

Two things now *off* that list, because the drawings closed them: the six
cases that had drawing specifications and no supplied drawing, and the four
reserved journey and adjacency slots.

---

## 12. What was preserved

The frozen Engine, Research Core, Framework, Atlas and every earlier
deployment are untouched. `derive()` is unchanged; the Path A screen calls
it through `assess()`, which reproduces the same sentences the board
prints. No Research Core record was modified. `main` is not merged and
Production is not promoted.
