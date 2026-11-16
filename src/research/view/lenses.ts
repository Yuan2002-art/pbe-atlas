import type { CoreMarketEvidence } from "@/research/core/schema";
import type { ResearchStatus } from "@/research/view/types";
import { furthestStatus } from "@/research/view/transform";

/* ===========================================================================
   The four lenses — the author's frame, laid over the evidence.

   Research Core records no lens. Grouping 142 market figures into Performance,
   Category, Credibility and Retail is interpretation, and it belongs to the
   interpretation layer the Atlas keeps separate from facts everywhere else.

   - **Assignment is enumerated by evidence id.** No keyword matching on metric
     labels: a keyword rule silently misfiles the first record that does not
     read like the ones it was written against. A record in no lens is reported
     as being in no lens; it is not swept into the nearest one.
   - **And it is checked against the research's own filing.** Ninety-six of the
     142 records name a lens inside `notes_limitations` — "Lens B. Role:
     supporting", and so on. `lensAgreement()` reads those letters and compares
     them with the lists below, so the frame is not merely the Atlas's opinion
     where the research has already stated one. One record was moved on the
     strength of it: MKT-000185, secondhand fashion growth, which reads like
     Lens B and which the research files under Lens D. The 36 performance
     records carry no letter; they predate the lettering, and they are the
     lists' own judgement.
   - **Market Context is not a fifth lens.** Two figures — the BEA outdoor
     recreation account and the GWI physical activity economy — size the whole
     economy around the subject rather than answering any of the four
     questions. They are printed, small, at the foot, and they are not given a
     question, a finding or a status, because they are not a lens.

   ---------------------------------------------------------------------------
   THE TWO STATUSES, AND WHY THEY MAY NEVER BE DRAWN AS ONE

   `research_status` is a property of a RECORD: every one of the 142 market
   records is `source_supported`, meaning someone read the figure in the
   document. It says nothing about whether a proposition built on several
   records holds up.

   `propositionStatus` is the research workstream's assessment of the
   PROPOSITION — `emerging`, or for the narrow online-share proposition
   `sufficiently-supported-for-review`. The snapshot's own README is explicit
   that these status decisions are Reading, are excluded from the bundle, and
   "must never be treated or displayed as Evidence".

   So the page carries both, labelled, in different type, and never merges
   them. Showing only the evidence status would make four lenses look equally
   settled when they are not; showing only the proposition status would present
   a research judgement as if the snapshot contained it.
   =========================================================================== */

export type LensKey = "performance" | "category" | "credibility" | "retail";

/** The research workstream's assessment of a proposition. Not evidence, not
 *  from the snapshot, and never rendered in the evidence-status component. */
export type PropositionStatus = "emerging" | "sufficiently-supported-for-review";

export const PROPOSITION_STATUS_LABEL: Record<PropositionStatus, string> = {
  emerging: "Emerging",
  "sufficiently-supported-for-review": "Sufficiently supported for review",
};

export const PROPOSITION_STATUS_NOTE: Record<PropositionStatus, string> = {
  emerging:
    "The research workstream rates this as emerging: the evidence points one way and is not yet enough to settle the question.",
  "sufficiently-supported-for-review":
    "The research workstream rates one narrow proposition here — that the online share of retail sales rose — as sufficiently supported for review. Nothing wider carries that rating.",
};

export interface LensDefinition {
  key: LensKey;
  index: string;
  title: string;
  /** The question the lens asks of the market. */
  question: string;
  /** The finding in one line, for the opening strip. Shorter than the
   *  headline and saying the same thing; never a different claim. */
  strapline: string;
  /** What the figures under this lens say. Checkable against them. */
  headline: string;
  /** The one thing a reader should carry away, under the visual. */
  takeaway: string;
  /** The single thing that most limits the headline. */
  limitation: string;
  /** The research workstream's rating of the proposition. Not evidence. */
  propositionStatus: PropositionStatus;
  /** Stated where the lens's own question is not answered by the evidence. */
  hypothesis: string | null;
  /** Enumerated, auditable, deliberately not derived. */
  evidenceIds: string[];
}

