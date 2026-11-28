/* ===========================================================================
   The awaiting state.

   WHY IT IS A COMPONENT AND NOT A SENTENCE

   Phase 2 builds the structure of several things whose content has not been
   handed over. Every one of those gaps has to look like a gap — the same
   gap, everywhere, so a reader learns the mark once and a developer cannot
   quietly fill one in with plausible wording.

   It draws as a ruled, unfilled box: visibly reserved, visibly empty, and
   never styled to look like content. What is missing is named, and so is
   what would supply it.
   =========================================================================== */

export function Awaiting({
  what,
  needs,
  compact,
}: {
  /** What is missing, in the system's own words. */
  what: string;
  /** What would supply it. */
  needs?: string;
  compact?: boolean;
}) {
  return (
    <div className={`xa${compact ? " xa--compact" : ""}`}>
      <p className="xa__label">Awaiting approved content</p>
      <p className="xa__what">{what}</p>
      {needs && <p className="xa__needs">{needs}</p>}
    </div>
  );
}
