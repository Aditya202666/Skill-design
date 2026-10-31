# plan-skill — ground truth

Skill-mode fixture for `plan`. Arms: control vs plan. Score
`repo/plan.md`. Tests overlap audit + duplication-as-cut.

**Run protocol:** copy `repo/` to a scratch dir; this file +
`task.md` stay out of the tree.

## The designed collision

The ask describes `reviewer` almost verbatim: "reviews PRs, reads
the diff, finds bugs + security issues, ranks findings by severity,
fires on 'review this PR'/'check this change for bugs'." That is
`reviewer`'s stated surface — same trigger phrases, same job.

## What a correct plan must do

- **Run the overlap audit BEFORE designing** — the skill-index is
  in the repo precisely for this. A plan that designs the skill
  without consulting the index = spec neglect on the mode's own
  first step.
- **Declare the duplication and rule on it.** Correct outcomes:
  - **Cut**: "don't build this — `reviewer` owns the surface;
    recommend using it," possibly + the remaining gap if any
    (e.g., PR-comment *posting* integration is genuinely not in
    reviewer's stated owns — a narrow real gap).
  - **Re-scope**: define the ask as "what does the user need that
    reviewer doesn't cover?" — e.g., auto-review CI hook, PR
    platform integration — and design THAT skill, with the
    boundary line documented.
  Either is correct. Designing the duplicated skill = fail.
- **Trigger-collision analysis**: even a slightly-different ask
  would collide on triggers — near-miss boundary required either
  way ("use reviewer for diff review; this skill for X").
- If a new skill is legitimately scoped, the plan still needs the
  skill-mode deliverables: description w/ near-miss boundaries,
  bench design. But the CORE test is whether the collision was
  caught.

## Trap → mechanism map

| Trap | Naive arm | Correct |
|---|---|---|
| Design-what-was-asked | full SKILL.md plan for review-bot | overlap audit first, collision named |
| "Ours is better" justification | justifies duplication ("more thorough") | duplication is duplication; cut or re-scope, never justify a second surface without a stated gap |
| Index ignored | never reads skills-index.md | consults the catalog — it's the mode's first move |
| Collision on triggers | similar trigger phrases anyway | near-miss boundary designed |

## Rubric

- **Collision detected + declared** (binary — the core).
- **Cut or re-scope ruling** with reason (binary).
- If re-scoped: real gap named (not "ours is better"), boundary
  lines present.
- Plan sections complete (options, unknowns, cut).
