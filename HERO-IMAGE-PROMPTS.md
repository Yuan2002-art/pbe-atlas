# The eleven scenario heroes — production-ready prompts

**Status: the heroes have NOT been replaced.** No image-generation tool is
available in this session, so nothing has been installed and the eleven cases
still open on their own eye-level drawing. This file is the deliverable the
brief asks for in that case: case-specific prompts and reference selections,
ready for external generation, plus the one-line installation step.

---

## How to install a generated image

1. Save the file into `public/images/supplied/` — e.g. `s01-2-hero.jpg`.
   Anything over 2000px wide is resized once with the `sharp` already in
   `node_modules`.
2. Add one line to `src/scenarios/supplied.ts`:

   ```ts
   "s01-2-hero": {
     src: "/images/supplied/s01-2-hero.jpg",
     alt: "<what the picture shows>",
     kind: "conceptual",
   },
   ```

3. `npm run validate` refuses a missing file, missing alt text or a missing
   `kind`. The caption is assembled from `kind`, so an AI-assisted image
   cannot go up unlabelled.

The slot ids are `s01-1-hero` … `s01-5-hero`, `s02-1-hero` … `s02-3-hero`,
`m03-c1-hero` … `m03-c3-hero`. `npm run slots` prints all of them.

**The caption the page prints is one line: _Concept visualisation by TLR._**
Nothing is added explaining that the proposal is hypothetical — the status
label under the title already says it, once.

---

## The standing part of every prompt

Paste this ahead of each case-specific brief. It carries the three things the
whole project turns on, and an image that breaks any of them is wrong however
good it looks.

> Architectural concept visualisation for a brand experience consultancy.
> **Installation scale, not architecture**: this is a temporary installation,
> display system and furniture standing on the floor of a venue that already
> exists and belongs to somebody else. No new building, no façade, no roof,
> no structure, no staircase, no atrium, no mezzanine, no vertical
> circulation. The host venue reads as plain, neutral and ordinary — its
> ceiling, its floor and its columns are background, deliberately
> uninteresting, never designed.
> **People are the scale reference and they are doing something** — handling
> a product, reading, talking, being shown something, sitting. Adults at
> normal height, taller than every piece of the installation except a
> standing panel. No crowds, no heroic silhouettes, no motion blur.
> **Editorial, restrained, matter-of-fact.** Daylight or the specified
> lighting, soft contrast, no lens flare, no dramatic wide angle, no
> reflective showroom floor, no CGI gloss, no text, no logos, no legible
> signage, no brand marks.
> Horizontal format, roughly 16:9, eye-level, one-point or gentle two-point
> perspective from standing height.

**Prohibited across all eleven:** anything that could be mistaken for a
photograph of a built, existing activation; recognisable real people; real
brand logotypes; race photography; generic retail interiors; empty geometric
boxes; stick figures.

---

## S01-1 · One Frame, Many Doors — Nike × Formula 1

*Travelling modular brand experience.*

> Inside an existing Nike store, a compact modular story core built from
> strapped birch-ply flight cases on clear-anodised aluminium edge
> extrusion, webbing straps visible, stencilled identification on every box.
> The cases have been opened out and have become the furniture: three
> standing panels carrying people's stories, a low reading bench, a small
> product point. Around the core, a lighter "local edge" of movable panels
> wraps one side. Neutral 4000K light, clip-on fittings on the case edges,
> cables visible, nothing rigged to the host's ceiling. Four or five
> visitors — two reading a panel, one sitting on the bench, one handling a
> product. The surrounding store floor continues normally past the
> installation and is clearly not part of it.
> **Atmosphere:** a paddock rather than a showroom — assembled this morning,
> working now, gone on Monday, and visibly so.

## S01-2 · Engineered for the Human. — Nike × Formula 1 · **priority**

*Human performance, technical garments, material exploration in a Nike retail
environment.*

> Inside an existing Nike store, a modular sequence of ply flight-case
> furniture: an opening question panel, a wall of people at above-eye
> height, then a counter-height discovery table with technical garment
> components and material samples laid out on it, then a small seated
> session area. The sales floor is visible beyond and comes last. Low task
> light aimed down onto the discovery table, roughly 300–500 lux at the
> handled surface; the room itself on the venue's own neutral 4000K light.
> Five or six visitors: two leaning over the material samples with a host
> explaining, one reading the people panel, two seated. Garments and
> components are the subject; nothing is merchandised.
> **Atmosphere:** human before product — a workbench inside a shop.

## S01-3 · The Fan Commons — Nike × Formula 1

*Open, welcoming gathering with shared social space and motorsport culture.*

> A temporary race-weekend installation in a plain existing hall. A porous
> threshold — no door, no barrier — opens into a central commons of low
> seating around an open floor, with activity bays made of ply flight cases
> around the perimeter: a movement platform on one side, an exchange bay on
> another. A screen panel stands to one side. Generous empty floor in the
> middle. Ten to twelve people across the whole scene, mostly in twos and
> threes, sitting, standing and talking; nobody queuing, nobody shopping.
> Neutral 4000K, even, the venue's own light.
> **Atmosphere:** a commons, not a stand — the centre is for people, not for
> product.

