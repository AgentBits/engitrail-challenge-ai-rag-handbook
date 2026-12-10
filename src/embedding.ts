// A tiny, deterministic stand-in for an embedding model. It's finished: you don't need to change it.
//
// Real embeddings capture meaning; this one hashes words into a fixed-size vector (a "hashed bag of
// words"), so texts that share words score higher. It's enough to make retrieval testable without
// a paid model, and every run gives the same numbers.

export const DIMENSIONS = 1024;

const STOPWORDS = new Set(
  (
    "a an and are as at be before by can do does for from get has have how i if in is it its " +
    "many may much my no not of on or our should so that the their there this to up was we what " +
    "when where which who will with would you your"
  ).split(" "),
);

/** A very rough plural remover: "salaries" -> "salary", "days" -> "day", "class" stays. */
function singular(w: string): string {
  if (w.length > 4 && w.endsWith("ies")) return `${w.slice(0, -3)}y`;
  if (w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
  return w;
}

/** Lower-case words, without stopwords, made singular: "Days off?" -> ["day", "off"]. */
export function words(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter((w) => !STOPWORDS.has(w))
    .map(singular);
}

function hash(word: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < word.length; i++) {
    h ^= word.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0) % DIMENSIONS;
}

/** A unit-length vector for `text`, or all zeros when it has no words. */
export function embed(text: string): number[] {
  const v = new Array<number>(DIMENSIONS).fill(0);
  for (const w of words(text)) v[hash(w)] += 1;
  const norm = Math.hypot(...v);
  return norm === 0 ? v : v.map((x) => x / norm);
}

/** Cosine similarity of two vectors of the same length; 0 when either is all zeros. */
export function cosine(a: number[], b: number[]): number {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  return na === 0 || nb === 0 ? 0 : dot / Math.sqrt(na * nb);
}
