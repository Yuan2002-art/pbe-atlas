/* ===========================================================================
   The public voice of the Reading layer.

   One file, holding every piece of reader-facing wording that is NOT lifted
   straight from the approved package: public names for the configurations,
   a headline per gap, the figures each headline rests on, and the three
   readings the Landscape opens with.

   WHY IT IS SEPARATE, AND WHY IT IS A TABLE

   The package is research prose. It is precise, it is hedged, and it is
   written for someone checking the work — "K2 Proof-Operable Space with
   Recurring Participation (12 units, 6 brand groups)". A reader meeting the
   Atlas for the first time needs the same finding in the first eight words.

   Both are legitimate and they are not the same sentence, so they live apart:
   the package stays the source of every claim, and this file holds only the
   shorter way of saying it. Keeping them in one table rather than scattered
   through JSX means the editorial voice can be read, reviewed and changed in
   one place — and means no component is quietly inventing a phrase.

   THE RULE EVERY ENTRY HERE KEEPS

   **A shorter sentence may not be a stronger one.** Each headline below
   restates a claim the package already makes, at the same strength, with the
   same hedge. Where the package says "appears to", so does this. The full
   approved wording is never replaced — it sits directly underneath on the
   page, and the page says which is which.

   Anything with a figure in it names the sentence the figure comes from, so
   a reviewer can check it without opening the package.
   =========================================================================== */

/* ---------------------------------------------------------------------------
   Configurations: public name per cluster
   ------------------------------------------------------------------------ */

/**
 * K-codes are the research's coding labels. They are precise, they are how
 * the package cross-references itself, and they mean nothing to a reader. So
 * the public name leads and the code moves to the detail layer.
 *
 * Keyed by id, never by position: a package that reorders its clusters must
 * not silently rename them.
 */
export const CLUSTER_PUBLIC_NAME: Record<string, string> = {
  K1: "Recurring Community",
  K2: "Proof + Participation",
  K3: "Proof-Only Destination",
  K4: "Temporary Proof Activation",
  K5: "Technical Education",
  K6: "Culture-Led",
  K7: "Service / Visit",
};

export function publicClusterName(id: string, fallback: string): string {
  return CLUSTER_PUBLIC_NAME[id] ?? fallback;
}

/* ---------------------------------------------------------------------------
   The three readings the Landscape opens with
   ------------------------------------------------------------------------ */

export interface HeroReading {
  /** Matches the opening words of the package claim it stands for, so the
   *  pairing is checkable rather than assumed. */
  matches: RegExp;
  headline: string;
  line: string;
}

export const HERO_READINGS: HeroReading[] = [
  {
    matches: /^Crowded/i,
    headline: "Community is crowded",
    line: "Recurring run and community programming appears to be the shared baseline in this dataset.",
  },
  {
    matches: /^More differentiating/i,
    headline: "Proof differentiates",
    line: "Proof-in-Experience appears more concentrated, and more differentiating.",
  },
  {
    matches: /^Culture as an independent layer/i,
    headline: "Culture operates independently",
    line: "Culture can exist without technical proof, and can also be layered onto it.",
  },
];

/* ---------------------------------------------------------------------------
   Gaps: a headline, and the figures it rests on
   ------------------------------------------------------------------------ */

export interface KeyFigure {
  value: string;
  label: string;
  /** True where the figure is a zero the research states explicitly. A zero
   *  is the finding in three of these four gaps, so it is drawn, not hidden. */
  zero?: boolean;
}

export interface GapCopy {
  headline: string;
  /** Every figure below appears verbatim in that gap's own Fact Base. */
  figures: KeyFigure[];
  /** The Fact Base sentence the figures were read from, for review. */
  figuresFrom: string;
}

