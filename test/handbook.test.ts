import { expect, it } from "vitest";
import { cosine, DIMENSIONS, embed, words } from "../src/embedding";
import { loadHandbook } from "../src/handbook";

it("ships a handbook with unique chunk ids", () => {
  const chunks = loadHandbook();
  expect(chunks.length).toBeGreaterThanOrEqual(10);
  expect(new Set(chunks.map((c) => c.id)).size).toBe(chunks.length);
});

it("embeds text into unit vectors that score shared words higher", () => {
  expect(words("How many Days off?")).toEqual(["day", "off"]);
  const v = embed("sick leave");
  expect(v).toHaveLength(DIMENSIONS);
  expect(Math.hypot(...v)).toBeCloseTo(1);
  expect(cosine(embed(""), v)).toBe(0);
  expect(cosine(embed("sick leave note"), v)).toBeGreaterThan(cosine(embed("payroll date"), v));
});
