# plan-ui — plan-as-input audit mode

Load this file ONLY when the run's input is an existing plan
artifact — `work/<item>/` plan.md, a pasted plan, a plan from
another agent or human. Input is a ticket/ask → this file stays
unloaded; the produce spine in SKILL.md owns that run.

## The audit spine — run in order

```
A0 INTAKE      confirm the input is a plan; recover the original
               brief/ask (item manifest.md / ask verbatim). No
               ask recoverable → the coverage check degrades to
               structure-only, named as such — never silently.
               GATED decisions in the plan get re-checked against
               whether the gating inputs have since arrived.
A1 CLAIMS      extract the plan's factual claims — mechanism
               citations (psych §/ui §), token/px/rem values,
               states-matrix coverage, WCAG/USWDS ratios, pattern
               inventories, gated-decision marks. A plan this
               family made carries verified-premises rows = the
               claim list; a foreign plan gets a line-by-line
               pass. Report "claims found: N (method: …)".
A2 RE-VERIFY   re-grade each claim — mechanism citations against
               the corpus sections, measured values against the
               data/ tables and live sources, states coverage
               against the component list. Grades never round up.
A3 BREAK       re-attempt the plan's break-risk entries; audit
               each slice's done-evidence — could a spec pass its
               own check while the UX outcome fails (missing
               state, ungated skin, token divergence)? Plan-level
               stress test; rendered verification stays
               downstream with coder.
A4 COVERAGE    re-check the requirement→slice map against the
               recovered brief — every brief requirement lands in
               a slice or is a named finding.
A5 VERDICT     sound / mend-here / stale-replan → audit.md +
               report.md inside runs/NN-plan-ui/
```

## Verdict contract

- `sound` — claims hold, coverage maps, break-risks live. Certifies
  "the spec holds as written" — never "the design is right";
  taste and intent live with the requester.
- `mend-here` — frame holds, named deltas broke (a stale token
  value, a dropped state, an answered gate); each delta carries
  evidence + owner.
- `stale-replan` — frame broken (refuted mechanism citation,
  dead direction, coverage collapse) → normal next produce-run;
  the audited plan is never overwritten.

No `sound` while a load-bearing claim sits unprobed — same
assumption-register + verdict-cap bar as produce, plus the
clean-hands claim.

## plan-ui deltas

- Canon: `psychology/perception-cognition-emotion.md` +
  `ui/visual-principles.md` (skip if in context) + the `data/`
  tables the plan's decisions demand (mechanisms.md always;
  states/color/scales/critique/friction per decision).
- Claim types: `psych §N`/`ui §N` citations, concrete values
  (px/rem/token — "adjectives don't ship" applies to audits too),
  states-matrix rows, measured color ratios, GATED marks.
- A delta verdict names the spec section that must change —
  "mend" means a spec edit, not a re-design.
