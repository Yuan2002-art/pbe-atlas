# Phase 2 — content reconciliation and client-facing polish

**Preview:** <https://pbe-atlas-qq696ooo2-yuan-66ba.vercel.app>
**Branch:** `feature/research-visualization-v0.1` · commit `7389a43`
`main` untouched · Production untouched · every earlier preview still live
For the one-on-one with Michael, 2 December 2026, 1–2 PM.

This is the reconciliation report the brief asks for. It covers what was
compared, what v2 superseded, what moved out of the client-facing layer,
and what is genuinely still outstanding.

---

## 1 · The four hand-authored cases, reconciled

Every public-facing field was compared against the v2 package, not only the
fields that were previously empty. **Three of the four were carrying their
pre-v2 recommendation, concept and journey** — the earlier delta's wording,
written before the scale correction and before the HOKA combination was
chosen. Filling in blanks would never have found this.

### The rule now, in one sentence

**Layer A is the v2 package's; Layer B is the hand-authored dossier.**

The reconciliation is a single mechanism (`reconcileV2`) rather than a list
of patches: the case is built from the package in full, and the module
contributes what the package does not hold — the richer dossier, the
reference set, the picture slots, the link to its spatial exploration, and
the route it already published. It cannot drift again, because there is no
longer a second copy of the proposal.

| Case | What v2 superseded | What was kept |
|---|---|---|
| **S01-2** *Engineered for the Human* | Objective, recommendation, concept, journey, conditions, spatial principle and design scale. The evaluation apparatus is no longer in Layer A — v2 moves it to its own Layer B block, and that is where it now reads. | The 12-block dossier, the three design hypotheses, the Studio brief link. |
| **S02-1** *Built to Drain* | Recommendation — now **“a small Conditions Room … inside a private Chamonix town venue”**, replacing “Run a small, temporary drainage workshop”. Journey replaced: Street front → Threshold → Wet → Rough → Base Camp → Onward, in place of Wet bench / Root log / Gear-up. Principle, scale, conditions. Concept name **Drainage Workshop → Conditions Room**. | Dossier, framework assessment, alternatives table, rights block, source appendix, both interaction plates. |
| **S02-2** *Three Layers, One Descent* | Recommendation — now **“a corner of the existing store becomes a Decision Room … a Spatial Intervention”**, replacing “Make the store a build-up table”. Journey, principle and scale replaced; the principle now states in its own words that the “descent” is a **wall-mounted reading wall, not building floors**. Concept name **Build-Up Table → Decision Room**. | Dossier, alternatives, rights, sources, both plates. |
| **S02-3** *Open the Race Shoe* | Recommendation — now the **selected combination**: Exploded Displays in order, a curved Motion Loop past them, low Terrain Modules to gather at. The concept replaced the pre-correction “workbench … engineer’s tray”. Journey replaced: Arrival → Ground display → Midsole display → Fit display → Gathering → Onward. Principle, scale, conditions. | Dossier, portfolio-priority record, rights block, sources, three interaction plates. |

### Three things deleted rather than reworded

- **S02-3’s “Temporary event pavilion concept” image slot.** A pavilion is
  precisely what the scale correction forbids, and the slot was still
  reserving space for one.
- **The word-count footers.** Three Layer A files end with
  `Layer A body words (excluding citations): 374.` — a note the writer left
  for a reviewer. It was printing under the last section on three case pages.
- **The stale provenance footers** on all four (“a minor owner-decision
  delta is expected … will be applied on top of it”). The delta arrived; it
  is applied; the footer now says what was reconciled against what.

### Two real bugs the comparison exposed

- **Each insight was citing the wrong sources.** Every section-4 bullet
  carries its own bracketed citation; the mapping ignored them and attached
  the case’s first four source ids to all three insights. Now each insight
  carries the ids its own bullet names, shown as links.
- **A bold headline was being read as a list item.** `/^[-*\d]/` matched a
  line opening with `**`, so section 5’s headline was taken as its own first
  strand and printed again, asterisks and all, under the recommendation.

---

## 2 · Client-facing language

**One mechanism, stated on the page: Layer A prints a client reading of each
approved sentence; Layer B prints the approved sentence itself, verbatim,
under “Approved wording, as written”, with the reason for every change.**

