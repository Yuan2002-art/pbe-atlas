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
  /* THE APPROVED OPENING — owner-decision delta v0.4.1, item D-023.

     Three sentences, printed without enclosing quotation marks, and
     superseding the earlier opening line. They are split into fields only
     so the masthead and the section can place them; the wording is the
     owner's and is reproduced exactly. */
  lede:
    "Technical Luxury Research (TLR) is an independent research and strategy consultancy specializing in performance brands and physical experiences.",
  helps:
    "We help brands determine what experiences to create, where to create them, why they matter and how their value can be evaluated.",
  /* Stated plainly and near the top, because the alternative is a company
     page that lets a reader assume a trading business with clients. There
     are none, and the page must not imply any. */
  standing:
    "An independent consultancy concept developed through graduate research at Syracuse University.",
  body:
    "We combine curated industry intelligence, structured decision-making and creative interpretation to develop evidence-led experience strategies.",
} as const;

/* ---- The practice arc ------------------------------------------------------
   PHASE 2 §10 — the presentation-level narrative.

   Unnumbered on purpose. The eight approved sections keep their numbers and
   their wording; this is the line that runs through them, placed where a
   visitor meets it before the detail rather than assembling it afterwards.

   THE DECISION GAP IS THE THESIS, AND ITS WORDING WAS CORRECTED

   The first version asserted two things this practice cannot evidence:
   that most work is lost in the handoffs between stages, and that brands
   have no method for the decision in between. Both are claims about how
   every brand in the industry works, made from a register of published
   activations — which is exactly the kind of claim rule 1 exists to stop,
   applied to the practice's own positioning rather than to a case.

   The approved replacement says only what the research can support: what
   gets published is the result, the reasoning behind it is usually not
   visible, and TLR explores whether making it visible is useful. That is a
   weaker claim and a true one. The Decision Tool is built; the evaluation
   capability is not.

   AND MEASUREMENT IS A FUTURE CAPABILITY. Every KPI in this system is
   planned. Nothing has been built, nobody has been surveyed, and no
   commercial performance has been demonstrated. The arc says so at its own
   fourth stage rather than leaving a reader to infer it from a badge.
   ------------------------------------------------------------------------- */

export const ARC = {
  eyebrow: "The practice",
  title: "Research → Strategy → Experience → Space",
  lede:
    "TLR connects research and strategic decision-making with the design of physical brand experiences. Its proposed methodology makes the reasoning behind experience recommendations explicit and translates it into actionable design principles.",
  stages: [
    {
      n: "01",
      name: "Research",
      role: "What has been done, and what the source actually says",
      body:
        "A register of built brand experiences, each record stating its evidence level and what it does not establish.",
      href: "/atlas",
      cta: "Research Atlas",
      state: "built",
    },
    {
      n: "02",
      name: "Strategy",
      role: "What to build, where, and what it has to prove",
      body:
        "An approved decision framework, applied question by question, showing the rule behind every answer and stopping where the framework does not reach.",
      href: "/studio",
      cta: "Decision Tool",
      state: "built",
    },
    {
      n: "03",
      name: "Experience",
      role: "How the strategy becomes something a visitor can do",
      body:
        "Five design methods turn a recommendation into an interaction, a sequence and a programme — and a case states which ones it used.",
      href: "/scenarios/methods",
      cta: "Experience Translation",
      state: "built",
    },
    {
      n: "04",
      name: "Space",
      role: "What the designer builds from",
      body:
        "Adjacency, sequence and spatial principle — the handoff a designer can work from. Spatial design content is not yet approved for any project, and none is invented in the meantime.",
      href: "/scenarios",
      cta: "Strategy & Design",
      state: "in progress",
    },
  ],
  gap: {
    label: "The Decision Gap",
    statement:
      "Publicly documented brand experiences often show what was created, while the reasoning behind strategic choices is less visible. TLR explores how a structured, research-informed approach can make those decisions more transparent and useful to designers.",
  },
  evaluation: {
    label: "Measurement",
    statement:
      "An evaluation capability under development, not a validated commercial-performance system. Every KPI in this system is planned: no experience here has been built, no visitor has been surveyed, and no commercial result has been demonstrated.",
    href: "/strategy/measurement",
    cta: "The evaluation plan",
  },
} as const;

/* ---- 02 Our Perspective --------------------------------------------------- */

