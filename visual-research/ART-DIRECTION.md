# Art direction — twenty-five visual directions, and what each case's images should be

Twenty-five directions across the eleven cases, two or three each, every one
grounded in that case's own approved move and spatial principle.

**A direction changes how the experience looks, never what it does.** That
is the test, and it is why these can be offered as alternatives: under all
of them the strategy, the programme, the journey and the spatial principle
are identical. If swapping a direction would change the recommendation,
it is not a direction — it is a different proposal, and that is not what
this round was for.

Each direction is set out on its case's board with its own strip of the
references that carry it: `visual-research/boards/<case>.html`.

---

## 1 · The hero question, reconsidered

The last round recommended against photography in a hero slot. That was
too blunt, and the owner is right to reopen it. The real risk is narrower
than "no photographs": it is that **a photograph in a case's hero band is
read as a photograph of the proposal.**

That risk depends entirely on what the photograph is of. A picture of
somebody else's finished branded room is dangerous, because it is the same
kind of thing the proposal describes. A picture of water over stone, a
mechanic at work, a granite face at first light or a jeweller's bench is
not — it shows the *subject*, the *condition* or the *material*, which is
what a hero is for.

**So the rule that replaces the blanket no:**

| Allowed in a hero | Not allowed in a hero |
|---|---|
| the place, at the right hour | another brand's finished activation |
| the people the case is about, at work | another brand's retail interior |
| the product, or its parts, as a detail | any interior that could be mistaken for the proposal |
| a material or a condition, close up | anything whose credit grants no licence |
| TLR's own drawing or render | |
| original commissioned photography or artwork | |

Plus one labelling requirement, on every photographic hero:

> **The caption carries the word "Context" or "Documentary", the credit,
> and — where the subject could be confused with the proposal — the clause
> *not this project*.**

The case page already assembles that caption from `Slot.kind`
(`documentary` / `conceptual`) and the credit. Carrying a context
photograph properly needs **one new value** on that union:

```ts
context: "Context photograph — the subject of this project, not this project",
```

That is the only code change any recommendation below requires, and it is
not made here: which images get published is the owner's decision, not the
agent's.

**The axonometrics stay in Spatial Layout.** They are offered as a hero
fallback where nothing else is publishable, not as the default.

---

## 2 · Per case

Each entry gives the directions, then a hero shortlist in order of
preference. **Status** is the only hard constraint: `publishable` means a
Creative Commons or public-domain file with its author recorded;
`TLR-owned` means a drawing this project made; `commission` means nothing
publishable exists and the image has to be created.

---

### S01-1 · One Frame, Many Doors

> *Treat F1 as a temporary, calendar-led layer, not a permanent destination.*

**A · Flight Case** — the core arrives as freight and never pretends
otherwise; the crates are the furniture and assembly is part of the show.
**B · Reading Room** — the race is read, not staged; a quiet literary core
that lowers the volume of the store around it.
**C · Pit Wall** — the discipline of a pit garage: everything racked,
labelled and within arm's reach.

| | Hero option | Status |
|---|---|---|
| 1 | **Circuit of the Americas from the air** (Spheroidite, CC0) — the calendar the layer follows, seen as a date and a place rather than a race. Carries all three directions because it commits to none. | publishable |
| 2 | **An original plate of the closed flight case**, stencilled with a city route code, on seamless. Direction A in one object, with no venue and no claim. | commission — brief B1 |
| 3 | The case's own axonometric. | TLR-owned |

**Concept image** — Direction A's assembly sequence as original
illustration: four crates, four states, one line of type each.
**Spatial** — the plan and axonometric already drawn.

---

### S01-2 · Engineered for the Human.

> *Shift the focus from the machine to the human.*

**A · The Fitting Room** — the sequence is a tailor's: bodies,
measurements, and what a person needs to do in a garment.
**B · The Cutaway** — a technical exhibition: one product opened and lit,
with the people shown as the reason it is built that way.

