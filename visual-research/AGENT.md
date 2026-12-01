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

## 2 · The three tiers, and why the tier *is* the rights statement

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

### `pointer` — a brand, agency or press page

**Not reproduced at all.** The card is a dashed box, the url is the
reference, and the rights line says plainly that no licence is granted.
This is how the agent stays ambitious about discovery without becoming
careless about rights: an agency portfolio can be the single best
reference on a board and still never be copied onto it.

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

### What the build refuses

- a reference in no tier, or in two
- a Commons reference with no licence or no author
- a pointer with no url or no publisher
- an `atlas` reference pointing at a picture that does not exist
- the same picture twice on one board
- a board with fewer than 15 references
- a board with no hero candidate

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

---

## 5 · Categories

The nine the brief named, used as the board's section headings:

`hero` · `product` · `hypothesis` · `layout` · `installation` ·
`materiality` · `journey` · `artdirection` · `render`

---

## 6 · What the agent will not do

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

## 7 · The files

```
visual-research/
  AGENT.md                      this document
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
