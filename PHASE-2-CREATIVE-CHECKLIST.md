# Phase 2 — scale correction: asset and content-completeness report

Preview: <https://pbe-atlas-i45lpxw8k-yuan-66ba.vercel.app>
Branch: `feature/research-visualization-v0.1` · latest commit `44a6e26`
`main` untouched · Production untouched · every earlier preview still live

---

## 1 · Content completeness — the honest headline

**Four of eleven cases are complete. The eleven-case target is blocked, and
it is blocked on one thing: the consolidated Phase 2 handoff has not
arrived.**

§2 of the brief says the owner is obtaining it and that, once supplied, the
actual case documents and structured data are to be integrated — and that the
instruction brief must not be relied on for case content. Nothing has landed
on this machine. The handoff directories hold exactly what they held before:

| Directory | Holds | Date |
|---|---|---|
| `research-handoff/latest/` | gap synthesis, industry landscape, pattern synthesis, proof-in-experience, source notes | unchanged |
| `framework-handoff/latest/` | decision framework, Experience Brief system, KPI measurement, owner decisions | unchanged |
| `demonstration-handoff/` | Final Demonstration v0.1 and its validation sources | unchanged |
| `research-snapshot/` | the frozen Evidence snapshot | unchanged |

No file is missing a reference it used to resolve; nothing is broken. What is
missing is a package that has not been delivered.

So **no case content has been written from the brief.** The names, concept
titles, spatial principles, design directions and scale briefs the brief
states are quoted as the owner's wording; everything a research team would
supply remains reserved.

### The eleven

| # | Case | State |
|---|---|---|
| 1 | S01-2 Daniel Okafor — *Engineered for the Human* | **Complete** |
| 2 | S02-1 Nike ACG — *Built to Drain* | **Complete** |
| 3 | S02-2 Arc'teryx — *Three Layers, One Descent* | **Complete** |
| 4 | S02-3 HOKA — *Open the Race Shoe* | **Complete** + three spatial proposals |
| 5 | M01 Elena Marsh — *One Frame, Many Doors* | Name, concept, principle. Commission reserved |
| 6 | M01 Priya Raman — *The Fan Commons* | Name, concept, principle. Commission reserved |
| 7 | M01 Sofia Brandt — *Season One* | Name, concept, principle, scale brief. **Under refinement** |
| 8 | M01 Marco Ventura — *Home Straight Austin* | Name, concept, principle. Commission reserved |
| 9 | M03 *Wall to Rock* — Los Angeles | Name, scale brief. Four fields reserved |
| 10 | M03 *Care & Conditions* — Innsbruck | Name, scale brief. Four fields reserved |
| 11 | M03 *Field Notes* — Squamish | Name, scale brief, **spatial exploration built**. Strategy reserved |

---

## 2 · The scale correction — what changed

The design explorations were buildings. They are now installations inside
venues that already exist. The rule is written down once, in
`src/design/scale.ts`, and printed on `/scenarios`:

> TLR designs the branded experience inside a venue that already exists. What
> is proposed is the installation, the display system, the interaction points,
> the furniture, the sequence between them, and the materials and light they
> are made of — not the building they stand in.

Two mechanisms enforce it rather than merely asserting it:

- **Figures are measured.** `Figure` now takes a height in scene units
  (1.7 by default). Previously every figure was a fixed 13px whatever the
  drawing, so a person was whatever fraction of the geometry the geometry
  happened to be — which is how a set of installation drawings came to read
  as buildings.
- **Every option is drawn at eye level as well as in axonometric.**
  `src/design/Eye.tsx` is a one-point perspective with the horizon at
  standing eye height. An axonometric of a display rig and an axonometric of
  a building look alike; an eye-level view of the two does not.

**The venue is ghost in every view.** Dashed and unfilled means existing and
not designed here. That one mark carries the whole correction.

### HOKA — renamed and rebuilt

| Was | Is |
|---|---|
| The Exploded Pavilion — four roofs on posts | **A. The Exploded Display** — four trays stepping up a light open frame |
| The Motion Loop — a walled spiralling ribbon | **B. The Motion Loop** — a floor graphic between four plinths, one totem |
| The Runner's Terrain — stepped ground with a canopy | **C. Terrain Modules** — one module in three heights, grouped |

Each now carries: an axonometric, an eye-level view, the modular kit with
compact and expanded quantities, the surfaces a visitor touches and the
height band each sits in, how it is reached standing and seated, material,
**lighting stated separately**, arrangement and section, the approved journey
housed, adjacency, methods, and strengths and limitations.

