/* ===========================================================================
   Experience Translation — five design methods.

   WHAT THIS IS

   A strategy says what an experience has to achieve. A design method says
   how that gets turned into something a visitor can see, touch or join.
   These five are the methods TLR draws on, named so that a case can say
   which ones it used and a reader can see the difference between them.

   WHAT THIS IS NOT, AND THE DISTINCTION IS LOAD-BEARING

   They are not engine inputs, not framework rules and not an automatic
   mapping. Nothing derives a method from an objective, and no page here
   picks one on a case's behalf. A case carries the methods its approved
   handoff assigns it; where no handoff has assigned any, the case says so
   rather than being given a plausible set.

   The vocabulary is the owner's, from the Phase 2 brief, and lives in data
   for the same reason the Atlas's vocabularies do: the diagrams, the case
   pages and the method page all read it from here.
   =========================================================================== */

export type MethodId = "product" | "behaviour" | "brand" | "context" | "social";

export interface TranslationMethod {
  id: MethodId;
  /** The public name, as the owner names it. */
  name: string;
  /** The visual idea the diagram draws. */
  figure: string;
  /** One line: what the method does with the strategy. */
  line: string;
  /** How it shows up in a space. */
  how: string;
  /** The failure it is prone to, stated so the set is usable rather than
   *  decorative. A method with no downside is a slogan. */
  risk: string;
}

export const METHODS: TranslationMethod[] = [
  {
    id: "product",
    name: "Product-driven",
    figure: "Exploded components and layers",
    line: "The product is opened up and becomes the exhibit.",
    how: "Sections, cutaways, separated layers and named parts, handled rather than described.",
    risk: "Reads as a trade stand when the parts are shown without the question they answer.",
  },
  {
    id: "behaviour",
    name: "Behaviour-driven",
    figure: "Movement and interaction sequence",
    line: "The visitor's own movement carries the explanation.",
    how: "A sequence of actions — try, compare, choose, test — arranged so the order does the teaching.",
    risk: "Becomes a queue when the sequence is longer than the attention it asks for.",
  },
  {
    id: "brand",
    name: "Brand-driven",
    figure: "Identity and material/form composition",
    line: "The brand's own language becomes the physical material.",
    how: "Form, material, colour and proportion drawn from what the brand already is, not applied as graphics.",
    risk: "Decorates. A brand world that explains nothing is an advertisement with walls.",
  },
  {
    id: "context",
    name: "Context-driven",
    figure: "Environment and site relationships",
    line: "The place the experience sits in is used as part of the argument.",
    how: "Terrain, weather, the route, the building and what is next door, brought inside the design.",
    risk: "Depends on conditions nobody controls, so the design has to work on the day it rains.",
  },
  {
    id: "social",
    name: "Social-driven",
    figure: "Nodes, gathering and interaction networks",
    line: "People are the medium: the experience happens between them.",
    how: "Gathering points, shared tables, sessions and the paths between them.",
    risk: "Needs a crowd. At a quiet hour an empty social space says the opposite of what it meant.",
  },
];

export function methodById(id: MethodId): TranslationMethod {
  const m = METHODS.find((x) => x.id === id);
  if (!m) throw new Error(`Unknown translation method: ${id}`);
  return m;
}

/* ---- A case's selection ---------------------------------------------------
   Three states, and the difference between them is the point:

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
