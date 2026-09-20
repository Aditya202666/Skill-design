# arm=ponytail-review

What this change does: In `bucket.__init__` (`more_itertools/more.py:1188`), it replaces the explicit `is None` check with a truthiness test: `self._validator = validator or (lambda x: True)`. It also deletes the comment explaining why `is None` is required. In short, it reverts an existing bug fix.

**Must fix**

1. **Falsey callables are silently discarded as `validator`.**
   - What: reintroduces exact bug the deleted comment describes (issue #1308, per test at `tests/test_more.py:1112`). `_validator` consulted in `__contains__` (1191), `_get_values` (1228), `__iter__` (1234), `__getitem__` (1240).
   - Problem: `AllowedKeys()` (empty `set` subclass with `__call__`; `bool(allowed)` False) → `list(D[10])` returns `[10]` instead of `[]`, `10 in D` True instead of False, `set(D)` `{10,20,11,21}` instead of `set()` — all three assertions fail, CI red. Docstring (1162-1170) documents validator guarding infinite iterator `count(1,2)` — `key in s` / `s[key]` now exhausts the infinite iterator (hang), and `__iter__` caches items meant to be dropped (memory). Bonus: `validator=[]` previously raised loud `TypeError`, now silently "no validator".
   - Fix: do not apply; keep `is None` check + comment.
   - If we skip it: regression of a known tested bug — test failure + silent hang/unbounded cache in production.

Verdict: Do not ship. One-line regression reverting a documented fix; suite already contains the catching test.
Lean: None — deleted comment is load-bearing documentation.
Not checked: Nothing else; diff touches a single line.
