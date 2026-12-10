// Step 1: find the chunks that best match a question.
import { cosine, embed } from "./embedding.ts";
import type { HandbookChunk } from "./handbook.ts";

export interface Hit {
  chunk: HandbookChunk;
  /** cosine(embed(question), embed(`${chunk.title}\n${chunk.text}`)) */
  score: number;
}

export interface RetrieveOptions {
  /** The most chunks to return: a whole number, at least 1. */
  k: number;
  /** Chunks scoring below this are never returned. */
  minScore: number;
}

/**
 * Scores every chunk against the question and returns the best `k` that score at least
 * `minScore`, highest first. Equal scores are ordered by chunk id (A to Z), so results are stable.
 * A k that isn't a whole number of at least 1 throws a RangeError.
 */
export function retrieve(
  question: string,
  chunks: HandbookChunk[],
  options: RetrieveOptions,
): Hit[] {
  // TODO: score, filter, sort and cut.
  void question;
  void chunks;
  void options;
  void cosine;
  void embed;
  throw new Error("retrieve isn't built yet");
}