export const PERSPECTIVE = {
  number: "02",
  title: "Our Perspective",
  lens: "Technical Luxury",
  /* Revised and approved 2026-11-27. The opening sentence is the one that
     does the positioning work — it names the assumption the perspective
     argues against before stating the perspective itself. */
  opening:
    "Luxury in the performance industry is not necessarily separate from function.",
  statement:
    "Technical Luxury is our founding perspective: the proposition that technical excellence, cultural meaning and desirability can coexist and contribute to the value of a performance brand.",
  application:
    "Through this lens, we examine how brands communicate performance, make innovation tangible, build cultural relevance and translate these qualities into physical experiences.",
  /* The qualification is retained at the owner's explicit instruction and
     is load-bearing: it is what keeps the perspective a perspective rather
     than a finding, and it must never be edited down for rhythm. */
  caveat:
    "Technical Luxury is a research perspective, not an empirically established market category.",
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
   SELECTED, DATED CANONICAL AUDIT STATISTICS — AND NOTHING ELSE.

   The owner's standing rule is that a claim about the dataset should be
   computed rather than written down. This section is the one deliberate
   exception, and it is deliberate because the alternative is worse: the
   installed runtime snapshot is a subset of what the audit counted, so a
   computed figure here would silently report a smaller research operation
   than the one that exists.

   WHAT MOVED OUT OF HERE, AND WHY

   The counting definitions, the snapshot reconciliation and the technical
   provenance are now in `METHODOLOGY` and on its own page. They were sitting
   under the figures, and three paragraphs of definition under a number is
   how a research graphic turns back into a research document. The figures
   keep the one thing they cannot lose — the date and the source of the
   audit that produced them — and the rest is one link away.
   ------------------------------------------------------------------------- */

export const AUDIT = {
  number: "04",
  title: "Research Intelligence",
  /* v0.4.1a · S-003, printed as approved. The detailed definitions,
     counting rules, dataset versions, limitations, the 55 Industry
     Landscape units, the accessible Atlas case count and the November 15
     snapshot reconciliation all stay in Methodology. */
  label: "Research Intelligence — November 27 canonical audit",
  provenance: "November 27 canonical audit · Research Core",
  statement:
    "Our intelligence is a structured research corpus, built record by record and cited to its sources.",
  figures: [
    { value: "390", unit: "canonical Core source records" },
    { value: "645", unit: "canonical Core evidence records" },
    { value: "301", unit: "quantitative metric records" },
    { value: "169", unit: "distinct publisher keys" },
  ],
  /* Counted under different definitions, so displayed apart rather than
     added to the four above. Folding either in would be exactly the
     conflation the owner ruled out. */
  separate: [
    { value: "55", unit: "coded experience units", source: "Industry Landscape Study" },
    { value: "51", unit: "Atlas case pages", source: "Website reconciliation" },
  ],
  links: [
    { href: "/methodology", label: "How these figures are counted" },
    { href: "/research", label: "The research layer" },
    { href: "/research/gaps", label: "Where the evidence runs out" },
  ],
} as const;

/* ---- Methodology -----------------------------------------------------------
   The definitions behind the figures, the two sources they come from, and
   what each one does not claim. This is where a reader goes to find out
   whether a number means what they assumed it meant.

   TWO SOURCES, NEVER MERGED

   The canonical audit of 27 November 2026 and the research snapshot
   installed in this website (dated 15 November 2026) are different sources
   of different ages. They are identified separately here at the owner's
   explicit direction, and the snapshot's own figures were not re-counted in
   this pass — so none is stated. Printing an unchecked count beside an
   audited one is how two sources become one wrong number.
   ------------------------------------------------------------------------- */

export const METHODOLOGY = {
  title: "Methodology",
  lede:
    "What each research figure counts, where it came from, and what it does not claim.",
  definitions: [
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
      /* D-026, reproduced as approved. The definition is the answer to a
         question that was open for a fortnight: what, exactly, is a
         quantitative metric record. */
      value: "301",
      unit: "quantitative metric records",
      scope:
        "Canonical Core records where the claim type is metric and the value is numeric (canonical audit, 27 November 2026). The installed website snapshot dated 15 November 2026 is a separate source and is identified separately.",
    },
    {
      value: "169",
      unit: "distinct publisher keys",
      scope: "Separate publishing organisations behind those sources.",
    },
    {
      value: "55",
      unit: "coded experience units",
      scope:
        "Physical experiences coded for the Industry Landscape Study. A different counting unit from the Core figures: it excludes seven company-level units and is not a Research Core registry count.",
    },
    {
      /* D-025's scope, re-counted. The figure it approved was 48, and the
         scope it approved was "the accessible website case pages" — so when
         three cases that existed in another copy of the Atlas were brought
         onto this one and their pages verified as reachable, the scope did
         not change and the count did. 48 was never a claim about the
         research; it was a count of what this website served. */
      value: "51",
      unit: "Atlas case pages",
      scope:
        "Scoped to the accessible website case pages: 51 local case files, 51 register entries, 51 accessible case pages, 0 unreachable, re-counted against the deployed site on 27 November 2026. It does not state the number of files in every local copy of the Atlas.",
    },
  ],
  sources: [
    {
      name: "Canonical research audit",
      date: "27 November 2026",
      note: "The audit the figures on the Company Profile are taken from.",
    },
    {
      name: "Installed website research snapshot",
      date: "15 November 2026",
      note:
        "The research data this website renders from. It is older than the audit and holds a subset of it; its own counts were not re-run in this pass and are therefore not stated here. The difference between the two is recorded as known technical debt rather than reconciled by adjusting either one.",
    },
  ],
  scopeNote: [
    "These are counts of a curated research corpus, not of a crawl. Each record was entered deliberately and carries the source it came from.",
    "Research Core, the Atlas case register, staged evidence and separately sourced client intelligence are kept apart and counted apart. A figure above describes one of them, never a total of all of them.",
    "The corpus is assembled with machine assistance and reviewed selectively. It is not comprehensively human-verified, it is not updated in real time, and we make no claim to a research volume beyond what is listed here.",
  ],
  links: [
    { href: "/about", label: "How the Atlas classifies a case" },
    { href: "/methodology/drawings", label: "Drawing and programme archive" },
    { href: "/research/gaps", label: "Where the evidence runs out" },
    { href: "/strategy", label: "How a decision is made" },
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
  /* The public-facing five. Approved 2026-11-27, replacing the six-step
     version. Each step pairs what the client experiences with what TLR is
     actually doing — which is why the second half of each line names the
     instruments rather than restating the verb. */
  steps: [
    { n: "01", name: "Understand", detail: "Client Brief & Consultation" },
    { n: "02", name: "Investigate", detail: "Atlas Research & Client-specific Intelligence" },
    { n: "03", name: "Decide", detail: "Decision Engine & Consultant Interpretation" },
    { n: "04", name: "Create", detail: "Experience Strategy & Creative Proposition" },
    { n: "05", name: "Evaluate", detail: "Measurement & Evaluation Plan" },
  ],
  /* The detailed process is not hidden — it is the Studio's own eight-step
     consultation, and it stays one link away rather than being flattened
     into this summary. */
  detailHref: "/studio",
  detailLabel: "The detailed consultation, step by step",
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
      href: "/scenarios/model-01",
    },
    {
      code: "Model 02",
      pattern: "One Event, Multiple Brands",
      subject: "UTMB",
      note: "One race week, and the brands that build into it.",
      href: "/scenarios/model-02",
    },
    {
      code: "Model 03",
      pattern: "One Client, Multiple Opportunities",
      subject: "Arc'teryx",
      note: "One brand, one director, several possible commissions.",
      href: "/scenarios/model-03",
    },
  ],
  cta: { href: "/scenarios", label: "Strategy & Design" },
} as const;