| | Hero option | Status |
|---|---|---|
| 1 | **A McLaren mechanic in team kit during a pit-stop practice** (Mark McArdle, CC BY-SA 2.0) — the human the whole recommendation is about, photographed at work. The strongest publishable hero on Model 01. | publishable |
| 2 | **A pit stop at Monza, the crew around the car** (Fabio Alessandro Locati, CC BY-SA 3.0) — the heat, the crouching and the reach that race-staff clothing is designed around. | publishable |
| 3 | **An original hands-and-seams detail** of race-staff-type clothing in use. Direction A. | commission — brief B2 |

**Design hypotheses (three slots)** — commission, as illustration. The
label on them already says *illustrative design hypotheses, not documented
Nike products*; a photograph of a real garment there would contradict its
own caption. Brief B2.
**Concept image** — Direction B: the exploded garment or shoe on fine
rods, studio. Brief B2.

---

### S01-3 · The Fan Commons

> *Go beyond the track, not onto it.*

**A · Awning** — a market, not a venue: a soft edge onto the street, under
fabric, with nothing to walk through to get in.
**B · Terrace** — somewhere to sit down: planted and stepped, where
staying is easier than leaving.
**C · Depot** — a found shed, raw and cheap to hold, where the programme
supplies all the atmosphere.

| | Hero option | Status |
|---|---|---|
| 1 | **A crowd waiting in a meadow before a start** (Anthospace, CC BY-SA 4.0) — people in the open, around the sport, away from a ticketed grandstand. Exactly the audience, exactly the posture. | publishable |
| 2 | **An F1 Academy fan forum** (TIB1245L, CC BY-SA 4.0) — the format the sport already runs, which is what this case differs from. | publishable |
| 3 | **An original photograph of the awning edge at dusk**, people half in and half out. Direction A. | commission — brief B3 |

---

### S01-4 · Season One

> *Culture is the door; the human behind speed is the reason to return.*

**A · Supper Club** — somebody's dining room: one table, lamps, and a
season measured in evenings.
**B · Locker Room** — a changing room between rounds: benches, a kit wall
and a season pinned up rather than framed.

| | Hero option | Status |
|---|---|---|
| 1 | **A driver in a flameproof suit holding a helmet, waist up** (Cruiser1989, CC BY-SA 3.0) — a person in working clothes, which is what "the human behind speed" means. | publishable |
| 2 | **An original photograph of the long table after an evening** — lamps on, chairs pushed back, nobody in it. Direction A, and it describes the proposition without depicting a venue. | commission — brief B4 |
| 3 | An F1 Academy car on track (Liauzh, CC BY 4.0). **Listed to be argued against:** it is the obvious hero and the case's whole move is that the room is not the race. | publishable but off-strategy |

---

### S01-5 · Home Straight Austin

> *Localise through people, not décor.*

**A · Borrowed Rooms** — the brand nearly invisible: a cloth, a lamp and a
printed card turn somebody else's room into the session.
**B · Street Kit** — one bright legible object appears in four places over
four weeks, and its arrival is the signal.

| | Hero option | Status |
|---|---|---|
| 1 | **An alley off East 6th Street, Austin** (boklm, CC0) — the city at the back-of-house scale a weekly node actually finds. | publishable |
| 2 | **A historic timber house on East 9th Street** (Larry D. Moore, CC BY 4.0) — the size of room a community partner really has. | publishable |
| 3 | **The Street Kit cart photographed in four Austin doorways from the same angle**, as a four-up. Direction B's entire idea in one image. | commission — brief B5 |

---

### S02-1 · Built to Drain.

> *Built to Drain.*

**A · Wet Room** — water clinical and under control; bright, tiled,
obviously drained.
**B · Culvert** — water dark and loud; a stone channel with one light on
it, and the dry room a relief at the end.
**C · Drying Room** — the proposition inverted: the room is about what
happens after the water, and the evidence is dry kit and warmth.

