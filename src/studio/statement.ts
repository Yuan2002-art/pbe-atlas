import type { Configuration, FormatChoice } from "@/strategy/engine/types";

/* ===========================================================================
   The strategic statement — a presentation layer over the engine's format.

   THE PROBLEM

   "standard retail / event (clinic)" is a format classification. It is the
   correct answer and it is not a sentence anybody can take to a client.
   A consultancy's answer should read as a direction.

   WHAT THIS IS ALLOWED TO DO

   Rearrange facts the engine already produced — the format, the permanence,
   which layers were selected and at what proof level — into one sentence.
   Nothing else. It adds no finding, no product fact, no claim about the
   brand or the market, and it never upgrades a tentative result into a
   confident one.

   WHAT IT MAY NOT DO, AND HOW THAT IS ENFORCED

   Invent. Every clause below is keyed to a value the engine returned, and
   where no clause matches, the function returns null and the board prints
   the format classification unchanged. A statement that cannot be assembled
   from the engine's own output is not written — it is omitted, and the
   technical configuration is always kept verbatim in the detail.
   =========================================================================== */

/** The verb, from the layer that leads. */
const LEAD: Record<string, string> = {
  PROOF: "demonstrate",
  PARTICIPATION: "bring people into",
  CULTURE: "build cultural standing around",
};

/** What the proof level implies for how the product is shown. Keys are the
 *  engine's own `ProofLevel` strings. */
const PROOF_PHRASE: Record<string, string> = {
  none: "",
  informational: "a product-explanation experience",
  "basic trial / fitting": "a hands-on trial experience",
  operable: "an experience where the product can be used",
  "specialized / destination": "a destination where the product is put to work",
};

/** Where the format puts it. Keyed on the engine's own format strings, and
 *  matched loosely because the package writes them as prose. */
const SITING: { test: RegExp; phrase: string }[] = [
  { test: /flagship|destination/i, phrase: "as a destination of its own" },
  { test: /standard retail|existing retail|permanent/i, phrase: "within the brand's existing retail environment" },
  { test: /pop-?up|temporary|travelling/i, phrase: "as a temporary activation" },
  { test: /event|clinic|hybrid/i, phrase: "built around an event" },
  { test: /training base|basecamp|camp/i, phrase: "as a semi-permanent base close to the activity" },
  { test: /programme|recurring|community hub/i, phrase: "as a recurring programme" },
];

/** Permanence, where the engine stated one worth saying. */
function duration(permanence: string): string | null {
  if (/temporary|activation/i.test(permanence)) return "temporary";
  if (/permanent|infrastructure/i.test(permanence)) return "permanent";
  return null;
}

export interface Statement {
  /** The client-facing sentence. */
  text: string;
  /** The classification it was built from, always shown alongside. */
  classification: string;
}

export function strategicStatement(
  cfg: Configuration,
  fmt: FormatChoice,
  proofLevel: string | null,
): Statement | null {
  const classification = fmt.candidates.join(" / ");
  if (!classification) return null;

  const primary = cfg.layers.find((l) => l.role === "Primary");
  if (!primary) return null;

  const verb = LEAD[primary.layer];
  if (!verb) return null;

  /* The object of the sentence. For a Proof-led configuration the proof
     level says what kind of experience it is; for the other two layers the
     layer itself does. */
  let object: string | null = null;
  if (primary.layer === "PROOF") {
    object = proofLevel ? PROOF_PHRASE[proofLevel] ?? null : null;
  } else if (primary.layer === "PARTICIPATION") {
    object = "an experience people take part in";
  } else if (primary.layer === "CULTURE") {
    object = "an experience with cultural standing of its own";
  }
  if (!object) return null;

  const siting = SITING.find((s) => s.test.test(classification))?.phrase ?? null;
  if (!siting) return null;

  const when = duration(fmt.permanence.value);
  const supporting = cfg.layers
    .filter((l) => l.role === "Supporting")
    .map((l) => l.layer.toLowerCase());

  const parts = [
    "Explore",
    when ? `a ${when}` : "a",
    object.replace(/^an? /, ""),
    siting,
  ];

  let text = parts.join(" ").replace(/\s+/g, " ").trim() + ".";

  if (supporting.length > 0) {
    /* One supporting layer takes a singular verb. The sentence is assembled
       from engine values, which does not excuse it from being a sentence. */
    const verb = supporting.length === 1 ? "supports" : "support";
    text += ` ${supporting.join(" and ")} ${verb} it rather than leading.`;
    text = text.charAt(0).toUpperCase() + text.slice(1);
    /* Re-capitalise only the inserted clause's first letter, which the
       layer names start lowercase for. */
    text = text.replace(/\. ([a-z])/g, (_m, c: string) => `. ${c.toUpperCase()}`);
  }

  return { text, classification };
}
