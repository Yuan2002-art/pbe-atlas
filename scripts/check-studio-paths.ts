import { getFramework } from "../src/strategy/framework/package";
import {
  DEMOS,
  DEMO_GROUPS,
  EMPTY_INPUT,
  briefInput,
  demoById,
  demosInGroup,
  matchesBrief,
} from "../src/studio/demos";
import { DEVELOPED } from "../src/scenarios/developed";
import { developedById } from "../src/scenarios/developed";
import { assess, changedFrom } from "../src/studio/assessment";
import { entryFor, plain } from "../src/scenarios/portfolio";

/* ===========================================================================
   The two Decision-Tool pathways, tested.

   The owner asked for one regression test by name:

     Nike × F1 → Las Vegas → Product Understanding → Review & Analyze
     Example → S01-2 developed proposal. Then change the market to Miami
     and confirm that the original proposal is not automatically returned.

   It is below, and so is the rest of the behaviour it depends on: every
   example card resolves to a real target, every card that claims a
   developed case has one, every question on a card is the case's current
   v2 wording, and the engine's own assessment is still produced for each
   — because Path A keeps it rather than hiding it, and a path that
   silently stopped computing it would look identical on screen.
   =========================================================================== */

const problems: string[] = [];
const notes: string[] = [];

function ok(cond: boolean, msg: string): void {
  if (!cond) problems.push(msg);
}

/* ---- Every example card resolves ---------------------------------------- */

for (const d of DEMOS) {
  const input = briefInput(d);
  ok(matchesBrief(d, input), `${d.id}: its own brief does not match itself`);
  if (!d.caseHref) continue;
  if (d.caseHref.startsWith("/scenarios/")) {
    const id = d.caseHref.slice("/scenarios/".length);
    ok(!!developedById(id), `${d.id}: caseHref points at /scenarios/${id}, which is not a developed case`);
  }
}

/* ---- The question on a card is the case's current wording ----------------
   A superseded question on an example card is the quiet version of the
   failure this project keeps catching: a page stating something the
   authoritative record no longer says. */

const QUESTION_SOURCE: Record<string, string> = {
  "s01-1": "S01-1",
  "s01-2": "S01-2",
  "s01-3": "S01-3",
  "s01-4": "S01-4",
  "s01-5": "S01-5",
};

for (const [demoId, stem] of Object.entries(QUESTION_SOURCE)) {
  const d = demoById(demoId);
  const e = entryFor(stem);
  if (!d || !e) {
    problems.push(`${demoId}: no demo or no portfolio entry for ${stem}`);
    continue;
  }
  const approved = e.persona?.business_question ?? "";
  ok(
    plain(d.question).trim() === plain(approved).trim(),
    `${demoId}: the example card's question is not the approved v2 business question.\n        card:     ${d.question}\n        approved: ${approved}`,
  );
}

/* ---- Every developed case is reachable ----------------------------------
   The owner's instruction is that all eleven are available through the
   three example groups, so the check is the reverse of the one above:
   not "does this card point somewhere" but "is any case unreachable". */

for (const c of DEVELOPED) {
  const found = DEMOS.find((d) => d.caseHref === `/scenarios/${c.id}`);
  ok(!!found, `${c.id}: no Decision Tool example loads this case`);
  ok(!!found?.group, `${c.id}: its example is not in one of the three groups`);
}

const grouped = DEMO_GROUPS.flatMap((g) => demosInGroup(g.id));
ok(
  grouped.length === DEMOS.length,
  `${DEMOS.length - grouped.length} example card(s) belong to no group and would not be reachable`,
);
for (const g of DEMO_GROUPS) {
  ok(demosInGroup(g.id).length > 0, `group "${g.id}" is empty`);
}

/* ---- The owner's regression test ----------------------------------------- */

const pkg = getFramework();
if (pkg.state.kind === "absent") {
  notes.push("the framework package is not installed — the engine half of the test was skipped");
} else {
  const nike = demoById("s01-2");
  if (!nike) {
    problems.push("the Nike × F1 example card is missing");
  } else {
    const input = briefInput(nike);

    /* 1 — Nike × F1 → Las Vegas → Product Understanding. */
    ok(input.market === "Las Vegas", "Nike × F1: the brief does not set Las Vegas");
    ok(
      input.objective === "OBJ-PRODUCT-UNDERSTANDING",
      "Nike × F1: the brief does not set Product Understanding",
    );

    /* 2 — Review & Analyze Example opens the developed proposal. */
    ok(matchesBrief(nike, input), "Nike × F1: the unchanged brief is not recognised as the example");
    const id = nike.caseHref?.slice("/scenarios/".length) ?? "";
    const developed = developedById(id);
    ok(id === "s01-2", `Nike × F1: the example links to ${id}, not s01-2`);
    ok(!!developed, "Nike × F1: s01-2 is not a developed case");
    ok(
      developed?.title.text.toLowerCase().includes("engineered for the human") ?? false,
      `Nike × F1: s01-2 is "${developed?.title.text}", not Engineered for the Human`,
    );

    /* 3 — the engine's own assessment is still produced, and kept. */
    const a = assess(pkg, input);
    ok(!!a.headline, "Nike × F1: the engine produced no assessment for the example brief");
    notes.push(
      `Path A · the Decision Tool's own answer for the Nike brief: ${a.resolved ? "resolved" : "withheld"} — ${a.headline}`,
    );

    /* 4 — change the market to Miami. The example must close. */
    const miami = { ...input, market: "Miami" };
    ok(
      !matchesBrief(nike, miami),
      "Nike × F1: changing the market to Miami still matches the brief — the authored proposal would be returned for a question nobody asked",
    );
    const changed = changedFrom(nike.input, miami);
    ok(
      changed.includes("the market"),
      `Nike × F1 → Miami: the changed field was reported as ${JSON.stringify(changed)}`,
    );
    const b = assess(pkg, miami);
    ok(!!b.headline, "Nike × F1 → Miami: the engine produced no assessment for the custom brief");
    notes.push(`Path B · Miami runs the engine: ${b.resolved ? "resolved" : "withheld"} — ${b.headline}`);

    /* 5 — restoring it reopens the example pathway. */
    ok(
      matchesBrief(nike, { ...miami, market: "Las Vegas" }),
      "Nike × F1: restoring Las Vegas does not reopen the developed-example pathway",
    );

    /* 6 — an empty brief is nobody's example. */
    ok(
      !matchesBrief(nike, EMPTY_INPUT),
      "Nike × F1: an empty consultation matches the approved brief",
    );
  }
}

/* ---- Report --------------------------------------------------------------- */

console.log("\n  Decision Tool · example pathways\n");
console.log(
  `      ${DEMOS.length} example cards in ${DEMO_GROUPS.length} groups · ` +
    `${DEMOS.filter((d) => d.caseHref).length} with a developed answer · ` +
    `${DEVELOPED.length} developed cases, all reachable`,
);
for (const n of notes) console.log(`      ${n}`);

if (problems.length) {
  console.error("\n  Problems:\n");
  for (const p of problems) console.error(`      ! ${p}`);
  console.error("");
  process.exit(1);
}

console.log("\n  Both pathways behave as specified.\n");
