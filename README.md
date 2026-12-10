# EngiTrail AI challenge: Answer from the staff handbook

A practice challenge from the [EngiTrail](https://engitrail.com) AI track. Level: **Intermediate**.
Interview type: **coding**.

## The problem

The people team at Larkspur Labs (a made-up company) is tired of answering the same questions
about leave, expenses and payroll. They want a handbook assistant. Their one rule: it must never
make things up. Every answer must point to the part of the handbook it came from, and when the
handbook doesn't cover a question, the assistant must say so instead of guessing.

The handbook is already chunked in `data/handbook.json`. Build the three steps of retrieval-augmented
generation (RAG):

1. `retrieve` in `src/retrieve.ts`: score every chunk against the question and keep the best.
2. `buildPrompt` in `src/prompt.ts`: a grounded prompt with numbered sources.
3. `answerQuestion` and `parseCitations` in `src/answer.ts`: ask the model, check its citations,
   and refuse when there's nothing to stand on.

You don't need a paid account or a real embedding model. `src/embedding.ts` has a small,
deterministic embedding (a hashed bag of words) and `cosine`, and the tests run a **fake model
endpoint** on your machine (`test/support/fake-model-server.ts`). The model client in
`src/model.ts` is finished.

## Constraints

- No new dependencies.
- Score a chunk with ``cosine(embed(question), embed(`${title}\n${text}`))``.
- Keep the prompt layout described in `src/prompt.ts` exactly, with `SYSTEM_PROMPT` as the system
  prompt.
- Code that calls the model takes `{ baseUrl, apiKey }` options and uses `callModel`.
- Keep the exported names and types unchanged.

## Done means

- `retrieve` returns at most `k` chunks scoring at least `minScore`, highest first, with ties
  ordered by chunk id. A `k` that isn't a whole number of at least 1 throws a `RangeError`.
- With no chunk at or above `minScore`, `answerQuestion` refuses with `no_relevant_sources` and
  never calls the model.
- A reply of exactly `NOT_IN_HANDBOOK` refuses with `not_in_sources`, and a reply that cites no
  real source refuses with `ungrounded`.
- Otherwise it returns the trimmed reply and one citation per real source cited (`n`, `chunkId`,
  `title`), in order of first appearance, without repeats. Markers like `[9]` that point to no
  source are removed from the text.
- Model errors are thrown, never turned into a refusal.
- The starter tests and the template's own tests pass, and `npm run typecheck` is clean.

## Getting started

New to this? You need [Node.js](https://nodejs.org) 22.18 or newer. Then:

```sh
npm ci
npm test            # the starter tests fail until you build the three steps
npm run typecheck
```

To try it by hand, start the fake endpoint in one terminal and ask in another (the fake model only
echoes, so expect an `ungrounded` refusal unless you point it at a real model):

```sh
npm run fake-model                      # prints two `export` lines: run them in the other terminal
npm run ask -- "How many sick days are paid?"
```

1. On GitHub, click **Use this template** to make your own copy of this repository.
2. In EngiTrail, open the challenge and connect your copy.
3. Plan your approach on the challenge's Plan board, then build it on the branch EngiTrail
   creates and open a pull request.

When you submit, EngiTrail runs these tests plus extra checks of the same rules on the commit you
submit. Their code isn't shown, so build to the rules above rather than to the tests.
