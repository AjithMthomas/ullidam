/** Straight apostrophes in stored text become typographic ones on the page. */
export const curly = (text: string) => text.replace(/'/g, "’");

/**
 * "fear of social situations (social anxiety)" becomes the plain words and the
 * clinical name, when the whole text ends in one bracket and has no other.
 */
export function splitTerm(text: string): { plain: string; term?: string } {
  const match = /^([^()]+) \(([^()]+)\)$/.exec(text);
  return match ? { plain: match[1], term: match[2] } : { plain: text };
}
