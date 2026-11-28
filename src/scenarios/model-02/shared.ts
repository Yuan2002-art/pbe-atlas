import type { Item } from "@/scenarios/case-types";

/* ===========================================================================
   Model 02 — what is held constant across the three cases.

   The whole point of the model is that one question, one objective and one
   edition are held still while access and venue vary. So the shared inputs
   live here once and the three cases reference them. Printing the same
   three paragraphs at the head of three case pages would be the clearest
   possible way to lose the comparison the model exists to make.

   NOT A CONTROLLED EXPERIMENT

   Three brands responding to one question is a comparative consultancy
   demonstration. Brand identity is not isolated as the sole independent
   variable — access position, venue and each brand's published design
   story all differ too, and the comparison says so rather than implying a
   cleanliness it does not have.
   =========================================================================== */

export const M02 = {
  code: "Model 02",
  pattern: "One Event, Multiple Brands",
  series: "Selected Applications",
  subject: "Chamonix Race Week 2027",
  href: "/scenarios/model-02",
};

export const SHARED_QUESTION: Item = {
  id: "M02-001",
  cls: "hypothetical client input",
  kind: "hypothetical input",
  text:
    "How can our brand use the race-week opportunity in Chamonix to help visitors better understand the design and function of our trail-running products?",
};

export const SHARED_OBJECTIVE: Item = {
  id: "M02-002",
  cls: "hypothetical client input",
  kind: "hypothetical input",
  text: "Product Understanding → Understood (the clients’ stated objective).",
};

export const EDITION: Item = {
  id: "M02-003",
  cls: "research",
  kind: "sourced observation",
  text:
    "HOKA UTMB Mont-Blanc 2027: 22–28 August, adapted schedule; UTMB and CCC start Wednesday 25 August; OCC Saturday 28 August; full race-week programme due December 2026.",
  sources: ["TLR-SRC-027"],
};

export const EDITION_CHOICE: Item = {
  id: "M02-004",
  cls: "hypothetical client input",
  kind: "hypothetical input",
  text: "The 2027 edition is the chosen prospective edition for all three hypothetical cases.",
};

/* ---- The framework limitation, which is the same for all three ------------
   Recorded once because it is one limitation, not three. Each case carries
   its own reading of the brand's proof capability; the rule that stops Proof
   being primary is the frozen BRAND rule in every case. */

export const LIMITATION: Item = {
  id: "M02-023 / M02-065 / M02-106",
  cls: "consultant proposal",
  kind: "consultant interpretation",
  text:
    "Framework limitation: proof capability at an Alpine trail event is undocumented, so Proof cannot be the primary layer. The recommendation is a separate consultant-led proposal at informational/basic proof level.",
};

export const LIMITATION_DETAIL: Item = {
  id: "Model 02 · B3",
  cls: "consultant proposal",
  kind: "consultant interpretation",
  text:
    "The Framework cannot configure Product Understanding as specified, because the KPI card needs a primary Proof layer and the frozen BRAND rule bars selecting it while proof capability is undocumented. This is the same limitation recorded for S01-2. The Engine is not modified.",
};

export const CONDITIONAL_RECOMMENDATION: Item = {
  id: "Model 02 · B3",
  cls: "consultant proposal",
  kind: "consultant interpretation",
  text:
    "Consultant-led conditional recommendation, separate from the limitation: TR-3 allows informational or basic proof for Product Understanding. K5 (informational proof, class-based participation → standard retail, event clinic) is the nearest documented format. The proposal therefore uses handling-based explanation at informational/basic level, conditional on the client confirming the product and supplying samples. Under F2, basic trial or fitting is parity, so try-on stays optional and is not the differentiator.",
  note:
    "K5 is an unresolved format-rule candidate, not a definitive Framework fallback: one clause of that rule names a participation structure the approved vocabulary does not contain, so the system cannot test it. The engine reports it as an unresolved candidate.",
};

export const OPERATIONAL_CONSTRAINT: Item = {
  id: "Model 02 · B8",
  cls: "research",
  kind: "sourced observation",
  text:
    "The organiser says the 2027 schedule is adapted around the UCI Cycling World Championships in Haute-Savoie (from 24 August). The local effects on traffic and visitor flow are unknown.",
  sources: ["TLR-SRC-027"],
};

/* ---- The comparative conclusion, in the research team's words ------------- */

export const CONVERGENCE: Item = {
  id: "M02-130",
  cls: "consultant proposal",
  kind: "consultant interpretation",
  text:
    "All three cases converge on a handling-based explanation of one shoe with one exit comprehension question, because the objective, the KPI and the proof-capability limitation are shared.",
};

export const DIVERGENCE: Item = {
  id: "M02-131",
  cls: "consultant proposal",
  kind: "consultant interpretation",
  text:
    "They diverge on access and venue (partner site, own store, private venue) and on each brand’s stated design story.",
};

export const STRONGEST_CASE: Item = {
  id: "M02-132",
  cls: "consultant proposal",
  kind: "consultant proposal",
  text:
    "S02-2 Arc'teryx is recommended for owner-led spatial design: fewest unknown permissions, closest fit to the documented clinic format, and the most specific published design story. Alternative: S02-3 HOKA, pending its 2027 allocation and rights scope.",
};

/* THE OWNER'S PORTFOLIO PRIORITY IS A DIFFERENT DECISION, AND IT STAYS ONE.

   The research team's judgement above is about feasibility. The owner's
   priority for spatial design is about the portfolio: three applications
   that between them cover retail, event activation and a brand-hosted
   experience. Rewriting the research to agree with the portfolio choice
   would be the easy way to make one page read consistently and the fastest
   way to destroy what the research is for. */

export const PORTFOLIO_PRIORITY: Item = {
  id: "Owner decision · 28 November 2026",
  cls: "hypothetical client input",
  kind: "hypothetical input",
  text:
    "HOKA — Open the Race Shoe is selected for priority owner-led spatial design in the thesis portfolio, for diversity across the three applications: Nike × Formula 1 retail, HOKA × UTMB event activation, and an Arc'teryx brand-hosted climbing experience.",
  note:
    "A portfolio and creative-design priority, not a feasibility finding. The research team's feasibility preference remains Arc'teryx, and HOKA's operational uncertainties — the unpublished 2027 footprint allocation and the unpublished scope of its title rights — are unchanged by it.",
};