| | Hero option | Status |
|---|---|---|
| 1 | **Water running fast over a bed of stones** (Jules Verne Times Two, CC BY-SA 4.0) — the condition itself, with no venue and nothing to mistake for a proposal. | publishable |
| 2 | **Streets in Chamonix-Mont-Blanc** (Arnaud 25, CC BY-SA 4.0) — the town a private venue has to sit inside. | publishable |
| 3 | **An original plate of one shoe standing in moving water on a lit tray**. Direction B, and the case's title in one frame. | commission — brief B6 |

---

### S02-2 · Three Layers, One Descent.

> *Three Layers, One Descent.*

**A · Index** — a reference library: everything labelled, nothing
dramatised, read down a wall at your own pace.
**B · Section** — the wall is an architectural section through the
garment, built at full size; reading down it is the descent.

| | Hero option | Status |
|---|---|---|
| 1 | **The descent towards La Flégère during the race** (Anthospace, CC BY-SA 4.0) — the moment the three layers are chosen for. | publishable |
| 2 | **The valley and massif from la Flégère** (Ximonic, Simo Räsänen, CC BY-SA 3.0) — calmer, more editorial, and it matches Direction A's register. | publishable |
| 3 | **An original overhead plate of three layers laid flat and overlapping**, each one offset so the stack reads. Direction B. | commission — brief B7 |

---

### S02-3 · Open the Race Shoe.

> *Open the Race Shoe.*

**A · Exploded** — the shoe taken apart and held in the air, every
component in its own place, lit like a specimen.
**B · Conveyor** — a line of production: the parts arrive along one rail
and the gathering bench is the end of the line.

| | Hero option | Status |
|---|---|---|
| 1 | **An original exploded plate of the named shoe** — outsole, plate, midsole, upper, separated on fine rods against black. This is the case's title and there is no publishable image of it anywhere. **The highest-value commission on the project.** | commission — brief B8 |
| 2 | **The UTMB start line in Chamonix** (BeatPitch, CC BY-SA 4.0) — context only, and weak: it says race week, not construction. | publishable |
| 3 | The case's own axonometric. | TLR-owned |

> **Condition carried forward:** the approved record says samples are
> client-supplied. Brief B8 is written so it can be shot from whatever the
> client actually provides, and it states plainly that no cutaway has been
> seen.

---

### M03-C1 · Wall to Rock

> *Knowledge is the threshold to climbing.*

**A · Workbench** — one heavy bench between the door and the wall, and
nothing happens until something has been looked at on it.
**B · Archive Rail** — a long rail of retired equipment ordered by date;
the bench is where the rail gets explained.

| | Hero option | Status |
|---|---|---|
| 1 | **Hammers, pliers and loose hardware on a worn green workbench** (Shixart1985, CC BY 2.0) — the bench, abstract, no venue, no brand. | publishable |
| 2 | **A climbing harness of 1981, model LIBERO II** (Th. Voekler, CC BY-SA 3.0) — honest wear and an obsolete design; the Archive Rail in one object. | publishable |
| 3 | **A single-storey frontage on Abbot Kinney Boulevard** (Pixel.la, CC0) — the street the entrance opens onto. | publishable |

---

### M03-C2 · Care & Conditions

> *The working bench is the centre of the room and gathering forms around the work.*

**A · Repair Table** — one pool of light over one bench; the work is
small, precise and slow, and the room arranges itself around watching it.
**B · Laundry** — a service, not a showcase: a drop-off shelf, labelled
bags, a visible queue of work and a collection point.

| | Hero option | Status |
|---|---|---|
| 1 | **A goldsmith's bench with a task light over it, tools racked within reach** (Vera de Kok, CC BY-SA 3.0) — **the single best hero available anywhere on this project.** It is the case's premise, photographed, publishable, and impossible to mistake for a branded room. | publishable |
| 2 | **A cobbler repairing a boot at a street workstation** (Sir Amugi, CC BY-SA 4.0) — repair as a public act, with no counter between the work and the owner. | publishable |
| 3 | **A climbing carabiner with a broken pin** (Sima shimony, CC BY-SA 4.0) — product detail, honest wear, Direction A's whole argument in one object. | publishable |

