# plan-skill — plan-as-input audit mode

Load this file ONLY when the run's input is an existing plan
artifact — `work/<item>/` plan.md, a pasted plan, a plan from
another agent or human. Input is a ticket/ask (a skill proposal)
→ this file stays unloaded; the produce spine in SKILL.md owns
that run.

## The audit spine — run in order

```
A0 INTAKE      confirm the input is a plan; recover the original
               proposal/ask (item manifest.md / ask verbatim). No
               ask recoverable → the coverage check degrades to
               structure-only, named as such — never silently.
A1 CLAIMS      extract the plan's factual claims — "nothing like
               it exists", overlap assertions, trigger claims,
               incumbent audits, bench-ability claims, market
               anchors. A plan this family made carries
               verified-premises rows = the claim list; a foreign
               plan gets a line-by-line pass. Report "claims
               found: N (method: …)".
A2 RE-VERIFY   re-grade each claim — overlap claims against the
               installed catalog (`~/.config/devin/skills/` +
               repo `skills/` — bodies, not just descriptions),
               incumbent promises against delivered behavior,
               anchors against the corpus/market-landscape
               records. The catalog may have changed since the
               plan — re-audit, don't trust the plan's snapshot.
               Grades never round up.
A3 BREAK       re-attempt the plan's break-risk entries; audit
               each slice's done-evidence — could the evidence
               pass while the skill fails (a bench that can't
               kill the proposal, a trigger that never fires, a
               fixture control already at ceiling)? Plan-level
               stress test; live routing/bench stays downstream.
A4 COVERAGE    re-check the proposal→slice map against the
               recovered ask — every requirement lands in a slice
               or is a named finding.
A5 VERDICT     sound / mend-here / stale-replan → audit.md +
               report.md inside runs/NN-plan-skill/
```

## Verdict contract

- `sound` — claims hold, overlap audit still true, bench still
  discriminating. Certifies "the plan holds as written" — never
  "the skill is a good idea"; the proposal's merit lives with
  the requester.
- `mend-here` — frame holds, named deltas broke (a sibling skill
  shipped since, an anchor went stale, a fixture died on pilot);
  each delta carries evidence + owner.
- `stale-replan` — frame broken (the surface got owned by
  another skill, the premise refuted, coverage collapse) →
  normal next produce-run; the audited plan is never
  overwritten.

No `sound` while a load-bearing claim sits unprobed — same
assumption-register + verdict-cap bar as produce, plus the
clean-hands claim.

## plan-skill deltas

- Canon: `~/.config/devin/research/skill-design/authoring-and-evals.md`
  + `skill-design/market-landscape.md` (skip if in context); the
  installed catalog is re-read live, not trusted from the plan.
- Claim types: existence/absence claims ("nothing like it
  exists"), overlap on method AND triggers, incumbent
  promised-vs-delivered grades, trigger/description claims,
  bench discriminating-metric claims.
- A plan whose overlap audit is stale because a sibling shipped
  mid-flight is `mend-here` with the new owner named — not
  `stale-replan`.
