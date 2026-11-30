# Automatic image retrieval — feasibility, and the dependencies it needs

For the 2 December discussion. Nothing in this note is implemented beyond
what §2 says is implemented.

---

## 1 · The proposed flow, stage by stage

> Strategic Recommendation → Visual Search Keywords → Image Retrieval →
> Relevance and Rights Filtering → Visual References

| Stage | State | Why |
|---|---|---|
| Strategic Recommendation | **Built** | Already on the page. |
| Visual Search Keywords | **Built** | A pure function over approved fields. No network, no credentials. |
| Image Retrieval | **Not built** | Needs provider credentials and a server route. See §3. |
| Relevance filtering | **Not built** | Needs retrieval first, and a judgement nobody has specified. See §5. |
| Rights filtering | **Not built** | Partly impossible to automate. See §4. |
| Visual References | **Built, curated by hand** | Four references each on Field Notes and the Cutaway Lab. |

**Nothing is simulated.** The brief forbids simulating a search with
invented results, and no part of this returns a result it did not get.

---

## 2 · What exists now

A **Find visual references** control on both exploration pages. It:

1. derives keywords from fields already printed on that page, by a pure
   function (`visualKeywords` in `src/design/visual-search.ts`);
2. shows them as chips you switch on and off;
3. shows the query those chips make;
4. opens **the provider's own search page** in a new tab when you click.

No request leaves this site on its own, there is no credential to leak,
and the only thing that reaches a provider is the keywords you can see —
all of which are already public on the page. There is no free-text box,
deliberately: a text box here is a box a consultant could paste a client
brief into, and §4 of the brief forbids sending one to an image provider.

Anything found still has to be looked at, credited and added by hand.

---

## 3 · Dependencies, if retrieval is to be built

### Unsplash — confirmed against the current API documentation and guidelines

| Requirement | Consequence for TLR |
|---|---|
| Developer account and a registered application | An owner decision and an account in someone's name. |
| Demo mode is **50 requests per hour**; production rate needs approval | Fine for a demonstration; an approval application is needed before anything heavier. |
| **Access Key and Secret Key must remain confidential** — a proxy is required if the API is called client-side | A server route. This site is currently static where it can be; this adds a server function and a secret store. |
| **All uses must hotlink the image URLs the API returns** — not only search results | **This conflicts with a standing project rule.** The picture rule says files are stored locally, always, because signed CDN urls expire and a hotlink is a broken image in a month. Unsplash requires the opposite. The two cannot both be satisfied, and the resolution is an owner decision. |
| A download-like action must call the `download_location` endpoint | Another server call, at the moment a reference is adopted. |
| Must attribute Unsplash and the photographer, with a link back to the photographer's profile, carrying `utm_source` / `utm_medium=referral` | The reference card needs two extra fields and a fixed link format. |
| "The API is to be used for non-automated, high-quality, and authentic experiences" | An automatic retrieval agent is against the spirit of this clause, and arguably the letter. A user-triggered search is not. |

### Wikimedia Commons — confirmed against the MediaWiki API etiquette page

| Requirement | Consequence for TLR |
|---|---|
| No key required | The cheaper of the two to start. |
| **An informative User-Agent with contact information**, or an IP block without notice | Needs a decision on what contact to publish. It must not be the owner's personal address by default — that is a privacy decision for her, not a default for me. |
| Requests in series, not in parallel | Rules out a fan-out retrieval agent. |
| No hard read limit, but "be considerate" | Fine at this volume. |
| Licence varies per file | See §4. |

---

## 4 · Why rights filtering cannot be fully automatic

Commons files carry a machine-readable licence, so "is this CC" can be
filtered. What cannot be automated is everything that follows from it:

- **ShareAlike.** A CC BY-SA image used inside a composited board may
  oblige the board to carry the same licence. That is a judgement about
  the output, not a property of the input.
- **Attribution text.** Commons records an author field that is often a
  username, sometimes a real name, sometimes neither. Which string to
  print is a human decision.
- **Depicted people and trademarks.** A licence covers the photograph, not
  the people or the brands in it. A freely licensed photograph of a rival
  brand's store is still the wrong picture to put under a recommendation.
- **The claim the picture makes.** This is the real filter, and it is the
  one this site already enforces by hand: documentary, inspiration or
  conceptual. No API returns that field.

So the honest version of "rights filtering" is: the machine can narrow the
pool and pre-fill the credit; a person still decides.

---

## 5 · What I would build, and in what order

1. **Keep the curated grid as the product.** It is the thing that is
   presentable on 2 December and it needs nothing from anybody.
2. **Add Atlas-first search.** 266 images already in this repository, every
   one with a caption, a credit and a source, and no rights question at
   all. Searching those is a local, free, zero-dependency feature and it
   should come before any provider integration.
3. **Then Commons**, if more is needed: no key, one decision (the
   User-Agent contact), and licences that can actually be published.
4. **Unsplash last, or not at all.** The hotlinking requirement is in
   direct conflict with this project's local-storage rule, and that is a
   policy conflict rather than an engineering one.

---

## 6 · What I need from the owner before implementing any of it

- A decision on **hotlinking versus local storage**, if Unsplash is wanted.
- A **contact string** to publish in the Wikimedia User-Agent.
- Whether a **server route and a secret store** are acceptable on a
  deployment that is currently static wherever it can be.
- Confirmation that an **image search may be user-triggered only** — which
  is what both providers' terms point toward, and what the current
  prototype already does.

Until those are settled, nothing is retrieved automatically, and the
references on the site are the ones a person chose and credited.