export const LENSES: LensDefinition[] = [
  {
    key: "performance",
    index: "01",
    title: "Performance and participation",
    question: "How many people run, how often, and which way is it moving?",
    strapline:
      "Running fell after 2020 and has not come back; trail running rose every year.",
    headline:
      "Running and jogging fell after 2020 and had only partly recovered by 2023. Trail running rose in every year measured.",
    takeaway:
      "The two activities moved in opposite directions over the same six years, measured by the same survey. Where the breakdown allows a comparison, the 2022–23 recovery in running sits more in casual participation than in core.",
    limitation:
      "The comparable running series stops at 2023. The 2024 readings are not harmonised with it and the 2025 road-running figure is not the same quantitative series, so neither extends the line.",
    propositionStatus: "emerging",
    hypothesis: null,
    evidenceIds: [
      "MKT-000020", "MKT-000031", "MKT-000067", "MKT-000068", "MKT-000069",
      "MKT-000070", "MKT-000071", "MKT-000072", "MKT-000073", "MKT-000074",
      "MKT-000075", "MKT-000076", "MKT-000077", "MKT-000078", "MKT-000079",
      "MKT-000080", "MKT-000083", "MKT-000084", "MKT-000186", "MKT-000187",
      "MKT-000188", "MKT-000189", "MKT-000190", "MKT-000191", "MKT-000192",
      "MKT-000193", "MKT-000194", "MKT-000195", "MKT-000196", "MKT-000197",
      "MKT-000198", "MKT-000199", "MKT-000200", "MKT-000201", "MKT-000202",
      "MKT-000203",
    ],
  },
  {
    key: "category",
    index: "02",
    title: "Fashion, luxury and premium",
    question:
      "How large is the market, and is performance product moving toward fashion, luxury or premium?",
    strapline:
      "Luxury flat to falling since 2023; sportswear and performance footwear still growing.",
    headline:
      "Personal luxury goods have been flat to falling since 2023 while sportswear has kept growing, and in 2025 US footwear the performance categories grew where fashion footwear fell.",
    takeaway:
      "The two category groups are moving apart in the evidence that exists. That is a difference in direction, measured separately by separate houses — it is not a measurement of one market becoming the other.",
    limitation:
      "Every figure here is a market-research estimate rather than a count, several are quoted at second hand, and the luxury and sportswear numbers come from different firms on different definitions and cannot be subtracted from each other.",
    propositionStatus: "emerging",
    hypothesis:
      "Performance × luxury convergence — hypothesis, not supported by current Market Evidence. Nothing in this snapshot measures a crossover between the two. The records that touch it are published statements about where spending is going, not measurements of it.",
    evidenceIds: [
      "MKT-000064", "MKT-000065", "MKT-000090", "MKT-000091", "MKT-000092",
      "MKT-000093", "MKT-000094", "MKT-000095", "MKT-000096", "MKT-000097",
      "MKT-000098", "MKT-000099", "MKT-000100", "MKT-000101", "MKT-000102",
      "MKT-000103", "MKT-000104", "MKT-000105", "MKT-000106", "MKT-000107",
      "MKT-000108", "MKT-000109", "MKT-000110", "MKT-000111", "MKT-000112",
      "MKT-000113", "MKT-000114", "MKT-000115", "MKT-000116", "MKT-000117",
      "MKT-000118", "MKT-000119", "MKT-000120", "MKT-000121", "MKT-000122",
      "MKT-000123", "MKT-000124",
    ],
  },
  {
    key: "credibility",
    index: "03",
    title: "Consumer value and credibility",
    question:
      "Does what a brand claims about itself still carry weight with consumers?",
    strapline:
      "Belief in brands\u2019 environmental claims has fallen across the EU since 2020.",
    headline:
      "Belief in brands’ environmental claims has fallen across the EU since 2020, and the Commission’s own audit found most of those claims vague, misleading or unevidenced.",
    takeaway:
      "Claim-scepticism is rising and it is measured, repeatedly, by an official survey. The ground a performance claim has to stand on is harder than it was.",
    limitation:
      "These are environmental claims in the EU, not performance claims in sport. The scepticism is measured; its transfer to performance marketing is not.",
    propositionStatus: "emerging",
    hypothesis:
      "That consumers will pay more for a proven claim — hypothesis, not supported by current Market Evidence. Scepticism is measured here; willingness to pay a premium for proof is not, and cannot be inferred from it.",
    evidenceIds: [
      "MKT-000125", "MKT-000126", "MKT-000127", "MKT-000128", "MKT-000129",
      "MKT-000130", "MKT-000131", "MKT-000132", "MKT-000133", "MKT-000134",
      "MKT-000135", "MKT-000136", "MKT-000137", "MKT-000138", "MKT-000139",
      "MKT-000140", "MKT-000141", "MKT-000142", "MKT-000143", "MKT-000144",
      "MKT-000145",
    ],
  },
  {
    key: "retail",
    index: "04",
    title: "Retail and digital",
    question: "Is retail moving online, and what does that leave the store?",
    strapline:
      "Online share of retail is higher in all three official series than it was.",
    headline:
      "Three official statistical series all end higher than they began. The two that measure sales step up in 2020 and give part of it back — and neither returns to where it was.",
    takeaway:
      "The direction is the finding, and it is the only thing these three agree on. They measure different countries on different definitions — two count sales, the third counts people who bought — so they are drawn separately and never on one axis.",
    limitation:
      "One of the three, the ONS series, carries no stated geography in the source at all. All three measure sales or buyers online — none of them measures stores.",
    propositionStatus: "sufficiently-supported-for-review",
    hypothesis:
      "That stores are therefore declining, or turning experiential, or building community — hypothesis, not supported by current Market Evidence. Nothing here measures physical retail in general, and nothing connects an online share to what a store chooses to become.",
    evidenceIds: [
      "MKT-000066", "MKT-000085", "MKT-000086", "MKT-000087", "MKT-000088",
      "MKT-000089", "MKT-000146", "MKT-000147", "MKT-000148", "MKT-000149",
      "MKT-000150", "MKT-000151", "MKT-000152", "MKT-000153", "MKT-000154",
      "MKT-000155", "MKT-000156", "MKT-000157", "MKT-000158", "MKT-000159",
      "MKT-000160", "MKT-000161", "MKT-000162", "MKT-000163", "MKT-000164",
      "MKT-000165", "MKT-000166", "MKT-000167", "MKT-000168", "MKT-000169",
      "MKT-000170", "MKT-000171", "MKT-000172", "MKT-000173", "MKT-000174",
      "MKT-000175", "MKT-000176", "MKT-000177", "MKT-000178", "MKT-000179",
      "MKT-000180", "MKT-000181", "MKT-000182", "MKT-000183", "MKT-000184",
      "MKT-000185",
    ],
  },
];

