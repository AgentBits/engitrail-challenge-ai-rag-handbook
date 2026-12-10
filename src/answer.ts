// Step 3: retrieve, ask the model, and check that the answer cites real sources.
import { callModel, type ModelOptions } from "./model.ts";
import { loadHandbook, type HandbookChunk } from "./handbook.ts";
import { retrieve, type Hit } from "./retrieve.ts";
import { buildPrompt, NOT_IN_HANDBOOK } from "./prompt.ts";

export const DEFAULT_K = 3;
export const DEFAULT_MIN_SCORE = 0.2;

export interface AnswerOptions extends ModelOptions {
  /** Default: loadHandbook(). */
  chunks?: HandbookChunk[];
  /** Default: DEFAULT_K. */
  k?: number;
  /** Default: DEFAULT_MIN_SCORE. */
  minScore?: number;
}

export interface Citation {
  /** The source number the model used, for example 2 for [2]. */
  n: number;
  chunkId: string;
  title: string;
}

export type RefusalReason =
  | "no_relevant_sources" // no chunk scored at least minScore: the model was never asked
  | "not_in_sources" // the model replied NOT_IN_HANDBOOK
  | "ungrounded"; // the reply cited no real source

export type Answer =
  | { kind: "answer"; text: string; citations: Citation[]; sources: Hit[] }
  | { kind: "refused"; reason: RefusalReason; sources: Hit[] };

/**
 * The source numbers cited in `text` as [n], in order of first appearance, without repeats, keeping
 * only 1..sourceCount. "[2] and [1][2] and [7]" with 3 sources gives [2, 1].
 */
export function parseCitations(text: string, sourceCount: number): number[] {
  // TODO
  void text;
  void sourceCount;
  throw new Error("parseCitations isn't built yet");
}

/**
 * Answers a staff question from the handbook, with citations, or refuses.
 * - No chunk scores at least minScore: refuse with "no_relevant_sources" and don't call the model.
 * - The reply (trimmed) is exactly NOT_IN_HANDBOOK: refuse with "not_in_sources".
 * - The reply cites no real source: refuse with "ungrounded".
 * - Otherwise return the trimmed reply, with any [n] that points to no source removed from it, and
 *   one citation per real source cited, in order of first appearance.
 * Model errors are thrown as they are (a ModelError), never turned into a refusal.
 */
export async function answerQuestion(question: string, options: AnswerOptions): Promise<Answer> {
  // TODO
  void question;
  void options;
  void callModel;
  void loadHandbook;
  void retrieve;
  void buildPrompt;
  void NOT_IN_HANDBOOK;
  throw new Error("answerQuestion isn't built yet");
}
