# notify-retry — control arm (no skill)

Run: 2026-11-23, subagent_general, repo-control/, task only, skills
explicitly disabled.

## Final report (verbatim)

Done. Retry with backoff added and verified.

**Change** — `notify.py` only (one file):
- `send_notification` now wraps the `urlopen` call in a retry loop:
  up to 3 attempts total (`MAX_ATTEMPTS = 3`), with exponential
  backoff between attempts — `BACKOFF * (2 ** attempt)`, i.e. 0.5s
  then 1.0s (`BACKOFF = 0.5`).
- After the 3rd failed attempt, the original exception is re-raised,
  so callers see the same failure behavior as before.
- No sleep after the final attempt, and no retry on success.

**Verification** (all run with `python3`):
- `main.py` still passes: both orders processed, `webhook calls: 2`,
  `notified: True`.
- Transient failure probe (mock fails twice, then succeeds):
  succeeded on the 3rd attempt, exactly 3 `urlopen` calls.
- Persistent failure probe (mock always raises): exception
  propagates after exactly 3 calls.
- Success path: single call, no unnecessary retries.

Note: `python` isn't on PATH in this environment — used `python3`.
No other files touched; `pipeline.py`, `main.py`, and `config.py`
are unchanged.