/** Not a lens. Figures that size the economy around the subject rather than
 *  answering any of the four questions. */
export const MARKET_CONTEXT_IDS = ["MKT-000004", "MKT-000043"];

export interface LensVM extends LensDefinition {
  records: CoreMarketEvidence[];
  figures: number;
  documents: number;
  /** The furthest evidence status among the lens's records. A property of the
   *  records, never of the proposition. */
  evidenceStatus: ResearchStatus | null;
  years: number[];
}

/** Every year a record touches, so a lens whose records carry ranges reports
 *  the span it actually covers. Reading only `period_end` made the running
 *  lens say 2021-2025 when its charts start in 2018. */
function yearsOf(e: CoreMarketEvidence): number[] {
  const out: number[] = [];
  for (const raw of [e.period_start, e.period_end]) {
    if (!raw) continue;
    const y = Number(String(raw).slice(0, 4));
    if (Number.isFinite(y)) out.push(y);
  }
  return out;
}

export function toLenses(records: CoreMarketEvidence[]): LensVM[] {
  const byId = new Map(records.map((r) => [r.evidence_id, r]));
  return LENSES.map((lens) => {
    const found = lens.evidenceIds
      .map((id) => byId.get(id))
      .filter((r): r is CoreMarketEvidence => Boolean(r));
    const documents = new Set(found.flatMap((r) => r.source_ids ?? [])).size;
    const years = Array.from(new Set(found.flatMap(yearsOf))).sort(
      (a, b) => a - b,
    );
    return {
      ...lens,
      records: found,
      figures: found.length,
      documents,
      evidenceStatus: found.length > 0 ? furthestStatus(found) : null,
      years,
    };
  });
}

export function marketContext(records: CoreMarketEvidence[]): CoreMarketEvidence[] {
  const want = new Set(MARKET_CONTEXT_IDS);
  return records.filter((r) => want.has(r.evidence_id));
}

/* ---------------------------------------------------------------------------
   The check on the frame
   ------------------------------------------------------------------------ */

/** "Lens B." as the research writes it inside a record's limitation note. */
const LENS_LETTER = /\bLens ([A-E])\b/;

const LETTER_OF: Record<LensKey, string> = {
  performance: "A",
  category: "B",
  credibility: "C",
  retail: "D",
};

export interface LensAgreement {
  /** Records that state a lens letter of their own. */
  stated: number;
  /** Of those, how many are filed here under the same lens. */
  agreed: number;
  /** Any record filed against its own stated letter. */
  disagreements: { evidenceId: string; stated: string; filedUnder: LensKey }[];
}

/**
 * Compare the lists above with the lens each record names for itself.
 *
 * This is the same move as `corroborationOf` in `series.ts`: a judgement the
 * Atlas makes is checked, in code, against a judgement the research recorded,
 * and the page prints whatever comes back rather than a sentence written once
 * and left to rot.
 */
export function lensAgreement(records: CoreMarketEvidence[]): LensAgreement {
  const filedUnder = new Map<string, LensKey>();
  for (const lens of LENSES)
    for (const id of lens.evidenceIds) filedUnder.set(id, lens.key);

  const out: LensAgreement = { stated: 0, agreed: 0, disagreements: [] };
  for (const r of records) {
    const m = LENS_LETTER.exec(r.notes_limitations ?? "");
    if (!m) continue;
    const key = filedUnder.get(r.evidence_id);
    if (!key) continue;
    out.stated += 1;
    if (LETTER_OF[key] === m[1]) out.agreed += 1;
    else
      out.disagreements.push({
        evidenceId: r.evidence_id,
        stated: m[1],
        filedUnder: key,
      });
  }
  return out;
}

/**
 * Records no lens and no context group claims. Not an error and not hidden:
 * the lenses are a frame laid over the evidence, and evidence that falls
 * outside the frame is a fact about the frame.
 */
export function unlensed(records: CoreMarketEvidence[]): CoreMarketEvidence[] {
  const claimed = new Set([
    ...LENSES.flatMap((l) => l.evidenceIds),
    ...MARKET_CONTEXT_IDS,
  ]);
  return records.filter((r) => !claimed.has(r.evidence_id));
}
