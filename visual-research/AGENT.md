# The Visual Research Agent

An internal TLR workflow for discovering, evaluating and organising visual
material against an approved brief. It is not a page on the website and it
is not a feature of the Decision Tool. It is a way of working, two scripts
and a folder.

It was built and first run on the eleven developed cases. It is written to
be run again on the twelfth.

---

## 1 · What it is for

A recommendation that is only words and line drawings asks a client to
picture the thing. Visual research closes that gap — and it is the easiest
work on this project to get wrong, because a photograph placed under a
proposal reads as a photograph *of* the proposal.

So the agent separates three things that are usually run together:

| | |
|---|---|
| **Discovery** | finding material. Broad, ambitious, cross-industry. |
| **Curation** | deciding what bears on *this* brief, and saying why in one sentence. |
| **Publication** | a separate decision, made later, by the owner. |

**Collecting a reference is not a decision to publish it.** That sentence
is the whole governance model. It is what lets discovery be wide without
the rights question stopping it, and it is printed at the foot of every
board.

---

## 2 · The four tiers, and why the tier *is* the rights statement

Every reference belongs to exactly one tier. The script refuses one that
belongs to none or to two.

### `atlas` — a picture already in this repository

265 of them, every one captioned, credited and traced to a source, because
every Atlas record had to be. **Search here first, always.** No licence to
clear that has not already been looked at, no hotlink to expire, no request
leaving the building, and the subject matter is performance brand
experience — which is what the brief is about.

The caption, the credit and the source url are read from the Atlas at
render time, never retyped. A picture recredited in the data is recredited
on the board.

Its rights line is derived from its credit by the same rule
`src/design/references.ts` already applies on the public site, so a
research board and a published grid can never disagree.

### `commons` — Wikimedia Commons, CC or public domain

No key, licences that can actually be published, and a machine-readable
author. Used for **context and condition** — terrain, weather, equipment,
a city's own fabric, the sport as it actually looks — which the Atlas has
less of, because the Atlas photographs brand spaces.

Shown on the board, with the licence and the author on the card, through
`Special:FilePath`, which is stable where a thumbnail hash url is not.

### `external` — a design publication, agency or brand page, WITH its picture

Dezeen, ArchDaily, designboom, FRAME, Behance, a studio's own site. **The
picture is shown on the internal board**, loaded live from the
publisher's own server and stored nowhere, with the title, the publisher
and a link. It is `cleared: false` and it never reaches the website.

This tier exists because the first version of the agent did not have it,
and that was the main thing wrong with it: every external source became a
line of text, which turned the broadest and most creative half of the
research into a bibliography. A research board that cannot be looked at
is not visual research. Showing a publisher's image inside a local file
that is never deployed is a different act from publishing it, and the
card says so in as many words.

### `pointer` — the same thing where no picture can be shown

Some pages serve no usable image, block hotlinking, or need a login. The
card is a dashed box, the url is the reference, and the rights line says
plainly that no licence is granted. An agency portfolio can be the single
best reference on a board and still never be copied onto it.

---

## 3 · Running it

```
npx tsx scripts/visual-index.ts     # rebuild the local pool from the Atlas
npx tsx scripts/visual-boards.ts    # validate the library, render the boards
```

Then open `visual-research/boards/index.html`.

To see the boards with the local pictures in them, serve the repository
root and open the board over http — the boards reference
`../../public/images/...`, which a `file://` page cannot always resolve:

```
python -m http.server 8099
```

### The board layout

An editorial, image-led card grid. Four columns on a desk, three on a
tablet, two on a phone, one gutter value at every width so the card edges
line up down the page.

- **The plate is 4:5 portrait.** Square is the secondary shape, used for a
  direction's reference strip; 9:16 is there for a picture that is
  genuinely that tall. A reference can name its own with `ratio`.
- **The picture is above its text, never beside it.** The card carries a
  concise title and two or three lines on relevance; the full caption, the
  publisher, the credit, the source link and the rights line are in the
  disclosure underneath. Nothing was deleted to get the card short — it
  moved.
- **Nothing is stretched.** The plate crops with `object-fit: cover`, and
  the uncropped original opens in a lightbox from the plate itself, with
  its credit and a link to the source page.

The earlier layout was a row of wide, shallow thumbnails with paragraphs
beside them, which reads as a bibliography with pictures attached. A
moodboard is looked at before it is read, and the layout has to let that
happen.

### What the build refuses

- a reference in no tier, or in two
- a Commons reference with no licence or no author
- an external reference with no url, publisher or image
- a pointer with no url or no publisher
- an `atlas` reference pointing at a picture that does not exist
- the same picture twice on one board
- a visual direction citing a reference that is not on the board

