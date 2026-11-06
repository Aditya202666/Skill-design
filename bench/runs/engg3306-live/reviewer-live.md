# Review — dw-sync-initiator !262 (`origin/beta..ENGG-3306`)

VERDICT: fix 1, 2 first — the ticket's scenario (Shopify 401 → friendly message, no raw body in the log) is correctly fixed and traces end to end, but the credentials-in-logs hole it closes stays open on a second path the ticket itself named, and the MR ships no tests.

What this change does: when platform config validation fails, the `/config/validate` and `/config/currency` handlers now log the request body with credential fields redacted and return `{success:false,message}` for `CustomError` and HTTP 401/403 instead of a 500. Nine platforms' catch blocks re-throw user-correctable errors instead of swallowing them into `{success:false}`. Onboarding code converts two `Error` throws to `ValidationError` (400), wraps the 3dcart `redirect-uri` handler in `xp.action` so async failures stop crashing the process, and stops logging the OAuth `code`.

Top unchecked assumptions: what 3dcart POSTs to `/callback` (finding 3 depends on it containing `code`); that `error.response.statusCode` is the only failure shape adapter calls produce (verified for got 10, assumed for any hand-rolled error).

## Findings index

| # | severity | file:line | what it is | effort |
|---|---|---|---|---|
| 1 | HIGH | src/utils/adapterCall.ts:69 | Credentials still reach logs via `error.message` — got `ParseError` embeds the full URL incl. `searchParams` secrets | moderate |
| 2 | MEDIUM | src/utils/commonUtils.test.ts (untracked) | Tests for the new logic exist locally but are not committed; the MR ships zero tests | quick |
| 3 | MEDIUM | src/utils/commonUtils.ts:28 | `SECRET_FIELD` regex misses `code` (and `session`, `signature`, `cookie`…) — same diff treats `code` as sensitive in the sibling log | quick |
| 4 | MEDIUM | src/controllers/onboarding/microsoftDynamicsOnboarding.ts:26 | Live MS-Dynamics OAuth `clientSecret` literal committed; branch deliberately kept it inline after an env-move commit | moderate |
| 5 | MEDIUM | src/utils/shopifyUtils.ts:19 | Dead/unreachable store URL still becomes a generic `Error` → 500 — the "unfriendly failure" class the MR fixes, one hop deeper | quick |
| — | LOOK | — | (none — LOOKs merged into 3 and 5) | — |

## Findings

### 1. `error.message` still leaks credentials into logs via got `ParseError` — `src/utils/adapterCall.ts:69` — HIGH · evidence · moderate

What: the redaction covers `body`, but every error path still logs `error.message`, and got 10's `ParseError` message contains the complete request URL — including query-string credentials.

Break: a WooCommerce store whose URL returns HTTP 200 with a non-JSON body — a wrong `storeUrl` pointing at a plain website, a WP soft-404 page, a WAF challenge with 200 — makes `adapterCall` throw `ParseError`. got 10 builds the message as `` `${error.message} in "${options.url.toString()}"` `` (`node_modules/got/dist/source/errors.js:54`), and `searchParams` are merged into `options.url` (`normalize-arguments.js:274-280`). WooCommerce puts `consumer_key` and `consumer_secret` in `searchParams` on **every** call — validate (`woocommerce/function.ts:116-119`), getCurrency (same file), and all steady-state sync calls (`woocommerce/resources/resources.ts:40-48`). Judge.me puts `api_token` there (`judgeme/functions.ts:98-101`); Yotpo puts `utoken` (`yotpo/functions.ts:45-50`).

Evidence: executed probe against a 200+HTML server: `Unexpected token '<', "<html>clou"... is not valid JSON in "http://…/wp-json/wc/v3/products?consumer_key=ck_SECRET123&consumer_secret=cs_SECRET456"`. That string is what `adapterCall.ts:69` logs (`{error: error.message}`), and for rethrowing platforms also `config.ts:51` (`error: error.message`) and `config.ts:90` (`err` → `objectify` → `errMessage` + 12 lines of stack, both containing the URL). The ticket itself lists `adapterCall.ts:69` as one of the three leak sites — the diff doesn't touch it.

