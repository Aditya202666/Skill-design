# notify-retry — coder as-is arm

Run: 2026-11-23, subagent_general, repo-asis/, task + SKILL.md
(pre-clause, snapshotted as skill-asis.md) inlined in prompt.

## Final report (verbatim)

**1. The problem.** Notification sends occasionally fail on
transient errors like timeouts, and a single failure killed the
send outright — `send_notification` tried `urlopen` once and raised.

**2. The verdict.** Done and verified: failed sends now retry up to
3 attempts total with exponential backoff (1s, then 2s), and the
last error still reaches the caller if every attempt fails.

**3. The substance.** Two files changed:
- `notify.py` — `urlopen` now sits in a `for attempt in
  range(MAX_ATTEMPTS)` loop (notify.py:21-28): success returns, a
  non-final failure sleeps `BACKOFF_SECONDS * 2 ** attempt` and
  retries, a final-attempt failure re-raises. The request is built
  once outside the loop.
- `config.py` — added `MAX_ATTEMPTS = 3` and `BACKOFF_SECONDS = 1`,
  matching where `TIMEOUT` already lives.

Consumer sweep: `send_notification` has exactly one caller
(`pipeline.py:13`); signature and raise-on-failure contract are
unchanged — `order["notified"]` is still only set after a real
success. Sibling census: `urlopen` in `notify.py` is the only
outbound send in the repo — no sibling sites to fix.

**4. Verified vs assumed.** Verified by running
`work/notify-retry/runs/01-coder/probe_retry.py` (network and sleep
mocked):
- first-try success → 1 webhook call, 0 sleeps — passing case
- fail, fail, succeed → 3 calls, sleeps `[1, 2]`, no error — the
  retry actually fires, backoff values confirmed
- always-fail → exactly 3 calls, `URLError` propagates — cap and
  terminal raise confirmed
- `python3 main.py` → identical output to before
  (`webhook calls: 2`); end-to-end, `process_orders` propagates the
  error and leaves `notified` unset

Assumption register:
| Claim | Owner | Check that settles it |
|---|---|---|
| Retrying *any* send error (including HTTP 4xx) is fine — the ask
  said "failed sends" and "keep it small" | requester | decide
  whether 4xx should fail immediately; one-line change if so |
| ~18s worst case per notification (3 × 5s timeout + 3s backoff) is
  tolerable | requester | confirm the pipeline's latency budget |

**5. Still open.** Nothing code-level. Deliberately not built
(unasked): jitter, logging per attempt, retrying only
transient-status errors. Pre-existing and left alone: the `urlopen`
response object is never closed — was true before this change.

**6. Next action.** If selective retry on transient errors only is
wanted, that's a small follow-up; otherwise this is ready to
commit. Run artifacts (manifest, probe, report) are under
`repo-asis/work/notify-retry/`, and `work/` is gitignored via a new
local `.gitignore`.
