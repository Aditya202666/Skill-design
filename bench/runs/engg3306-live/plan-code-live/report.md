# Run report — plan-code · ENGG-3306

## Verdict

**PARTLY-STALE ticket — the fix is already built.** The ticket describes
`beta` accurately, but `ENGG-3306` branches in both dw-sync-initiator
(5 commits) and data-warehouse (2 commits) already implement it — broader
than the ticket asked (deep redaction, all 19 platforms, upstream
message-surfacing, an upstream credential leak the ticket missed). Verified
green this session: 38/38 jest (dw-sync-initiator), 44/44 jest
(data-warehouse), `tsc --noEmit` clean, `git diff beta...ENGG-3306` reviewed,
got-10.7.0 error-serialization probed. Remaining work: commit the uncommitted
test scaffolding, decide the 3dcart-auth-rewrite hitchhiker on the DW branch,
merge, deploy, verify on beta/prod, and do the post-deploy ops (log purge —
expanded to cover the upstream leak site — plus client-secret rotation for
store 88634535).

## Claim grades

| Verdict | Count | Claims |
|---|---|---|
| CONFIRMED | 7 | raw body logged at config.ts:48-60 (beta); non-CustomError→500; shopify:128-134 re-throw; full request path web-app→DW→sync-initiator; "no reason shown" (two drops: 500 path + upstream `message` drop); secrets reach logs; all-platforms coverage of endpoint |
| PARTLY-STALE | 2 | getCurrency "same pattern" (beta logged positional `err` — no body, never a leak site, only a 500 site); "~2h effort" (actual work spans 2 repos/14 files) |
| REFUTED | 2 | adapterCall.ts:69 as a leak site (logs `error.message` only — probed); ticket's literal two-field destructure fix (branch implements a superset redactor) |
| ASSUMED | 1 | "logs kept for weeks" — infra config, not repo-verifiable |

Grades by method: **executed** — jest runs (38+44), `tsc --noEmit`,
`node` JSON.stringify probe on got 10.7.0 error, git archaeology.
**traced** — full outcome chain dw-sync-initiator → data-warehouse →
web-app proxy → SPA toast + wizard. **reasoned** — effort estimate,
redaction-over-match trade-off. **assumed** — log retention.

## Findings that reshaped the plan

- Fix spans **two repos** — ticket only named dw-sync-initiator; the
  outcome-chain check found data-warehouse also dropped `message` (so a
  sync-initiator-only fix could never surface the reason) and logged the raw
  validate `response` (a second credential-leak site, now redacted).
- Class census complete: 9 swallowing adapters got `getValidationFailure`
  re-throws; 10 re-throwing adapters were already covered by the controller.
- DW `ENGG-3306` branch carries unrelated `fix-3dcart-auth-rewrite` commits —
  merge decision needed.
- integ-wizard doesn't read `userMessage`; DW `getCurrency` still 500s on
  rejection — both declared in outcome terms and deferred.

## Unknowns (owner — question)

1. Logging/infra owner — delete leaked entries vs shorten retention?
2. Store CSM — is the leaked `clientSecret` rotated; was the merchant told?
3. Branch author/release — does `fix-3dcart-auth-rewrite` ship in this MR?
4. Branch author — do the uncommitted tests/scaffolding/story.md ship?
5. Deployer — is ENGG-3306 deployed anywhere already?
6. Ops — does prod run `LOG_LEVEL=debug`?

## Cuts

Ticket's two-field destructure (superset redactor exists) · adapterCall.ts
changes (not a leak site — probed) · `{err}`-wrapped logs elsewhere (safe on
got 10.7.0 — probed; tagged fragile) · integ-wizard `userMessage` surfacing ·
DW `getCurrency` friendly message · sweep findings (hardcoded proxy creds
`adapterCall.ts:10`, `rejectUnauthorized:false`, 3dcart webhook debug body
log) — filed for follow-up. Nothing cut that leaves the ticket's verifiable
ask unmet on its own surface.

## Plain-language close

The bug report was right about the code it described — but that code is the
old version. The fix already exists on a branch in this repo *and* a matching
branch in the service upstream of it; both are tested and compile clean. The
job now is not writing code: it's committing the test files someone left
uncommitted, deciding whether an unrelated 3dcart fix rides along in the same
merge request, merging, deploying, and then — this is the part that actually
closes the security hole — finding and deleting the old log lines that still
contain the leaked credentials, and getting the customer to rotate their
secret. Two things the ticket didn't know: the upstream service also leaked
the credentials into its own logs (same fix branch covers it, and the log
cleanup has to search there too), and a second screen (the setup wizard)
still shows a generic failure instead of the helpful message — that's filed
as follow-up work.

## Artifacts

- `plan.md` — full plan (premises, census, options, 5 slices, unknowns, cuts)
- Probe evidence: jest 38/38 + 44/44 green; `tsc --noEmit` exit 0;
  `JSON.stringify(got error)` → `{"name":"RequestError","code":"ECONNREFUSED"}`;
  `git show beta:…` baseline excerpts cited in plan.
