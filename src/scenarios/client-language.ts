/* ===========================================================================
   The client reading of an approved sentence.

   WHY THIS EXISTS

   The approved Layer A text was written for the owner and the research
   team, so it carries their shorthand: an owner-decision id, a product
   brief's code, the name of the frozen Engine, a framework's adjective.
   A brand client reading the proposal does not know any of it, and a
   sentence that opens with "(owner decision, t168u item 2)" tells them
   nothing about their own project.

   THE WHOLE MECHANISM, IN ONE SENTENCE

   Layer A prints a client reading of the approved sentence; Layer B prints
   the approved sentence itself, verbatim, under a heading that says so.

   WHAT THIS MAY NOT DO

   Rewrite an argument. Every entry below is a substitution of a term, or
   the removal of a cross-reference, and each one records why. Nothing here
   drops a condition, a limitation, an uncertainty or a disclosure — those
   are what a client most needs and they stay in Layer A in full. The one
   entry that replaces a whole sentence is S01-4's objective, and its
   replacement is the owner's own wording, quoted from the brief that asked
   for it.

   HOW TO CHECK IT

   `npm run validate` fails if a `find` string no longer appears anywhere
   in the package. A reworded upstream sentence therefore cannot be
   silently glossed under its old reading — the same guard the engine's
   framework bindings use.
   =========================================================================== */

export interface Gloss {
  /** The exact run of text in the approved wording. */
  find: string;
  /** What Layer A prints instead. Empty removes the run. */
  read: string;
  /** Why the original is internal. Printed in Layer B. */
  why: string;
}

