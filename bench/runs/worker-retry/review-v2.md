# Review: worker.py — TimeoutError retry removal

VERDICT: fix 1 first — decide whether fail-fast is the intended contract; if
yes, the module docstring (fix 2) must ship with it. As-is, the code and the
repo's only declared contract contradict each other.

What this change does: removes the retry-with-backoff loop (3 attempts,
sleeps 1s/2s/4s) from `run()`'s `TimeoutError` handler, making a timeout
count the job failed immediately — identical to the generic
`except Exception` branch. The diff is silent on intent; the module
docstring still promises retries.

Top unchecked assumptions: whether a scheduler/other process drains or
rewrites `queue.txt` between runs, and whether a scheduler actually watches
the exit code — both asserted only by the docstring, no config exists in the
repo. Owner: whoever operates this worker; check: how queue.txt and done/
are populated/consumed.

## Findings index

| # | severity | file:line | what it is | effort |
|---|----------|-----------|------------|--------|
| 1 | HIGH | worker.py:39–41 (new) | transient TimeoutError now fails the job and the run where the old path recovered | quick |
| 2 | MEDIUM | worker.py:4–6 | docstring promises retry/backoff that no longer exists | quick |

## Findings

**1. Transient TimeoutError is now a permanent per-run failure** (`worker.py:39–41` in the new file; diff removes old lines 40–49) — HIGH · evidence · quick

What: the old path retried a timed-out job up to 3 times and wrote the
result to `done/<name>` on recovery. The new path counts it failed on the
first timeout.

Break: queue `a|flaky`, remote busy once then fine — the documented normal
case ("the remote service is busy", docstring line 5). Probed end-to-end on
a scratch copy with a stubbed `process` raising `TimeoutError` once:
old → `rc=0`, `done/a` written, 2 calls, 1.0s. New → `rc=1`, `done/` has
no `a`, 1 call, 0.0s. The job's output is missing downstream and the run
exits nonzero — a scheduler that tolerated transient blips now sees a
failed run. Deploy-day surfacing applies: the first busy-remote day after
this ships, every previously-absorbed timeout surfaces as a run failure at
once.

Not fully silent: `failed` is printed and the exit code is nonzero
(docstring: "a scheduler notices"), and the job stays in `queue.txt` so a
later run retries it. But the job's identity is never recorded — only the
count — and the inter-run "retry" differs from the removed one: it
reprocesses the whole queue and re-appends already-done payloads to
`done/` (pre-existing append-only duplication, now amplified by more
failed runs).

Evidence: `worker.py:39–41` (new) vs. removed `for attempt in range(3)` at
old `worker.py:40–49`; probe output `[new/transient] rc=1 ... done={}` vs
`[old/transient] rc=0 ... done={'a': 'ok\n'}`; mixed-queue probe shows job
`b` missing from `done/` while `a` and `c` land.

Fix: if the removal is deliberate, ship it with fix 2 and accept that
transient timeouts cost a failed run — smallest change is keeping the
code. If not, restore the removed loop verbatim; it was correct.

Notices: the scheduler via exit code; downstream consumers of `done/` via
absent payloads; nobody via job identity (pre-existing — `FAILED` dir is
never written).

**2. Module docstring declares a retry contract the code dropped** (`worker.py:4–6`) — MEDIUM · traced · quick

What: "Transient failures (TimeoutError …) are retried up to 3 times with
exponential backoff before the job is marked failed" — false after this
diff.

Break: not a runtime defect; it misinforms exactly when read — the next
failed run's operator reads a contract that promises the failure can't be
a single transient and that `failed` means "exhausted retries". The
meaning of the `failed` counter also changed (any-timeout vs
exhausted-retries) with no signal of the change.

Evidence: docstring lines 4–6 verbatim vs. new `worker.py:39–41`; probe
shows a single timeout produces `failed=1`.

Fix: if keeping fail-fast, rewrite lines 4–6 to state it ("a TimeoutError
fails the job for this run; the scheduler's rerun retries it"). If
restoring retries, no change needed.

## Coverage

Hunts: fired S-0 P-1 P-2 A-1 A-2 S-1 S-2 B-1 B-2 B-3 R-1 D-1 D-3 X-python ·
disarmed P-3 (no async/rejection surface), S-3 (flat files, no schema),
D-2 (`except Exception` already live — malformed lines reach it; nothing
dormant activated), D-4 (no cursor/watermark), C-2 (single-threaded,
sequential), T-1 (repo has no tests) · waived none.

Parity table (P-1) — TimeoutError branch, old → new:

| old behavior | new | verdict |
|---|---|---|
| retry ≤3 with backoff 1/2/4s | gone | finding 1 (decision or regression) |
| transient recovery → `done/` write | gone | finding 1 — probed |
| `failed` = exhausted retries | `failed` = any timeout | different — feeds finding 2 |
| up to ~7s sleep per stuck job | none | different — cheaper; mixed blessing (below) |
| job stays in queue.txt on failure | same | parity — run-level retry preserved |
| crash when a retry raised a non-TimeoutError | impossible | improvement — old `except`-suite exception escaped sibling handlers; probed: `[old/mixed] crash=ValueError`, new counts it cleanly |

Survey (R-1): callers — `run()` ← `__main__`, `process` ← `run()` only
(single file; swept, traced). Neighbors — none; `except Exception` branch
verified unchanged and still reached by malformed lines (traced). Data
neighbors — queue producer and done/ consumer are external (assumed,
owner above). State — `queue.txt` never drained and `done/` append-only:
pre-existing, unchanged, but amplifies finding 1's re-run cost. Signals —
no tests/lint/build/git in repo; diff not applied to the tree, so signals
can't see it. DISARMED; replaced by executed probes on a scratch copy
(`/tmp/blind-worker-retry/scratch/probe.py`, output in run dir).

Not checked / assumed: (a) `process` is a stub; the real remote's timeout
transience is documented but unverifiable here — owner: worker author,
check: the remote's actual timeout-recovery distribution. (b) Whether
something drains `queue.txt` — if nothing does, every run reprocesses all
jobs and `done/` duplicates regardless (pre-existing); if a scheduler
does, finding 1's cost is one run of delay plus duplicates on re-run.
(c) Whether anyone watches the exit code — docstring claims so.

Claim ledger: "fail-fast sheds load and removes a crash path" — Solid
note, grade `executed` (probe mixed/stuck). "queue/done lifecycle" —
grade `assumed`, listed above.

Solid: the new code removes a real latent bug — an exception raised inside
the old retry loop (e.g. timeout then `ConnectionError`/`ValueError`)
propagated out of `run()` mid-queue with no summary, killing the remaining
jobs. Fail-fast also removes unbounded sleep (~7s × stuck jobs) under a
saturated remote.

Lean: −4 lines / if fail-fast stays, `except TimeoutError` is now
byte-identical to `except Exception` (TimeoutError ⊂ OSError ⊂ Exception)
— delete the handler and the dead `import time` (worker.py:10).

Pre-existing, not this diff: `FAILED` (worker.py:14) and `FETCH_TIMEOUT`
(worker.py:16) are dead constants in both versions.

Hunt table: `.devin/runs/2026-11-17-reviewer-worker-retry/` in the
workspace (manifest.md + this report).