Fix: smallest correct fix is sanitizing `error.message` before it reaches a log line (strip the quoted URL's query string, e.g. `err.message.replace(/(\?|&)[^=&\s"]+=([^&\s"]*)/g, '$1[qs]')`), applied once in `adapterCall` and reused for the controller `error:` field — or move these platforms' credentials out of `searchParams` into headers (WooCommerce supports `Authorization: Basic`). Whole-error logging like woocommerce's `{err}` is safe only by accident (got marks `options`/`response` non-enumerable); don't rely on it.

Notices: nobody — same silent log exposure the ticket is about; logs persist for weeks.

### 2. Tests exist in the working tree but are not in the MR — `src/utils/commonUtils.test.ts`, `src/controllers/config.test.ts`, `src/utils/queueUtility.test.ts`, `jest.config.js`, `tsconfig.test.json` (all untracked) — MEDIUM · evidence · quick

What: the branch adds two exported helpers and re-routes errors in nine platform catch blocks, and `git show ENGG-3306:package.json` has no jest dependency and no `test` script — the MR as pushed runs zero tests.

Break: nothing fails today; the risk is the usual one — the redaction helper and the 401/403 mapping get edited later with no signal. The tests that would pin them (`redactSecrets` field coverage, `getValidationFailure` contract, an HTTP-level check that the log line contains no `shpc…`/`shps…`) exist only in the author's working tree.

Evidence: `git status` shows the three `*.test.ts` files, `jest.config.js`, `tsconfig.test.json`, `docs/` and the `package.json` jest additions all uncommitted/untracked. I exported `ENGG-3306` to scratch, copied the test files in, ran jest: **12 tests pass** (the unrelated `queueUtility.test.ts` suite fails at import on missing `CC_ENV` — env-dependent, not a diff problem). `tsc --noEmit` on the branch tree: clean.

Fix: commit the test files, jest config, and devDeps in this MR (they already pass). The queueUtility suite needs env vars set or skipped.

### 3. `redactSecrets` blacklist misses `code` — `src/utils/commonUtils.ts:28` — MEDIUM · strong · quick

What: `SECRET_FIELD = /token|secret|password|key|auth|credential/i` redacts by field-name substring. `code` is not matched — yet this same diff removes `code` from the `3dcart.redirectUri` log line (`3dCartCallBack.ts:50`) specifically because it's sensitive.

Break: `POST /3dcart/callback` still logs `{body: redactSecrets(body)}` (`3dCartCallBack.ts:42`). If 3dCart's callback payload carries the OAuth `code` (the same field the redirect route receives in `req.query` and the diff now hides), it is written to logs in plaintext. `redactSecrets({code:'X'})` returns `{code:'X'}` — mechanism demonstrated. Other credential-bearing names the regex misses: `session`, `cookie`, `signature`, `hash`, `otp`, `pass`, and any secret embedded *inside a string value* (e.g. a signed URL under a benign key).

Evidence: regex tested against the actual field inventory across all 19 validate bodies — every current secret field matches; `code` and the names above do not. The named assumption: the callback body's shape isn't visible in the repo — check one prod `3dcart.callback.response` log line for its keys.

Fix: add `code|session|cookie|signature|otp|pass` to the regex — cheap and consistent with the diff's own treatment of `code`.

Notices: nobody — silent log exposure.

### 4. Live OAuth client secret committed at `microsoftDynamicsOnboarding.ts:26` — MEDIUM (pre-existing) · evidence · moderate

What: `const clientSecret = '~W7_4h.91pSmxVG8UyaKI~tZA.9z151~X.'` is a real-looking Microsoft OAuth client secret in source. `origin/beta` already contains it; the branch history shows it was moved to env (`183cd0f`) then deliberately restored inline (`8f6c063`), so the diff is net-unchanged — flagged because this MR is credential hygiene and the literal sweep found it.

Break: anyone with repo read access holds a valid app credential; env-vs-inline no longer matters once it's in git history — rotation is the only fix.

Evidence: line 26 in both trees; used at :56 and :87 in token calls. Same class, same file-adjacent: `adapterCall.ts:10` hardcodes `socks://palani:007pass@159.89.49.60:31375`.

Fix: rotate the secret and move it to env; decide on the socks password in the same pass.

Notices: whoever owns the Azure app; repo readers.

### 5. A store URL that fails its connectivity check still 500s — `src/utils/shopifyUtils.ts:19` — MEDIUM · strong · quick

What: `checkValidShopifyShop` catches its own adapter failure and rethrows `new Error('err.while.validating.shopURL: ' + err)` — a plain `Error`, so `getValidationFailure` returns null and the user gets a 500.

Break: user enters a well-formed `*.myshopify.com` URL for a store that is down/DNS-dead → `adapterCall` throws → wrapped into generic `Error` → Shopify `validate` rethrows → controller → `throw` → 500 "Internal Server Error" — the same unfriendly outcome the ticket fixes for 401s, one layer down.

Evidence: `shopify/functions.ts:115` calls it when `accessToken` is absent; `shopifyUtils.ts:17-19` shows the wrap; `getValidationFailure` (`commonUtils.ts:49`) requires `error.response.statusCode` on the *outer* error, which the wrap discards.

Fix: `throw new CustomError('invalid.shopify.storeUrl', 400)` (or preserve `err` as `.cause`) instead of the string-interpolated `Error`.

## Coverage

**Hunts:** fired S-0, P-1, P-2, P-3, A-1, S-1, S-2, B-1, B-2, B-3, R-1, D-2, D-3, C-2, T-1, X(js-ts) · disarmed: S-3 (no storage/schema in diff), D-1 (no persisted-state ordering), D-4 (no cursors), A-2 steady-state (no state writes; the hot-path row fed finding 1's blast radius) · waived: none.

**Blast-radius contract:** in scope — `/config/validate`, `/config/currency`, the 19 platform `validate`/`getCurrency` paths, the two new `commonUtils` exports, 3dcart/ms-dynamics onboarding handlers. Out of scope and verified unchanged: `getLatest`/`getCount`/`getCountResource` implementations, `adapterCall`'s success path, webhook/cron consumers, `data-warehouse`'s success branch (`validatedConfig`).

**Parity (key rows):** 401/403 on the 9 formerly-swallowing platforms: `{success:false,statusCode|config|errors|err}` → `{success:false,message}` — a *decision*; `message` is consumed by `data-warehouse` `data-sources.ts:580-585` → `userMessage` → UI. CustomError inside platform catches: swallowed → friendly `message` (better). Missing-field `Error` → `CustomError` on 4 platforms: 500 → 200 `{success:false,message}` (better). `Error` → `ValidationError` in onboarding: 500 → 400 `{errors}` (better). Everything else same.

**Survey:** callers — `data-warehouse` `models/adapter.ts` + `controller/data-sources.ts` traced; neighbors — all 10 untouched platforms' `validate`/`getCurrency` verified rethrow-all (no missed swallow site; census complete: 9 fixed + 10 already rethrowing); data neighbors — `IAdapterValidationResponse` contract verified against the new shape; state neighbors — n/a; signals — `tsc --noEmit` on exported ENGG-3306 tree: clean (executed); jest on the uncommitted tests: 12 pass (executed) — **the signals see no committed tests because there are none**.

**Scenario matrix (traced):** ticket-case shopify 401 → friendly, CONFIRMED to `userMessage`; 200+non-JSON endpoint → CONFIRMED finding 1; every-platform 401 census → DISPROVED (no swallow site missed); invalid/`constructor` platformId → CustomError 400, DISPROVED; `body:null` → 500, same-as-before; missing `code`/`state` → `return` added, confirmed fixed; async throw on redirect-uri → `xp.action`→`next(err)`→500 not crash, confirmed; non-401 error in `{err}` logs → DISPROVED (got error props non-enumerable); `platformSlug` display for `3dcart`/`microsoft-dynamics` → ugly-but-harmless casing, held back.

**Not checked / assumed:**
- What 3dcart POSTs to `/callback` — owner: whoever has log access; check: query `jsonPayload.message="3dcart.callback.response"` for the body's key list (feeds finding 3).
- `data-warehouse`'s upstream/UI rendering of `userMessage` — owner: web-app; check: beta save with a bad token (the ticket's own verify step).
- Production `LOG_LEVEL` — if `debug`, woocommerce's redacted debug line is safe but other `logger.debug` bodies elsewhere were not swept.
- Whether the old unredacted log entries get purged — owner: logging owner per the ticket's own post-deploy step; not this MR's code.
- The `xp.jaction(callback)` `res.json`-after-`res.send` double-response noise on `/3dcart/callback` — pre-existing, unchanged; emits a `crash` error-report per call.

**Claim ledger:** all clearances above graded `executed` (tsc, jest, got probe, got/cc-utils source reads) or `traced` (caller census, DW contract, platform rethrows, errorLogger mapping).

**Solid:** `getValidationFailure` returning a nullable "failure object" keeps the platform-side change to a single line per catch — the right shape for a 19-site fix; `xp.action` (not `jaction`) is the correct wrapper for a handler that sends its own response.

**Lean:** none proposed.