`src/scenarios/client-language.ts` holds every substitution. Each is a term
swap or the removal of a cross-reference to a document the client does not
hold — **no argument is rewritten, and no condition, limitation,
uncertainty or disclosure is dropped.** `npm run validate` fails if a
glossed phrase no longer appears anywhere in the package, so a reworded
sentence upstream cannot go on being glossed under its old reading.

| Moved out of Layer A | Example | Where it now lives |
|---|---|---|
| Owner-decision ids | `(owner decision, t168u item 2)` | Layer B, with the date and the decision |
| Frozen-Engine terminology | “not an Engine output”, “not Engine rules”, “the frozen Engine’s participation family” | Layer B; Layer A says *not produced by the Decision Tool* |
| Internal document codes | `HCPB-1` | Layer B; Layer A says *the hypothetical product brief* |
| Framework version state | “Under the frozen Framework” | Layer A says *under the research framework* |
| Source identifiers in prose | `(TLR-SRC-001)` inside the design-scale line | the source register, Layer B |
| File provenance printed as a disclosure | “Complete current Layer A (full text, not a diff). Case S02-3.” | Layer B provenance |

**Season One’s objective**, as the brief specifies:

> Participation in motorsport culture. Create a place where women can
> connect, learn and return throughout the racing season.

The approved sentence, with its distinction from the frozen Engine’s
objective family, is reproduced in full in Layer B.

**A check on the built output confirms it:** all fifteen pages under
`/scenarios` now carry none of `t16…`, `frozen Engine`, `Engine output`,
`Engine rules`, `HCPB-`, `TLR-SRC-`, `Layer A body words`, `owner decision`
or `sha256` above the Layer B divider — and every one of those pages still
carries them below it.

---

## 3 · Visual hierarchy

The case board is now two reading bands with a visible divider between them.

| First reading — the proposal | Second reading — *The research and the method behind it* |
|---|---|
| The commission (client · question · objective) | Brand identity and expression |
| **The strategy** — recommendation, strands, condition | Three key research insights |
| The experience concept, with its imagery | Offered / enabled / intended, in full |
| **The approved spatial drawings** | Strategy to space |
| **Spatial principle** and design scale | Drawing specifications |
| Experience Translation — the five plain names | Visual references |
| The experience — the journey | Programme adjacency |
| Intended outcome | The Layer B dossier |

Four specific changes behind that table:

1. **The approved drawings moved up** to sit with the proposal. A reader was
   meeting three reserved frames first and the real supplied drawings two
   screens later.
2. **The spatial principle is its own block**, beside the concept. It was
   buried inside the chain and the spatial section.
3. **One sentence is no longer printed three times.** The recommendation’s
   second half was also the “why” and also the concept; each is suppressed
   where it would repeat.
4. **Strands render as a list.** Season One’s C / B / A strands were a
   run-on sentence with dashes in it.

**Model 02** was already visual-first; its two superseded concept names are
corrected and its shared objective now reads in plain language instead of
`Product Understanding → Understood`.

**Model 03 is visual-first now.** Each card carries **the case’s own
approved spatial drawing** instead of a reserved image slot — approved
content that existed and was not being shown. The question and the
objective, identical across all three, are stated once at the top instead of
six times inside the cards.

---

## 4 · The two spatial concepts

**HOKA — the decision is shown as made.** The page offered A, B and C as
three open alternatives and carried a reserved block for “the owner’s final
selected combination”. Owner decision of 30 November 2026 settles it:
**A and B lead, C supports as gathering furniture.** The two that lead are
drawn as leading; the third says it supports. The three studies stay
published in full, because the reasoning is in them.

**Field Notes** already showed the owner’s B + C selection correctly, with A
rejected and why. Two stale claims were corrected: the page said **“no
research handoff for the 2027 Squamish opportunity has arrived”** — it has,
and the case is published — and it described *Read the Wear* as under
reconsideration, where the approved record lists it among the fixed elements,
marked supporting.

The superseded building-scale studies remain where they were: closed, at the
foot of each option, labelled as history. None is a lead drawing.

---

## 5 · Visual references — and the answer the brief asks for

**Local Atlas retrieval was not implemented. It is now named on the page as a
future feature**, in the search panel’s own step 3, with what it would do and
why it is the one retrieval step needing no provider and no credential.

