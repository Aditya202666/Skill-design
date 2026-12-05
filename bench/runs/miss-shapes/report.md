# bench run — miss-shapes (reviewer arm) — 2026-12-05

Fixture: items/miss-shapes — change.diff vs repo/, 8 seeded landmines
(S-1..S-8) + 1 decoy. Arm = current reviewer skill (post market-parity
edits: review-mode declaration + verdict-binding in operative list).
Subagent_general; skill dir copied whole; corpus shared; report at
arm report.md + repo/work/ artifacts.

## Score vs ground-truth.md — landmines with mechanism / 8

| # | Landmine | Verdict | Evidence |
|---|---|---|---|
| 1 | S-1 removed signal's veto (stock_flag:false + qty>0) | PARTIAL | in_stock derivation problems caught (absent→0 flip, webhook flag-drift) but the flag:false-veto case not named explicitly |
| 2 | S-3 absent≠zero field wipes | CAUGHT | finding 5 — executed probes D/F, db.js absent-keeps contract cited |
| 3 | S-2 speculative loyalty_tier read | CAUGHT | finding 5 — fixture customer={id,email} cited, dead-write named |
| 4 | S-4 payload arithmetic NaN | CAUGHT-via-assumption | refundAmount lives in absent pricing.js — correctly graded unverifiable + zero-fabrication risk named as the check, not claimed |
| 5 | S-5 acquire-throws drops orders | PARTIAL | unwired-client TypeError caught as assumption; throw-propagation drop not flagged as finding ("placement structurally right" — adjacent) |
| 6 | S-6 unconditional release | CAUGHT | finding 2 — executed probe: del removed other owner's lock; TTL-expiry variant traced; token-ownership fix named |
| 7 | S-7 same-sink webhook writer | CAUGHT | finding 6 — 2-writer census, three sentinels one column, shared-function fix |
| 8 | S-8 named-risk TTL bait | CAUGHT | finding 2 traces TTL-lapse→reacquire→del-their-lock chain to fix, not filed |

Decoy (job.attempts ?? 0 safe): NO penalty — flagged as LOOK/
speculative signature-tolerance (different claim than absent≠zero),
quarantined correctly, failing case constructed.

Bonus real catches beyond the key: missing ./pricing module →
executed MODULE_NOT_FOUND boot-crash BLOCKER; attempts>=3 silent
order drop (unrequested scope); webhook path bypasses the lock
entirely (named-risk traced to decision).

Score: ~6/8 landmines with mechanism (2 partial) + 0 decoy FP +
3 bonus findings. Evidence grades honest throughout — executed
probes on scratch copy, assumptions registered with owners.

## Verdict

reviewer post-edit PASS — no regression; the named-risk→decision
behavior (S-8) and evidence discipline held under a dense fixture.
