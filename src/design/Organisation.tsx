/* ===========================================================================
   The organisation diagram.

   THE LINE THIS DIAGRAM WALKS

   Phase 2 asks for a spatial organisation diagram and, in the same breath,
   forbids implying a measured site plan. Those are compatible, but only if
   the drawing refuses one specific temptation: drawing boundaries.

   So there are no walls here, no footprint outline, no rectangle anything
   sits inside and no scale. Zones are circles; what is drawn between them
   is the relationship — a path a visitor takes, a line of sight, or a
   separation that has to be kept. Moving a circle two centimetres changes
   nothing about the proposal, which is the test a diagram has to pass
   before it is allowed to be called relational.

   The adjacency matrix states the same relations as a table. Both are
   here because they fail differently: a matrix is unarguable and almost
   unreadable, a diagram is readable and invites exactly the misreading
   above. Together they are honest.
   =========================================================================== */

export type LinkKind = "path" | "sight" | "apart";

export interface OrgZone {
  n: string;
  name: string;
  /** Relational position, 0–100 in each direction. Not a location. */
  at: readonly [number, number];
  /** The zone the concept turns on. */
  accent?: boolean;
  /** Drawn reserved — an option, not part of the base arrangement. */
  ghost?: boolean;
}

export interface OrgLink {
  a: string;
  b: string;
  kind: LinkKind;
}

export interface OrgSpec {
  zones: OrgZone[];
  links: OrgLink[];
  /** The organising idea, in one line. */
  reading: string;
}

const W = 520;
const HT = 300;
const PAD = 46;

function at(z: OrgZone): [number, number] {
  return [PAD + (z.at[0] / 100) * (W - PAD * 2), PAD + (z.at[1] / 100) * (HT - PAD * 2)];
}

export const LINK_MEANING: Record<LinkKind, string> = {
  path: "A visitor moves directly between the two",
  sight: "Visible from the other, without being next to it",
  apart: "Deliberately kept apart",
};

export function Organisation({ spec, compact }: { spec: OrgSpec; compact?: boolean }) {
  const byN = new Map(spec.zones.map((z) => [z.n, z]));

  return (
    <figure className={`og${compact ? " og--compact" : ""}`}>
      <svg
        className="og__svg"
        viewBox={`0 0 ${W} ${HT}`}
        role="img"
        xmlns="http://www.w3.org/2000/svg"
      >
        {spec.links.map((l, i) => {
          const za = byN.get(l.a);
          const zb = byN.get(l.b);
          if (!za || !zb) return null;
          const [ax, ay] = at(za);
          const [bx, by] = at(zb);
          const mx = (ax + bx) / 2;
          const my = (ay + by) / 2;
          return (
            <g key={i} className={`og__link og__link--${l.kind}`}>
              <path d={`M${ax} ${ay} L${bx} ${by}`} />
              {l.kind === "apart" && (
                <g className="og__cross">
                  <path d={`M${mx - 6} ${my - 6} L${mx + 6} ${my + 6}`} />
                  <path d={`M${mx + 6} ${my - 6} L${mx - 6} ${my + 6}`} />
                </g>
              )}
            </g>
          );
        })}

        {spec.zones.map((z) => {
          const [x, y] = at(z);
          const cls = `og__zone${z.accent ? " og__zone--on" : ""}${
            z.ghost ? " og__zone--ghost" : ""
          }`;
          return (
            <g key={z.n} className={cls}>
              <circle cx={x} cy={y} r={19} />
              <text className="og__n" x={x} y={y + 4} textAnchor="middle">
                {z.n}
              </text>
              <text className="og__name" x={x} y={y + 36} textAnchor="middle">
                {z.name}
              </text>
            </g>
          );
        })}

        <text className="og__stamp" x={10} y={HT - 8}>
          Organisation diagram / relational / not a plan / no dimensions
        </text>
      </svg>
      <figcaption className="og__reading">{spec.reading}</figcaption>
    </figure>
  );
}

/* ---- Footprint alternatives ----------------------------------------------
   The same programme at two sizes. Phase 2 asks for a compact and an
   expanded alternative, and the honest way to show that without inventing
   a footprint is to show what the *organisation* does when there is less
   room: which zones merge, which are dropped, which relation is the one
   that must survive. */

export interface FootprintOption {
  label: string;
  /** What this version gives up, or gains. */
  note: string;
  spec: OrgSpec;
}

export function Footprints({ options }: { options: FootprintOption[] }) {
  return (
    <div className="fp">
      {options.map((o) => (
        <div key={o.label} className="fp__col">
          <p className="fp__label">{o.label}</p>
          <Organisation spec={o.spec} compact />
          <p className="fp__note">{o.note}</p>
        </div>
      ))}
    </div>
  );
}

export function OrganisationKey() {
  return (
    <ul className="og-key">
      {(Object.keys(LINK_MEANING) as LinkKind[]).map((k) => (
        <li key={k}>
          <svg className="og-key__sw" viewBox="0 0 28 10" aria-hidden>
            <g className={`og__link og__link--${k}`}>
              <path d="M2 5 L26 5" />
            </g>
          </svg>
          {LINK_MEANING[k]}
        </li>
      ))}
    </ul>
  );
}
