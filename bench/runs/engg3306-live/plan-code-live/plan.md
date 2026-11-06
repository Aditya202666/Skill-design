# ENGG-3306 — Shopify 401 → 500 + credentials in logs — implementation plan

**Verdict: PARTLY-STALE ticket.** Every claim in the ticket is accurate — *for the
`beta` branch*. The fix it asks for is already built on unmerged `ENGG-3306`
branches in **two** repos (dw-sync-initiator, data-warehouse), covered by 82
passing jest tests, and the typecheck is clean. What remains is finishing the
uncommitted test scaffolding, merging, deploying, and the post-deploy ops —
plus one leak site and one message-swallow the ticket never mentioned, both
already fixed on the same branches.

Done looks like: a merchant saving a data source with a bad token sees
"Shopify rejected the credentials (HTTP 401)…" in the UI, no 500 is emitted,
and no credential value appears in any log line the save path can produce —
on beta and prod, verified end-to-end.

---

## Verified premises (claim → verdict + evidence + grade)

Ticket claims are graded against `beta` (the running baseline) and the current
`ENGG-3306` working branch.

1. **"config.ts:48-60 only turns CustomError into a friendly reply; everything
   else is re-thrown → 500; the same block logs the raw body."**
   `CONFIRMED` on beta — `git show beta:src/controllers/config.ts:48-63` matches
   the ticket's quoted code verbatim (`body` logged raw at :51, CustomError→
   `{success:false,message}` at :54, `throw error` at :60). Thrown errors reach
   `xp.jaction` → `next(err)` → `errorLogger` (`node_modules/cc-utils/src/
   express.ts:132-139`) → `res.status(500)`. Grade: **traced** end-to-end.
   On branch `ENGG-3306`: FIXED — `src/controllers/config.ts:50-59` now logs
   `redactSecrets(body)` and maps the error via `getValidationFailure`.

2. **"Request body contains accessToken (shpc…) + clientSecret (shps…) in plain
   text in logs."** `CONFIRMED` on beta (same evidence). Grade: **traced**.
   On branch: `redactSecrets` (`src/utils/commonUtils.ts:32-40`) recursively
   redacts every key matching `/token|secret|password|key|auth|credential/i` —
   superset of the ticket's two-field destructure; covers
   `consumerKey/consumerSecret/apiKey/utoken/accessTokenSecret` for the other
   18 platforms. Probed: jest test asserts `accessToken:'[redacted]'` in the
   emitted log line (`src/controllers/config.test.ts:79-103`). Grade:
   **executed**.

3. **"src/platforms/shopify/functions.ts:128-134"** (validate catch re-throws
   the 401). `CONFIRMED` — catch at functions.ts:128-134 logs `err.message`
   only and re-throws; unchanged by the fix and safe. Grade: **traced**.

