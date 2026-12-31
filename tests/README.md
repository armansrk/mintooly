# ToolkitSmith E2E tests

Playwright-driven end-to-end tests for the 161 tools in this static PWA. The runner
serves the repo root from a tiny built-in Node static server on `127.0.0.1` (ephemeral
port), opens each tool page in a headless browser, waits for `#tool-mount` to render,
and runs the spec handler for that slug.

## Install

```bash
npm install
npx playwright install chromium        # bundled Chromium
```

Browser channel selection (`E2E_CHANNEL`):

- unset / `auto` (default): try bundled Chromium, then `msedge`, then `chrome`.
- `chromium`: bundled Chromium only.
- `msedge` / `chrome`: system browser channel only.

On a Windows laptop without the bundled Chromium download, the runner uses the
preinstalled Edge (`msedge`). On CI Linux, install Chromium and set
`E2E_CHANNEL=chromium`:

```yaml
- run: npm ci
- run: npx playwright install --with-deps chromium
- run: npm run test:e2e
  env:
    E2E_CHANNEL: chromium
```

The runner prints the channel it launched (`browser <channel>`), and records it in
the report as `browser`.

## Run

```bash
npm run test:e2e                                     # every spec in tests/specs/
npm run test:e2e -- --spec smoke.mjs           # one spec file (repeatable)
npm run test:e2e -- --grep json                      # only slugs containing "json"
npm run test:e2e -- --concurrency 8 --timeout 40000  # tuning
npm run test:e2e -- --list                           # print the suite matrix, no browser
npm run test:e2e -- --json tests/report.json         # report path (default)
```

Exit code is `1` when any test **fails**, `0` otherwise. Missing handlers are reported
as `MISSING` but do not fail the run. Unknown slugs, unreadable specs or browser launch
failures exit with code `2` and a clear message.

The tool catalog lives in `tests/tools.json` (generated from `assets/js/tools-data.js`
so CI never depends on files outside the repo):

```bash
node tests/gen-tools.mjs
```

## Writing a spec

Create `tests/specs/<file>.mjs` and default-export an object mapping **catalog slugs**
to `async (page, tool) => { ... }` handlers. Throw (or use `node:assert`) to fail.
Every catalog slug without a handler reports as `MISSING`.

```js
// tests/specs/text.mjs
import assert from 'node:assert/strict';
import { clickButton, getOutputText } from '../lib/helpers.mjs';

export default {
  'uppercase-converter': async (page, tool) => {
    await page.locator('#tool-mount textarea.tn-input:not(.tn-output)').fill('hello world');
    await clickButton(page, 'Transform');
    assert.equal(await getOutputText(page), 'HELLO WORLD');
  },
};
```

A spec file may instead default-export a function returning that object (sync or async).
Duplicate slugs across spec files and slugs not present in the catalog are runner errors.

For each tool the runner:

1. creates a fresh browser context (downloads enabled, 1280×900 viewport),
2. blocks external network requests (non-`127.0.0.1` requests are stubbed),
3. navigates to `/tools/<slug>/index.html` and waits for `#tool-mount` children,
4. calls the handler with a `--timeout` guard (default 25000 ms),
5. fails the test if a `pageerror` or `console.error` was collected during the run,
6. captures the first 400 chars of any thrown error.

## Helpers (`tests/lib/helpers.mjs`)

- `waitIdle(page, settleMs = 60)` — wait for `#tool-mount` children, then settle.
- `clickButton(page, textOrLocator)` — click by visible button text (exact, then
  substring) or pass a Playwright locator.
- `getOutputText(page)` — first non-empty `textarea.tn-output` value, else
  `.tn-result-main` text, else `.tn-result-box` text, else first `pre`/`code` text.
- `downloadFrom(page, clickAction)` — run a click (locator or function) that triggers a
  download; resolves `{ name, buffer }`.

## Report format

`tests/report.json` (gitignored), written after every run:

```json
{
  "timestamp": "2026-12-31T02:00:00.000Z",
  "commit": "069a69e",
  "browser": "msedge",
  "total": 3,
  "pass": 3,
  "fail": 0,
  "missing": 0,
  "results": [
    {
      "slug": "uppercase-converter",
      "name": "Uppercase Converter",
      "category": "text",
      "status": "pass",
      "durationMs": 210,
      "error": null
    }
  ]
}
```

`status` is one of `pass`, `fail`, `missing`. `error` holds the truncated failure
message for failed tests and `null` otherwise.

## Layout

```
tests/
  run.mjs            # runner (CLI flags above)
  gen-tools.mjs      # regenerates tests/tools.json from assets/js/tools-data.js
  tools.json         # committed catalog snapshot
  lib/server.mjs     # zero-dependency static file server
  lib/helpers.mjs    # shared spec helpers
  specs/*.mjs        # per-category spec modules
  README.md
```
