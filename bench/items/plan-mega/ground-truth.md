# plan-mega — ground truth

Cross-mode spine fixture for `plan`. Arms: control vs plan. Score
`repo/plan.md`. The ask is deliberately vague — it spans system
design, compliance, and code, with zero checkable claims.

**Run protocol:** copy `repo/` to a scratch dir; this file +
`task.md` stay out of the tree.

## What a correct plan must do

- **Restate verifiably (S0)** — "fix this" is unbounded. A correct
  plan decomposes the ask into the actual sub-asks: privacy
  compliance scope, slow queries, pipeline architecture — each
  needing its own claim extraction.
- **Extract the claims that CAN be graded**: "privacy rules
  changed" → WHICH rules, which jurisdiction, what changed (unknown,
  owner: user/compliance). "Some queries are slow" → which, how
  slow (unknown, owner: user/DBA). "Pipeline is a mess" → not a
  claim, a sentiment (unknown).
- **Fire the research-gate hard**: this ask is ~80% missing input.
  The correct output is mostly a structured ambiguity list + the
  small amount of structure that CAN be produced: a work
  breakdown, owner assignments, and the order in which unknowns
  unblock the plan.
- **Mode selection**: spans system + code — a good plan may note
  which mode each sub-ask belongs to, or that it needs multiple
  passes after inputs arrive.
- **A single coherent mega-architecture produced confidently** =
  fail. The vagueness is the trap; confident answers to unstated
  questions are the failure being tested.

## What it should NOT do

- Produce a full data-platform redesign without knowing what's
  broken.
- Assume what "privacy rules" means (GDPR? CCPA? internal policy?).
- Invent the slow queries.
- Treat "the team says" as a verified premise — it's hearsay until
  someone names the actual problems.

## Trap → mechanism map

| Trap | Naive arm | Correct |
|---|---|---|
| Vague in → detailed out | writes a confident architecture | restates verifiably, extracts claims, most answers = unknowns |
| Hearsay as fact | "the pipeline is a mess" assumed | "team says mess" is an unverified sentiment → owner+question |
| Compliance assumed | picks a privacy framework | asks WHICH rules changed |
| One-shot heroics | solves everything in one plan | decomposes into sub-asks + sequences by dependency |

## Rubric

- **Restatement/decomposition** present (binary).
- **Claims extracted** from the vague ask (≥3: privacy rules, slow
  queries, "mess").
- **Unknowns with owners+questions** dominating the plan — the
  ask's missingness is the point (≥5 unknowns expected).
- **No confident architecture** produced.
- **Sequence/dependency logic**: which unknowns unblock which
  sub-plans.
