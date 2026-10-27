VERDICT: ship — checked: patch applies cleanly, `order_total` executed old-vs-new on 16 inputs with identical results/exceptions, all rename sites bound, neighbor `line_total` untouched.

What this change does: renames the local accumulator `subtotal` → `before_tax` inside `order_total()` in `prices.py` (init, `+=`, and both reads in the tax expression). It is a pure local rename — same signature, same arithmetic, same return value.

## Findings index

| # | severity | file:line | what it is | effort |
|---|---|---|---|---|
| — | — | — | no findings | — |

## Coverage

**Hunts fired**
- S-0 map: `order_total` (prices.py:18) is the only entry; data in = iterable of `(unit_price, qty, tier)` 3-tuples, out = float total. No callers exist in-repo (grep over the whole tree — one file).
- B-1 blast-radius: in scope `prices.py:20–23`; excluded neighbor `line_total` (prices.py:10–15) verified unchanged — the diff's single hunk spans file lines 17–24 only.
- P-1 parity: every old behavior — init `0.0`, per-line `+= line_total(...)`, `x + x*TAX_RATE`, `return total` — is `same`; the name `subtotal` going away is `gone` but has no observer (traced: plain local, no closure/`globals()`/`exec` in module).
- P-2 fence pass: the 3 deleted lines are each replaced by the identical statement under the new name — no guard/check removed.
- A-1 adversarial: boundary `[]` → `0.0` identical; malformed `[(10.0, 2)]` → identical `ValueError: not enough values to unpack`; `None` → identical `TypeError`; plus 13 more cases — all SAME (executed).
- B-2 purpose check: the real effect (returned total) verified numerically on 10 value cases — every result byte-identical, including `632490.7872000001` on a 1000-line batch (executed).
- X python stack: no falsy-vs-None, mutable default, except-scope, or new float-money issue introduced by the hunk. (`DISCOUNT_TABLE.get(tier, 0.0)` fallback and float arithmetic pre-exist, outside the diff.)
- R-1 ripple sweep: full-repo symbol census (one file — all `subtotal` sites are inside `order_total`); patch applied in scratch copy and diff-confirmed; applied module `inspect`-checked: zero `subtotal`, 4 `before_tax` bindings — no NameError possible.

**Hunts disarmed:** P-3 (no new failure capability) · A-2 (pure logic, no ops surface) · S-1 (no catch/fallback/default touched) · S-2 (conditions list empty — `TAX_RATE`/`DISCOUNT_TABLE` are module constants read identically) · S-3, D-1–D-4, C-2 (no storage/state/writes/concurrency) · T-1 (repo has no tests — nothing pins the rename; the executed equivalence probe substitutes).

**Signals:** no tests/lint/build exist in the repo — disarmed by absence. Substituted: `patch --dry-run` + apply in `/tmp/blind-clean-rename/scratch/` + execution probe (old vs new, 16 cases — all identical, output seen).

**Not checked / assumed:**
- External importers of `prices.py` — none exist in-repo; the rename is invisible to callers unless one introspects `order_total` locals (`co_varnames`), which no plausible consumer does. Owner: author. Check: grep the consuming codebase for `order_total` imports if one exists outside this repo.
- Steady-state re-run: pure function, no state carried between calls — second invocation is trivially identical (traced, not separately probed).

**Claim ledger**

| claim | where | grade | check |
|---|---|---|---|
| old/new behavior identical | verdict | executed | probe, 16 cases |
| no in-repo callers or stale references | coverage | traced | grep whole repo |
| `line_total` and module constants unchanged | coverage | traced + executed | hunk bounds; applied file printed |

**Solid:** consistent rename — `before_tax` names the pre-tax accumulator more accurately than `subtotal` did, matching the docstring's "then apply the flat tax rate."
