// The staff handbook, already chunked (see the chunk-documents challenge for how). Finished.
import { readFileSync } from "node:fs";

export interface HandbookChunk {
  id: string;
  title: string;
  text: string;
}

/** Loads the chunks in data/handbook.json. */
export function loadHandbook(): HandbookChunk[] {
  const file = new URL("../data/handbook.json", import.meta.url);
  return (JSON.parse(readFileSync(file, "utf8")) as { chunks: HandbookChunk[] }).chunks;
}
