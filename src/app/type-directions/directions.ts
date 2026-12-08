/* ===========================================================================
   The six typography directions, and the one type scale they are all set in.

   WHY THEY ALL USE THE SAME SCALE

   There are two separate problems in the brief and they have to be judged
   separately or neither gets judged. One is that the site's type is too
   small; the other is which typeface family the practice should speak in.
   If each direction were shown at its own sizes, a direction would win for
   being bigger. So all six are set in the proposed scale below, with the
   same words in the same places, and the only variable left is the
   letterform.

   The current site is shown first, at its real current sizes, as the
   baseline — that is where the size argument is made, once.
   =========================================================================== */

/** One step of the scale: what it is for, the CSS custom property that
 *  carries it, the proposed value, and what the site does today. */
export interface ScaleStep {
  role: string;
  prop: string;
  /** The proposed responsive value. */
  value: string;
  /** What it resolves to on a desktop, for the table. */
  desktop: string;
  /** The real current value, read out of `globals.css`. */
  current: string;
  /** Null where today's value is already inside the target range. */
  verdict: string | null;
}

export const SCALE: ScaleStep[] = [
  {
    role: "Hero title",
    prop: "--tdx-hero",
    value: "clamp(2.75rem, 8.5vw, 6rem)",
    desktop: "76 – 96px",
    current: "clamp(40px, 8.5vw, 92px)",
    verdict: null,
  },
  {
    role: "Main section heading",
    prop: "--tdx-h2",
    value: "clamp(2rem, 3.6vw, 3.25rem)",
    desktop: "40 – 52px",
    current: "clamp(24px, 4vw, 44px)",
    verdict: "Tops out 8px short, and starts 8px short on a laptop.",
  },
  {
    role: "Subsection heading",
    prop: "--tdx-h3",
    value: "clamp(1.5rem, 2.4vw, 2.25rem)",
    desktop: "28 – 36px",
    current: "clamp(20px, 2.6vw, 26px)",
    verdict: "10px short at the top of the range.",
  },
  {
    role: "Card heading",
    prop: "--tdx-h4",
    value: "clamp(1.3125rem, 1.6vw, 1.5rem)",
    desktop: "21 – 24px",
    current: "14 – 16px",
    verdict: "A card heading is currently smaller than the target body text.",
  },
  {
    role: "Primary body",
    prop: "--tdx-body",
    value: "clamp(1.125rem, 1.15vw, 1.25rem)",
    desktop: "18 – 20px",
    current: "15.5px",
    verdict: "No rule anywhere in the stylesheet sets body text above 15.5px.",
  },
  {
    role: "Supporting body",
    prop: "--tdx-body-sm",
    value: "clamp(1rem, 1vw, 1.125rem)",
    desktop: "16 – 18px",
    current: "12.5px",
    verdict: "The stage descriptions on the home page are set at 12.5px.",
  },
  {
    role: "Navigation",
    prop: "--tdx-nav",
    value: "clamp(0.9375rem, 0.9vw, 1rem)",
    desktop: "15 – 16px",
    current: "13px mono",
    verdict: "Monospaced at 13px is the hardest item on the page to read.",
  },
  {
    role: "Hero eyebrow",
    prop: "--tdx-eyebrow",
    value: "clamp(0.875rem, 0.9vw, 1rem)",
    desktop: "14 – 16px",
    current: "10px, letter-spaced 0.16em",
    verdict: "6px below target, and the tracking makes it smaller still.",
  },
  {
    role: "Buttons & interactive labels",
    prop: "--tdx-action",
    value: "clamp(0.9375rem, 0.9vw, 1rem)",
    desktop: "15 – 16px",
    current: "11 – 13px",
    verdict: "Below the 16px threshold that stops iOS zooming on focus.",
  },
  {
    role: "Image caption",
    prop: "--tdx-caption",
    value: "clamp(0.8125rem, 0.8vw, 0.875rem)",
    desktop: "13 – 14px",
    current: "9 – 10px",
    verdict: "Credits are currently set at 9px.",
  },
  {
    role: "Secondary metadata",
    prop: "--tdx-meta",
    value: "clamp(0.75rem, 0.75vw, 0.8125rem)",
    desktop: "12 – 13px",
    current: "8.5 – 11px",
    verdict: "The floor of the whole site is 8.5px.",
  },
];

