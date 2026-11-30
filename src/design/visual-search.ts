/* ===========================================================================
   Visual search — and why it is a module of its own.

   `references.ts` resolves a reference against the Atlas, which means it
   imports `queries.ts`, which imports the one file on this site that
   touches the filesystem. The "Find visual references" control is a client
   component, so anything it imports is pulled into the browser bundle —
   and a browser bundle that transitively reaches `node:fs` does not build.

   So the keyword derivation and the provider list, which need nothing but
   strings, live here where both sides can have them.
   =========================================================================== */

/* ===========================================================================
   Visual search keywords.

   P4's first half, and the half that needs no API, no credentials and no
   network: turning an approved recommendation into the words you would
   actually type into an image search. It is a pure function over fields
   that are already public on the page — nothing confidential is involved,
   because nothing confidential is passed in.

   The second half — retrieval — is not implemented. See
   `VISUAL-REFERENCE-FEASIBILITY.md`: it needs provider credentials and a
   server route, and the brief is explicit that a search must never be
   simulated with invented results. So this produces the query and hands it
   to the person, who opens it themselves.
   =========================================================================== */

export interface KeywordInput {
  /** What the installation is, in the designer's words. */
  concept: string;
  /** The elements it is made of. */
  elements: string[];
  /** The kind of setting. */
  setting: string[];
}

/** Words that are precise in a strategy and useless in an image search. */
const STOP = new Set([
  "the", "a", "an", "and", "or", "of", "in", "on", "at", "to", "for", "with",
  "that", "this", "it", "is", "are", "be", "as", "by", "from", "into", "than",
  "then", "them", "they", "you", "your", "our", "its", "one", "two", "three",
  "what", "which", "where", "when", "how", "why", "not", "no", "but", "so",
  "own", "same", "each", "every", "any", "all", "more", "most", "less",
  "visitor", "visitors", "brand", "experience", "design", "designed",
]);

const KEEP_MIN = 4;

export function visualKeywords(input: KeywordInput): string[] {
  const out: string[] = [];
  const seen = new Set<string>();

  /* Multi-word phrases first and unsplit: "shared worktable" is a search
     and "shared" plus "worktable" is two worse ones. */
  for (const phrase of [...input.elements, ...input.setting]) {
    const p = phrase.trim().toLowerCase();
    if (p && !seen.has(p)) {
      seen.add(p);
      out.push(p);
    }
  }

  for (const word of input.concept.toLowerCase().split(/[^a-z-]+/)) {
    if (word.length < KEEP_MIN || STOP.has(word) || seen.has(word)) continue;
    seen.add(word);
    out.push(word);
  }

  return out.slice(0, 12);
}

/** The provider's own search page for a set of keywords. User-triggered,
 *  opened by the person, so no request leaves this site on its own and no
 *  credential is involved. */
export const PROVIDERS = [
  {
    id: "commons",
    name: "Wikimedia Commons",
    note: "Freely licensed. Attribution required, licence varies per file.",
    url: (q: string) =>
      `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(q)}&title=Special:MediaSearch&type=image`,
  },
  {
    id: "unsplash",
    name: "Unsplash",
    note: "Unsplash Licence. Free to use; attribution requested, not required.",
    url: (q: string) => `https://unsplash.com/s/photos/${encodeURIComponent(q)}`,
  },
] as const;
