import Link from "next/link";

import type { Slot } from "./assets";

/* Shared furniture for the prototypes. Presentation only — no engine, no
   data writes, nothing that could reach the live site. */

const STAGES = [
  { n: "01", label: "Describe", href: "/prototype/studio" },
  { n: "02", label: "Refine", href: "/prototype/studio/refine" },
  { n: "03", label: "Discover", href: "/prototype/studio/discover" },
];

export function Shell({
  stage,
  label,
  note,
  children,
}: {
  stage?: string;
  label?: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="pr-page">
      <div className="pr-head">
        <Link href="/prototype" className="pr-back">
          ← Prototypes
        </Link>
        {stage && (
          <p className="pr-stage">
            Stage {stage} — {label}
          </p>
        )}
        {note && <p className="pr-stage__note">{note}</p>}
        {stage && (
          <nav className="pr-stages" aria-label="Stages">
            {STAGES.map((s) => (
              <Link
                key={s.n}
                href={s.href}
                className={`pr-stages__item${s.n === stage ? " pr-stages__item--on" : ""}`}
              >
                {s.n} {s.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
      {children}
    </div>
  );
}

/** The device frame the reference screenshots are composed inside. */
export function Frame({
  dark,
  children,
}: {
  dark?: boolean;
  children: React.ReactNode;
}) {
  return <div className={`pr-frame${dark ? " pr-frame--dark" : ""}`}>{children}</div>;
}

/** An image slot: a held Atlas photograph, or a labelled reservation.
 *
 *  A reservation is never a grey rectangle pretending to be a picture. It
 *  prints what the slot is for and what has to arrive with the file, so the
 *  composition is legible and the gap is commissionable. */
export function SlotImage({
  slot,
  ratio,
  mono,
}: {
  slot: Slot | null;
  ratio: string;
  mono?: boolean;
}) {
  if (slot && slot.kind === "held") {
    return (
      <figure className="pr-plate" style={{ aspectRatio: ratio }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slot.src}
          alt={slot.caption}
          loading="lazy"
          className={mono ? "pr-mono" : undefined}
        />
        <figcaption className="pr-plate__credit">{slot.credit}</figcaption>
      </figure>
    );
  }

  if (!slot) return <div className="pr-plate pr-plate--empty" style={{ aspectRatio: ratio }} />;

  return (
    <div className="pr-reserved" style={{ aspectRatio: ratio }}>
      <span className="pr-reserved__tag">Image slot reserved</span>
      <span className="pr-reserved__purpose">{slot.purpose}</span>
      <span className="pr-reserved__spec">{slot.spec}</span>
      <span className="pr-reserved__needs">{slot.needs}</span>
    </div>
  );
}
