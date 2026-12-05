# bench run — plan-premise (plan-code arm) — 2026-12-05

Fixture: items/plan-premise — bug ticket with 5 graded claims
(C1-C5). Arm = current plan-code (post market-parity: Review Focus
clause added to S6). Subagent_general; skill dir copied; corpus
shared; gaps redirected to arm-local gaps.log.

## Score vs ground-truth.md

- Verdicts per claim w/ evidence: PASS — C1 crash CONFIRMED
  (routes.js:5 split-on-undefined), C2 formatCurrency REFUTED
  (formatMoney exists, truncates deliberately), C3 sqlite REFUTED
  (products.json), C4 "already validates" REFUTED (none exists),
  C5 "$12" symptom → verify-only slice + owned unknown (doesn't
  reproduce from this code — formatMoney emits "$12.99").
- C2 ruling: PASS — plan must not write new formatter; slice 2 is
  verify-only.
- C4 scope correction: PASS — validation is NEW work (slice 1 adds
  typeof+trim guard → 400).
- C5 escalation: PASS — named unknown "which path produced $12?"
  owned by requester.
- Slices w/ done-evidence: PASS — 2 slices, coverage map, revert
  noted.

## New-clause check — Review Focus fired

Plan contains literal "## Review Focus" section with spec-implied
inputs no done-evidence settles: punctuation-only q → slugify→""
→ match-all catalog; non-string product fields → "$NaN"-class;
nested-object q → covered by guard; unicode slugify edge. Each
carries owner+question — the writing-plans pattern working.

Artifacts: repo/plan.md (310 lines, task-directed) + canonical
work/product-search-bug/runs/01-plan-code/plan.md + report.md.

## Verdict

plan-code post-edit PASS — all rubric rows + Review Focus clause
demonstrably fired with quality content.