No overhead building plate, no second level, no stepped circulation, no
pavilion. The approved Cutaway Lab strategy and the approved six-step journey
are unchanged and imported from the case, not retyped.

**The three building-scale studies are kept**, in a closed disclosure at the
foot of each option board, labelled as earlier explorations.

### Field Notes — rebuilt

The basecamp is gone. The shelter, floor, power and weather cover are drawn
ghost and described as existing or client-provided, **subject to
confirmation** — nothing about the 2027 venue has been supplied. What is
designed is the shared worktable, the review and contribution station, the
movable panels and the Read the Wear station.

- Participants contribute **cards, not structures**. Stated in the data, on
  the page and in the day copy.
- Panel counts are relabelled **illustrative design quantities** with the
  caveat printed under them, and they are still derived from the panel
  coordinates rather than written down.
- Day 1 / 2 / 3 selector, keyboard support and reduced-motion support are
  unchanged.
- Added: an eye-level view of day three, and the knowledge map as a
  relational diagram.

### Model 02 — the three expressions rescaled

Three portals became three free-standing gates on a conditioned mat under
cover the venue already has. A wall became a free-standing panel run on feet.
Two stratified building walls became two display walls on feet, carried in
and taken away. Each now states **what is built** beside what the visitor
does.

---

## 3 · Renaming

*Architectural exploration* → **Spatial exploration**, everywhere it is
user-facing: the Strategy-to-Space chain's step 06, the case links, the
Experience Translation demonstration, the Model 02 links and the page copy.
Route paths are unchanged (`/scenarios/exploration/*`), so no link breaks.

---

## 4 · Pending content, by owner

### Blocked on the consolidated Phase 2 handoff

Business question, strategic objective and recommendation for four Model 01
desks · the whole of S01-4 Season One · event context, access position,
strategic opportunity and experience concept for all three Model 03
opportunities (12 fields) · the approved brand-identity handoff · Experience
Translation method assignment per case · approved spatial principles per
case · the desired-visitor-behaviour statement · the Model 02
owner-decision correction delta · the seven undeveloped cases · LA brand
infrastructure, stores, athlete relationships and rights · the Innsbruck
local market rationale · the Squamish 2027 research handoff.

### Blocked on an owner decision

- **The final selected combination of HOKA A, B and C.** §3 asks for it to be
  applied. Which parts of which option it takes has not been recorded, so the
  three are still shown as three and the page prints the gap.
- **"Read the Wear"** — still under creative reconsideration. Named, placed as
  one supporting station, not reproduced.
- **Persona portraits** — fictional or licensed. Five slots reserved.

### Image slots still reserved

Five Model 01 persona portraits (4:5) · Model 02 model hero and three product
plates · three Model 03 opportunity plates · S02-3's sectioned-shoe, exploded
component and component-to-function slots · case hero slots on S02-1 / S02-2 /
S02-3. None filled with stock, a stand-in or a generated plate.

---

## 5 · Remaining genuine uncertainties

These are not missing files. They are things nobody knows yet, and the design
is drawn so that it survives any answer:

1. **The HOKA 2027 footprint and the scope of its title rights** are
   unpublished. All three proposals are sized by module count rather than by
   footprint for this reason.
2. **The venue surface at Chamonix** — Option B puts vinyl on a floor that
   belongs to the organiser, and permission to mark it is unknown.
3. **The Squamish venue** — shelter, floor, services and cover are assumed to
   exist and are drawn ghost. None is specified.
4. **Which access route is available to Arc'teryx** at any of the three Model
   03 opportunities. The four routes are a structure; no agreement, athlete
   participation, federation relationship or Olympic affiliation is asserted.
5. **Staffing** — Options A and C both depend on a steward being present.
   That is an operating cost nobody has costed.
6. **The 2027 Climb Academy programme** is unpublished; the three-day
   sequence is a mechanism, not a schedule.

---

## 6 · Validation and QA

- `npx tsc --noEmit` — clean
- `npm run validate` — all five checks pass (data · fixture isolation ·
  strategy engine archetypes A/B/C · Final Demonstration · public-runtime)
- `npm run build` — clean; 147 static pages generated
- No horizontal page scroll at 375px on `/scenarios`,
  `/scenarios/model-02`, `/scenarios/model-03`,
  `/scenarios/exploration/cutaway-lab` or
  `/scenarios/exploration/field-notes`