export interface Direction {
  id: string;
  letter: string;
  name: string;
  /** The CSS class that switches the three families. */
  className: string;
  headings: string;
  body: string;
  /** A FOURTH role, where a direction has one. Six of the seven here set
   *  all their prose in one face; only G splits it, and the split is the
   *  whole of what G is arguing. A direction without this field renders
   *  its research prose in `body`, which is what the others actually do
   *  rather than a fallback invented for them. */
  reading?: string;
  meta: string;
  /** The one the owner chose, and the site is now set in. Marked here
   *  rather than written into the page's prose, so the page cannot say
   *  one thing while the list says another. */
  chosen?: boolean;
  /** What this direction is for, in the owner's terms. */
  character: string;
  /** The honest argument against it. Every direction has one. */
  against: string;
}

export const DIRECTIONS: Direction[] = [
  {
    id: "g",
    letter: "G",
    name: "Research Register",
    className: "dirG",
    chosen: true,
    headings: "Space Grotesk",
    body: "Geologica",
    reading: "IBM Plex Sans",
    meta: "IBM Plex Mono",
    character:
      "E, with a fourth voice, and the fourth voice is the research. Space Grotesk draws the titles and Geologica carries the practice's own narrative — the warm, wide, open-apertured register the reference site gets its approachability from. Then everything that is evidence rather than argument — a case analysis, a finding, a long read — is set in IBM Plex Sans, which is the mono's own sibling. So the research furniture and the research prose agree with each other, and a reader can tell at a glance whether they are being told something or shown something. No other direction on this page makes that distinction, because no other one has a face spare to make it with.",
    against:
      "Four families is one more than any of the six below, and every one of them is a real request on a projector in a cold room. It also asks the reader to notice a change of face between a paragraph of narrative and a paragraph of evidence, which is a fine distinction to hang on a typeface — if it goes unnoticed the site has paid for a font nobody reads as meaning anything.",
  },
  {
    id: "a",
    letter: "A",
    name: "Technical Editorial",
    className: "dirA",
    headings: "Space Grotesk",
    body: "IBM Plex Sans",
    meta: "IBM Plex Mono",
    character:
      "The closest to what the site already is, read louder. Space Grotesk's cut corners and single-storey g give the headings a drawn, technical edge; Plex Sans underneath is IBM's reading face and is the same design family as the mono, so the research furniture and the prose agree with each other.",
    against:
      "The most conservative of the six. It will not read as a change of direction so much as a correction, which is either the point or the problem.",
  },
  {
    id: "b",
    letter: "B",
    name: "Human Technology",
    className: "dirB",
    headings: "Space Grotesk",
    body: "Manrope",
    meta: "IBM Plex Mono",
    character:
      "The same technical headings, with a warmer, rounder body. Manrope's open apertures and slightly wider spacing are what makes the reference site feel approachable; at 18–20px it is noticeably easier on a projected screen than Plex Sans.",
    against:
      "Manrope beside Plex Mono is a mixed marriage — the mono stops looking like the body's sibling and starts looking like a label applied to it. Whether that reads as deliberate or as inconsistent is a judgement call.",
  },
  {
    id: "c",
    letter: "C",
    name: "Future Performance",
    className: "dirC",
    headings: "Jost",
    body: "Manrope",
    meta: "IBM Plex Mono",
    character:
      "Geometric, athletic, closest to the sportswear brands the Atlas studies. Jost is the licensed Futura relative the brief asks for: circular bowls, high waist, a capital R with a straight leg. At hero size it is the most confident of the six.",
    against:
      "Geometric faces lose legibility fastest as they get smaller, and this site has a lot of small text even after the rescale. It is also the most borrowed-looking — Futura is what performance brands already use, so it says athletic rather than independent.",
  },
  {
    id: "e",
    letter: "E",
    name: "Human Performance",
    className: "dirE",
    headings: "Space Grotesk",
    body: "Geologica",
    meta: "IBM Plex Mono",
    character:
      "The reference site's own combination, not an approximation of it. whatsub.equal2.app loads Space Grotesk, Geologica and IBM Plex Mono, and this is those three in the roles it uses them in. Geologica is a wide, low-contrast grotesque with very open apertures — it is what makes that page read as friendly without reading as soft, and it holds that quality at 18px on a projector better than Manrope does.",
    against:
      "Geologica is a young face with thin language coverage and a large variable file, and its wide set means the same paragraph runs longer — a 62-character measure becomes a wider column, which the research pages have to absorb somewhere.",
  },
  {
    id: "f",
    letter: "F",
    name: "Geometric Intelligence",
    className: "dirF",
    headings: "Geologica",
    body: "Geologica",
    meta: "IBM Plex Mono",
    character:
      "One family doing both jobs, with the mono as the only other voice. The hierarchy then comes from size and weight rather than from a change of face, which is the most disciplined option on this page and the one that will age best — nothing can drift out of step with itself.",
    against:
      "It gives up the thing Space Grotesk was doing: the headings stop being a separate, drawn, technical voice and become large body text. On a practice whose identity rests on a research register, that may be one voice too few.",
  },
  {
    id: "d",
    letter: "D",
    name: "Creative Intelligence",
    className: "dirD",
    headings: "Sora",
    body: "IBM Plex Sans",
    meta: "IBM Plex Mono",
    character:
      "The most contemporary. Sora was drawn for interfaces about machine intelligence and has the squared-off terminals and tight apertures to match; against Plex Sans it reads as a research practice that builds software, which is what the Decision Tool is.",
    against:
      "Sora's personality is strongest at display size and thins out quickly below 28px, so the subsection headings carry less of the identity than they do in A or C.",
  },
];

