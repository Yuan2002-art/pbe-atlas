/* ===========================================================================
   Adjacency, as data.

   The shape lives apart from the component that draws it, so a case file
   can carry adjacency without importing a React component to describe
   itself. Same reason `case-types.ts` holds no JSX.
   =========================================================================== */

export type Relation = "direct" | "near" | "apart";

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
  apart: "✕",
};

export const RELATION_MEANING: Record<Relation, string> = {
  direct: "Directly adjacent — one follows the other without a detour",
  near: "Within sight or a few steps",
  apart: "Deliberately kept apart",
};