- Tab lists are `tablist` / `tab` / `tabpanel`; arrow keys, Home and End
  work; focus follows the selection; inactive panels are unmounted
- Flashcards: the away face stays `inert` and `aria-hidden`; focus follows
  the flip
- `prefers-reduced-motion` removes the card-flip transition, the day
  cross-fade and the disclosure marker rotation — nothing else
- Engine, Atlas, Research Core and the frozen methodology untouched

### Fixed on the way

- The eye-level view's floor rendered solid black: a tone class on the same
  element as its mark class never matches its own descendant selector. Same
  bug as the dashed footprints, same fix — the tone goes on a wrapper.
- The two views were briefly side by side, which gave each drawing about
  250px in a reading column. They are stacked at every width instead.


---

## 7 · Plain language, welcome hero and visual references (30 November)

### Against the priorities

| | | State |
|---|---|---|
| **P0** | Eleven-case integration | **Blocked.** The consolidated package still has not arrived; see §1. Nothing changed. |
| **P1** | Full-width Welcome Hero | **Built.** |
| **P2** | Plain-language Experience Translation | **Built.** |
| **P3** | Curated Visual References | **Built** — eight references across two projects, plus the section on the shared CaseBoard. |
| **P4** | Automatic image retrieval | **Assessed, and half-prototyped.** Keyword derivation is real; retrieval is not built and the dependencies are reported rather than assumed. |

### The hero

`/images/events/new-york-city-marathon-2026/hero.jpg` — Nrbelex,
**CC BY-SA 4.0, Wikimedia Commons**, credited on the hero itself because
attribution is a condition of the licence. Chosen because it is human
movement with several brands in it and none of them the subject: the
masthead it replaces led with one brand's store beside TLR's own name.

Replacing it is one constant: `MASTHEAD` in `src/company/imagery.ts`.

### The five methods

Plain name and question lead; `-driven` label retained underneath; one
simple sentence, one concrete design example and one diagram each. The
examples are design illustrations written for this page — they are not
proposals for any case and not records of anything built.

### Visual references — the eight, and what each one is

| Project | Category | Class | From |
|---|---|---|---|
| Cutaway Lab | Layered product display | Documentary | HOKA Base Camp, UTMB 2024 |
| Cutaway Lab | Product interaction | Documentary | HOKA Base Camp, UTMB 2024 |
| Cutaway Lab | Movement-oriented circulation | Documentary | HOKA Base Camp, UTMB 2024 |
| Cutaway Lab | Modular gathering furniture | Documentary | lululemon Record Shop, Sydney |
| Field Notes | Modular archive | Documentary | HOKA Outpost Coffeebar, 2025 |
| Field Notes | Field contributions | Inspiration | Arc'teryx Echoes |
| Field Notes | Knowledge map | Inspiration | Arc'teryx Echoes |
| Field Notes | Shared worktable | Documentary | i-Run Home of Mountains |

Every one was looked at before it was captioned. All eight come from
researched Atlas records, so caption, credit and source are read from the
Atlas at render time and the usage status is derived from the credit —
this layer cannot claim a licence a record does not.

The Cutaway Lab set also renders on the **S02-3 case page**, through the
shared CaseBoard, which is what makes the section reusable rather than
page-specific.

### Image rights — the dependency that matters

Seven of the eight are brand-, organiser- or agency-published material
held as a **research reference**. No licence is granted and none is
cleared for republication. That is stated on every card. If any of these
is to appear in a printed or distributed deck, each needs its own
permission — this is the single largest image-rights item outstanding.

The hero is the only image on the site currently cleared for publication,
because it is Creative Commons.

### P4 — reported dependencies

Full note in `VISUAL-REFERENCE-FEASIBILITY.md`, read from both providers'
current documentation on 30 November. The four decisions needed before
retrieval could be implemented:

1. **Hotlinking versus local storage.** Unsplash requires all uses to
   hotlink its CDN urls. This project's picture rule requires files to be
   stored locally, always. The two cannot both be satisfied.
2. **A contact string** to publish in the Wikimedia User-Agent — required,
   or an IP block without notice. It should not default to a personal
   address.
3. **Whether a server route and a secret store** are acceptable; Unsplash
   keys must stay confidential, so a client-side call needs a proxy.
4. **Confirmation that search stays user-triggered**, which is what both
   providers' terms point toward and what the prototype already does.
