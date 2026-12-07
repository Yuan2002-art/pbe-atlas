# Supplied pictures

Drop your image files **in this folder**, then add one line each to
`src/scenarios/supplied.ts`. Nothing else needs editing — every picture
slot on the site already has its frame, its aspect ratio and its caption
line built; only the files are missing.

## The three commands

```
npm.cmd run slots      what every slot is, which are waiting, which are filled
npm.cmd run validate   checks the lines you added
npm.cmd run dev        look at it
```

`npm run slots` prints the id to use for each picture. **Use the id it
prints.** An id that matches no slot sits there doing nothing, so
`validate` treats it as an error rather than letting it pass quietly.

## One line, in `src/scenarios/supplied.ts`

```ts
"s01-2-hero": {
  src: "/images/supplied/s01-2-hero.jpg",
  alt: "A long low case, open, with garments laid out across its lid.",
  kind: "conceptual",
},
```

`src` starts with `/images/supplied/` — that is the path a browser asks
for, not a path on the disk.

`alt` says what the picture shows, for a reader who cannot see it.

`kind` is `conceptual` or `documentary`, and it is not optional: the
caption under the picture is **assembled** from it. That is deliberate.
An unlabelled conceptual image of a brand space is the most misleading
thing this site could publish, and building the label out of a required
field means nobody can leave it off by forgetting.

A `documentary` photograph also needs `credit`, and `sourceUrl` where
there is one. An uncredited photograph is the same problem as an
unsourced claim.

## Two things the checks will stop you doing

**A fictional persona does not get a real face.** The five Model 01
clients are invented. A photograph of a real person under an invented
name and job title is a claim about that person, so those five slots take
a conceptual portrait only.

**A proposal is not a photograph of a proposal.** None of these spaces
has been built. Where a picture could be read as documentation of a real
activation, it is `conceptual` and the caption says so.

## File names and sizes

Name the file after the slot — `s01-2-hero.jpg`, `m02-product-s02-1.png`
— so the folder reads in the same order as `npm run slots`.

There is no image pipeline here and none is wanted. Anything over about
2000px wide is resized once, by hand, with the `sharp` already in
`node_modules`, and the record says it was resized.
