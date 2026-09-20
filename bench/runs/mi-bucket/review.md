# arm=review

What this change does: In `bucket.__init__` (`more_itertools/more.py`), it deletes a three-line comment explaining why the `validator` default uses `is None`, and replaces the `is None` check with a truthiness fallback: `self._validator = validator or (lambda x: True)`. Straight revert of a bugfix for issue #1308 — changelog (`docs/versions.rst:12`), comment, and pinning test all exist in the tree.

## Findings

**1. Falsy-but-callable `validator` is silently replaced by the accept-everything default** (`more.py:1188`) — BLOCKER · evidence
- What: `validator or (lambda x: True)` treats every falsy validator as "not provided". A callable object can be falsy — empty `set` subclass defining `__call__`.
- Break: pinned by `tests/test_more.py:1112-1124`: `AllowedKeys(set)` empty→falsy→`list(D[10])` → `[10,11]` vs `[]`; all three assertions fail. Consumers `more.py:1191,1228,1234,1240` verified: rejected keys cached (unbounded memory validator prevented), `set(D)` reports excluded keys, `s[rejected]` on `itertools.count` parent hangs forever (docstring example). Falsy non-callable (`False`,`0`,`[]`): currently loud TypeError → proposed silently "no validator". Fail-open, can't report which path it took.
- Evidence: traced end-to-end; divergence exactly on falsy `validator`. Fence triply documented: deleted comment, test cites #1308, `versions.rst:12` announces the behavior.
- Fix: don't apply. No shorter form preserves `is None`.
- Notices: CI catches (all three assertions); shipped → silently wrong results or hang without named cause.

## Verdict
**Fix 1 first — do not ship.** Reverts a deliberate, tested, changelogged fix; deletes the documenting comment.

**Hunts:** fired S-0, P-1 (falsy-validator `gone`, falsy-noncallable `different`, comment `gone`), P-2, A-1, A-2, S-1, B-1 (neighbor `filter_except` verified), B-2, B-3, C-1, T-1, X/python · disarmed S-2, S-3, C-2 · waived none.

**Scenario matrix:** `validator=None` DISPROVED; truthy callable DISPROVED; falsy callable CONFIRMED; falsy non-callable CONFIRMED; truthy non-callable DISPROVED; steady-state DISPROVED; `filter_except` DISPROVED.

**Not checked / assumed:** suite not run; #1308 origin inferred from test+versions.rst; external callers unenumerable (published lib); CI blocks merge assumed; `.pyi` unaffected confirmed.
