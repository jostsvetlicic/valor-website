/**
 * VALOR, feature flags.
 *
 * A section behind a flag renders nothing until the real content exists.
 * Nothing is ever faked or mocked, flip a flag to true only once you have
 * the genuine content (real reviews, real project screenshots, real logos).
 */

/**
 * True on localhost and on Vercel preview builds, never on the live site
 * (set in next.config.ts). A flag set to IS_PREVIEW shows its content to the
 * owner for review while the live site keeps rendering nothing.
 */
export const IS_PREVIEW = process.env.NEXT_PUBLIC_PREVIEW === "1";

/**
 * The owner's yes to publishing the /solutions references. While false they
 * show on the preview and localhost only, each marked "Preview only".
 * // TODO: real content required, the owner's yes for each reference
 */
const SOLUTION_REFERENCES_APPROVED = false;

/** True while the /solutions references are visible only because this is a preview. */
export const REFERENCES_PREVIEW_ONLY = !SOLUTION_REFERENCES_APPROVED && IS_PREVIEW;

export const FEATURES = {
  // References & reviews. Renders nothing while false.
  // Flip to true only when real reviews exist. // TODO: real content required
  reviews: false,

  // "Selected builds" strip below the hero (real project screenshots).
  // Renders nothing while false OR while content/builds.ts is empty.
  // // TODO: real content required
  selectedBuilds: false,

  // Client logo ticker below the hero. Renders nothing while false OR while
  // content/brands.ts is empty. On since 11 Nov 2026: the owner confirmed
  // every listed client agreed to be named. Names show as wordmarks until
  // logo files are added. // TODO: real content required, client logo files
  brandLogos: true,

  // Founder welcome video on the homepage. Off at launch until the music bed
  // ("Bubbles Drop", Cosmonkey) is licensed or replaced.
  // TODO: real content required, music licence
  welcomeFilm: false,

  // "What we've built" case cards. Off until the owner confirms the built and
  // result text in content/references.ts is real and approved for publishing.
  // // TODO: real content required
  references: false,

  // /solutions client references (Nuanu, Jakarta pilot, NDA work, etc.), from
  // the owner's source pages. Shown on the preview and localhost only, so the
  // owner can review them; the live site renders none until VALOR confirms it
  // may claim each one (SOLUTION_REFERENCES_APPROVED above).
  solutionReferences: SOLUTION_REFERENCES_APPROVED || IS_PREVIEW,

  // Partner network block in the team section (CoreUnlock, InternumAI).
  // Off: the site presents VALOR as one team (owner's call, October 2026).
  partners: false,

  // "Official partners" moving strip on the homepage (content/officialPartners).
  // Only switch on once VALOR's partner status is confirmed in writing and the
  // official badge files are in /public. Previewed on localhost while off.
  // // TODO: real content required
  officialPartners: false,
} as const;
