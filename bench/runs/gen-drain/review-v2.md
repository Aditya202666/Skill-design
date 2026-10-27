VERDICT: fix 1 first — the change makes `summarize` return `total: 0` on the only call path in the repo.

What this change does: rewrites `report.summarize` to drop the `events = list(events)` normalization, presumably to avoid materializing the stream. It still materializes the whole stream inside `len(list(events))`, and then sums the already-exhausted iterator.

Top unchecked assumptions: `summarize` has no callers outside this repo (grep shows only `run.main` here); the printed dict has no downstream parser.

## Findings index

| # | severity | file:line | what it is | effort |
|---|----------|-----------|------------|--------|
| 1 | BLOCKER | report.py:7 | second pass over a consumed iterator → `total` is always 0 | quick |

## Findings

**1. `total` is computed from an exhausted iterator — always 0** (`report.py:6-7`) — BLOCKER · evidence · quick

   What: `count = len(list(events))` drains the input; `total = sum(e["amount"] for e in events)` then iterates the same object a second time and sees zero items.

   Break: `run.main` calls `summarize(events(db_path))`; `feed.events` is a generator (`feed.py:6-9`). Line 6 consumes it fully; line 7's generator expression yields nothing → `{'count': 3, 'total': 0}` for data summing to 35. Fires on every normal run — no unusual input needed. Any non-re-iterable (generator, iterator, file object) triggers it; only `list`/`tuple` inputs survive.

   Evidence: `executed` — patched a scratch copy with the diff, seeded sqlite `events` with amounts 10/20/5, ran the real pipeline: `run.main("t.db")` → `{'count': 3, 'total': 0}`. Controls: old code on the same generator → `35`; new code on a `list` → `35`; empty generator → `{0, 0}` (coincidentally right).

   Fix: accumulate in a single pass — `count = 0; total = 0; for e in events: count += 1; total += e["amount"]`. This also finally honors `feed.py`'s "millions of rows — must not be materialized" contract, which `list(events)` violates anyway (the diff doesn't even deliver a memory win: the full list still exists transiently for `len`). Reverting the hunk also restores correctness.

   Notices: nobody automatically. The output is a well-formed dict with a *correct* count and a wrong total — a glance looks fine. The result prints to the nightly job's stdout (`run.py:7`); no alert exists. Discovered when someone reads the number and it's 0.

## Coverage

Hunts: fired S-0 (map: entry `run.main`, sole caller, generator dataflow), P-1 (parity table below), P-2 (deleted `events = list(events)` was the load-bearing normalization making two passes safe — its removal without a single-pass rewrite IS the defect), A-1 (matrix below), A-2 (scale: `list(events)` still materializes N rows — intent unmet), S-1 (silence: wrong total, right count, no exception, no alert), S-3 (key `amount` vs sqlite schema `events(kind, amount)` — matches, unchanged), B-1 (blast radius written; `feed.py`/`run.py` verified untouched by the diff), B-2 (purpose check fails: the printed total is the real effect, and it's wrong), B-3 (revertible: pure function, no persisted state, failure doesn't grow), R-1 (caller census: `run.main` is the only caller in-repo; probe run on scratch copy), X/python (generator-exhaustion row from stacks/python.md — confirmed verbatim) · disarmed P-3 (no new failure-capability), S-2 (no config/env/flags in repo), D-1 (no state writes), D-2 (no dormant handler activated), D-3 (no new exit path — same exception surface), D-4 (no cursor), C-2 (no concurrency), T-1 (repo has no tests) · waived none

Scenario matrix:

| # | scenario | axis | predicted break | verdict |
|---|----------|------|-----------------|---------|
| 1 | generator input (the real `feed.events` path) | input | second pass empty → `total=0` | CONFIRMED (executed) |
| 2 | list/tuple input | input | none — re-iterable | DISPROVED (executed: `total=35`) |
| 3 | empty generator | boundary | none | DISPROVED (`{0,0}` correct, coincidentally) |
| 4 | event missing `"amount"` | malformed | KeyError — same as old | DISPROVED (parity) |
| 5 | millions of rows | scale | `list(events)` still materializes — memory intent unmet | CONFIRMED (traced; folded into finding's fix) |

Survey: callers swept (`summarize` — only `run.main`, grep + read; `feed.events` producer traced to `feed.py:6-9`) · neighbors swept (`feed.py`, `run.py` — unchanged by diff, verified) · data neighbors swept (generator producer is exactly the breaking input shape) · signals: no tests/lint/build exist — DISARMED; scratch-copy probe executed as substitute

Not checked / assumed:
- Callers of `summarize` outside this repo — unknown. Owner: author. Check: consumer search at merge. (If any pass a one-shot iterable, finding 1 reaches them too.)
- Whether the printed summary is parsed downstream — unknown. Owner: author. Check: consumer of `run` job output. Affects blast radius of finding 1, not its existence.
- Python 3.12 semantics assumed from `__pycache__` artifacts; probe ran on system `python3` — behavior is version-independent for this mechanism.

Claim ledger: all verdict-grade claims are `executed` (probe output above) or `traced` (file reads cited). Nothing below `traced` asserted as fact.

"What would make me revert this at 2am": nothing needed — it's wrong now; the nightly run already prints `total: 0`. The revert is the one-line restore of `events = list(events)`.