**This case needs no commission.** It is the one that could be published
tomorrow, hero and reference grid together.

---

### M03-C3 · Field Notes

> *A modular knowledge installation inside the existing hub.*

**A · Noticeboard** — paper and pins: handwriting, overnight additions and
visible accumulation, so three days look different from one.
**B · Specimen Table** — a field laboratory: gear laid out and labelled
like specimens, with reviewed notes filed beside the objects.

| | Hero option | Status |
|---|---|---|
| 1 | **The Stawamus Chief in early morning light** (Jwhittemore8, CC BY-SA 4.0) — the place and the hour the review station works in. | publishable |
| 2 | **Looking up the Cobra Crack from the ground** (Laurel F, CC BY-SA 2.0) — the specific, local observation a field note is actually about. | publishable |
| 3 | **An original three-up: the same wall of handwritten cards, three consecutive mornings, same position.** Direction A, and it photographs the one thing the case does that nothing else does. | commission — brief B9 |

> **Condition carried forward:** no Nation names, language or imagery
> unless the Nation leads. Every brief and option above avoids them, and
> the rejected Commons signage is recorded on the board with the reason.

---

## 3 · Origination briefs

Nine. Each is written so a photographer or illustrator could price it, and
each says what it must not do.

### B1 · Flight Case portrait — S01-1, Direction A
One closed aluminium-and-ply transit case on seamless, three-quarter view,
hard directional light, a stencilled city route code on the lid.
**Must not** show a store interior, a venue, or an assembled display.
Format: one landscape 3:2 plate plus a square crop.
*Why:* the only image that states "this travels and then leaves" without
depicting a space.

### B2 · The human sequence — S01-2, Directions A and B
Three to five plates: **(i)** hands at a seam, garment held open, raking
light; **(ii)** a garment on a form turned so the inside is as visible as
the outside; **(iii)** three illustrated design hypotheses — movement,
thermal comfort, everyday utility — drawn, clearly diagrammatic, no
photographic realism; **(iv)** optional: a component separated on rods.
**Must not** show a Nike product as if documented, or any F1 team marks.
*Why:* this case's hypotheses are explicitly illustrative, and no
photograph can carry that caption honestly.

### B3 · The awning edge — S01-3, Direction A
Dusk, exterior, a fabric edge over a lit floor, people standing half in
and half out. Wide, candid, crowd rather than individuals.
**Must not** read as a ticketed venue, or show any circuit or event marks.

### B4 · The table after — S01-4, Direction A
Interior, one long table photographed after an evening: lamps on, chairs
pushed back, glasses left, nobody present. Low warm light, slow shutter.
**Must not** show branding, or a room that reads as purpose-built.

### B5 · Street Kit, four doorways — S01-5, Direction B
One cart, four Austin partner doorways, the same angle and the same focal
length each time, published as a four-up.
**Must not** show the circuit, COTA marks, or any venue the client has not
confirmed.
*Why:* it is the only way to photograph a distributed programme as one
thing.

### B6 · One shoe, moving water — S02-1, Direction B
Studio. A single shoe standing in a shallow tray of moving water, one
raking light along the surface, near-black surround, long enough exposure
for the water to read as lines.
**Must not** claim a drainage performance. The caption describes the
staging, not a result — the record's plate description is unresolved.

### B7 · Three layers, flat — S02-2, Direction B
Overhead. Three garment layers laid flat and overlapped so each is visible
at its own edge, offset to read as a stack. Even light, no shadow.
**Must not** imply a measured performance claim; the data plate belongs in
the reading wall, not in the hero.

