/* ===========================================================================
   The public voice of the Final Demonstration.

   Same rule as the other two copy files: everything reader-facing that is
   NOT lifted from the approved package lives here, so the editorial voice
   can be read and changed in one place and no component invents a phrase.

   The bar is higher here than anywhere else in the Atlas, because a
   demonstration is persuasive by construction. Nothing below strengthens a
   claim the package makes, and several entries exist only to weaken one a
   reader might otherwise infer.
   =========================================================================== */

export const DEMO_TITLE = "One decision, traced end to end";

export const DEMO_LEDE =
  "The approved worked example of the method: a scenario, the decisions the framework made from it, and what would have changed each one. Three cases, built from three different inputs.";

/** Printed at the top of every demonstration page, unchanged. The package's
 *  own "what this is not" list is printed beside it; this is the sentence
 *  that has to survive a reader skimming. */
export const DEMO_CAVEAT =
  "This demonstrates that the method runs. It does not show that the recommended experiences work — no consumer data exist for any of them, and the measures that would produce them are planned, not executed.";

export const DEMO_TAKEAWAY = "Different inputs produce different recommendations.";

/** The standing wording for the repair moment. It appears in five places on
 *  the Hero and must read identically in all of them. */
export const REPAIR_HYPOTHESIS = "Hypothesis to test";

export const REPAIR_NOTE =
  "A visible field-repair and gear-inspection moment is included as a hypothesis to test. It is not stated to raise credibility, and nothing here treats it as proven, validated or credibility-enhancing.";

/** Shown with the scenario band on every case. */
export const SCENARIO_NOTE =
  "Every value here was supplied by the owner for the demonstration. None of it is a research finding, and none of it is checked against the Atlas.";

/** The four evidence labels, explained once where a reader first meets them. */
export const LABEL_KEY: { label: string; meaning: string }[] = [
  { label: "FACT", meaning: "a research record states it" },
  { label: "SIGNAL", meaning: "stated intent, a survey or a pattern — not an outcome" },
  { label: "STRATEGIC INFERENCE", meaning: "interpretation by this demonstration" },
  {
    label: "SCENARIO INPUT / ASSUMPTION",
    meaning: "supplied by the owner or assumed for the demonstration; never a research finding",
  },
];

/** The lane names in the journey diagram. The package gives the three
 *  columns as "What happens / Spatial need / Measurement touchpoint"; these
 *  are the same three, shortened for a column header. */
export const JOURNEY_LANES = {
  action: "What happens",
  space: "Spatial need",
  measure: "Measurement",
};

export const JOURNEY_NOTE =
  "Three lanes, not a funnel. The moments are equal steps in a sequence and nothing narrows — a tapering shape would claim that each stage loses people, which nobody has measured. The lanes run in parallel because what the participant does, what the space has to provide and what gets measured are decided together.";

export const ZONING_NOTE =
  "An adjacency diagram, not a plan. It says which capabilities must touch, be visible to each other, stay apart, share a space or open outdoors — and deliberately nothing about where they sit, how big they are or what they are made of. Spatial design has not started.";

export const COMPARE_NOTE =
  "Three brands, three activities, three markets, three objectives — and three different primary layers, formats and success stages. None of the three defaults to a flagship.";

export const SENSITIVITY_TITLE = "Change one input. Watch the answer change.";

export const SENSITIVITY_NOTE =
  "Brand, market and activity are held constant. Only the objective moves, from Technical Credibility to Community / Participation — and the primary layer, the format, the participation structure, the journey and the measurement target all move with it. The difference comes from the objective, not from the brand.";

/** The source legend, in the owner's own four classes, with the wording the
 *  package gives each one. */
export const SOURCE_KEY: { legend: string; meaning: string }[] = [
  {
    legend: "First-party / Interested",
    meaning: "Brand, company and agency self-description, and brand-owned platforms.",
  },
  {
    legend: "Industry-affiliated",
    meaning:
      "Industry associations, sport-sector organisations and participation-research bodies whose mission, membership or research role is tied to the activity or industry being studied.",
  },
  {
    legend: "Independent / Third-party",
    meaning:
      "Independent media, independent surveys, event organisers, and other non-brand, non-industry-affiliated sources.",
  },
  {
    legend: "Scenario Validation",
    meaning:
      "Five narrow public pages used for the Hero market only — demonstration-only geographic and scenario plausibility. Not Research Core, and never merged into it.",
  },
];

/** Shown against any claim whose sources carry the package's PAC-family
 *  flag — and never against ATRA, which is Industry-affiliated but a
 *  separate family. */
export const PAC_FAMILY_NOTE =
  "Related SFIA / OIA / PAC records may belong to the same source family and are not treated as independent corroboration.";

export const DEMO_ROUTES = [
  {
    href: "/strategy/demonstration",
    label: "Overview",
    short: "Overview",
  },
  {
    href: "/strategy/demonstration/hero",
    label: "Hero case",
    short: "Hero",
  },
  {
    href: "/strategy/demonstration/sensitivity",
    label: "Sensitivity",
    short: "Sensitivity",
  },
  {
    href: "/strategy/demonstration/compare",
    label: "Compare cases",
    short: "Compare",
  },
] as const;

/** The two things the Strategy landing now offers, named so a reader can
 *  tell them apart at a glance. The old "Future demonstration" label is
 *  retired: the demonstration is approved and built. */
export const STRATEGY_PATHS = {
  build: {
    title: "Build a strategy",
    line: "Supply a brand, activity, market and objective. The framework diagnoses, configures, chooses a format and sets the measurement — printing the rule behind every step.",
  },
  demonstration: {
    title: "See the demonstration",
    line: "One worked case traced end to end, a sensitivity test that changes a single input, and two condensed contrasts. Approved, and finished.",
  },
};
