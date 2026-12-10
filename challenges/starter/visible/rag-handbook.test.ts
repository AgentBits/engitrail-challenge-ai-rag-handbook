import { afterEach, beforeEach, expect, it } from "vitest";
import { answerQuestion } from "../../../src/answer";
import { loadHandbook } from "../../../src/handbook";
import { buildPrompt } from "../../../src/prompt";
import { retrieve } from "../../../src/retrieve";
import {
  startFakeModelServer,
  type FakeModelServer,
} from "../../../test/support/fake-model-server";

let server: FakeModelServer;
beforeEach(async () => {
  server = await startFakeModelServer();
});
afterEach(async () => {
  await server.close();
});

it("retrieves the sick leave chunk for a question about sick leave", () => {
  const hits = retrieve("Do I need a doctor's note when I'm sick?", loadHandbook(), {
    k: 3,
    minScore: 0.1,
  });
  expect(hits[0].chunk.id).toBe("sick-leave");
  expect(hits.length).toBeLessThanOrEqual(3);
});

it("numbers the sources in the prompt", () => {
  const [a, b] = loadHandbook();
  const { messages } = buildPrompt("When?", [
    { chunk: a, score: 0.9 },
    { chunk: b, score: 0.5 },
  ]);
  expect(messages[0].content).toContain(`[1] ${a.title}\n${a.text}`);
  expect(messages[0].content).toContain(`[2] ${b.title}\n${b.text}`);
});

it("answers with a citation that points to a real chunk", async () => {
  server.replyAlways({ text: "Sick days are paid for up to 20 days a year [1]." });
  const answer = await answerQuestion("How many sick days are paid?", {
    baseUrl: server.url,
    apiKey: server.apiKey,
  });
  expect(answer.kind).toBe("answer");
  if (answer.kind !== "answer") return;
  expect(answer.citations).toEqual([{ n: 1, chunkId: "sick-leave", title: "Sick leave" }]);
});