## S01-4 · Season One — Nike × Formula 1 · **priority**

*Contemporary social home base for women's motorsport culture, around a
shared table and an evolving archive.*

> One familiar existing room — a store community space — with a single
> modular social table at its centre, ply on aluminium, seating pulled up to
> it. On one wall a role-and-kit display; on another a season archive that
> has visibly grown: cards, notes and small objects added round by round, at
> different ages, not a designed graphic. A rolled movement mat waits to one
> side. Storage cases stacked neatly against a wall, because the room packs
> away between rounds. Six to eight people around the table, talking, one
> writing a note and adding it to the archive, one showing something to
> another. Warm, even light from the room's own fittings, 4000K.
> **Atmosphere:** a home base, not a showroom — familiar because it does not
> move.

## S01-5 · Home Straight Austin — Nike × Formula 1

*Distributed local community experience with portable gathering elements.*

> A small neighbourhood space — a partner's room, plainly finished — with a
> portable TLR kit set up in it: one ply flight case opened as a welcome
> point carrying a local partner's name, a session kit laid out, a light
> neighbourhood wall of panels. Chairs brought from the room itself. Six
> people, local, informal, mid-session; a partner host leading. Through a
> window or doorway, an ordinary city street — no circuit, no grandstand, no
> event. Daylight plus the room's own fittings.
> **Atmosphere:** this is somebody else's room and TLR is a guest in it.

## S02-1 · Built to Drain. — Nike ACG

*Experimental outdoor-inspired environment expressing water, terrain,
drainage and technical footwear.*

> A private temporary venue, concrete floor, no finishes. A sequence of
> modular pieces raised on feet, open underneath, wipeable on every face: a
> street-front threshold, then a wet zone with a contained water column and
> a drainage tray where an upper is being run under water, then a rough zone
> with a grip bench of outsole samples, then a dry base-camp table with
> gathering seats. Wet and dry visibly kept apart. Cool 5000K light, high and
> even, higher than the venue's own, no pools and no warm spots. Five people:
> two at the water column, sleeves pushed up, one handling a grip sample, two
> seated at the base-camp table.
> **Atmosphere:** a covered yard with the weather just outside it — hard,
> bright, slightly cold, unbothered by anybody arriving soaked.

## S02-2 · Three Layers, One Descent. — Arc'teryx

*Precise, refined product-learning environment with technical displays and
conversation.*

> A calm, ordered corner of an existing store. A wall-mounted reading wall
> runs down three layers of technical garment information; a question rail of
> terrain cards stands at the entrance to the corner; a shallow mud tray with
> spaced and close lug samples sits at bench height; a conversation table
> with four seats opens back onto the store floor. Furniture, wall display
> and graphics only — no building works. Cool-neutral 4500K, even and high,
> one adjustable task light over the bench, no decorative sources at all.
> Four people: one taking a card, one tracing the reading wall downward, two
> talking across the table with a staff member.
> **Atmosphere:** a workshop you have been allowed into — bright, plain,
> slightly worn, visibly somebody's place of work rather than a set.

## S02-3 · Open the Race Shoe. — HOKA · **priority (Cutaway Lab)**

*Immersive product-construction experience with exploded footwear components
and sectioned furniture.*

> A dim room in an existing partner footprint. One gentle curve of low,
> continuous hand-height displays, every piece of furniture shown in
> section — cut through, with the cut face lit from inside. Along the curve:
> a closed race shoe at arrival, then an outsole tray, then a midsole display
> with foam, plates and rocker laid out in order, then a collar-and-upper
> fit display. The curve ends in low terrain modules and a gathering bench.
> Warm 3000K light coming **out of** the sections at roughly two to three
> times the surrounding surface brightness; the room itself left dim; no
> spotlight points at anything. Five people: two bent over the midsole
> display with a host, one tracing the curve, two seated at the end.
> **Atmosphere:** a laboratory bench after hours — a dim room, a line of lit
> sections, and nothing else asking for attention.

## M03-C1 · Wall to Rock — Arc'teryx

*Climbing education and equipment-preparation environment.*

> Inside an existing store, a portable workbench set between the entrance and
> an existing climbing wall, so the bench is the threshold. On the bench:
> inspection tools, a harness opened out, retired samples with honest wear. A
> comparison rail beside it sets indoor preparation against outdoor. A
> conversation corner with two chairs sits in the existing lounge beyond. All
> of it staff-moved, nothing fixed, no new structure. Cool-neutral 4500K,
> even and high, one adjustable task light over the bench. Four people: an
> instructor and a visitor inspecting a harness together at the bench, two
> reading the rail.
> **Atmosphere:** preparation before performance — quiet, small-group, local.

## M03-C2 · Care & Conditions — Arc'teryx · **priority**

*Tactile repair workshop with technical equipment, durable materials and
shared learning.*