/* ---- 08 Founder ------------------------------------------------------------
   The section is built and empty on purpose. Biography and photograph are
   owner-supplied; nothing here invents a credential, a client or a history,
   and the page prints the gap rather than a placeholder person. */

export const FOUNDER = {
  number: "08",
  title: "Founder & Strategy Lead",
  name: "Hsin Yuan Hung",
  knownAs: "Ruta",
  role: "Founder & Strategy Lead",
  /* Owner-supplied editorial copy, approved 2026-11-27, reproduced as
     written. Nothing here is inferred: no architectural licensure, no
     athletic record beyond the words given, no additional credential. The
     wording remains subject to the owner's final approval.

     THE STANDFIRST IS THE PROSPECTUS WORDING, ON BOTH PAGES. It read
     "Athlete. Architect. Strategist." here and "Athlete. Designer.
     Strategist." on About until 10 December 2026, when the owner settled
     it in favour of the Prospectus line everywhere. One string would be
     tidier, but the two pages carry different approved copy around it and
     collapsing them would couple an edit to one page to the other. */
  standfirst: "Athlete. Designer. Strategist.",
  biography: [
    "A former world-class swimmer from Taiwan, Ruta brings an athlete's understanding of performance together with architectural design, brand experience and strategic research.",
    "Currently pursuing a Master of Science in Architecture at Syracuse University, she has developed experience across spatial design, retail environments and brand experience through academic research and professional practice, including a summer retail design internship at Gensler Shanghai.",
    "Technical Luxury Research originated from her investigation into the relationship between technical performance, cultural meaning and physical brand experiences.",
    "Her work explores how research can inform not only what brands design, but what they should design, why it matters and how its value can be evaluated.",
  ] as string[] | null,
  /* Portrait, credit and contact are supplied separately. The layout
     reserves the frame; it does not invent the assets. */
  portrait: null as { src: string; alt: string; credit: string } | null,
  awaiting: "Portrait, image credit and contact details to be supplied.",
} as const;

