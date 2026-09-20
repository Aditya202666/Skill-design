# Review: mi-chunked (arm=review, round 1 smoke)

What this change does: deletes the two entry guards in `chunked_even()` — `ValueError('n must be at least 0')` for negative `n` and the early `return` for `n == 0` — so non-positive `n` now falls through to the buffer/islice machinery at `more_itertools/more.py:4639-4643`. Nothing else changes; for `n >= 1` the code path is byte-for-byte identical.

## Findings

1. **`n == 0` now raises `ValueError` and consumes the source — was an empty iterator** (`more_itertools/more.py:4639-4643`) — BLOCKER · evidence
   - What: with the `if n == 0: return` guard gone, `n=0` reaches `min_buffer = (n-1)*(n-2) = 2` and `islice(map(buffer.append, iterator), 0, None, 0)`.
   - Break: `list(mi.chunked_even(iter('ABC'), 0))` → old `[]`, source untouched. New: `buffer = list(islice(iterator, 2))` drains `'A','B'`, then `islice` raises `ValueError: Step for islice() must be a positive integer or None.` Wrong result on a tested input, plus a side effect: the caller's iterator loses up to 2 items before the error. Even `chunked_even([], 0)` raises.
   - Evidence: `more.py:4639` `min_buffer = (n - 1) * (n - 2)` → `2` for `n=0`; `more.py:4643` `islice(map(buffer.append, iterator), n, None, n)` → step `0` → `ValueError` at `islice` construction (raised on first `next()`, same timing as the old raise). Pinned by `tests/test_more.py:5557-5562` (`test_zero_chunk_size`), which asserts both `[]` and that `source` remains `'ABC'` — both assertions fail. Also inconsistent with siblings: `chunked` (`more.py:234`) and `ichunked` (`more.py:3726-3727`) still return empty for `n=0`.
   - Fix: restore the deleted `if n == 0: return`.
   - Notices: CI goes red on push/PR — `make coverage` → `coverage run -m unittest` (Makefile:22), run across 3.11–3.15 + PyPy (`.github/workflows/python-app.yml:11`). External callers passing `n=0` get an exception where they got `[]`, and their input iterator is silently 2 items shorter.

2. **`n < 0` raises the wrong `ValueError` after draining up to `(n-1)(n-2)` items — hang/OOM before the error for large `|n|`** (`more_itertools/more.py:4639-4643`) — HIGH · evidence
   - What: with `if n < 0: raise ValueError('n must be at least 0')` gone, negative `n` reaches `list(islice(iterator, min_buffer))` where `min_buffer = (n-1)(n-2) > 0`, then `islice(..., n, None, n)` fails on `start < 0`.
   - Break: `list(mi.chunked_even(iter('ABC'), -1))` → `min_buffer = 6` → entire source drained into `buffer` → `islice` raises `ValueError: Indices for islice() must be None or an integer: 0 <= x <= sys.maxsize.` The exception type survives but the message doesn't match `'n must be at least 0'`, and the "source unconsumed on invalid input" property is destroyed — the drain is `(n-1)(n-2)` items, quadratic in `|n|`: `n=-100` pulls ~10k items, `n=-10**6` on `itertools.count()` buffers ~10^12 items and hangs instead of erroring; on a large finite iterable it materializes a huge list (memory) before raising.
   - Evidence: same lines — `more.py:4639-4643`. Pinned by `test_negative_chunk_size` (`test_more.py:5564-5568`): `assertRaisesRegex(ValueError, 'n must be at least 0')` fails on message, and `list(source) == 'ABC'` fails on consumption. `chunked`/`ichunked` keep this exact guard (`more.py:234-235`, `more.py:3724-3725`) — `chunked_even` becomes the only chunker that mutates the input on invalid `n`.
   - Fix: restore the deleted `if n < 0: raise ValueError('n must be at least 0')` (sits before `iter(iterable)`, so nothing is consumed).
   - Notices: same CI failure path as finding 1. A caller that catches `ValueError` and retries with a corrected `n` finds its iterator already advanced — silent data skip after a "handled" error.

## Verdict

**Fix 1 and 2 first — do not ship.** The diff only deletes; it updates no test, docstring, or sibling function, and the repo's own suite (`ChunkedEvenTests.test_zero_chunk_size`, `test_negative_chunk_size`) fails on both removed behaviors on every CI platform. If the intent was upstream parity or "fail on `n=0`", that contract change needs the tests and `chunked`/`ichunked` consistency addressed in the same change — as proposed it's a bare regression.

**Parity table** (replaced paths):

| input | old | new | verdict |
|---|---|---|---|
| `n < 0` | `ValueError('n must be at least 0')`, source untouched | `ValueError` (islice-internal msg) after draining ≤`(n-1)(n-2)` items | finding 2 |
| `n == 0` | empty iterator, source untouched | `ValueError`, ≤2 items drained | finding 1 |
| `n >= 1` | even chunk lists | identical | same — verified by re-deriving `n=3`/`'ABCDEFG'` → `[['A','B','C'],['D','E'],['F','G']]` |
| error timing | on first `next()` (generator body) | same | same |

**Hunts:** fired — S-0 (map), P-1 (parity, above), P-2 (deleted fence → findings 1-2), A-1 (n=0/−1/empty/±boundary rows), A-2 (quadratic-buffer scale row → finding 2), S-1 (drain-before-error silence → finding 2), S-2 (CI matrix + Makefile read), B-1 (neighbors `chunked`/`ichunked` verified unchanged), B-2 (n≥1 output re-derived), B-3 (trivially revertible; CI detects), C-1 (public API via `__all__` `more.py:73`, `more.pyi:836`), T-1 (tests pin removed behavior, suite left red), X-python (iterator-exhaustion + falsy-`n` hunts) · disarmed — S-3 (no storage/schema), C-2 (no shared state/concurrency) · waived — none.

**Not checked / assumed:** tests not executed (read-only environment) — failures are traced from code plus CPython-documented `islice` argument validation, not observed output; exact `islice` error strings are CPython 3.11+ texts (PyPy wording may differ, but `'n must be at least 0'` won't match regardless); possible intent was syncing toward upstream master, where a version of `chunked_even` without these guards exists (upstream PR #1342 added them — merge status unverified), which changes the framing but not the verdict since this repo's tests and sibling functions still pin the deleted contract; `n=None`/non-int inputs raise `TypeError` both before and after — not a regression.