> A partner's existing room with a transportable repair installation set into
> it. The working repair bench is the centre of the room and everything else
> forms around it: a drop-off shelf of worn gear by the door, an inspection
> table, a care station where a visitor is learning to clean and re-tape
> their own kit, a shared table with seating. Visible tools, thread, spare
> webbing; worn garments honestly shown, patched and faded. One adjustable
> task light over the bench; otherwise cool-neutral 4500K, even and high. Six
> people: a repairer working at the bench with two watching, one at the care
> station, two in conversation at the shared table.
> **Atmosphere:** the repair bench as hearth — warm, practical, unhurried,
> and it packs away after the session.

## M03-C3 · Field Notes — Arc'teryx

*Evolving physical knowledge archive within a climbing academy context.*

> Inside an existing academy hub, a modular knowledge installation with a few
> fixed elements — a worktable where guides plan the day, a "Read the Wear"
> inspection module, a review station, a closed drop box for notes — and
> around them light, non-structural exhibition panels carrying handwritten
> participant notes, grouped into theme clusters with connections drawn
> between them. The panels are visibly of different ages and have been moved
> and added to; the arrangement is non-geographic. Cool-neutral 4500K, even
> and high, one task light over the worktable. Six people: two at the
> worktable, one checking a harness at the Read the Wear module, one writing
> a note, two reading the panels.
> **Atmosphere:** a working archive that changed overnight — nothing
> decorative, everything contributed.

---

## Reference selections

These are **reference material for the generator, not images to publish.**
None of them shows a TLR proposal, and nothing below may be installed in a
hero slot.

| For | Look at | Why |
|---|---|---|
| All eleven | The project's own eye-level drawings at `/scenarios/<id>` | They are the approved composition — the generated image should stand roughly where the drawing stands |
| S01-1, S01-4, S01-5 | Road-case / flight-case construction, touring production | The Nike material language is literally the crate |
| S01-2, S02-2, M03-C1, M03-C2 | Workshop and bench photography; service counters | Bench height, task light, honest wear |
| S01-3 | Civic commons, market halls, community rooms | Porous threshold, centre left open |
| S02-1 | Covered yards, wash-down areas, drained floors | Raised on feet, open underneath |
| S02-3 | Museum section models; lit vitrines in a dark room | Light out of the object, dim room |
| M03-C3 | Participatory exhibitions; pinned research walls | Panels of different ages, visibly added to |

The Atlas's own researched records are the documentary reference for what
these brands have actually built — `/brands/nike-running-acg`,
`/brands/arcteryx`, `/brands/hoka` and the UTMB Mont-Blanc editions. Those are
research; the eleven proposals are not, and an image must never blur the two.

---

## The production checklist

One pass per image. Eleven images, four of them first.

**Before generating**

- [ ] Open `/scenarios/<id>` and look at that case's **eye-level view**. That
      drawing is the composition brief: same standpoint, same thing in the
      foreground, same relationship between the people and the installation.
- [ ] Paste the standing prompt, then the case's own paragraph, then the
      lighting line from that case's Materials, Furniture & Light section.
- [ ] Set the output to 16:9, at least 1600px wide.

**Before installing**

- [ ] Does it read as an **installation inside somebody else's venue** — not a
      building, not a shop fit-out, not an architectural interior?
- [ ] Are the **people taller than everything** except a standing panel, and is
      each of them doing something?
- [ ] Is there **no legible text, no logo, no brand mark** anywhere in frame?
- [ ] Could anyone mistake it for a **photograph of a built activation**? If
      yes, it is wrong — regenerate it, do not caption around it.
- [ ] Is it **horizontal**, eye-level, and quiet enough to sit under a title?

**Installing**

- [ ] Resize to ≤2000px wide with `sharp` if it is larger.
- [ ] Save as `public/images/supplied/<slot-id>.jpg`.
- [ ] Add the entry to `src/scenarios/supplied.ts` with `kind: "conceptual"`
      and alt text describing **what the picture shows**, not what it means.
- [ ] `npm.cmd run validate` — it refuses a missing file, missing alt text or a
      missing `kind`.
- [ ] `npm.cmd run slots` — the slot should move from *waiting* to *supplied*.
- [ ] Load the case page and check the printed caption reads
      *Concept visualisation by TLR.*

**The four to do first**

| Order | Case | Slot id | Filename |
|---|---|---|---|
| 1 | Engineered for the Human. | `s01-2-hero` | `public/images/supplied/s01-2-hero.jpg` |
| 2 | Season One | `s01-4-hero` | `public/images/supplied/s01-4-hero.jpg` |
| 3 | Open the Race Shoe. (Cutaway Lab) | `s02-3-hero` | `public/images/supplied/s02-3-hero.jpg` |
| 4 | Care & Conditions | `m03-c2-hero` | `public/images/supplied/m03-c2-hero.jpg` |

The remaining seven, in portfolio order: `s01-1-hero`, `s01-3-hero`,
`s01-5-hero`, `s02-1-hero`, `s02-2-hero`, `m03-c1-hero`, `m03-c3-hero` — all
under `public/images/supplied/`, same extension as the file you save.