### B8 · The exploded race shoe — S02-3, Direction A. **Priority.**
Studio. The client-supplied shoe separated into outsole, plate, midsole
and upper, each component held on a fine rod at its own height, lit
individually against black. One full stack plus four single-component
plates.
**Must not** be rendered or simulated. If the client supplies no cutaway,
the brief falls back to four separate components photographed in sequence,
and the caption says that no sectioned sample was available.
*Why:* it is the case's title, the whole route is built on it, and nothing
publishable of it exists.

### B9 · Three mornings — M03-C3, Direction A
The same wall of handwritten cards photographed from a fixed position on
three consecutive mornings; published as a three-up with the dates.
**Must not** include legible personal information, identifiable faces
without consent, or any Nation name, language or imagery.
*Why:* the case's one irreducible claim is that the installation changes,
and only a fixed-position series proves it.

---

## 4 · What the website would need

Three small changes, none of them made in this round, all of them an
owner decision because they are publication decisions:

1. **A `context` value on `AssetKind`** with the label
   *"Context photograph — the subject of this project, not this project"*,
   so a hero photograph labels itself. One line in
   `src/scenarios/case-types.ts`.
2. **A Commons source on `VisualReference`** in `src/design/references.ts`
   — file name, licence, author — so the 56 licensed references can appear
   in the reference grids. The grid's existing `cleared` rule already
   handles them correctly once they can be expressed.
3. **Nothing else.** The hero, concept, hypothesis and journey slots all
   already exist and already reserve their space.

---

## 5 · Summary

| | |
|---|---|
| Visual directions | **25**, across 11 cases |
| References on the boards | **331** |
| Publishable (Creative Commons / public domain) | **56** |
| Cases with a publishable hero available today | **10 of 11** — all but S02-3 |
| Cases needing no commission at all | **M03-C2**, and M03-C1 and M03-C3 at a push |
| Commissions briefed | **9** |
| Highest-value commission | **B8**, the exploded race shoe |

---

## 6 · Owner corrections, 1 December 2026

Four cases were reading their own subject wrongly, and one standing rule
was missing: nothing said what a case is allowed to have **drawn**. The
boards' references are pictures of things that exist; a commissioned
illustration is not, and the failure it invites is a drawing later read as
a photograph of something real.

So each corrected board now carries one small record — `illustration` on
the board file, printed under the brief — with what that case may
commission and the sentence that keeps it apart from documented material.
A board without one commissions nothing.

| Case | The correction | What it changed |
|---|---|---|
| **S01-2** Nike | The documented uniform recipients are **Formula 1 event staff**, not team mechanics. | The two pit-crew references said "the human the recommendation asks visitors to meet". They now say plainly that a constructor's mechanic is not the recipient, and they moved out of *Design hypotheses* into *Materiality*, where posture and heat are what they are cited for. The driver's suit and the F1 ACADEMY car lost the same claim. No speculative garment feature may be drawn as an existing Nike product, and no footwear. |
| **S02-2** Arc'teryx | *Three Layers, One Descent* is the **Sylan 2's midsole construction**, not layered garments. | Five apparel references — four from Goldwin's Voxeloft jacket, whose own subject is "A New Layered Air Structure", and one apparel wall — were moved to *Found and not adopted* with the reason, and five footwear-construction pictures already in the Atlas took their place. Direction B is now a section through the shoe. One caption called a HOKA shoe a garment; it did not. |
| **S02-3** HOKA | Conceptual exploded shoe illustrations are **allowed**, clearly distinguished from documented engineering cutaways. | Commission B8 is unblocked. The board now states that an illustration is drawn and marked as drawn, and that the cutaways already on it are an independent reviewer's photographs of a real shoe. |
| **M03-C3** Field Notes | Three-stage conceptual visualisations of the installation across three days are **allowed**. | The board states that each of the three is dated and marked conceptual, and that none may read as a photograph of a built installation or as a record of an Academy that has happened. |

Nothing was deleted to do this. The 331 reference records and the 25
directions are intact: a reference that stopped being right for its case
moved into the rejected list with the reason, which is the research, and
five new ones were added beside them.
