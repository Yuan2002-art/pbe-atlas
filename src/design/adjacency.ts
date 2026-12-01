/* ===========================================================================
   Adjacency, as data.

   The shape lives apart from the component that draws it, so a case file
   can carry adjacency without importing a React component to describe
   itself. Same reason `case-types.ts` holds no JSX.
   =========================================================================== */

/* FOUR KINDS, AND THEY WERE ONE. The matrix used to derive a relation
   from the journey — two consecutive steps were recorded as physically
   adjacent — which reads a sequence in time as a position in space. They
   are different claims: a visitor can walk from the first thing to the
   last without the two ever standing near each other, and a distributed
   case has steps in four different buildings. So the kinds are named
   apart, and a journey edge now produces `sequence` and nothing else. */
export type Relation =
  /** Physically next to each other, as the approved programme states. */
  | "direct"
  /** Within sight or a few steps — proximity, not adjacency. */
  | "near"
  /** One follows the other in the visit. Says nothing about where. */
  | "sequence"
  /** Different places entirely: separate rooms, venues or neighbourhoods. */
  | "distributed"
  /** Deliberately kept apart. */
  | "apart";

export interface AdjacencyRelation {
  /** Node numbers, as the case's own journey numbers them. */
  a: string;
  b: string;
  kind: Relation;
  /** The approved wording the relation was read from. */
  why?: string;
}

export interface Adjacency {
  relations: AdjacencyRelation[];
  /** What the relations were read from, printed under the matrix. */
  basis: string;
}

export const RELATION_MARK: Record<Relation, string> = {
  direct: "●",
  near: "○",
  sequence: "→",
  distributed: "⋯",
  apart: "✕",
};

export const RELATION_MEANING: Record<Relation, string> = {
  direct: "Physically adjacent — the programme says the two touch",
  near: "Within sight or a few steps",
  sequence:
    "In sequence — one follows the other in the visit, which says nothing about where either stands",
  distributed: "Different places — separate rooms, venues or neighbourhoods",
  apart: "Deliberately kept apart",
};
