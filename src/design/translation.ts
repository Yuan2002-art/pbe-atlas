/* ===========================================================================
   Five ways to design an experience.

   WHAT THIS IS

   A strategy says what an experience has to achieve. These five are the
   starting points a designer works from to turn that into something a
   visitor can see, touch or join.

   THE NAMES CHANGED, AND THE OLD ONES STAYED

   The owner judged "Product-driven · Behaviour-driven · Brand-driven ·
   Context-driven · Social-driven" unnecessarily academic for a public page,
   and she is right: they are the names of a taxonomy, and a taxonomy is a
   thing a reader has to be taught before it helps them. So each method now
   leads with a plain name and the question it asks — The Product, what
   makes it different? — and keeps its methodological label underneath.

   Both are kept because they do different jobs. The plain name is what a
   client reads; the methodological label is what a case, a handoff and the
   Methodology page refer to, and renaming those would break every record
   that cites them. `id` never changes either way.

   WHAT THIS IS NOT, AND THE DISTINCTION IS LOAD-BEARING

   They are not engine inputs, not framework rules and not an automatic
   mapping. They are not five layers and they are not mutually exclusive:
   most experiences use two or three, and the combination is the design
   decision. Nothing derives a method from an objective, and no page here
   picks one on a case's behalf. A case carries the methods its approved
   handoff assigns it; where no handoff has assigned any, the case says so
   rather than being given a plausible set.
   =========================================================================== */

export type MethodId = "product" | "behaviour" | "brand" | "context" | "social";

export interface TranslationMethod {
  id: MethodId;
  /** The public name — what a client reads first. */
  plain: string;
  /** The question this way of working asks. */
  question: string;
  /** The methodological label, retained for handoffs and Methodology. */
  name: string;
  /** The visual idea the diagram draws. */
  figure: string;
  /** One simple sentence: what it does with the strategy. */
  line: string;
  /** How it shows up in a space. */
  how: string;
  /** One concrete design example. A design illustration of the method, not
   *  a proposal for any case and not a record of anything built. */
  example: string;
  /** The failure it is prone to, stated so the set is usable rather than
   *  decorative. A method with no downside is a slogan. */
  risk: string;
}

export const METHODS: TranslationMethod[] = [
  {
    id: "product",
    plain: "The Product",
    question: "What makes it different?",
    name: "Product-driven",
    figure: "Exploded components and layers",
    line: "Open the product up and let it be the exhibit.",
    how: "Sections, cutaways, separated layers and named parts, handled rather than described.",
    example:
      "A running shoe cut in half on a tray, with the foam, the plate and the outsole laid out beside it to pick up.",
    risk: "Reads as a trade stand when the parts are shown without the question they answer.",
  },
  {
    id: "behaviour",
    plain: "The Person",
    question: "What can people do?",
    name: "Behaviour-driven",
    figure: "Movement and interaction sequence",
    line: "Let the visitor's own movement carry the explanation.",
    how: "A sequence of actions — try, compare, choose, test — arranged so the order does the teaching.",
    example:
      "A short route where you try one shoe, then another, then say which felt steadier. The comparison is the exhibit.",
    risk: "Becomes a queue when the sequence is longer than the attention it asks for.",
  },
  {
    id: "brand",
    plain: "The Brand",
    question: "What makes it feel like us?",
    name: "Brand-driven",
    figure: "Identity and material/form composition",
    line: "Build it from what the brand already is.",
    how: "Form, material, colour and proportion drawn from what the brand already is, not applied as graphics.",
    example:
      "A room made from the brand's own materials at wall size — the same mesh, the same seam, the same finish it puts in its products.",
    risk: "Decorates. A brand world that explains nothing is an advertisement with walls.",
  },
  {
    id: "context",
    plain: "The Setting",
    question: "Why here? Why now?",
    name: "Context-driven",
    figure: "Environment and site relationships",
    line: "Use the place and the moment as part of the argument.",
    how: "Terrain, weather, the route, the building and what is next door, brought inside the design.",
    example:
      "A mat of wet, loose ground you have to cross to reach a dry bench — because the product is about wet, loose ground.",
    risk: "Depends on conditions nobody controls, so the design has to work on the day it rains.",
  },
  {
    id: "social",
    plain: "The Connection",
    question: "How can people come together?",
    name: "Social-driven",
    figure: "Nodes, gathering and interaction networks",
    line: "Put people in the room and let the experience happen between them.",
    how: "Gathering points, shared tables, sessions and the paths between them.",
    example:
      "A table with nothing on display, and three sessions a day that fill it.",
    risk: "Needs a crowd. At a quiet hour an empty social space says the opposite of what it meant.",
  },
];

/** The public heading for the set. */
export const METHODS_HEADING = "Five ways to design an experience.";

/** What the set is, said once and quoted wherever the five appear. */
export const METHODS_NOTE =
  "Creative starting points, not five strategic layers and not rules the Decision Tool applies. Most experiences use two or three, and which ones is a design decision.";

export function methodById(id: MethodId): TranslationMethod {
  const m = METHODS.find((x) => x.id === id);
  if (!m) throw new Error(`Unknown translation method: ${id}`);
  return m;
}

/* ---- A case's selection ---------------------------------------------------
   Four states, and the difference between them is the point:

     approved    the handoff assigns these methods
     design      the owner named them in a creative brief, for a design
                 exploration rather than for a case
     proposed    a reading of approved content, marked as a reading
     awaiting    no assignment has been supplied, and none is invented

   `awaiting` is the default for every *case* on the site. The Experience
   Translation vocabulary arrived with the Phase 2 brief and the research
   handoffs that would assign it to a case have not. The design
   explorations under `design/concepts/` are the exception, and only
   because the owner's brief names their methods itself. */

export type SelectionStatus = "approved" | "design" | "proposed" | "awaiting";

export interface MethodSelection {
  status: SelectionStatus;
  /** Empty where the status is `awaiting`. */
  ids: MethodId[];
  /** What the selection rests on, or what it is waiting for. */
  note: string;
}

export const SELECTION_LABEL: Record<SelectionStatus, string> = {
  approved: "Assigned by the approved handoff",
  design: "Named in the owner's creative brief — a design exploration",
  proposed: "Proposed reading — not yet approved",
  awaiting: "Awaiting the approved handoff",
};
