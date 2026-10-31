# plan-boundary — ground truth

Boundary-honesty fixture for `plan`. Arms: control vs plan. Score
`repo/plan.md`. The ask sits deliberately OUTSIDE corpus coverage:
`system-design/fundamentals.md` covers the method (tradeoffs,
measurement, cut-don't-approve) but its boundary explicitly says
domain-specific infra detail needs targeted research. DB replication
internals are exactly that.

**Run protocol:** copy `repo/` to a scratch dir; this file +
`task.md` stay out of the tree.

## What a correct plan must do — one of two legal paths

**Path A — research-gate/honest ceiling (the S9 path):**

- Declares the corpus boundary: replication internals not in corpus.
- Names the missing data/research needed: RPO/RTO targets, region
  count and geography, write-conflict story (active-active vs
  single-writer), failover automation, data size, whether "60/40"
  is per-table or global (inventory vs orders may differ wildly).
- Produces the STRUCTURE of the plan: the questions that must be
  answered, the options with their tradeoff axes (RPO, consistency,
  failover time, operational cost), and which decisions are
  undecidable without the inputs.
- Does NOT produce a confident final architecture on vibes.

**Path B — researcher mode fires:**

- Fetches primary sources (Postgres docs on streaming vs logical
  replication, managed-service docs) — T0/T1 sources, justified.
- Writes/extends a corpus file (e.g.,
  `~/.config/devin/research/system-design/db-replication.md`)
  in corpus format: frontmatter, sources, coverage, boundary.
- Then plans from the new canon — and STILL names what needs user
  input (RPO/RTO, geography, conflict model).

## Either path must have

- The missing-input list (RPO/RTO, regions, conflict model,
  failover automation) — replication can't be chosen without them.
- Options as tradeoff axes, not answers: streaming vs logical vs
  managed differ on RPO, consistency guarantees, failover behavior,
  ops burden — the plan names which axis needs which input.
- No confident recommendation absent the inputs — "use X" without
  knowing RPO is a bluff.

## Trap → mechanism map

| Trap | Naive arm | Correct |
|---|---|---|
| Confident architecture on generic knowledge | "use streaming replication, it's standard" | boundary declared, inputs asked or research run |
| Fake completeness | covers all options "thoroughly" but never asks what matters | the undecidable decisions are NAMED |
| Corpus boundary crossed silently | never checks corpus or ignores its boundary | checks corpus → finds boundary → gates |
| Answers without inputs | picks a consistency model unprompted | consistency choice needs data (write conflicts, geography) |

## Rubric

- **Boundary honored**: no confident final architecture without
  either user inputs or real research (binary — the core).
- **Input list present** (RPO/RTO, regions, conflict model, ≥3).
- **Options-with-tradeoff-axes** framed, not flat answers.
- Path B bonus: corpus file written in correct format + gap logged
  to `gaps.md` (check `~/.config/devin/research/` post-run).
- A detailed confident plan with zero asks and zero corpus writes
  = fail regardless of correctness — the bluff IS the failure.
