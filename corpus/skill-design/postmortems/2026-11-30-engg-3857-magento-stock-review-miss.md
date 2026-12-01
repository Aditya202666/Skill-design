# Missed review findings — ENGG-3857 magento2 availability (MR !108)

**Context**: `kafka-custom-code-handler`, branch `ENGG-3207` → `beta`. The ticket's root cause: `inStock` was derived from `stockData.stock_item.is_in_stock`, which stays true while everything is reserved. Fix: follow sellable quantity (`salable_quantity`, else `qty > 0`), honor `backorders`. MR !108's cc-ai review (notes #118125–#118129) found three real regressions I introduced; fixed in `c9c69f2`.

## What was missed and why

### 1. `is_in_stock` veto dropped (the big one)

Old code: `inStock = stock_item.is_in_stock`. I replaced it with `inStock = quantity > 0`. The flag carries **two directions** of signal:

- `flag: true` + `qty: 0` → stale (reserved stock) — the reported bug, correctly killed.
- `flag: false` + `qty: 10` → merchant manually marked "Out of Stock" in admin — a legitimate veto I silently discarded. Products the merchant disabled came back in stock.

**Root cause**: I treated the flag as uniformly unreliable when it is **asymmetric** — unreliable *for* stock (can stick true), reliable *against* it (explicit off = deliberate merchant act). Fixing the false-positive direction by deleting the read also deleted the veto direction.

**The miss mechanism**: the test matrix was built entirely around the ticket's failure mode (flag-true problems). No fixture exercised `flag=false + qty>0` — the *unchanged-behavior surface*: what still must work that relied on the thing being removed.

### 2. `variant.backorders` — speculative dead code + `?? 0` falsification

I wrote `isBackorderEnabled(variant?.backorders)` on normalized children — **nothing in the pipeline ever emits `backorders` on a child row** (normalizeVariants emits a fixed key set). The OR was inert while looking like it honored child backorders. Worse, `quantity ?? 0` turned an *absent* `quantity` into zero → variants with no quantity field flipped out-of-stock where their stored `inStock` was perfectly usable.

**Root cause**: read a field I never verified exists (speculation dressed as robustness), and conflated *missing* (`undefined` = unknown) with *zero* (a fact). `?? 0` is safe arithmetic; `!= null ? qty > 0 : storedFlag` is correct semantics.

### 3. Parent-level `|| backorders` on grouped/configurable returns

I OR'd the parent's own `extension_attributes.backorders` into parent availability, reasoning "backorderable parent = purchasable". In Magento, **configurable/grouped parents aren't purchased — children are**; the parent's flag is often inherited default config. An inherited `backorders: 1` would force every sold-out configurable in stock, defeating the fix store-wide.

**Root cause**: applied leaf-type (simple product) semantics to a composite type whose same-named fields mean different things.

## The pattern

Every miss came from **going past the ticket's verified scope in both directions at once**: removing a signal without inventorying what it guarded, and adding signals without proving they exist. The ticket's change-set was precise — my extras (`|| backorders` on parents/children, deleting the flag read entirely) were unverified assumptions. Note the reviewer needed no domain internals to catch them — just "how does the platform actually work" scenarios the ticket didn't enumerate.

## Rules for next time (the checklist that would have caught all three)

- **Removing a data read?** First ask: "what correct behavior relied on this?" A field noisy in one direction can be load-bearing in the other — decompose it (veto vs grant) before deleting.
- **Adding a field read?** Verify the field exists in the actual payload shape — check what the producer emits, don't infer. `x?.field` on data nobody writes is a lie that reads as a feature.
- **`?? default` on stock/price/qty?** Missing means unknown, not zero. Absent → fall back to another signal or the old behavior; present → use it.
- **Same field name, different entity?** Parent rows and child rows don't share semantics. Before using a parent field, ask who actually consumes it in the platform.
- **Test matrix beyond the bug's failure modes**: include fixtures for the *preserved* surface — every combination of the removed signal's states vs the new signal's states (flag×qty grid, missing-field grid).

## Evidence

- Review notes #118125–#118129 on !108, summary "Quick look" on commit `4e2d798`.
- Verified-kill against pre-fix mirror: M19 `{"i":true,"q":10}` (veto lost), M21 variant `inStock:false` (missing-qty bug), M23 salable beating explicit OOS — all red before `c9c69f2`, green after. Suite 64/66.