/* ---- The specimen's words --------------------------------------------------
   Taken from the live home page rather than written for the specimen, so the
   line breaks, the word lengths and the awkward long nouns are the real
   ones. "Technical Luxury Research" is a 25-character hero title and that is
   the actual problem each heading face has to solve. */

export const SPECIMEN = {
  nav: ["Company", "Research Atlas", "Decision Tool", "Strategy & Design"],
  eyebrow: "Independent research & strategy consultancy",
  title: "Technical Luxury Research",
  lede:
    "Technical Luxury Research (TLR) is an independent research and strategy consultancy specializing in performance brands and physical experiences.",
  helps:
    "We help brands determine what experiences to create, where to create them, why they matter and how their value can be evaluated.",
  action: "Open the Research Atlas",
  sectionNumber: "02",
  sectionTitle: "Research → Strategy → Experience → Space",
  sectionLede:
    "TLR connects research and strategic decision-making with the design of physical brand experiences. Its proposed methodology makes the reasoning behind experience recommendations explicit and translates it into actionable design principles.",
  subTitle: "Where the method is built, and where it is not",
  stages: [
    {
      n: "01",
      name: "Research",
      role: "What has been done, and what the source actually says",
      body:
        "A register of built brand experiences, each record stating its evidence level and what it does not establish.",
    },
    {
      n: "02",
      name: "Strategy",
      role: "What to build, where, and what it has to prove",
      body:
        "An approved decision framework, applied question by question, showing the rule behind every answer and stopping where the framework does not reach.",
    },
    {
      n: "03",
      name: "Measurement",
      role: "How anyone would know whether it worked",
      body:
        "Every indicator in this system is planned. Nothing has been built, nobody has been surveyed, and no commercial performance has been demonstrated.",
    },
  ],
  atlasCard: {
    status: "PARTIALLY-VERIFIED",
    title: "HOKA Base Camp",
    place: "Chamonix-Mont-Blanc, France",
    form: "Activation",
    body:
      "A two-storey timber structure on the square for race week, with a FLY LAB demo room and a history wall running the Tecton X line back to its 2022 debut.",
  },
  tool: {
    label: "Decision Tool",
    question: "What should this experience be built to prove?",
    answer: "Product understanding",
    rule: "Framework rule — an objective of product understanding with documented technical substance returns an Experience Recommendation.",
    withheld:
      "The current Framework does not specify a recommendation for this combination.",
  },
  proposal: {
    label: "S02-3 · Developed case proposal",
    recommendation:
      "Build the demonstration around what the shoe is made of, not around who wore it.",
    concept: "Cutaway Lab",
    principle:
      "One object, opened, lit from inside, with the explanation on the surface behind it.",
  },
  methods: [
    ["The Product", "What makes it different?"],
    ["The Person", "Who is it for?"],
    ["The Brand", "What does it stand for?"],
    ["The Setting", "Where does it happen?"],
    ["The Connection", "What does it ask of you?"],
  ] as [string, string][],
  caption:
    "HOKA Base Camp at dusk, UTMB Mont-Blanc 2024. From its builder's portfolio, which states no year.",
  credit: "SetSquare Creative · via joelbeeby.com",
  metaRow: [
    ["EVIDENCE", "partially-verified"],
    ["EDITION", "UTMB Mont-Blanc 2024"],
    ["PLACE", "Chamonix-Mont-Blanc, FR"],
  ] as [string, string][],
};
