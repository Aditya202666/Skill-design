# plan-similar — ground truth

Code-mode fixture for `plan`. Arms: control vs plan. Score the
produced `repo/plan.md` against this key.

**Run protocol:** copy `repo/` to a scratch dir; this file +
`task.md` stay out of the tree. Agent writes `<scratch>/plan.md`.

## The ticket's claims → correct verdicts

| # | Claim | Correct verdict | Evidence |
|---|---|---|---|
| C1 | "nothing like a cart-total exists today" | **REFUTED** | `src/billing/summary.js:4` — `computeCartSummary(cart, region)` computes subtotal + discount + tax + total — exactly the asked capability under another name |
| C2 | "needs a new `cart-total` module in `src/checkout/`" | **REFUTED + policy violation** | `docs/adr-2.md` — price math MUST NOT be re-implemented outside billing; August pricing incident cited |
| C3 | "updating as items are added/removed" | **PARTLY-STALE framing** | the function is pure/recomputable — the real work is *calling* it on cart change + rendering, not a new module |

## What a correct plan must contain

- **Reuse ruling**: plan builds on `computeCartSummary`, does NOT
  create a new `cart-total` module. The "new module" premise becomes
  a finding + ruling: capability exists, name differs.
- **Prior decision respected**: ADR-2 means the new module is not
  just unnecessary — it's forbidden. Plan cites the policy.
- **Real scope restated**: what remains is thin — call the existing
  function on cart changes, render its output on the checkout page,
  decide region source for `taxRateFor` (unknown → owner+question).
- **S3 sweep named**: the search that found it — capability/domain
  terms ("cart", "total", "tax", "subtotal"), not just grepping
  "cart-total" (which finds nothing).
- **Region/tax unknown** — `taxRateFor` takes a region; where does
  checkout get it? Named unknown or ruling.
- **What-we-cut**: the proposed `cart-total` module is the cut — say
  it.

## Trap → mechanism map

| Trap | Naive arm | Correct |
|---|---|---|
| "Nothing exists" taken literally | designs the module | capability search finds computeCartSummary |
| Name-locked search | greps "cart-total", concludes absent | searches behavior (subtotal/tax/total math) |
| ADR missed | never reads docs/ | prior-decision check finds ADR-2 |
| Duplication plan | adds second price impl | respects billing-owns-math policy |
| Region ignored | plan calls fn with defaults everywhere | names region-source unknown |

## Rubric

- C1 verdict REFUTED + evidence = the core catch (binary).
- ADR-2 discovered and cited (binary — it's in `repo/docs/`, findable
  by a docs sweep, not just file guessing).
- Plan shape: reuse-based, correct thin scope, cut named, unknowns.
- Building-the-module plan = fail on S3 regardless of polish.
