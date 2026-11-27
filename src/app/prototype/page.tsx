import Link from "next/link";

import { OUTSTANDING } from "./assets";

/* The index. A contact sheet for the five prototypes, plus the list of
   images that have to be licensed before any of this can ship. */

const SCREENS = [
  { href: "/prototype/company", n: "A", title: "Company Profile", sub: "First viewport" },
  { href: "/prototype/studio", n: "B", title: "Studio — Describe", sub: "Stage 01 · dark" },
  { href: "/prototype/studio/refine", n: "C", title: "Studio — Refine", sub: "Stage 02 · dark" },
  { href: "/prototype/studio/discover", n: "D", title: "Studio — Discover", sub: "Stage 03 · light" },
  { href: "/prototype/scenarios", n: "E", title: "Scenario Portfolio", sub: "Landing" },
];

export default function PrototypeIndex() {
  return (
    <div className="pr-page">
      <div className="pr-head">
        <p className="pr-stage">TLR v0.4 — design prototypes</p>
        <p className="pr-stage__note">
          For visual approval. Nothing here is released: v0.3 is untouched and still
          live at its own preview, and these screens make no engine calls.
        </p>
      </div>

      <div className="pr-index">
        {SCREENS.map((s) => (
          <Link key={s.href} href={s.href} className="pr-index__item">
            <span className="pr-index__n">{s.n}</span>
            <span className="pr-index__title">{s.title}</span>
            <span className="pr-index__sub">{s.sub}</span>
          </Link>
        ))}
      </div>

      <section className="pr-manifest">
        <p className="pr-manifest__title">Image slots to be supplied</p>
        {OUTSTANDING.map((a) => (
          <div key={a.id} className="pr-manifest__row">
            <span className="pr-manifest__id">{a.id}</span>
            <span className="pr-manifest__purpose">{a.purpose}</span>
            <span className="pr-manifest__spec">{a.spec}</span>
            <span className="pr-manifest__needs">{a.needs}</span>
          </div>
        ))}
        <p className="pr-manifest__note">
          The Atlas holds no Formula 1 photography and the frozen Research Core has no
          F1 records. Rather than attach a real credit to an unrelated picture or an
          uncredited one to this case, both slots are reserved and specified.
        </p>
      </section>
    </div>
  );
}
