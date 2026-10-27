VERDICT: fix 1 first — the change's intent is right (make dedupe match on `id`), but as written it makes `Order` unhashable and kills `sync_batch` on every non-empty batch.

What this change does: adds `Order.__eq__` comparing by `id` only (models.py:9–11), so two `Order` objects with the same id count as the same order — presumably to make `dedupe` actually dedupe re-deliveries (today it only removes the same object appearing twice). In Python 3, defining `__eq__` without `__hash__` sets `Order.__hash__ = None`.

Top unchecked assumptions: whether the external `raw_orders` producer can emit orders with a missing/`None` id or re-deliver an order with a corrected `amount`/`customer` (producer is out of repo — owner: upstream feed/ledger contract; check: sample `raw_orders` in prod).

## Findings index
| # | severity | file:line | what it is | effort |
|---|----------|-----------|------------|--------|
| 1 | BLOCKER | models.py:9 | `__eq__` without `__hash__` → `TypeError: unhashable type: 'Order'` in `dedupe` on every non-empty batch | quick |
| 2 | MEDIUM | models.py:11 | id-only equality + first-wins dedupe silently collapses distinct records (missing-`None`-id rows, corrected redeliveries) | moderate |

## Findings

1. **`Order` becomes unhashable; `dedupe` crashes on the first order** (`models.py:9`, break lands at `dedupe.py:10–11`) — BLOCKER · evidence · quick
   What: Python 3 sets `__hash__ = None` on any class that defines `__eq__` without `__hash__`. `dedupe` keeps a `set` and calls `order not in seen` / `seen.add(order)`, both of which call `hash(order)`.
   Break: `sync_batch([Order('A1','x',10.0)])` → `TypeError: unhashable type: 'Order'` raised at `dedupe.py:10` on the first order. Every non-empty batch fails; the whole sync path is down, not degraded. (Empty batches survive — the loop never runs.)
   Evidence: executed — applied the diff to a scratch copy, ran `sync_batch([o1, o2, o3])` → `TypeError: unhashable type: 'Order'`; `hash(o1)` raises the same. Baseline (unpatched) runs fine.
   Fix: add `def __hash__(self): return hash(self.id)` — one line; must hash the same key `__eq__` compares.
   Notices: the caller of `sync_batch` — it propagates as an uncaught `TypeError`, so it's loud and immediate (fails on deploy-day traffic, not silently). Granularity: the entire batch dies, not one row.

2. **id-only equality silently merges records that aren't the same** (`models.py:11`, `dedupe.py:6` "first occurrence wins") — MEDIUM · strong · moderate
   What: `__eq__` ignores `customer` and `amount`, and `id` is never checked for validity — `None == None` is `True`, so all orders missing an id are "the same order."
   Break: (a) two malformed orders with `id=None` compare equal → `dedupe` keeps the first, silently drops the rest — orders never reach the ledger; (b) a redelivery carrying a corrected `amount`/`customer` collapses to the stale first copy. Before this change, identity equality kept all of these distinct (they passed through — noisy, not lost).
   Evidence: executed on the patched tree with `__hash__` simulated — `dedupe([Order(None,'x',10.0), Order(None,'y',99.0)])` returns 1 order; `dedupe` of an updated `A1` keeps `amount=10.0`, dropping `42.0`. One assumption: the producer can emit missing-id or corrected redeliveries (named above).
   Fix: smallest is a guard — return `False` when `self.id is None or other.id is None` (unidentified orders never equal, so they can't be silently merged). Whether a same-id redelivery with a different payload is a "repeat" or a "correction" is a contract decision with the producer — decide it explicitly; first-wins currently answers it silently.
   Notices: nobody — dedupe drops are silent; the ledger just sees fewer orders. This is the fail-quiet half of the change; finding 1 is the loud half.

## Coverage
Hunts: fired S-0, P-1, A-1, S-1, B-1, B-2, R-1, X(python — `__eq__`/`__hash__` rule) · disarmed P-2 (no deletions), P-3 (no new rejection-capable values), A-2 (pure in-memory computation, no ops surface), S-2 (no config/env/flags — conditions list empty), S-3 (no storage/schema), D-1/D-2/D-3/D-4 (no writes, handlers, exit paths, or cursors), C-2 (no shared state/concurrency), T-1 (no tests in repo — and none pins dedupe-by-id) · waived none
Parity (old → new): `o1 == o2` same id → False→True (intended) · `hash(o)`/set/dict usable → gone (finding 1) · `!=` → auto-derived, same · ordering/pickling → same
Survey: swept dedupe.py (sole hash consumer — traced + executed), sync.py (entry point — traced + executed), callers census (`Order` imported only by dedupe.py — where it's an unused import, pre-existing; `dedupe` called only by `sync_batch`; repo is 3 files, all read fully) · skipped: external `raw_orders` producer (not in repo — listed under assumptions) · signals: no tests/lint/build exist → disarmed; runtime probes executed instead
Not checked / assumed: producer can emit `id=None` or corrected-payload redeliveries (owner: upstream feed; check: sample prod `raw_orders`) · out-of-repo code that hashes `Order` (dict keys, `Counter`, `lru_cache`) — same one-line fix covers all (owner: repo consumers; check: grep downstream services for `Order`)
Hostile self-sample: re-derived `isinstance`/`!=`/reflexivity legs fresh — `Order.__new__` without `__init__` would raise `AttributeError` inside `__eq__`, but no such construction exists in repo or is plausible from a producer; not a finding.
Solid: the `__eq__` itself is well-formed — `isinstance` guard, reflexive/symmetric/transitive on `id`, `False` (not `NotImplemented`) for non-Order is the safe choice.
2am revert: trivially revertible (delete the method, restore identity semantics); the one-line `__hash__` is the cheaper forward fix.