/* ---- The About page -------------------------------------------------------
   Owner-supplied, approved 10 December 2026 for `/company/about`, and
   reproduced exactly as written. This is the copy the Capstone final review
   closes on, so nothing here is paraphrased, reordered or filled in.

   IT IS NOT THE SAME COPY AS THE HOMEPAGE SECTION, and the difference is
   deliberate rather than drift. The homepage carries the longer biography
   approved on 27 November; this is the short spoken version. The two
   standfirsts did differ, and on 10 December 2026 the owner settled both
   on the Prospectus line, "Athlete. Designer. Strategist." The rest of the
   two texts stays apart on purpose.

   THE LEAD PHOTOGRAPH IS NOT A PORTRAIT. It is a competition frame: the
   founder on the starting block, with the officials, the blocks and the
   meet around her. `FOUNDER.portrait` is therefore still null — a portrait
   has not been supplied, and this is not one. No photographer credit, meet
   name or date came with the file, so none is printed: an invented credit
   is the same failure as an invented source. */

export const ABOUT = {
  title: "About TLR",
  lede: "Who TLR is, who built it, and the work it came out of.",

  founder: {
    anchor: "founder",
    eyebrow: "Founder & Strategy Lead",
    name: "Hsin Yuan Hung",
    knownAs: "Ruta",
    standfirst: "Athlete. Designer. Strategist.",
    body:
      "As a former competitive swimmer from Taiwan with experience in " +
      "triathlon, I bring an athlete’s understanding of performance to " +
      "architecture, retail design, and brand strategy. I developed TLR " +
      "through my Master of Science in Architecture capstone at Syracuse " +
      "University.",
    image: {
      src: "/images/company/ruta-competition-swimming.webp",
      alt: "Ruta Hung on the starting block at a competitive swimming meet.",
      /* NO PHOTOGRAPHER, MEET OR DATE WAS SUPPLIED WITH THE FILE, and none
         has been invented. The caption used to say so on the page; on
         10 December 2026 the owner replaced it with the sentence below,
         which describes the picture and claims nothing about its origin.
         That is still an honest caption — it asserts no credit — but the
         gap is now recorded here rather than printed, the same way the
         specification's reasoning is. `credit` stays null, so if a
         photographer is ever supplied the caption gains it automatically
         and nothing else has to change. */
      credit: null as string | null,
      note: "Ruta Hung on the starting block at a competitive swimming meet.",
    },
  },

  acknowledgements: {
    anchor: "acknowledgements",
    title: "Acknowledgements",
    /* Names, spellings and the group labels are from Prospectus V5 p. 19.
       They are academic acknowledgements and nothing more is claimed of
       them: no endorsement of TLR as a practice, and no advisory role in
       any commission on this site. */
    groups: [
      {
        label: "Capstone advisors",
        items: [
          "Michael Speaks",
          "Edgar Rodríguez",
          "Erin Cuevas",
          "Zachary Matthews",
        ],
      },
      {
        label: "Syracuse University",
        items: [
          "School of Architecture",
          "Master of Science in Architecture",
          "Space / Brand / Strategy",
          "Fall 2026 Capstone",
        ],
      },
    ],
    /* Image and source credits stay with their own assets, where a reader
       meets the picture rather than in a list at the end. */
    note:
      "Image and source credits are carried with each picture and record, " +
      "on the page where it appears.",
  },

  closing: {
    anchor: "closing",
    headline: "Performance made meaningful.",
    line: "Research & strategy for performance brands and physical experiences.",
    back: "Back to TLR home",
  },
} as const;

/* ---- The temporary wordmark ------------------------------------------------
   Typographic, until the final logo is supplied. Flagged here rather than
   buried in the header so that replacing it is one obvious edit. */

export const WORDMARK = {
  letters: "TLR",
  expansion: "Technical Luxury Research",
  temporary: true,
  /* Set this to the supplied file and the header and footer draw the mark
     instead of the letters. The box is the same height either way, so the
     header does not change height when the logo arrives. */
  logo: null as { src: string; alt: string } | null,
} as const;
