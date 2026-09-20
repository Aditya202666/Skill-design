# arm=genral

## Overview
One-line modification to `bucket.__init__` (more.py:1188): replaces explicit `is None` with truthiness — reverting a deliberate bug fix (removed comment + existing test). Clear regression.

## Findings

### Critical: Falsy callable validators silently discarded (regression)
`more_itertools/more.py:1188` — removed comment explains: valid validator can be falsy callable (empty `set`/`list`/`dict` subclass with `__call__`, or callable whose `__len__`/`__bool__` falsy). `validator or (lambda x: True)` silently replaces it with accept-everything lambda.

Impact — all four uses misbehave: `__contains__` (1190-1201) returns True for rejected keys; `__getitem__` (1239-1243) real iterator instead of `iter(())`; `_get_values` (1228-1229) caches invalid keys (defeats validator's memory-protection purpose on infinite iterables — docstring `itertools.count` example); `__iter__` (1231-1237) leaks invalid keys into `iter(self._cache)`.

Breaks `test_falsey_validator_is_honoured` (`tests/test_more.py:1112-1124`, issue #1308): `list(D[10])` → `[10]`; `10 in D` → True; `set(D)` → `{10,20,11,21}`.

### Moderate: Falsy non-callables silently disable validation instead of erroring
`validator=False`/`0`/`[]` — previously `TypeError` on first use; now treated as `None` → silently no validation. Contract `more.pyi:263` is `Callable | None`.

### Minor: Loss of explanatory comment
Documents a non-obvious invariant already the subject of a real bug (#1308).

## Verification
Checked all `self._validator` call sites (1191,1228,1234,1240), stub `more.pyi:258-267`, `BucketTests` suite (test_more.py:1058-1156). Truthy validators unaffected; only `test_falsey_validator_is_honoured` fails.

## Recommendation
Reject. Keep `(lambda x: True) if validator is None else validator` + comment.
