/* ===========================================================================
   Every word on the Company Profile, in one file.

   Same rule the Strategy, Demonstration and Reading layers already keep:
   owner-approved wording lives apart from the components that arrange it, so
   a copy change is a copy change and never a layout change.

   WHAT MAY NOT HAPPEN IN THIS FILE

   Nothing here may be invented. The introduction, the perspective, the six
   expertise areas, the process and the research figures were all supplied
   and approved on 27 November 2026 and are reproduced as written. Where the
   owner has not supplied something — the tagline, the founder's biography
   and photograph, the final logo — the page says so rather than filling the
   gap. A consultancy landing page is exactly where invented credentials and
   invented client lists appear, and the Atlas's first standing rule applies
   here as much as it applies to a case record.
   =========================================================================== */

export const COMPANY = {
  name: "Technical Luxury Research",
  short: "TLR",
  /** Approved 2026-11-27: not decided. The page prints no stand-in. */
  tagline: null as string | null,
} as const;

/* ---- 01 Company Introduction --------------------------------------------- */

export const INTRODUCTION = {
  number: "01",
  title: "Introduction",
  lede:
    "Technical Luxury Research (TLR) is an independent research and strategy consultancy specializing in performance brands and physical experiences.",
  body:
    "We combine curated industry intelligence, structured decision-making and creative interpretation to develop evidence-led experience strategies.",
} as const;

/* ---- 02 Our Perspective --------------------------------------------------- */

export const PERSPECTIVE = {
  number: "02",
  title: "Our Perspective",
  lens: "Technical Luxury",
  statement:
    "Technical Luxury is our founding research lens: the proposition that technical excellence, cultural meaning and desirability can coexist within performance-driven markets.",
  /* The second sentence is the load-bearing one. It is what keeps the lens a
     lens rather than a finding, and it must never be edited down for rhythm. */
  caveat:
    "We use this perspective to examine brand value and physical experience opportunities, rather than treating Technical Luxury as an empirically established market category.",
  readingHref: "/research/proof-in-experience",
  readingLabel: "Where the lens was tested",
} as const;

/* ---- 03 What We Do -------------------------------------------------------- */

export const WHAT_WE_DO = {
  number: "03",
  title: "What We Do",
  statement:
    "We help brands determine what physical experiences to create, where to create them, why they are relevant and how their value can be evaluated.",
  expertise: [
    {
      name: "Brand Experience Strategy",
      note: "What a brand should build, and what the space has to prove.",
    },
    {
      name: "Retail Experience Strategy",
      note: "Permanent footprint: what the store does that a product page cannot.",
    },
    {
      name: "Sport and Cultural Activations",
      note: "Events, race weeks and cultural moments as sited opportunities.",
    },
    {
      name: "Market and Consumer Intelligence",
      note: "What the public record states, and where it stops.",
    },
    {
      name: "Creative and Spatial Propositions",
      note: "The experience proposition, and the handoff a designer can build from.",
    },
    {
      name: "Experience Measurement",
      note: "What would have to be true for the experience to have worked.",
    },
  ],
} as const;

/* ---- 04 Research Intelligence ---------------------------------------------
   THE FIGURES ARE A DATED AUDIT, NOT A LIVE COUNT, AND THE PAGE SAYS SO.

   The owner's standing rule is that a claim about the dataset should be
   computed rather than written down. This section is the one deliberate
   exception, and it is deliberate because the alternative is worse: the
   installed runtime snapshot is a subset of what the audit counted, so a
   computed figure here would silently report a smaller research operation
   than the one that exists. The owner approved the audit figures on
   2026-11-27 and directed that they be used with their provenance visible.

   So the number carries its date and its source on the page. What must never
   happen is the figures drifting loose from that label and being read as a
   live count — which is the whole reason `AUDIT.provenance` is not optional
   and is printed beside them.
   ------------------------------------------------------------------------- */

export const AUDIT = {
  number: "04",
  title: "Research Intelligence",
  provenance: "Research audit, 27 November 2026",
  statement:
    "Our intelligence is a structured research corpus, built record by record and cited to its sources.",
  figures: [
    {
      value: "390",
      unit: "source records",
      scope: "Documents read and registered in Research Core.",
    },
    {
      value: "645",
      unit: "structured evidence records",
      scope: "Individual claims, each attached to the sources that state them.",
    },
    {
      value: "301",
      unit: "quantitative metric records",
      scope: "Figures recorded with their period, unit, geography and method.",
    },
    {
      value: "55",
      unit: "coded experience units",
      scope: "Physical experiences coded against the research framework.",
    },
    {
      value: "169",
      unit: "distinct publisher keys",
      scope: "Separate publishing organisations behind those sources.",
    },
  ],
  /* The scope note. It exists to stop five numbers reading as a bigger claim
     than they are, and every sentence in it was requested. */
  scopeNote: [
    "These are counts of a curated research corpus, not of a crawl. Each record was entered deliberately and carries the source it came from.",
    "Research Core, the Atlas case register, staged evidence and separately sourced client intelligence are kept apart and counted apart. A figure above describes one of them, never a total of all of them.",
    "The corpus is assembled with machine assistance and reviewed selectively. It is not comprehensively human-verified, it is not updated in real time, and we make no claim to a research volume beyond what is listed here.",
  ],
  links: [
    { href: "/research", label: "The research layer" },
    { href: "/research/gaps", label: "Where the evidence runs out" },
  ],
} as const;

