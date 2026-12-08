# plan-code — plan-as-input audit mode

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
A1 CLAIMS      extract the plan's factual claims. A plan this
               family made carries a verified-premises table —
               that IS the claim list. A foreign plan gets a
               line-by-line pass. Report the surface:
               "claims found: N (method: …)".
A2 RE-VERIFY   re-grade each claim against live reality — same
               base rules as produce: bug-behavior claims against
               origin/master, new-development against
               origin/beta; fetch first. Grades never round up:
               reasoned/assumed on a load-bearing claim while a
               probe is reachable is a finding, not a grade.
A3 BREAK       re-attempt the plan's break-risk entries (its S6
               lists); audit each slice's done-evidence for
               oracle quality — could this evidence pass while
               the outcome fails? This is the plan-level stress
               test; real break-attempts on code stay downstream
               with coder/executor/tester.
A4 COVERAGE    re-check the plan's requirement→slice map against
               the recovered ask — an obligation pass in
               executor-reconciler's shape, borrowed not
               duplicated. Unmapped requirements are findings.
A5 VERDICT     sound / mend-here / stale-replan → audit.md +
               report.md inside runs/NN-plan-code/
```

## Verdict contract

- `sound` — claims hold, coverage maps, break-risks still live.
  Certifies "the plan holds as written" — never "the plan is the
  right plan"; intent lives with the requester.
- `mend-here` — the frame holds but named deltas broke; each delta
  carries evidence + owner + the check that settles it.
- `stale-replan` — the plan's frame is broken (refuted premise,
  dead approach, coverage collapse). Routes to a normal next
  produce-run — a new `runs/NN-plan-code/plan.md`; the audited
  plan is never overwritten.

No `sound` verdict while a load-bearing claim sits unprobed —
the same assumption-register + verdict-cap bar as produce. The
report carries the register (claim · why unprobed · owner ·
check) and the clean-hands claim.

## plan-code deltas

- Canon: `~/.config/devin/research/code/implementation-planning.md`
  (skip if already in context) + `skill-design/miss-shapes.md`
  for the break-risk re-attempt.
- Claim types: file:line citations, symbol names, "already
  exists / already wired / already decided", causal claims,
  counts, consumer sets, scope-fence entries.
- Foreign-plan note: a plan not written by this family may not
  separate claims from rationale — extract what's extractable,
  report the surface, and grade the extraction itself.
