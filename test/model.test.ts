import { afterEach, beforeEach, expect, it } from "vitest";
import { callModel, ModelError } from "../src/model";
import { startFakeModelServer, type FakeModelServer } from "./support/fake-model-server";

let server: FakeModelServer;
beforeEach(async () => {
  server = await startFakeModelServer();
});
afterEach(async () => {
  await server.close();
});

it("the finished model client talks to the fake endpoint", async () => {
  const reply = await callModel(
    { system: "Be brief.", messages: [{ role: "user", content: "Hi" }] },
    { baseUrl: server.url, apiKey: server.apiKey },
  );
  expect(reply.text).toBe("You said: Hi");
  expect(reply.stopReason).toBe("end_turn");
  expect(server.requests[0].body).toMatchObject({ system: "Be brief." });
  server.reply({ status: 500 });
  await expect(
    callModel(
      { messages: [{ role: "user", content: "Hi" }] },
      { baseUrl: server.url, apiKey: server.apiKey },
    ),
  ).rejects.toBeInstanceOf(ModelError);
});