**It no longer refuses a short board, and no longer demands a hero
candidate.** Both were checks here and both were wrong in the same way: a
count is a quota, and a quota is an argument for keeping a weak
reference. A board is as long as its good references.

---

## 4 · The method, step by step

### 4.1 Read the brief from the approved record, not from memory

Each board's `brief` block holds the case's own `move` and spatial
`principle`, copied, and a `looking_for` list — six or eight phrases that
turn the strategy into things that can be seen. That list is the search
query, and writing it is most of the work.

A board answers to its brief. If a reference cannot be tied to one of
those phrases in a sentence, it does not go on.

### 4.2 Search the Atlas first

`visual-research/sources/atlas-images.json` carries caption, credit,
source, brand, event, spatial form, tags, place and year for every
picture. Match on mechanism rather than on subject: a case about a
travelling story core is served by a brand's history wall, whatever sport
it was built for.

**Go outside the industry and outside the brand when the mechanism is
better elsewhere.** A jeweller's bench is the best reference in this
library for a climbing-equipment repair programme, and a shoe-repair
shopfront is the best one for a drop-off and collection relationship.

### 4.3 Then Commons, by category rather than by search

Commons' free-text search is poor and returns books, PDFs and unrelated
subjects. Its **categories** are curated and are what to use. Find the real
category name first — the names are rarely what you would guess — then
pull its files:

```js
// in a browser tab on commons.wikimedia.org
fetch('/w/api.php?action=query&format=json&list=search&srnamespace=14&srlimit=8&srsearch=' + q)
fetch('/w/api.php?action=query&format=json&generator=categorymembers' +
      '&gcmtitle=Category:NAME&gcmtype=file&gcmlimit=14' +
      '&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=400&origin=*')
```

Filter to image extensions and to a licence beginning `CC`, `CC0` or
`Public domain`; keep `LicenseShortName`, `Artist` and `ImageDescription`.
Requests go **in series**, with a pause between them — the Commons
etiquette page asks for that, and it rules out fanning out.

### 4.4 Then the open web, for pointers

Search for the *mechanism*, not the brand: "in-store repair counter",
"fan zone design lead", "shoe construction review photography". Brand
newsrooms, trade press and design publications are the best sources. The
url and the publisher are the reference; nothing is copied.

### 4.5 **Look at every picture before writing a caption**

Not optional, and the reason the boards are HTML. Build them, open them,
and read the grid against the captions. A caption written from a filename
is a fabrication with a plausible surface, and this project has been
caught by that before.

The review view used during a run collapses a board to a tight grid of
thumbnails with their `shows` line underneath — one screenshot per board,
every picture checked against what it claims to be.

### 4.6 Record what was found and not used

`rejected` entries stay in the library file and print at the foot of the
board. A reference turned down for a reason is research; deleting it means
somebody finds it again next quarter and has the same argument.

The reasons that have come up so far are worth knowing in advance:

- **it would make a claim the case does not.** A circuit map under a store
  recommendation says the brand is at the circuit.
- **it carries a third party's marks.** A freely licensed photograph of a
  rival's or a partner's branding is still the wrong picture.
- **it contradicts the recommendation.** An event photograph on a case
  whose recommendation is to stay outside the event.
- **the case's own conditions forbid it.** M03-C3 asks that no Nation
  names, language or imagery be used unless the Nation leads. Commons has
  freely licensed bilingual signage from Squamish. A licence is not
  permission, and a research board is not that conversation.
- **consent does not travel.** Someone who uploaded a photograph of
  themselves to Commons did not consent to a consultancy board.
- **it is heritage used as tone.** A 1941 mural or a sixteenth-century
  woodcut is décor borrowed for atmosphere, which several of these cases
  explicitly argue against.
- **it is the wrong product.** S02-2 is about a shoe's midsole
  construction, and four references from a jacket's insulation page had
  turned the whole board into garment layering. The subject of the case
  decides this, not how good the picture is.

### 4.7 What a case may have drawn

A board's references are pictures of things that exist. An illustration is
not, and a drawing read later as a photograph of something real is the one
failure this layer could cause on its own.

So a board may carry an optional `illustration` record — what that case is
allowed to commission, and one sentence saying how it stays apart from
documented material. It prints under the brief. **A board without one
commissions nothing**, and the agent never adds one: it is written by the
owner, and `visual-research/ART-DIRECTION.md` §6 records who asked for each.

The sentence does the work, so it has to be specific. "Marked conceptual"
is not enough on a case that also holds real cutaway photographs of the
same shoe; S02-3's says which pictures those are and who took them.

---

## 4b · Visual directions

A board's research is the input; its **directions** are the output. Two or
three per case, each a coherent way the approved experience could look and
feel, written against eight dimensions — material, colour, light,
furniture, product, people, photography, graphics — and carrying its own
strip of the references that support it.

