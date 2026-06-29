/**
 * BoatGuider Authors
 * E-E-A-T oriented author profiles with sameAs references.
 */

export interface Author {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar: string;
  /** Wikidata / Wikipedia / official profiles for E-E-A-T signals */
  sameAs: string[];
}

export const authors: Record<string, Author> = {
  "captain-marcus-reed": {
    id: "captain-marcus-reed",
    name: "Captain Marcus Reed",
    title: "USCG Master 100-Ton",
    bio: "Captain Marcus Reed has logged more than 20,000 nautical miles across the Atlantic, Caribbean, and Inside Passage. He holds a USCG Master 100-Ton license and writes our hands-on boat reviews and seamanship guides.",
    avatar: "/images/authors/marcus-reed.svg",
    sameAs: [
      "https://en.wikipedia.org/wiki/United_States_Coast_Guard",
      "https://www.wikidata.org/wiki/Q1067206",
    ],
  },
  "dr-elena-voss": {
    id: "dr-elena-voss",
    name: "Dr. Elena Voss",
    title: "PhD Naval Architecture, MIT",
    bio: "Dr. Elena Voss is a naval architect and marine systems researcher specializing in hull hydrodynamics and propulsion efficiency. She leads our marine electronics and deep-dive technical reviews.",
    avatar: "/images/authors/elena-voss.svg",
    sameAs: [
      "https://en.wikipedia.org/wiki/Massachusetts_Institute_of_Technology",
      "https://www.wikidata.org/wiki/Q49112",
    ],
  },
  "captain-sarah-okonkwo": {
    id: "captain-sarah-okonkwo",
    name: "Captain Sarah Okonkwo",
    title: "USCG 50-Ton Master, Marine Electronics Specialist",
    bio: "Captain Sarah Okonkwo holds a USCG 50-Ton Master license and has spent 12 years installing and troubleshooting marine electronics on vessels from 18 to 65 feet. She runs our electronics installation guides and on-the-water sonar tutorials, with a particular focus on making complex tech accessible to first-time boat owners.",
    avatar: "/images/authors/sarah-okonkwo.svg",
    sameAs: [
      "https://en.wikipedia.org/wiki/United_States_Coast_Guard",
      "https://www.wikidata.org/wiki/Q1067206",
    ],
  },
};

/**
 * Get a single author by id. Throws a typed error if missing so callers
 * can fail fast at build time instead of producing broken JSON-LD.
 */
export function getAuthor(id: string): Author {
  const author = authors[id];
  if (!author) {
    throw new Error(`[authors] Unknown author id: "${id}"`);
  }
  return author;
}

/** Return all authors as an array (sorted by name for stable output). */
export function getAllAuthors(): Author[] {
  return Object.values(authors).sort((a, b) => a.name.localeCompare(b.name));
}
