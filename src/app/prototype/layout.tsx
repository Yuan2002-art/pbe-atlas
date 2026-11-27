import type { Metadata } from "next";

/* ===========================================================================
   DESIGN PROTOTYPES — for visual approval, not for release.

   These routes exist so the owner can see and click the proposed v0.4
   direction in a real browser before another full implementation is built.
   They are deliberately kept apart from the live site:

   - Their own layout, with no site header or footer, because the approved
     references show a standalone application rather than a page inside the
     Atlas's chrome.
   - Their own `pr-` class family, so nothing here can move a pixel on `/`,
     `/studio`, `/scenarios` or any research route.
   - No engine calls and no data writes. Where a value appears it is either
     an approved demonstration input or a label, and the page says which.

   v0.3 stays exactly as it is and remains recoverable at its own preview.

   WHAT THESE PROTOTYPES MAY NOT DO

   Invent an engine output, invent a recommendation, or present an
   illustrative photograph as documented evidence. Where an image is needed
   that the Atlas does not hold, the slot is drawn as a labelled reservation
   with its specification printed in it — see `assets.ts` for the manifest.
   =========================================================================== */

export const metadata: Metadata = {
  title: "Prototype",
  robots: { index: false, follow: false },
};

export default function PrototypeLayout({ children }: { children: React.ReactNode }) {
  return <div className="pr-root">{children}</div>;
}
