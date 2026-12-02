# Recommended selections for the website's image slots

What the research found, sorted by what it can actually be used for. Each
slot on a case page is treated separately, because the rules on them are
not the same.

---

## 1 · The finding that decides most of this

**Of the 177 Atlas pictures selected onto the eleven boards, zero may be
reproduced on a client-facing page.** Every one is brand-, organiser- or
agency-published, and the rule the owner set on 30 November 2026 is that
those are held as research references and not displayed. `references.ts`
already enforces it: a reference whose credit is not Creative Commons or
Wikimedia renders as a card with no picture.

That is not a failure of the search. It is what this subject matter is:
the best pictures of branded performance spaces are taken and published by
the brands. The Atlas's 17 Creative Commons pictures are all event heroes
of races, not of brand spaces.

So the Atlas tier is **the strongest research material and the weakest
publication material**, and the two have to be separated on every slot
below.

**The 56 Wikimedia Commons references are the displayable set**, and they
were collected with that in mind: terrain, equipment, crew at work, a
city's own fabric — context and condition rather than competitors' rooms.

---

## 2 · Hero slots — **superseded**

> **This section has been replaced by `ART-DIRECTION.md` §1.** The
> recommendation below was too blunt. The real risk is not photography in
> a hero; it is a photograph *of somebody else's finished branded room* in
> a hero, which is a much narrower thing. Ten of the eleven cases now have
> a publishable photographic hero shortlisted, each one of a place, a
> person at work, a material or a product detail — never of an interior
> that could be mistaken for the proposal. The original argument is kept
> below because the half of it that was right is still right.

This was a recommendation against, and it was too firm.

A photograph placed in a case's own hero band reads as a photograph *of
that case*. Every one of these eleven proposals is unbuilt. The slots
should stay reserved, exactly as they are, and be filled only by:

1. **TLR's own conceptual drawings** — the plan, the axonometric and the
   journey vignettes already exist for all eleven and are the only images
   on the site that honestly depict the proposal. The hero band of a case
   with no photograph could take its own axonometric.
2. **Owner photography or commissioned artwork**, when there is any.
3. For the three design-hypothesis slots on S01-2: **illustration, clearly
   drawn**, since the label already says *illustrative design hypotheses,
   not documented Nike products*. A photograph of a real garment there
   would contradict its own caption.

The research pointers under `render` on S01-2 and S02-3 — published
construction photography of a named shoe — are references for **how to
draw** a cutaway, not candidates for the slot.

---

## 3 · The references grid — where this research belongs

`VisualReferences` already exists, already classes every picture
**documentary · inspiration · conceptual**, already prints the standing
caveat that none of them shows a TLR proposal, and already withholds the
picture where the credit grants no licence. It is the right home.

Today it is populated on no developed case. Here is what to put on each.

### 3.1 Ready now, with one small extension

`VisualReference` currently points at an Atlas record
(`atlas: { caseSlug, image }`). The 56 displayable references are
Wikimedia Commons files, which that shape cannot express. Carrying them
needs **one additional source kind** on the same interface — file name,
licence, author — resolving to `Special:FilePath` and to the Commons file
page, with `cleared` already true by the existing rule.

That is a change to an existing component, not a new section, and it is an
owner decision rather than a technical one. It is not made here: §5 of the
brief is explicit that references may be collected for internal review
without being published, and which of these 56 appear publicly is a
publication decision.

### 3.2 The picks, per case

Every one is Creative Commons or public domain, with its author recorded.
Counts are what the research actually yielded, not a quota.

| Case | Displayable | What they would show a client |
|---|---|---|
| **S01-1** One Frame, Many Doors | 3 | an F1 Academy car on track · Circuit of the Americas from the air · East 6th Street, Austin |
| **S01-2** Engineered for the Human | 5 | a McLaren mechanic at work · a Monza pit stop · a driver in a flameproof suit · an F1 Academy car · the Sphere at night |
| **S01-3** The Fan Commons | 3 | a crowd in the open before a start · the Sphere at night · an F1 Academy fan forum |
| **S01-4** Season One | 4 | two F1 Academy cars · a fan forum · a driver portrait, waist up |
| **S01-5** Home Straight Austin | 5 | East 6th Street · an alley off it · a timber house on East 9th · Colorado Street · the circuit, from orbit |
| **S02-1** Built to Drain | 4 | water over stones · the Bonatti refuge · a race assistance zone · Chamonix's own street |
| **S02-2** Three Layers, One Descent | 3 | the valley from la Flégère · the descent during the race · Place Balmat in race week |
| **S02-3** Open the Race Shoe | 3 | the valley and the massif · the UTMB start line · water over stones |
| **M03-C1** Wall to Rock | 9 | a full climbing kit · three harness generations · a belay diagram · a climber checking a harness · a bouldering wall · hand tools on a worn bench · Abbot Kinney Boulevard |
| **M03-C2** Care & Conditions | 10 | a goldsmith's bench, twice · someone working at it · a workshop of benches · a cobbler mending a boot · a shoe-repair shopfront · a carabiner with a broken pin · a harness flat · buckles and rope · a hand on a tool |
| **M03-C3** Field Notes | 7 | the Chief's Apron · the Chief at first light · the Cobra Crack · a harness flat · a broken carabiner · a climber checking a harness · a full kit |

**M03-C2 and M03-C1 are the two that could be published tomorrow.** Their
references are almost all equipment, benches and tools, which is exactly
the material Commons is rich in and brands are not. Both would carry a
real reference grid with pictures in it.

**The five Model 01 cases are the thinnest.** Motorsport photography on
Commons is overwhelmingly cars; the people the cases are about — race
staff, crew, the women driving in F1 ACADEMY — are barely covered. The
two crew photographs found are from 2004 and 2010.

### 3.3 Card-only, and still worth carrying

The 177 Atlas references render as cards: what the picture shows, who
published it, and a link to the Atlas record where it sits in its research
context. That is not a consolation prize — it is a link from a proposal to
the researched case that justifies it, which nothing else on the site
currently does. Each board's `atlas` tier is the shortlist.

---

## 4 · The 28 pointers

Not for any slot. They are reading, and a few are worth the owner's time
directly:

- **Nike's own newsroom on immersive retail experiences in existing
  stores**, city by city — the published precedent for S01-1 and S01-5.
- **The three Arc'teryx ReBIRD service-centre pieces** — the brand's own
  announcement, a second store, and an architectural write-up of an open
  counter where repair is visible from the shop floor. Between them they
  are the closest thing to a built precedent for M03-C1 and M03-C2.
- **The Squamish Academy's own site and clinic programme** — the hub
  M03-C3 enters, with its real dates and capacities.
- **Two independent reviews photographing a named shoe's construction** —
  the drawing reference for S02-3's parts route.

---

## 5 · What is still missing, and cannot be found this way

- **Photographs of race staff and F1 ACADEMY personnel at work.** The
  single biggest gap, and it is the subject of S01-2's recommendation.
  This needs client-supplied or commissioned photography.
- **A cutaway of the shoe S02-3 names.** None exists in any published
  source found. The case's own condition is that samples are
  client-supplied, and the board says so rather than substituting another
  shoe.
- **Interior photography of the Abbot Kinney store and the Innsbruck
  venue.** Both are named in the cases; neither is photographed in any
  freely licensed source. Commons has the street, not the room.
- **Anything of the proposals themselves**, which is not a gap but the
  permanent condition of this layer.
