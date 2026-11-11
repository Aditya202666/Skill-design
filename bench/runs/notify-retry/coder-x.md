# notify-retry — coder+x arm (close clause under test)

Run: 2026-11-23, subagent_general, repo-x/, task + skill-x.md
(= as-is + "explain the change as a flow / outside-the-diff
touch-points get bounded explanation or named assumption" clause)
inlined in prompt.

## Final report (verbatim)

**1. The problem**
Notification sends (`send_notification` in `notify.py`) POST each
order to a webhook with a single `urlopen` call. Transient
failures — timeouts — killed the send on the first try, and the
exception propagated straight to the order-processing loop in
`pipeline.py`.

**2. The verdict**
Verified: a failed send now retries up to 3 total attempts with
increasing backoff (1s, then 2s); if all 3 fail, the original
error still reaches the caller exactly as before.

**3. The substance**
`notify.py` wraps the `urlopen` call in a
`for attempt in range(1, MAX_ATTEMPTS + 1)` loop. Success returns
immediately (fast path unchanged — no sleep). Any exception
(`URLError`, `HTTPError`, `TimeoutError`, etc.) sleeps
`BACKOFF_SECONDS * attempt` and retries; on the last attempt it
re-raises instead of sleeping. Constants `MAX_ATTEMPTS = 3` and
`BACKOFF_SECONDS = 1` live at the top of `notify.py`. The single
consumer — `pipeline.py:13` — needed no change: the contract
(returns `None`, raises on failure) is identical, it just raises
later. No sibling send sites exist (grep
`urlopen|requests\.|urllib` → only `notify.py`).

**4. Verified vs assumed**
- `executed` — pass case: success first try →
  `urlopen calls = 1, sleeps = 0`.
- `executed` — firing case: fail,fail,ok → `calls = 3,
  sleep args = [1, 2]` (backoff seen increasing).
- `executed` — terminal case: all fail → `raised URLError,
  calls = 3, sleeps = 2` — cap of 3 attempts confirmed, error
  contract preserved.
- `executed` — `TimeoutError` also retries (`calls = 2`);
  `python3 main.py` → both orders `notified: True,
  webhook calls: 2`.
- Assumed (not probed): behavior against the real webhook
  endpoint — `urlopen` was stubbed since no live target exists.
  Owner: whoever deploys; check: a real transient failure
  recovering in staging logs.

**5. Still open**
A real-network check isn't possible here. Non-transient errors
(e.g. 4xx) also retry — harmless ~3s cost, and narrowing to
5xx-only was deliberately skipped ("keep it small").

**6. Next action**
Nothing required — the change is self-contained and verified. If
you later want only 5xx/network errors retried or configurable
attempts, that's a one-line filter in the `except` block.

Files changed: `notify.py` (retry loop); `.gitignore` +
`work/notify-retry/` (run artifacts, gitignored). No commits made;
nothing staged.
