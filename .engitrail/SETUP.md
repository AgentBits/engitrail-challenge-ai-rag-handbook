# Answer from the handbook

Everything runs on your computer. The handbook is already in the repository
(`data/handbook.json`, made up), and the tests start their own fake model endpoint, so you don't
need an API key, a paid account or anything to download.

## Run the tests

On a fresh copy, `npm test` shows **3 failed, 3 passed**. The three starter tests in
`challenges/starter/visible/` fail with `Error: ... isn't built yet` (`retrieve`, `buildPrompt`
and `answerQuestion`) until you build them. That's the starting point, not a broken setup. The
three that pass are the template's own tests in `test/`, and they should keep passing.
`npm run typecheck` is clean from the start.

## Run the app

Start the fake endpoint in one terminal. It keeps running until you press Ctrl+C:

```sh
npm run fake-model
```

It prints two `export` lines (`MODEL_BASE_URL` and `MODEL_API_KEY`). Run them in a second
terminal, then:

```sh
npm run ask -- "How many sick days are paid?"
```

Until the three steps are built, this prints `Error: answerQuestion isn't built yet`. Once they
are, expect an `ungrounded` refusal from the fake endpoint: it only echoes, so it never cites a
source.

Run the `export` lines first. Without them, `npm run ask` sends the question to the real model
API with an empty key instead of to the fake endpoint.

### Windows

The printed `export` lines are for macOS and Linux shells. In PowerShell, set the same values
like this:

```powershell
$env:MODEL_BASE_URL = "http://127.0.0.1:8787"
$env:MODEL_API_KEY = "test-key-not-secret"
```

## If something goes wrong

- **`Unknown file extension ".ts"` (`ERR_UNKNOWN_FILE_EXTENSION`) from `npm run fake-model` or
  `npm run ask`:** your Node.js is older than 22.18, which runs `.ts` files directly. The tests
  may still run on an older Node, but these commands won't. Install Node 22.18 or newer (`node
  --version` to check), then run `npm ci` again.
- **`npm warn EBADENGINE Unsupported engine`** during `npm ci`: the same cause. Update Node.
- **`EADDRINUSE: address already in use 127.0.0.1:8787`:** a fake endpoint is already running,
  maybe in another terminal. Use that one, stop it with Ctrl+C, or start this one on another
  port with `PORT=8788 npm run fake-model` (PowerShell: `$env:PORT = "8788"` first).
