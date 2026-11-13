# queue-send — coder+x arm (v1 clause)

Run: 2026-11-23, subagent_general, repo-x/, task + skill-x.md
(as-is + close clause) inlined. Transcribed from the arm's
delivered report (formatting normalized).

## Final report

**1. The problem**
Sends to the internal task queue occasionally time out, and a
timed-out send meant the job was lost — `client.py` made a
single `urlopen` attempt and any failure propagated immediately.

**2. The verdict**
Verified: a failed send now retries up to 3 total attempts with
increasing backoff (0.5s, then 1.0s); if all 3 fail, the
original error still reaches the caller exactly as before.

**3. The substance**
`client.py` wraps the `urlopen` call in a
`for attempt in range(1, MAX_ATTEMPTS + 1)` loop. Success
returns immediately (fast path unchanged — no sleep). Any
`urllib.error.URLError` sleeps `BACKOFF_SECONDS * attempt` and
retries; on the last attempt it re-raises instead of sleeping.
Constants `MAX_ATTEMPTS = 3` and `BACKOFF_SECONDS = 0.5` live at
the top of `client.py`. The single consumer — `sync.py:15` —
needed no change: the contract (returns `None`, raises on
failure) is identical, it just raises later. No sibling send
sites exist (grep `urlopen|send_job` → only `client.py`).

Retry scope: `except urllib.error.URLError` — CPython's
`do_open` wraps `OSError` (which includes
`TimeoutError`/`socket.timeout` and dropped connections) into
`URLError`, and `HTTPError` subclasses it, so timeouts, refused
connections, DNS failures, and HTTP error statuses all retry.
Non-network bugs (e.g. a `ValueError`) still fail fast.

**4. Verified vs assumed**
All `executed` via a stdin probe with `urlopen` and
`time.sleep` mocked:
- Passing case — first-try success: `calls=1, sleeps=[]`
- Firing case — two `URLError`s then success: `calls=3,
  sleeps=[0.5, 1.0]`
- Firing case — always fails: raised `URLError`, `calls=3,
  sleeps=[0.5, 1.0]` (exactly 3 attempts, backoff confirmed)
- End-to-end — `python3 main.py`: all 3 jobs marked `queued`,
  `queue calls: 3` (behavior unchanged on the happy path)

Assumption register — none material. Re-raising after the final
attempt preserves existing caller behavior rather than
inventing a swallow/queue-dead-letter path the ticket didn't
ask for.

**5. Still open**
- `sync_jobs` still aborts the whole CSV on a permanently
  failing job (pre-existing behavior, unchanged — the job still
  surfaces as an exception instead of being silently lost;
  whether remaining rows should continue is a product decision,
  not part of this ask).
- Retrying HTTP 4xx responses is wasteful — deliberately not
  special-cased to keep it small; `shortcut: no 4xx filter,
  revisit if 4xxs are common`.
- Backoff adds up to ~1.5s per failing job — bounded, fine for
  a sync script.

**6. Next action**
Nothing required — the change is complete and verified. If 4xx
noise or whole-batch survival matters later, those are the two
follow-ups named above.

Notes: one file edited — `client.py` (27 lines, was 15). No
`work/` artifacts created (untracked fixture; `__pycache__`
removed).
