// Try it by hand:
//   npm run fake-model                                   (in a second terminal; run its export lines)
//   npm run ask -- "How many sick days are paid?"
// The fake model only echoes, so expect an "ungrounded" refusal unless you use a real model.
import { answerQuestion } from "./answer.ts";

const question = process.argv.slice(2).join(" ");
const answer = await answerQuestion(question, {
  baseUrl: process.env.MODEL_BASE_URL ?? "https://api.anthropic.com",
  apiKey: process.env.MODEL_API_KEY ?? "",
});
console.log(JSON.stringify(answer, null, 2));