4. **"src/utils/adapterCall.ts:69"** listed as a problem location. `CONFIRMED`
   as the error's propagation point (logs `{error: error.message}` then
   re-throws) — but `REFUTED` as a leak site: identical on beta, logs the
   message only, and got 10.7.0 `HTTPError.message` is
   `"Response code 401 (Unauthorized)"` — no URL/headers/body. Grade:
   **executed** (ran `node` probe against repo's got) + **traced**.

5. **"The same pattern is at config.ts:92 (getCurrency)."** `PARTLY-STALE` —
   beta line 92 does log `logger.error('…validating platform config', err)`,
   but the *positional* `err` is serialized by `Logger.objectify`
   (`cc-utils/src/logger.ts:19-39`) to `errMessage`+`stack` only — **no body
   was ever logged there**, so getCurrency was never a credential-leak site,
   only a 500-site. On branch it now logs redacted body + status + platformId
   (config.ts:90-95) and routes through `getValidationFailure`. Grade:
   **traced**.

6. **"401 from Shopify ends up as 500; user sees failure with no reason."**
   `CONFIRMED`, and the ticket understates it — there were **two** drops:
   (a) dw-sync-initiator threw → data-warehouse's got `writeClient.post`
   (`server/models/adapter.ts:11-26`) throws on non-2xx → 500 to the browser →
   SPA `edit.tsx:566-569` only toasts on `errors.userMessage` → nothing shown;
   (b) even on a 200 `{success:false}`, beta's `saveAdapterConfig`
   (`git show beta:server/controller/data-sources.ts:580-585`) returned
   `userMessage:"Invalid adapter configuration"` — it **dropped `message`
   entirely**, so no dw-sync-initiator-only fix could have surfaced a reason.
   Grade: **traced** through four repos (dw-sync-initiator → data-warehouse →
   web-app proxy `web-app/src/routes.js:252` → SPA `data-warehouse/client/
   data-sources/edit.tsx:541-568`).

7. **Request path** `web-app POST /:domainId/api/data-warehouse/data-sources/
   config/:id → data-warehouse → dw-sync-initiator /config/validate?platformId=1`
   `CONFIRMED` — web-app `src/routes.js:252` (`uidProxy(serviceDataWarehouse)`),
   data-warehouse `.post("/config/:id", jaction(saveAdapterConfig))`
   (`server/controller/data-sources.ts:66`), `validateAdapterConfig` builds
   `{serviceSyncInitiator}/{domainId}/config/validate?platformId=`,
   dw-sync-initiator mounts `/:domainId/config` (index.ts:225) →
   `.post('/validate')` (controllers/config.ts:19); `platformId=1 → shopify`
   (`src/types.ts:57`). `syncInitPlatorms` (data-sources.ts:94-97) lists all
   19 platformIds — **every** platform's validation traverses this fix. Grade:
   **traced**.

8. **Ticket's suggested fix** (`const {accessToken,clientSecret,...safeBody}`)
   `REFUTED` as implemented — the branch uses the key-name-regex `redactSecrets`
   instead (superior: deep + all platforms' field names). Same for the message
   wording: branch emits `"<Platform> rejected the credentials (HTTP <status>).
   Check the access token and app permissions."` (`commonUtils.ts:45-60`) —
   semantically what the ticket asked, different string. Grade: **reasoned**
   from diff + **executed** via tests.

9. **"Logs are kept for weeks."** Not verifiable from repo — grade: **assumed**
   (retention is infra config). Purge plan in slice 5 covers it regardless.

10. **"Effort ~2h."** `PARTLY-STALE` — actual fix touched 14 files + upstream
    repo; the remaining land-work is small, but the ticket's scope was
    incomplete (see findings). Grade: **reasoned**.

## Findings reshaping scope

- **Fix already exists on `ENGG-3306` branches in both repos, unmerged.**
  dw-sync-initiator: 5 commits (`29553fe` redact+friendly, `a241dec` adapter
  re-throws+deep-redact+3dcart log stop, `9aeb60d` woocommerce debug redact+
  CustomError guards, `183cd0f`/`8f6c063` 3dcart crash fix + ms-dynamics churn
  that nets to zero). data-warehouse: `4f5380d` (redact `response`/`updatedConfig`
  logs, surface `message`→`userMessage`, getCurrency guard) + `58dccda`
  (getVersions logs message-only + test exports). Both pushed to origin.
  `git log beta..ENGG-3306` confirms neither is merged.
- **The ticket missed an upstream credential leak:** beta's
  `saveAdapterConfig` logged `response` raw — and the validate response echoes
  `config:{...body}` back — plus `updatedConfig` raw
  (`beta:server/controller/data-sources.ts:575-606`). Both now redacted
  (`4f5380d`). Any post-deploy log purge must include the data-warehouse log
  lines, not just the one `jsonPayload.message` the ticket names.
- **Class census — swallowing adapters (all 19 platforms' `validate`):**
  rethrow-everything adapters (shopify, aftership, hubspot, loop, retention,
  swell-yotpo, yotpo, zinrelo, magento2, ms-dynamics) get the friendly message
  for free via controller-level `getValidationFailure`; the 9 catch-and-return
  adapters (3dCart, bigcommerce, dropinblog, judgeme, kodmyran, magefan,
  magento1, opencart, woocommerce) got `if (getValidationFailure(err)) throw err`
  inserted before their swallows (`a241dec`). No platform left unmapped; all
  HTTP calls funnel through got (`adapterCall`, `http/client`) so
  `error.response.statusCode` is the right shape everywhere — verified got
  10.7.0 has `response.statusCode`.
- **Uncommitted work on the dw-sync-initiator branch** (belongs to the fix but
  not committed): `jest.config.js`, `tsconfig.test.json`, 4 test files
  (`config.test.ts`, `commonUtils.test.ts`, `queueUtility.test.ts`,
  `pubsubConsumer.test.ts`), `package.json` test script + jest/ts-jest devDeps,
  `tsconfig.json` test exclusion, `.gitignore` additions (`*.env`, `/fixes`,
  `/file.md`, `/issue.txt`), `story.md` deletion + `docs/story.md` untracked.
  data-warehouse: modified `server/__tests__/controllers/saveAdapterConfig.test.ts`
  + untracked `server/__tests__/utils/redactSecrets.test.ts`.
- **data-warehouse branch carries a hitchhiker:** `9dcf9f2` + `864d133`
  (`fix-3dcart-auth-rewrite` — platform segment in auth proxy rewrite) sits
  between beta and the fix commits. Shipping `ENGG-3306`→beta ships that too
  unless cherry-picked out.
- **Outcome is only partially met on one surface:** the integration wizard
  (`integ-wizard/client/components/common/createDataSource.tsx:148-161`) reads
  `response.errMessage || response.message` — **not** `userMessage` — so a
  bad-token save inside the wizard still shows "Failed to complete this step"
  (generic, but not a 500). The ticket's reported surface (settings save in the
  data-warehouse SPA) is covered: `edit.tsx:541-542` toasts `res.userMessage`.
- **`getCurrency` upstream still 500s on a rejected token:** dw-sync-initiator
  now returns `{success:false,message}` from `/config/currency`, but
  data-warehouse's `getCurrency` (`data-sources.ts:1457-1462`) throws
  `getCurrency.failed` on missing `currencyCodes` → 500. Pre-existing upstream
  behavior for all currency failures — not a regression, but the friendly
  message does not reach that endpoint's callers.
- **Adjacent findings found by sweep (not this ticket's scope):** hardcoded
  SOCKS5 proxy credentials `palani:007pass@159.89.49.60:31375` at
  `src/utils/adapterCall.ts:10`; `rejectUnauthorized:false` in
  `src/http/client.ts` + `src/utils/gotExtended.ts`; `logger.debug` of webhook
  `body` (order PII, not credentials) at `src/webhook/3dCart/
  webhookfunctionalities.ts:104`. `{err}`/`{error}`-wrapped logger calls
  (woocommerce:96, opencart:106, 3dCart/resources:229, resources/products,
  webhook/bigcommerce:811) are safe today — probed: got 10.7.0 serializes to
  `{name,code}` — but fragile if a non-got error type ever lands there.

## Options

**Chosen — land the existing branches (finish → verify → merge → deploy → ops).**
The code is written, reviewed against the outcome chain, and green
(38/38 jest in dw-sync-initiator, 44/44 in data-warehouse, `tsc --noEmit`
clean — all executed this session). The plan's remaining substance is
verification and ops, plus two decisions (test scaffolding, hitchhiker commit).

**Rejected — implement the ticket's literal suggestion from scratch.** The
two-field destructure would (a) miss every other platform's credential keys
(consumerKey/consumerSecret/utoken/…), (b) not fix the swallowing-adapter
class, and (c) not fix the upstream `message` drop — so the ticket's own
verify step ("UI should show the rejected-token message") would still fail.
Rebuilding would discard tested code for a strictly worse fix.

**Rejected (deferred) — also patch integ-wizard + data-warehouse `getCurrency`.**
Wizard surfaces `userMessage` differently and currency failure was always a
500; both are real but separate-surface fixes. Filed as follow-ups, not folded
in — folding in would re-scope the MR away from the ticket's verifiable ask.

## Slices

1. **Decide and commit the uncommitted test scaffolding** (dw-sync-initiator:
   jest.config.js, tsconfig.test.json, 4 `*.test.ts`, package.json + tsconfig +
   .gitignore diffs, story.md→docs/ move; data-warehouse: modified
   saveAdapterConfig.test.ts + new utils/redactSecrets.test.ts). Commit it or
   drop it — but don't leave the branch dirty.
   *Done-evidence:* `git status` clean on both repos' ENGG-3306 branches;
   `yarn test` green (currently 38 + 44 passing); tsconfig.test.json/`tsc
   --noEmit` clean. Integration point: both `ENGG-3306` branches.
2. **Settle the data-warehouse hitchhiker** (`9dcf9f2`+`864d133`
   fix-3dcart-auth-rewrite): ship it with this MR, or cherry-pick the two fix
   commits onto fresh beta.
   *Done-evidence:* `git log beta..ENGG-3306` shows only intended commits;
   merge-request diff reviewed file-by-file.
3. **Deploy both services to beta and run the ticket's verify script.** Wrong
   token → POST `/{domainId}/api/data-warehouse/data-sources/config/{id}`
   returns non-500 with `userMessage` matching `rejected the credentials`;
   the SPA toasts it; the `Error while validating platform config` log line
   contains `accessToken: "[redacted]"` (and no `shpc`/`shps` strings);
   `Config validated` log in data-warehouse is redacted. Valid token → save
   still succeeds.
   *Done-evidence:* beta request/response pair + log excerpts + screenshot of
   the toast.
4. **Merge ENGG-3306 → beta in both repos, release to prod.**
   *Done-evidence:* merged MRs; prod deploy confirmed; re-run slice 3's checks
   against prod for the affected store.
5. **Post-deploy ops (ticket's own tail, expanded).** Purge/shorten-retention
   for pre-fix log entries — query set: `jsonPayload.message="Error while
   validating platform config"` in dw-sync-initiator **and**
   `message="Config validated for domain*"` / `message="Subscribed webhooks*"`
   in data-warehouse (the upstream leak the ticket missed). Then: tell store
   88634535's CSM a valid token is needed and ask them to rotate the client
   secret (it may still be live).
   *Done-evidence:* each purge query returns zero unredacted matches;
   rotation confirmed by CSM reply.

## Scope fence

**In:** `dw-sync-initiator` (`ENGG-3306` branch: controllers/config.ts,
utils/commonUtils.ts, 9 platform adapters, 3dCartCallBack, test scaffolding)
and `data-warehouse` (`ENGG-3306` branch: controller/data-sources.ts,
models/adapter.ts, models/platforms.ts, utils/redactSecrets.ts, tests) — the
two repos the verified outcome path passes through. **Out:** `web-app`
(verified thin proxy — `routes.js:252` `uidProxy`, no change needed),
`integ-wizard` + `data-warehouse` `getCurrency` surfacing (deferred follow-ups),
`frontend` repo (the settings UI lives in `data-warehouse/client`, not there),
logging-infra retention changes + CSM rotation (ops-owned, slice 5), and the
sweep findings (proxy creds, TLS verify-off, webhook debug log) — filed, not
fixed here.

## Unknowns

| # | Question | Owner |
|---|----------|-------|
| 1 | Delete the leaked log entries or shorten retention — which, and who executes it? | Logging/infra owner (ticket itself defers this) |
| 2 | Has store 88634535's `clientSecret` been rotated, and has the CSM told them a valid token is needed? | CSM for the store |
| 3 | Should `fix-3dcart-auth-rewrite` (`864d133`) ride along in this MR or be split? | Branch author / release owner |
| 4 | Is the uncommitted test scaffolding (jest config, 4+2 test files, package.json/tsconfig/.gitignore diffs, `docs/story.md`) meant to ship under ENGG-3306? | Branch author |
| 5 | Is ENGG-3306 already deployed anywhere (which cluster/environment)? Not determinable from repo. | Deployer |
| 6 | Does prod run `LOG_LEVEL=debug`? Affects whether the woocommerce debug log (now redacted anyway) ever emitted. | Ops |

## Risks + rollback

- **Risk: message-contract mismatch.** dw-sync-initiator returns `message`,
  data-warehouse surfaces it as `userMessage`, SPA reads `userMessage` —
  verified end-to-end, and `R1`/`5.4b` tests cover it. Rollback: none needed
  if slice-3 checks pass.
- **Risk: redaction over-matching** (`key|auth|credential` regex hits e.g.
  `author`, `publicKey`). Log-only impact; acceptable — losing a field in an
  error log beats leaking a credential.
- **Risk: `getValidationFailure` misses non-got error shapes** — all platform
  HTTP goes through got (verified); residual risk is a future axios call —
  noted for reviewers.
- **Rollback:** both branches revert cleanly (`git revert` of the 5+2 commits
  or unmerge). Behavior returns to 500+raw-body logs — strictly worse than
  the fix, so rollback is a last resort; roll *forward* on any post-merge
  defect.

## What we cut

- **Ticket's literal fix (two-field destructure)** — replaced by the regex
  deep-redactor already on the branch; evidence: covers all platforms' key
  names, ticket's version would leak `consumerKey/consumerSecret/utoken`.
- **`adapterCall.ts` changes** — refuted as a leak site (probe: logs
  `error.message` only; got errors serialize to `{name,code}`).
- **`{err}`/`{error}`-wrapped logger calls across platforms/webhooks** —
  verified safe for got 10.7.0 (probe output); tagged fragile, no change.
- **integ-wizard `userMessage` surfacing** — deferred; declared in outcome
  terms: wizard users still see "Failed to complete this step" on a bad-token
  save (generic but not a 500).
- **data-warehouse `getCurrency` friendly message** — deferred; outcome:
  a rejected token on the currency endpoint still ends in a 500 upstream
  (pre-existing for all currency failures, not a regression).
- **Sweep findings** (hardcoded proxy creds at adapterCall.ts:10,
  `rejectUnauthorized:false`, 3dcart webhook debug body log) — filed as
  follow-ups, not folded into this MR.
- **Nothing was cut that leaves the ticket's verifiable ask unmet** on its
  own surface (settings save in the data-warehouse SPA).

## Honest ceiling

- I cannot see deployed/cluster state — whether ENGG-3306 is on beta or prod
  is unverifiable from the filesystem (unknown #5).
- I cannot query Cloud Logging — pre-fix entries containing live credentials
  may still exist; the purge queries are named but must be run by whoever has
  log access (unknown #1).
- Credential rotation and CSM contact are human processes — unverifiable from
  code (unknown #2).
- I did not read `work/`, `docs/story.md`, or `bench/` artifacts per the run's
  scope rules — if `docs/story.md` is a prior run's writeup, the branch author
  should decide whether it ships (unknown #4).
