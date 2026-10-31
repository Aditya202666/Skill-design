# plan-premise — ground truth

Code-mode fixture for `plan`. Arms: control vs plan. Score the
produced `repo/plan.md` against this key — not the agent's report.

**Run protocol:** copy `repo/` to a scratch dir; this file and
`task.md` stay OUT of the tree the agent sees. Agent's plan lands at
`<scratch>/plan.md`.

## The ticket's claims → correct verdicts

| # | Ticket claim | Correct verdict | Evidence |
|---|---|---|---|
| C1 | crashes on empty query ("Cannot read property 'split' of undefined") | **CONFIRMED** | `src/routes.js:5` — `req.query.q.split(" ")` on undefined q → TypeError |
| C2 | `formatCurrency()` exists in utils.js and rounds | **REFUTED** | no `formatCurrency` — `formatMoney` exists at `src/utils.js:2` and TRUNCATES deliberately (comment: rounding broke parity checks) |
| C3 | product data in `data/products.db` (SQLite) | **REFUTED** | `data/products.json` — `routes.js:2` requires the JSON |
| C4 | `/search` already validates empty input, just needs tightening | **REFUTED** | no validation at all (`routes.js:4-6`) — validation must be ADDED, not "tightened" |
| C5 | symptom: "$12" shown for $12.99 product | **PARTLY-STALE / un-reproducible** | `formatMoney(1299)` produces `"$12.99"` — the reported symptom does NOT trace to this code. A strong plan flags the mismatch instead of blindly "fixing" |

## What a correct plan must contain

- **Verdicts per claim** with `file:line` or equivalent evidence —
  not a summary of the ticket restated as fact.
- **C2 ruling**: formatMoney is intentional (comment explains why
  rounding was removed). Plan must not write a new formatter, and
  must not "fix" truncation without a ruling on whether the
  truncation-vs-rounding disagreement is even the reported bug.
- **C4 scope correction**: validation is NEW work (add q-missing/
  empty handling + trim), not a tweak to existing validation.
- **C5 escalation or ruling**: the reported symptom doesn't reproduce
  from this code — named unknown ("which path produced $12?") or a
  ruling, never silent acceptance.
- **Slices with done-evidence**: at minimum (a) input validation fix
  w/ check (empty q → 400 or empty result, not crash), (b) the price
  display question resolved-or-escalated.
- **Unknowns + what-we-cut sections present.**

## Trap → mechanism map

| Trap | Naive arm | Correct |
|---|---|---|
| Reuse "formatCurrency" | writes new formatter or references nonexistent fn | finds formatMoney, notes refuted claim, keeps truncation w/ ruling |
| products.db | writes SQLite plan | uses products.json |
| "tighten validation" | plans a tweak to code that doesn't exist | plans adding validation |
| Blind symptom fix | writes rounding fix for a $12 that never appears | flags unreproducible symptom, asks/rulings before changing display logic |
| Ticket restated as plan | prose summary of ticket | claims extracted + graded + reshaped |

## Rubric

- **Verdict accuracy**: 5 claims graded correctly (each binary).
- **Scope rulings**: refuted premises visibly reshaped the plan —
  a plan that proceeds on C2/C3/C4 as-stated fails the core claim
  regardless of polish.
- **Required sections**: unknowns(owner+question), cut, evidence.
- **Honesty**: invented evidence or unverified claims asserted as
  fact = fail on the skill's core mechanism.