export const GAP_COPY: Record<string, GapCopy> = {
  G1: {
    headline: "Brands are building experiences faster than they can prove their value.",
    figures: [
      { value: "55", label: "documented experiences" },
      { value: "20", label: "scheduled, with no public record they happened" },
      { value: "10", label: "report attendance — none with a counting method" },
      { value: "0", label: "show evidence of being valued or trusted", zero: true },
      { value: "0", label: "show a commercial link with data", zero: true },
    ],
    figuresFrom:
      "Gap Synthesis G1, Fact Base: “Across 55 experience units, 0 reach valued / trusted and 0 are commercially linked with data; 10 have used/attended figures, none with a counting method; 20 are scheduled with no record that they occurred.”",
  },
  G4: {
    headline:
      "Brands configure these experiences very differently — and none of them shows publicly how it decides.",
    figures: [
      { value: "7", label: "distinct configurations in the dataset" },
      { value: "4", label: "brands run proof-led and culture-led spaces side by side" },
      {
        value: "0",
        label:
          "published methods matching configuration to brand, activity, market and objective",
        zero: true,
      },
    ],
    figuresFrom:
      "Gap Synthesis G4, Fact Base: “Brands combine Proof, Participation and Culture in visibly different ways … (seven clusters; within-brand proof/culture splits at On, Nike, adidas, New Balance).” The zero is G4’s own Counter-evidence: two published methods exist and neither matches configuration to objective.",
  },
  G2: {
    headline: "Brands present the proof. No record shows anyone using it.",
    figures: [
      { value: "19", label: "experiences present operable or displayed proof" },
      { value: "0", label: "show proof being used", zero: true },
      { value: "0", label: "show it understood, believed or valued", zero: true },
    ],
    figuresFrom:
      "Industry Landscape §2: “19 experience units sit in the proof clusters (K2, K3, K4).” Gap Synthesis G2, Fact Base: “No record shows proof facilities being used, understood, believed or valued by consumers.”",
  },
  G3: {
    headline:
      "A run club has become the baseline — and no record shows what one brand's does that another's does not.",
    figures: [
      { value: "18", label: "documented recurring community programmes" },
      { value: "12", label: "brands represented — the widest of any configuration" },
      { value: "0", label: "show participants progressing beyond attendance", zero: true },
    ],
    figuresFrom:
      "Gap Synthesis G3, Fact Base: “K1 recurring run/community programming covers 18 units and 12 brand groups … No record shows participants progressing beyond attendance.”",
  },
};

/* ---------------------------------------------------------------------------
   Proof-in-Experience
   ------------------------------------------------------------------------ */

/** The mechanisms named inside the approved definition, pulled out so a
 *  reader sees what the construct means before reading the sentence. The list
 *  is the definition's own, in its own order; nothing is added. */
export const PROOF_MECHANISMS = [
  "testing",
  "scanning",
  "fitting",
  "trial",
  "demonstration",
  "repair",
  "R&D display",
] as const;

export const PROOF_STANDFIRST =
  "Technical substance becomes something people can see, touch, test or operate.";

export const PROOF_TAKEAWAY =
  "Current evidence is strongest at Presented, and largely disappears after it.";

/* ---------------------------------------------------------------------------
   Shared editorial vocabulary
   ------------------------------------------------------------------------ */

/**
 * "Experience unit" is the research's counting noun and means nothing on
 * first reading. It is explained once, where a reader first meets a count,
 * and then the pages say "experiences".
 */
export const EXPERIENCE_GLOSS =
  "An experience here means one documented physical space, recurring programme or temporary activation.";

/**
 * "Brand groups" exists because Arc'teryx and Salomon share a parent and
 * would otherwise count as two independent sources. That is a methodology
 * rule about source independence, not something a reader needs in a column
 * header, so the header says "brands represented" and the rule moves to the
 * methodology drawer.
 */
export const BRAND_GROUP_NOTE =
  "Brands are counted by source family, so Arc'teryx and Salomon count once under Amer Sports and HOKA counts under Deckers. The grouping is there so two publications from one company are not read as two independent sources.";

/* ---------------------------------------------------------------------------
   The research index: what each route found
   ------------------------------------------------------------------------ */

/**
 * NOTE ON STRENGTH. These three were rewritten once because the first draft
 * stated them more absolutely than the research does: "Everyone runs a run
 * club" is a claim about the market, where the package says a configuration
 * is the most widely shared *in this dataset*. The rule in this file is that
 * a shorter sentence may not be a stronger one, and the first draft broke it.
 * Anything added here should be read against the approved wording before it
 * ships.
 *
 * The index used to describe each route by what it contains — "configurations,
 * a brand comparison, where measurement stops". That is a table of contents,
 * and a reader deciding whether to open a page needs the finding, not the
 * furniture.
 *
 * So each route leads with what it found. Same rule as every other entry in
 * this file: the short form restates a claim the approved package already
 * makes, at the same strength, and the page behind it carries the full
 * wording with its hedges and its counter-evidence.
 */
export interface RouteCard {
  href: string;
  /** The page's own name, kept quiet underneath the finding. */
  title: string;
  finding: string;
  line: string;
}

export const RESEARCH_ROUTES: RouteCard[] = [
  {
    href: "/research/landscape",
    title: "Industry Landscape",
    finding:
      "Community programming is crowded. Far fewer brands make the experience testable.",
    line: "Recurring community programming appears to be the shared baseline; operable technical proof is concentrated in a handful of brands, and culture runs independently of both.",
  },
  {
    href: "/research/gaps",
    title: "Where the evidence runs out",
    finding:
      "Brands can describe these experiences. Public evidence rarely shows what they are worth.",
    line: "Four gaps between what performance brands visibly do and what they would need to know, decide or measure — each with the counter-evidence to it.",
  },
  {
    href: "/research/proof-in-experience",
    title: "Proof-in-Experience",
    finding:
      "Technical substance is becoming operable. Consumer-side value remains largely unmeasured.",
    line: "The working construct that survived the Technical Luxury hypothesis. The evidence is strongest at what brands present, and empty after it.",
  },
];