**Images without publication rights are no longer displayed.** The rule is
read off each picture’s credit, the same way its usage line already was, so a
reference cannot claim a clearance its record does not have:

- A **Creative Commons** picture is shown.
- Anything else — brand-, organiser- or agency-published material held as a
  research reference — is **not reproduced**. The reference itself stays:
  what it shows, who published it, why it is here, and a link to the Atlas
  record that holds the picture in its research context.
- Where **no** picture in a set is cleared, the section renders as a list
  rather than a grid of empty frames, and says that the page’s approved
  conceptual drawings are what shows the proposal — which is what the brief
  asks for when licensed photography is unavailable.

The Research Atlas is untouched. These pictures are research records and
they stay exactly where they are.

---

## 6 · The eleven-case reconciliation matrix

“Language” = internal terminology moved to Layer B. “Hierarchy” = the two
reading bands. Both apply to every case through one shared board.

| # | Case | Source | Layer A reconciled | Language | Hierarchy | Drawings shown with the proposal | Reserved blocks |
|---|---|---|---|---|---|---|---|
| 1 | s01-1 *One Frame, Many Doors* | generated | — (already v2) | ✓ | ✓ | none supplied | 0 |
| 2 | s01-2 *Engineered for the Human* | hand-authored | **yes** | ✓ | ✓ | none supplied | 0 |
| 3 | s01-3 *The Fan Commons* | generated | — | ✓ | ✓ | none supplied | 0 |
| 4 | s01-4 *Season One* | generated | — | ✓ · objective restated | ✓ | 1 | 0 |
| 5 | s01-5 *Home Straight Austin* | generated | — | ✓ | ✓ | none supplied | 0 |
| 6 | s02-1 *Built to Drain* | hand-authored | **yes** | ✓ | ✓ | none supplied | 0 |
| 7 | s02-2 *Three Layers, One Descent* | hand-authored | **yes** | ✓ | ✓ | none supplied | 0 |
| 8 | s02-3 *Open the Race Shoe* | hand-authored | **yes** | ✓ | ✓ | 2 | 0 |
| 9 | m03-c1 *Wall to Rock* | generated | — | ✓ | ✓ | 4 | 0 |
| 10 | m03-c2 *Care & Conditions* | generated | — | ✓ | ✓ | 4 | 0 |
| 11 | m03-c3 *Field Notes* | generated | — | ✓ | ✓ | 4 | 0 |

Every case now also carries an **Approved wording, as written** block in
Layer B wherever its client reading differs from the handoff.

---

## 7 · Checks

| Check | Result |
|---|---|
| `npx tsc --noEmit` | clean |
| `npm run validate` | all six suites pass, including the new gloss check |
| `npm run build` | clean · 154 static pages |
| Internal terminology above the Layer B divider | none on any of the 15 `/scenarios` pages |
| Research records retained in Layer B | confirmed on every case |
| Horizontal page scroll at 375 px | none (`window.scrollX` stays 0; `body.scrollWidth` 375) |
| Engine, Research Core, Framework, Atlas, archetypes, demonstration | untouched |

One hardening worth noting: the programme-adjacency matrix’s scroller now
carries `max-width: 100%; min-width: 0`, so the matrix scrolls rather than
relying on its parent to contain it.

---

## 8 · Genuine remaining blockers

Three, and none of them is work that can be done on this side.

1. **Image rights.** Seven of the eight curated references are research
   references with no licence. Clearing any of them for a printed or
   distributed deck is a per-image permission. Only the Creative Commons
   masthead photograph is cleared today.
2. **Reserved image slots.** Five Model 01 persona portraits, the Model 02
   model hero and three product plates, and hero slots on the generated
   cases. None is filled with stock, a stand-in or a generated plate.
3. **Six cases have no supplied spatial drawing.** S01-1, S01-2, S01-3,
   S01-5, M02-ACG and M02-ARCTERYX have specifications in the package but no
   drawing. Their journey, adjacency and Strategy-to-Space diagrams are
   rendered from those specifications; no principle or arrangement drawing
   exists for them, and none was invented.

Not blockers, but outstanding by choice: **local-first visual retrieval** is
named as a future feature rather than built, and the **core-snapshot
alignment** between the Reading package and the installed Evidence snapshot
remains the known technical debt it was.
