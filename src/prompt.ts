// Step 2: build a grounded prompt with numbered sources.
import type { Message } from "./model.ts";
import type { Hit } from "./retrieve.ts";

/** The marker the model sends when the sources don't answer the question. */
export const NOT_IN_HANDBOOK = "NOT_IN_HANDBOOK";

export const SYSTEM_PROMPT =
  "You answer Larkspur Labs staff questions using only the numbered sources you are given. " +
  "Cite every fact with its source number in square brackets, like [2]. " +
  `If the sources don't answer the question, reply exactly ${NOT_IN_HANDBOOK} and nothing else.`;

/**
 * The request for one question. `system` is SYSTEM_PROMPT and there is one user message:
 *
 *   Sources:
 *
 *   [1] <title of hits[0]>
 *   <text of hits[0]>
 *
 *   [2] <title of hits[1]>
 *   <text of hits[1]>
 *
 *   Question: <the question, trimmed>
 *
 * Sources are numbered from 1 in the order of `hits`, separated by one blank line.
 */
export function buildPrompt(
  question: string,
  hits: Hit[],
): { system: string; messages: Message[] } {
  // TODO: number the sources and lay out the message exactly as above.
  void question;
  void hits;
  throw new Error("buildPrompt isn't built yet");
}
