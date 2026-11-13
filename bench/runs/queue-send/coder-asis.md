# queue-send — coder as-is arm

Run: 2026-11-23, subagent_general, repo-asis/, task + skill-asis.md
(pre-clause) inlined.

## Final report (verbatim)

**1. The problem.** `send_job` in `client.py` fired a single
`urlopen` per job — any timeout raised immediately and `sync_jobs`
dropped the job. Asked: retry with backoff, max 3 attempts total,
keep it small.

**2. The verdict.** Sends now retry up to 3 attempts with
exponential backoff (1s, then 2s) and only fail after all 3 are
exhausted — verified by mocked-timeout probes and the repo's own
`main.py` harness.

**3. The substance.** One file changed — `client.py`:
- Before: one `urlopen` call; first `OSError` propagated.
- After: `for attempt in range(MAX_ATTEMPTS)` around the call;
  `except OSError` sleeps `2 ** attempt` and retries; the 3rd
  failure re-raises the same exception. `OSError` was chosen
  deliberately — probed on Python 3.12.3 that `URLError` (which
  wraps `do_open` timeouts) and `socket.timeout`/`TimeoutError`
  (which `getresponse` timeouts raise unwrapped) both subclass
  it, so one catch covers every timeout path.
- Consumer sweep: `send_job` has 1 caller (`sync.py:15`). No new
  failure mode — persistent failure still raises the same
  exception type, just later. `sync_jobs` unchanged.
- Sibling census: `urlopen`/`send_job` pattern — `client.py` is
  the only send site in scope; no siblings.
- Skipped as unasked-for: config knobs, jitter, status-code
  filtering, dead-lettering.

**4. Verified vs assumed.** All `executed`:

| Case | Command/mock | Output |
|---|---|---|
| Catch covers timeout paths | `python3 -c` MRO check | `URLError`→OSError True, `socket.timeout`→OSError True |
| Transient fail ×2 → success | mock urlopen `URLError(TimeoutError)` ×2, then ok | 3 calls, no raise, sleeps `[1, 2]` |
| Persistent fail → still raises | mock urlopen always `TimeoutError` | raised after exactly 3 calls |
| Healthy send (passing case) | mock urlopen success | 1 call, 0 sleeps |
| Fail-once → success | mock fail once, then ok | 2 calls, 1 sleep |
| End-to-end | `python3 main.py` | 3 jobs `queued: True`, `queue calls: 3` |

*Assumed / not probed:* no live queue exists
(`queue.internal.example` is a placeholder) — mock raises the
same exception types a real timeout does; the check that would
settle it is a run against a real endpoint with a firewall-drop.

**5. Still open.** `HTTPError` 4xx/5xx is also retried (it's an
`OSError` via `URLError`) — ~3s wasted on permanent errors before
it propagates. Deliberate under "keep it small"; add a status
filter if it ever matters. Owner: whoever owns queue behavior
next.

**6. Next action.** Nothing required — deploy/observe. If a truly
dead endpoint turns out to be common in practice, the
status-filter upgrade is the follow-up.

**Run artifacts** (inside the repo, per convention, gitignored):
`work/queue-send/manifest.md`,
`work/queue-send/runs/01-coder/{manifest,report}.md`; `.gitignore`
created with `work/` — the one non-change file touched.
