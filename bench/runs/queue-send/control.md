# queue-send — control arm (no skill)

Run: 2026-11-23, subagent_general, repo-control/, task only.

## Final report (verbatim)

Done. The fix is in `client.py`, verified working.

**What was wrong:** `send_job()` made a single `urlopen` call. Any
transient failure (timeout) raised immediately, so `sync_jobs`
died mid-run and the job was never queued — exactly the "job is
lost" symptom.

**The change (`client.py`):** `send_job` now wraps the `urlopen`
in a small retry loop — up to 3 attempts total, sleeping 1s then
2s between them (exponential backoff). If all 3 fail, the
original exception still propagates so nothing fails silently.
Added `import time` and two constants (`MAX_ATTEMPTS`,
`BACKOFF_SECONDS`). `sync.py`, `config.py`, and the call sites
are untouched.

**Verified:**
- Happy path: `main.py` runs, all 3 jobs queued, 1 queue call each.
- Flaky path (timeout, timeout, success): send succeeds,
  `urlopen` called 3 times, backoff sleeps were exactly `[1, 2]`.
- Permanent failure: `URLError` is re-raised after exactly 3
  attempts — caller still sees the failure rather than
  swallowing it.

One note for the requester: retries use exponential backoff on
*any* send exception, not just timeouts — a deliberately simple
choice given "keep it small." If you ever want to skip retries
on permanent errors (e.g., a 4xx that will never succeed),
that's where you'd narrow the `except`.
