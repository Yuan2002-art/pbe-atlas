/* ===========================================================================
   The public vocabulary.

   WHY THIS FILE EXISTS

   The system's internal names are precise and they are not what a visitor
   arrives knowing. "Decision Studio" describes a product; "Decision Tool"
   describes what it is for. The owner's Phase 2 instruction is to lead with
   the second and keep the first as a secondary product name.

   THE RULE

   Renaming is a surface change only. Routes do not move — /studio is still
   /studio and /scenarios is still /scenarios — because a link that worked
   yesterday has to work tomorrow, and because the internal names are the
   ones the engine, the packages and the handoffs use.

   AND THE EXCEPTION

   Methodology keeps the technical terms in full. The simplification is for
   people meeting the work; it is not a decision to stop saying what the
   work is. Layer A / Layer B, statement kinds, matched rules, the KPI
   architecture and the evidence statuses are unchanged wherever they are
   documented.
   =========================================================================== */

export const TERMS = {
  atlas: {
    public: "Research Atlas",
    href: "/atlas",
    note: "The evidence — every researched case, on one map",
  },
  tool: {
    public: "Decision Tool",
    /** Kept, and printed where the product is named rather than described. */
    product: "The Studio",
    href: "/studio",
    note: "Answer a few questions; the framework returns a strategy",
  },
  design: {
    public: "Strategy & Design",
    href: "/scenarios",
    note: "Worked client projects, from question to space",
  },
  brief: {
    public: "Design Brief",
    internal: "Experience Brief",
    note: "What the strategy asks a designer to build",
  },
  evaluation: {
    public: "Evaluation Plan",
    internal: "KPI architecture / measurement design",
    note: "How the result would be judged, if it were built",
  },
} as const;

/* ---- The three-step measurement ladder -----------------------------------
   The owner's instruction in Phase 2 §9: a public proposal must distinguish
   what the experience offers, what it lets a visitor do, and what it is
   intended to achieve. The third is not the first two happening — it is a
   claim about a visitor's understanding, and nothing on this site has
   measured one yet.

   The labels and their meanings live here so every page that draws the
   ladder draws the same one. */

export const LADDER = {
  offered: {
    label: "Experience offered",
    meaning: "What the brand puts in the room.",
  },
  enabled: {
    label: "Experience enabled",
    meaning: "What a visitor can actually do there.",
  },
  intended: {
    label: "Intended outcome",
    meaning:
      "What the experience is designed to achieve. An intention, not a measured result — none of these experiences has been built.",
  },
} as const;
