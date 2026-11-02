# report — worker-retry change.diff

VERDICT: fix 2, 1 first — the diff deletes retry-with-backoff on
`TimeoutError`; transient "remote busy" failures now fail jobs
permanently and silently.

What this change does: removes the 3-attempt exponential-backoff retry
in `run()`'s `except TimeoutError` branch — a timeout now counts as
failed immediately, same as any other exception.

## Armed hunts

| hunt | status |
|---|---|
| S-0 map | FIRE |
| P-1 parity | FIRE — modified path (retry block replaced) |
| P-2 fence | FIRE — deletion (retry loop removed; docstring still promises it) |
| P-3 rejection surface | DISARMED: no value gains failure capability |
| A-1 adversarial inputs | DISARMED: no new input surface (queue parsing unchanged) |
| A-2 scale/steady-state | FIRE — retry semantics + done-append stasis |
| S-1 silence map | FIRE — diff enlarges what flows through `except: failed+=1; continue` |
| S-2 conditions | FIRE — for-else semantics removed; `FETCH_TIMEOUT` unused (pre-existing) |
| S-3 data>schema | DISARMED: no storage/schema surface changed |
| B-1 blast radius | FIRE |
| B-2 purpose | FIRE — does the completion record still arrive downstream |
| B-3 2am revert | FIRE — deploy-visible behavior change; revert = git revert |
| D-1 crash-consistency | DISARMED: no state-write ordering change (done-append position unchanged) |
| D-2 dormant-path | DISARMED: `failed+=1;continue` handler already live for `Exception`; rate change covered by A-2/B-3 |
| D-3 cleanup parity | DISARMED: branches removed, none added |
| D-4 cursor | DISARMED: no watermark/cursor |
| C-2 timing/concurrency | DISARMED: single-threaded, sequential; no interleavings |
| T-1 test quality | DISARMED: no tests exist |
| X python stack | FIRE — except-scope hunt on surrounding handlers |
| R-1 ripple sweep | FIRE — survey method |

## Findings

### 1. Transient timeouts now fail permanently — HIGH · evidence · quick

`worker.py` (diff hunk at old lines 40–49): the retry loop is deleted;
`except TimeoutError` now does `failed += 1; continue` — identical to
the generic `except Exception` path.

- **Break:** docstring (lines 4–5) defines TimeoutError as "remote busy"
  — transient by design — and promises "retried up to 3 times with
  exponential backoff". A single transient timeout now counts the job
  failed, writes no `done/<name>` record, and exits 1 where the old code
  self-healed.
- **Evidence (executed):** scratch probe, process() failing once then
  succeeding — OLD: retry at +1s, `failed=0`, exit 0, `done/job1`="flaky".
  NEW: `failed=1`, exit 1, `done/` empty. Persistent-timeout probe: OLD
  7.0s vs NEW 0.01s, same failed=1/exit 1 — retry window fully gone.
- **Fix:** restore the retry block, or — if removal is deliberate
  (e.g. `process()`'s remote call isn't idempotent; its return value is
  discarded so the call itself is the effect) — say so, fix the
  docstring, and accept permanent-failure semantics on purpose (see #2).
- **Notices:** scheduler sees exit 1 (declared in docstring) but cannot
  tell which jobs; `done/` consumers see missing completions with no
  signal.

### 2. Failures counted, never recorded — MEDIUM · evidence · quick

`worker.py:43-45` (new numbering): `failed += 1; continue` — no log, no
per-job name, no record. `FAILED = "failed"` is defined (line 14) and
never used.

- **Break:** the summary prints only `failed=N`. Operator cannot tell
  WHICH job failed or why; recovery means re-reading queue.txt and
  guessing. Pre-existing shape — but the diff makes it the dominant
  path for the most common failure: TimeoutError used to get 3 chances
  before landing here; now every transient blip lands here silently.
- **Evidence (executed):** probe output shows aggregate count only.
- **Fix:** smallest — `print(f"FAILED {name}: {e}", file=sys.stderr)` in
  both except branches, or write to the already-declared `FAILED` path.
- **Notices:** whoever reads stdout — delayed and aggregate-only.

## Survey sweep (R-1) — coverage ledger

- **Signals:** no tests/typecheck/lint/build exist → `py_compile` on the
  patched scratch copy: syntax OK (executed — syntax evidence only, not
  behavior). Behavior probes executed (above).
- **Callers:** swept — whole 60-line file read; `run()` called only from
  `__main__`; `process()`/`fetch_jobs()` internal only. (traced)
- **Neighbors:** in-repo swept — single-file repo, no sibling paths.
  External neighbors assumed: scheduler invoking the script, `done/`
  consumers, `queue.txt` producer — named below.
- **Data neighbors:** swept — queue format `name|payload` unchanged;
  `done/<name>` append shape unchanged but frequency changed: transient
  failures now produce NO record (executed).
- **State neighbors:** swept — `done/` appends demonstrated
  empty-on-transient-failure; no cursors/watermarks exist; `failed`
  count is in-memory only (pre-existing).

## Claim ledger

| claim | grade | check/owner |
|---|---|---|
| patched copy compiles | executed | `py_compile` output seen |
| retry window gone; transient→permanent | executed | /tmp/wr-smoke run2_old vs run2_new |
| no in-repo callers besides `__main__` | traced | full file read (60 lines) |
| `process()`'s effect is the remote call; return discarded | traced | call site + docstring |
| external scheduler consumes exit code | assumed | docstring declares it; owner: deploy config outside repo; check: crontab/systemd unit |
| `done/` has downstream consumers | assumed | docstring implies; owner: downstream service; check: its repo |
| `queue.txt` produced externally | assumed | owner: upstream submitter; check: its repo |
| retry removal is deliberate vs accidental | assumed | owner: author; check: commit message/ticket — decides F1 severity |

## Not checked / assumed

- Whether retry removal is intentional (idempotency of the remote call)
  — owner: author; named check: commit message / ticket.
- Scheduler alerting on exit 1, `done/` consumers, `queue.txt` producer —
  all outside the repo; owners named above.
- Pre-existing issues observed during probes, unchanged by this diff
  (out of B-1 scope, listed for honesty): `done/` dir must pre-exist —
  fresh env crashes with FileNotFoundError on first success (executed);
  `name` joins into `done/<name>` path unvalidated (traversal shape);
  `FAILED` constant unused; `fetch_jobs()` re-reads queue.txt for the
  summary count.