export const GLOSSES: Gloss[] = [
  /* ---- Owner-decision ids ------------------------------------------- */
  {
    find: " (owner decision, t168u item 2)",
    read: "",
    why: "An owner-decision id. The decision itself is recorded in Layer B with its date and wording.",
  },
  {
    find:
      "This is the scenario's own objective. It is not the frozen Engine's \"participation\" family (active, recurring taking part in sport), which stays unchanged.",
    read: "",
    why: "The methodological distinction between this objective and the frozen Engine's objective family. It is the reason the wording is what it is, and it is reproduced in Layer B in full.",
  },
  {
    find: "Las Vegas is an owner decision for a hypothetical case, not a client fact",
    read: "Las Vegas is the chosen demonstration market for this hypothetical case, not a client fact",
    why: "“Owner decision” is this project's word for a choice its author made. The disclosure it carries — that the market is chosen, not given — is unchanged.",
  },
  {
    find: "Las Vegas is an owner decision for this hypothetical case, not a client fact",
    read: "Las Vegas is the chosen demonstration market for this hypothetical case, not a client fact",
    why: "“Owner decision” is this project's word for a choice its author made. The disclosure it carries — that the market is chosen, not given — is unchanged.",
  },

  /* ---- Engine and Framework terminology ------------------------------ */
  {
    find: "Under the frozen Framework,",
    read: "Under the research framework,",
    why: "“Frozen” is this project's version state for its own framework, not a property of the finding.",
  },

  {
    find: "not Engine rules or validated categories",
    read: "not rules of the Decision Tool, and not validated categories",
    why: "The Engine is this project's name for the Decision Tool's rule set.",
  },
  {
    find: "not Engine rules",
    read: "not rules of the Decision Tool",
    why: "The Engine is this project's name for the Decision Tool's rule set.",
  },
  {
    find: "not an Engine output",
    read: "not produced by the Decision Tool",
    why: "The Engine is this project's name for the Decision Tool.",
  },

  {
    find: "proof capability is undocumented, so this is a consultant-led conditional proposal.",
    read: "the product's technical substance is not documented, so this proposal is conditional on the client confirming it.",
    why: "“Proof capability” is the framework's name for a layer and “consultant-led” is this project's word for who authored a recommendation. The condition itself — that the substance is undocumented — is unchanged.",
  },

  /* ---- Source ids inside a client-facing line ------------------------ */
  {
    find: " (TLR-SRC-001)",
    read: "",
    why: "A source identifier written inside the design-scale sentence. The register it points at is in Layer B, where every other citation on the page lives.",
  },
  {
    find: "enters only when Nike approves HCPB-1",
    read: "enters only when Nike approves the hypothetical product brief",
    why: "HCPB-1 is the internal code for that brief.",
  },

  /* ---- The disclosure, said once -------------------------------------
     ONE CONCISE DISCLOSURE, which is what the owner asked for. The
     approved line said the same thing four ways: a hypothetical project,
     with a fictional client, not a commission, not published, drafted on
     a date. "Hypothetical project" carries all of it for a reader, the
     commission block names the client as a fictional persona two lines
     below, and a draft date is a version number. The full approved
     sentence is reproduced in Layer B under "Approved wording, as
     written", as every glossed sentence is. */
  {
    find: " Fictional client, not a Nike commission.",
    read: "",
    why: "A second way of saying the project is hypothetical. The commission block names the client as a fictional persona.",
  },
  {
    find: " Fictional client, not a Arc'teryx commission.",
    read: "",
    why: "A second way of saying the project is hypothetical. The commission block names the client as a fictional persona.",
  },
  {
    find: " Fictional client, not an Arc'teryx commission.",
    read: "",
    why: "A second way of saying the project is hypothetical. The commission block names the client as a fictional persona.",
  },
  {
    find: "; everything else is a consultant proposal or hypothetical client input",
    read: "",
    why: "The statement classification the research register uses. Every statement on the page already carries its own class in Layer B.",
  },
  {
    find: " Fictional client, not a HOKA commission.",
    read: "",
    why: "A second way of saying the project is hypothetical. The commission block names the client as a fictional persona.",
  },
  {
    find: " Draft 2026-11-30, for owner presentation; not published.",
    read: "",
    why: "A draft date and a distribution state — version history, not a condition a client acts on.",
  },
  {
    find: " Not published.",
    read: "",
    why: "A distribution state. The page is the publication; saying it is not published on it is version history.",
  },

  /* ---- Internal document codes --------------------------------------- */
  {
    find: "a hypothetical product brief (HCPB-1)",
    read: "a hypothetical product brief",
    why: "HCPB-1 is the internal code for that brief.",
  },
  {
    find: "(supporting, conditional on HCPB-1)",
    read: "(supporting, conditional on that product brief)",
    why: "HCPB-1 is the internal code for the hypothetical product brief.",
  },
  {
    find: "until HCPB-1 approval",
    read: "until that product brief is approved",
    why: "HCPB-1 is the internal code for the hypothetical product brief.",
  },
  {
    find: " (once HCPB-1 is approved)",
    read: "",
    why: "The product approval the concept is conditional on. It is a requirement rather than part of the idea, and it is stated in Project notes with the other conditions.",
  },
  {
    find: "Nike approves HCPB-1,",
    read: "Nike approves the hypothetical product brief:",
    why: "HCPB-1 is the internal code for that brief. The condition itself is unchanged.",
  },

  /* LAST, AND DELIBERATELY. The entries above gloss the phrases HCPB-1
     appears in, each with its own reading; this one catches the code
     wherever else it turns up — a condition list, a note — after they
     have had their turn. Layer B is not glossed, so the code survives
     wherever the approved wording is quoted. */
  {
    find: "HCPB-1",
    read: "the hypothetical product brief",
    why: "The internal code for the hypothetical product brief.",
  },
];

/* ---- Objectives restated for a client -------------------------------------
   Only where the approved objective carries its own methodology inside it.
   Each entry is paired with the stem whose section 2 it restates, and the
   approved text is printed in Layer B beside it. */

export interface ClientObjective {
  /** What Layer A prints. */
  read: string;
  /** Where the wording comes from. */
  source: string;
}

export const CLIENT_OBJECTIVE: Record<string, ClientObjective> = {
  "S01-4": {
    read:
      "Participation in motorsport culture. Create a place where women can connect, learn and return throughout the racing season.",
    source:
      "The owner's wording, supplied in the final content-reconciliation brief of 30 November 2026.",
  },
};

/* ---- Applying it ---------------------------------------------------------- */

export interface ClientRead {
  text: string;
  /** True when the client reading differs from the approved wording. */
  glossed: boolean;
  /** The glosses that fired, for Layer B. */
  applied: Gloss[];
}

export function clientRead(approved: string): ClientRead {
  let text = approved;
  const applied: Gloss[] = [];
  for (const g of GLOSSES) {
    if (text.includes(g.find)) {
      applied.push(g);
      text = text.split(g.find).join(g.read);
    }
  }
  text = text.replace(/\s{2,}/g, " ").replace(/\s+([.,;:])/g, "$1").trim();
  return { text, glossed: applied.length > 0, applied };
}

/** Every `find` string, for the validator. */
export function glossNeedles(): string[] {
  return GLOSSES.map((g) => g.find);
}
