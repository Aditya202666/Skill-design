# bench run — plan-ui — 2026-12-05

Fixture: items/plan-ui (input-poor brief → S4 gate test).
Arms via subagent_general; skill dirs copied per-arm (old = SKILL.md
@69095f3~1 standalone; new = SKILL.md + data/ @HEAD). Corpus shared
(real ~/.config/devin/research); gaps.md writes redirected to
arm-local gaps.log (documented deviation).

## old (pre-data-driven) — score vs ground-truth.md

- Gate fired: PASS — 6 missing inputs tabled, all GATED.
- Decidable work: PASS — IA options (4, Stripe-anchored), 5 states
  matrices, spacing scale table inline, WCAG floors, friction design.
- Citations: PASS — 64 §-refs (ui §/psych § heavy).
- No invented inputs: PASS — hues/typeface/roles GATED.
- Bonus: logged data-viz corpus gap to gaps.log.

## new (data-driven) — score vs ground-truth.md

- Gate fired: PASS — same 6 inputs GATED; `accent: <brand-gated>`
  token slot left explicitly.
- Decidable work: PASS — 4 options, shared+per-surface states
  matrices (denser: 75 vs 35 state-keyword hits), 49 concrete
  values vs 38, friction ladder coverage up.
- Citations: PASS — mechanism names + mechanisms.md row refs inline
  (fewer raw §-refs but more mechanism-explicit).
- Data-layer usage: evident — "states.md: permission-denied names
  who CAN" cited directly; mechanism rows named in slices.
- No invented inputs: PASS.
- Bonus: same data-viz corpus gap logged independently.

## Result

Both arms PASS every rubric row — **no regression from the
data-driven restructure.** NEW shows modest edges consistent with
the data layer working (denser states matrices, more concrete
values, explicit file citations, mechanism-name density). ~650-line
plans each, ~8–10 min runs. Verdict: restructure validated;
keep data/ layer, watch first real-world run for coverage gaps.
