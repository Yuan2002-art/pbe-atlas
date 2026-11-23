# The public-runtime export

Four JSON files, generated, committed, and read only when the approved
package they came from is not installed.

```bash
npm run export-public-runtime     # rewrite them from the installed packages
npm run validate                  # among other things, re-scans them
```

## Why they exist

The Atlas reads four read-only imports from separate workstreams — the Core
snapshot, the Reading handoff, the Framework handoff and the Final
Demonstration handoff. None of them is committed; `.gitignore` says so for
each, and that was decided deliberately.

Vercel builds from the repository. So a deployed build had none of them, and
`/strategy`, `/strategy/demonstration` and `/research` all rendered their
absent states — correct fail-soft behaviour, and an empty site.

These files close that gap without committing the packages.

## What they are

Each one is **what the adapter returned**, serialised. Not a second model of
the package, not a re-derivation: the same object `getFramework()`,
`getDemonstration()`, `getSnapshot()` and `getHandoff()` hand to the pages.

That matters for two reasons. The deployed build cannot drift from the local
one, because they are the same object. And nothing here can be more exposed
than what the pages already render, because each adapter's return value is
already the public-safe view model — the framework reader gates on
`layer: primary`, the demonstration reader publishes a PAC-family boolean
rather than the provenance record behind it, and the Core reader parses
through a Zod schema that strips every field this layer does not model.

| File | Layer | Source package |
|---|---|---|
| `strategy.json` | Framework · decision rules, measurement, Brief system | `framework-handoff/` |
| `demonstration.json` | Final Demonstration v0.1 | `demonstration-handoff/` |
| `research-core.json` | Research Core snapshot, the subset this layer renders | `research-snapshot/` |
| `research-reading.json` | Reading / Synthesis handoff | `research-handoff/` |

## What the export script removes

Beyond what the adapters already gate, `scripts/export-public-runtime.ts`
does four things, and refuses to write anything at all if its own scan finds
a forbidden identifier afterwards. The list it scans against is in
`scripts/public-runtime-rules.ts`, shared with the check.

1. **Fields carried but never rendered.** An objective family's `evidenceIds`
   (the thin-evidence caution renders; the ids behind it do not), and the
   evidence and source fields no component or transformer reads.
2. **The withheld records, reduced to tombstones.** The four ids in
   `NOT_PUBLIC_FACING` keep their id and research status — all that
   `publicOnly()` and `furthestStatus()` ever read — and lose every field
   carrying content. The pages still say four records are withheld, which is
   the point: the count stays truthful and the content never ships.
3. **Uncited sources, reduced to a citation.** A source only renders when a
   visible market record cites it. 288 of 325 are never reached, and one of
   those transcribed the Confidential marking of a restricted-distribution
   report into its `rights_notes`. They keep their bibliographic identity, so
   the published source count stays honest, and lose their free text.
4. **Owner turn ids inside `notes_limitations`.** Replaced with `t00u`, in
   place. The view layer already strips these before display — and it reports
   how many records it stripped, so a note arriving already clean would
   quietly drop a published number. The shape survives for the filter to
   find; the session it named does not.

## What stays, and why

Research pages print SRC ids and evidence ids beside their sources. That was
an owner decision when the research layer was built, it is what a provenance
layer is for, and it is unchanged here — so those ids are allowed in the two
research files and forbidden in the two Strategy ones, where no view model
has any business carrying one.

`notes_limitations` keeps its internal workflow brackets
(`[PROPOSED/NEW …]`, `Role for MSC-01: …`). They are removed at render by
`stripSynthesis()` in `view/transform.ts`, which also counts what it removed
for the page to report. Removing them here would falsify that count. Only
the identifiers inside them are redacted.

## If you change the packages

Re-run the export and commit the result. `npm run validate` compares the
export's timestamp against the installed packages and fails if a package is
newer, so a stale export cannot reach a deploy unnoticed.

If the export is ever regenerated on a machine without a package installed,
the script refuses rather than writing an absent state over a good file.