/* ---- 05 Our Tools --------------------------------------------------------- */

export const TOOLS = {
  number: "05",
  title: "Our Tools",
  statement:
    "Two instruments, built for our own practice and used on every commission.",
  items: [
    {
      name: "TLR Atlas",
      role: "Research intelligence",
      body:
        "Research intelligence covering brands, markets, cases, events and evidence. Every record states what its source says and what it does not.",
      href: "/atlas",
      cta: "Open the Atlas",
      secondary: [
        { href: "/cases", label: "Case register" },
        { href: "/events", label: "Events" },
        { href: "/brands", label: "Brands" },
      ],
    },
    {
      name: "TLR Studio",
      role: "Decision support",
      body:
        "A structured decision-support tool that helps consultants translate client questions into experience strategies. It applies an approved framework and shows the rule behind every answer.",
      href: "/studio",
      cta: "Open the Studio",
      secondary: [
        { href: "/strategy/demonstration", label: "Worked demonstration" },
        { href: "/strategy", label: "The method" },
      ],
    },
  ],
} as const;

/* ---- 06 How We Work ------------------------------------------------------- */

export const PROCESS = {
  number: "06",
  title: "How We Work",
  steps: [
    { n: "1", name: "Client Brief", note: "The decision the client is actually trying to make." },
    { n: "2", name: "Consultation", note: "Brand, activity, audience, market, objective, constraints." },
    { n: "3", name: "Research Intelligence", note: "What the record supports, and where it is silent." },
    { n: "4", name: "Decision Analysis", note: "The framework applied, with the rule shown for each step." },
    { n: "5", name: "Consultant Interpretation", note: "Judgement the framework cannot supply, marked as ours." },
    { n: "6", name: "Experience Proposition", note: "A proposition, a measurement plan and a design handoff." },
  ],
  /* Requested explicitly, and it is also the honest description of the
     system: the engine fails closed rather than guessing, so a consultant is
     structurally required, not rhetorically credited. */
  emphasis:
    "The technology supports the consultant's judgement rather than replacing it. Where the framework does not cover a situation, the system says so and stops — it does not produce an answer to fill the space.",
} as const;

/* ---- 07 Selected Applications --------------------------------------------- */

export const APPLICATIONS = {
  number: "07",
  title: "Selected Applications",
  statement:
    "Three models for how a commission is framed. Each is a hypothetical consulting engagement, built to demonstrate the method.",
  models: [
    {
      code: "Model 01",
      pattern: "One Partnership, Multiple Perspectives",
      subject: "Nike × Formula 1",
      note: "One partnership read from five different decision-makers' desks.",
      href: "/scenarios#model-01",
    },
    {
      code: "Model 02",
      pattern: "One Event, Multiple Brands",
      subject: "UTMB",
      note: "One race week, and the brands that build into it.",
      href: "/scenarios#model-02",
    },
    {
      code: "Model 03",
      pattern: "One Client, Multiple Opportunities",
      subject: "Arc'teryx",
      note: "One brand, one director, several possible commissions.",
      href: "/scenarios#model-03",
    },
  ],
  cta: { href: "/scenarios", label: "The scenario portfolio" },
} as const;

/* ---- 08 Founder ------------------------------------------------------------
   The section is built and empty on purpose. Biography and photograph are
   owner-supplied; nothing here invents a credential, a client or a history,
   and the page prints the gap rather than a placeholder person. */

export const FOUNDER = {
  number: "08",
  title: "Founder",
  /** Set when the owner supplies them. Null renders the awaiting state. */
  name: null as string | null,
  role: null as string | null,
  biography: null as string[] | null,
  portrait: null as { src: string; alt: string; credit: string } | null,
  awaiting: "Biography and portrait to be supplied.",
} as const;

/* ---- The temporary wordmark ------------------------------------------------
   Typographic, until the final logo is supplied. Flagged here rather than
   buried in the header so that replacing it is one obvious edit. */

export const WORDMARK = {
  letters: "TLR",
  expansion: "Technical Luxury Research",
  temporary: true,
} as const;