**A direction changes how the experience looks, never what it does.** The
strategy, the programme, the journey and the spatial principle are
identical under every direction on a board. If swapping one would change
the recommendation, it is a different proposal and does not belong here.

Write them *after* looking at the references, not before. They are what
the looking was for, and a direction invented first will find references
to agree with it.

---

## 5 · Categories

The nine the brief named, used as the board's section headings:

`hero` · `product` · `hypothesis` · `layout` · `installation` ·
`materiality` · `journey` · `artdirection` · `render`

---

## 6 · Browsers: what works here, and what does not

**Claude in Chrome is not usable in this project.** The `Control_Chrome`
server drives Chrome through AppleScript (`osascript`), which exists only
on macOS. On this Windows machine every call fails with
`spawn osascript ENOENT`, including a plain `list_tabs`. That is a
platform limitation, not a permission or a configuration problem, and no
amount of allowing sites will change it.

**The built-in browser pane is the browser this agent uses**, and it is
real Chromium: tabs, JavaScript execution, screenshots, viewport
emulation. Everything in §4 runs through it.

What was actually used in the expanded round:

| Capability | Used for |
|---|---|
| Built-in browser pane | Commons API queries, opening every external source, reading `og:image` and `og:description`, building and screenshotting contact sheets, reviewing the finished boards |
| Domain-restricted web search | Finding real article URLs on dezeen.com, archdaily.com, designboom.com, frameweb.com, domusweb.it, behance.net |
| A local static server | Serving the boards so the Atlas's own pictures resolve (`python -m http.server`) |
| Wikimedia Commons API | Category listings and licence metadata, in series |

**Google Images and Pinterest were not used.** Both are bot-protected and
Pinterest needs a login; neither is a source in the sense this register
means, because neither tells you who made a picture or under what licence.
Domain-restricted search of the design press reached the same material
with a publisher, a date and an author attached, which is what the
register needs.

---

## 7 · What the agent will not do

- **Download anything.** No file is fetched, resized or stored. Where a
  picture is eventually adopted for the website, that is a separate,
  owner-approved batch, under the picture rule in `CLAUDE.md`.
- **Call an image API.** No key, no server route, no secret store. See
  `VISUAL-REFERENCE-FEASIBILITY.md` for why Unsplash in particular is a
  policy conflict rather than an engineering one: it requires hotlinking,
  and this project requires local storage.
- **Scrape.** One page, opened once, by hand, is the limit anywhere terms
  or behaviour say so. Commons is queried in series and politely.
- **Invent a caption, a credit or a source.** A reference with no author
  does not go on a board.
- **Publish.** Nothing on a board reaches the website by being on a board.

---


## 7b · The handoff to the Opportunity Research Agent

The other internal agent delivers a run as `run-manifest.json` plus
`shared-delivery-items.jsonl`, one item a line. Its own format document
recorded this agent's schema as "unknown / pending" and left three open
points, because this agent had not been specified when that package was
written.

`npm run shared-handoff` answers them. It reads `register.json` and emits
the same two files for the visual side — **in the delivery format, by
mapping, without renaming a single field on either agent.** Neither
format moves; this is a third pair of files derived from the first.

The three answers, which also live in the manifest:

1. **Ids and schema.** `<case>-NN` for a found reference, `<case>-eN` for
   an external one. Stable, never reused. The register row is the record.
2. **Per-image provenance.** Required, not optional: credit, source url
   and a rights line on every reference, or the board refuses it.
   `asset_refs[0]` carries all three.
3. **A display-approval field.** `labels` is enough — a picture is cleared
   or it is not, and `rights` says which in words.

**The join is the case id, and nothing tighter.** Neither agent records a
link between one picture and one opportunity, so the handoff asserts none.
A tighter join would be a relation invented at the seam between two
honest records, which is exactly where one would be hardest to spot.

## 8 · The files

```
visual-research/
  AGENT.md                      this document
  ART-DIRECTION.md              the directions, hero shortlists and briefs
  sources/atlas-images.json     generated — the local pool
  library/<case>.json           the research: curated references, by hand
  boards/<case>.html            generated — the contact sheet
  boards/index.html             generated — all boards, with counts
  register.json                 generated — every reference, flat
  register.csv                  generated — the same, for a spreadsheet
  SELECTIONS.md                 recommended picks for the website's slots
scripts/
  visual-index.ts               builds the pool from the Atlas
  visual-boards.ts              validates the library, renders the boards
```

A library file is the only thing written by hand. Everything else is
derived from it, which is the same rule the rest of this project keeps:
anything that counts or characterises the data should be computed, not
written down.
