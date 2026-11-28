import {
  RELATION_MARK,
  RELATION_MEANING,
  type Adjacency,
  type AdjacencyRelation,
  type Relation,
} from "@/design/adjacency";
import type { Node } from "@/scenarios/case-types";

/* ===========================================================================
   Programme / adjacency — as a matrix, on purpose.

   WHY A MATRIX AND NOT A PLAN

   An adjacency diagram drawn as boxes in space looks like a floor plan,
   and the moment it looks like a plan a reader starts measuring it. None
   of these projects has a site, a footprint or a dimension: the HOKA 2027
   allocation is unpublished, the Arc'teryx store plan is unknown, the Nike
   venue is hypothetical. A matrix states which zones need to be together
   and which must be kept apart, and states nothing whatever about where
   they are or how big they are. It cannot be mistaken for geometry.

   WHERE THE RELATIONS COME FROM

   Two places, and the diagram says which. Sequence adjacency is derived
   from the case's own journey — consecutive steps are adjacent because the
   journey says they follow one another. Everything else is read from the
   approved programme, where the programme states a relation in words
   ("facing the entrance", "beside zone 3", "away from checkout"). Nothing
   is inferred from what a layout might conveniently be.
   =========================================================================== */

const MARK = RELATION_MARK;
const MEANING = RELATION_MEANING;

export function AdjacencyMatrix({
  nodes,
  adjacency,
}: {
  nodes: Node[];
  adjacency: Adjacency;
}) {
  /* Sequence first, then the stated relations on top of it — so a
     programme that says two consecutive zones must be kept apart wins
     over the assumption that consecutive means adjacent. */
  const derived: AdjacencyRelation[] = [];
  const main = nodes.filter((n) => !n.optional);
  main.forEach((n, i) => {
    if (i > 0) derived.push({ a: main[i - 1].n, b: n.n, kind: "direct" });
  });
  nodes.forEach((n, idx) => {
    if (!n.optional) return;
    const before = nodes[idx - 1];
    if (before) derived.push({ a: before.n, b: n.n, kind: "direct" });
    if (n.rejoinsAt) derived.push({ a: n.n, b: n.rejoinsAt, kind: "direct" });
  });

  const key = (a: string, b: string) => [a, b].sort().join("|");
  const map = new Map<string, AdjacencyRelation>();
  derived.forEach((r) => map.set(key(r.a, r.b), r));
  adjacency.relations.forEach((r) => map.set(key(r.a, r.b), r));

  const used = new Set<Relation>();
  map.forEach((r) => used.add(r.kind));

  const rows = nodes.slice(1);
  const cols = nodes.slice(0, -1);

  return (
    <div className="ad">
      <div className="ad__wrap">
        <table className="ad__m">
          <caption className="ad__cap">
            Which zones need to be together, and which must be kept apart.
            Adjacency only — no plan, no dimensions, no site.
          </caption>
          <thead>
            <tr>
              <th scope="col" className="ad__corner">
                <span className="sr-only">Zone</span>
              </th>
              {cols.map((c) => (
                <th key={c.n} scope="col" className="ad__colhead">
                  <abbr title={c.name}>{c.n}</abbr>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, ri) => (
              <tr key={r.n}>
                <th scope="row" className="ad__rowhead">
                  <span className="ad__rowhead-n">{r.n}</span>
                  <span className="ad__rowhead-name">{r.name}</span>
                </th>
                {cols.map((c, ci) => {
                  if (ci > ri) return <td key={c.n} className="ad__void" />;
                  const rel = map.get(key(r.n, c.n));
                  return (
                    <td
                      key={c.n}
                      className={`ad__cell${rel ? ` ad__cell--${rel.kind}` : ""}`}
                      title={
                        rel
                          ? `${c.name} / ${r.name} — ${MEANING[rel.kind]}${
                              rel.why ? `. ${rel.why}` : ""
                            }`
                          : undefined
                      }
                    >
                      {rel ? (
                        <>
                          <span aria-hidden>{MARK[rel.kind]}</span>
                          <span className="sr-only">
                            {c.name} and {r.name}: {MEANING[rel.kind]}
                          </span>
                        </>
                      ) : (
                        <span className="sr-only">
                          {c.name} and {r.name}: no stated requirement
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="ad__key">
        {(Object.keys(MARK) as Relation[]).map((k) => (
          <li key={k} className={`ad__key-item${used.has(k) ? "" : " ad__key-item--unused"}`}>
            <span className={`ad__key-mark ad__cell--${k}`} aria-hidden>
              {MARK[k]}
            </span>
            {MEANING[k]}
            {!used.has(k) && <span className="ad__key-off"> — not used here</span>}
          </li>
        ))}
      </ul>

      <p className="ad__basis">{adjacency.basis}</p>
    </div>
  );
}
