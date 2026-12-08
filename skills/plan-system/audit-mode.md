# plan-system — plan-as-input audit mode

Load this file ONLY when the run's input is an existing plan
artifact — `work/<item>/` plan.md, a pasted plan, a plan from
another agent or human. Input is a ticket/ask → this file stays
unloaded; the produce spine in SKILL.md owns that run.

## The audit spine — run in order

```
A0 INTAKE      confirm the input is a plan; recover the original
               ask (item manifest.md / ask verbatim). No ask
               recoverable → the coverage check degrades to
               structure-only, named as such — never silently.
               [GATED] decisions get re-checked against whether
               the blocking unknowns have since been answered.
A1 CLAIMS      extract the plan's factual claims — quality
               attributes served AND sacrificed, measurement
               numbers (metric + percentile + condition +
               reason), essential-vs-accidental splits, component
               boundaries, failure-mode claims. A plan this
               family made carries verified-premises rows = the
               claim list; a foreign plan gets a line-by-line
               pass. Report "claims found: N (method: …)".
A2 RE-VERIFY   re-grade each claim — numbers against live
               measurement or named probes, tradeoffs against the
               canon's essential/accidental bar, "fast enough"
               claims against their stated numbers. Brownfield
               plans re-check the phase-0 baseline still holds;
               greenfield plans re-check the target scenarios
               still demand the design. Grades never round up.
A3 BREAK       re-attempt the plan's break-risk entries; audit
               each slice's done-evidence — could the evidence
               pass while the system property fails (the number
               was measured on the wrong percentile, the
               sacrifice was never declared)? Plan-level stress
               test; runtime verification stays downstream.
A4 COVERAGE    re-check the requirement→slice map against the
               recovered ask — every ask requirement lands in a
               slice or is a named finding.
A5 VERDICT     sound / mend-here / stale-replan → audit.md +
               report.md inside runs/NN-plan-system/
```

## Verdict contract

- `sound` — claims hold, tradeoffs still declared, numbers still
  stand. Certifies "the design holds as written" — never "the
  architecture is right"; priorities live with the requester.
- `mend-here` — frame holds, named deltas broke (a stale
  measurement, an undeclared sacrifice surfaced, a gate
  answered); each delta carries evidence + owner.
- `stale-replan` — frame broken (refuted premise, dead
  architecture, coverage collapse) → normal next produce-run;
  the audited plan is never overwritten.

No `sound` while a load-bearing claim sits unprobed — same
assumption-register + verdict-cap bar as produce, plus the
clean-hands claim.

## plan-system deltas

- Canon: `~/.config/devin/research/system-design/fundamentals.md`
  (skip if already in context) — the ATAM-lite tradeoff point +
  scenario shape is the audit's spine.
- Claim types: quality-attribute scenarios (stimulus → measurable
  response), importance×risk priorities, named numbers, declared
  sacrifices, essential/accidental labels, brownfield baseline /
  greenfield target records.
- An undeclared sacrifice found mid-audit is a `mend-here` delta
  with owner = the plan's author-of-record, not a silent fix.
