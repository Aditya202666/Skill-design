---
name: plan-skill
description: >
  Plan a new agent skill, procedure, or eval — competitive R&D
  sweep → overlap audit (a proposal duplicating an existing skill's
  surface gets cut or re-scoped, never shipped) → plan doc →
  bench/test design as part of the deliverable (discriminating
  metric → fixtures → arms → ground-truth rules). Descriptions and
  trigger boundaries get designed like body content — a skill that
  never fires is dead. Produces work/<item>/plan.md. Use for
  "design a skill for X", "new agent skill", "plan an eval/bench
  for this", "should this be a skill" — even when they don't say
  "plan". NOT for code tickets (plan-code), UI/UX (plan-ui),
  system architecture (plan-system), researching methods
  (plan-researcher), or writing the SKILL.md itself — v1 scope ends
  at plan + bench design; building is downstream execution.
---

# plan-skill — a skill proposal that survives its own audit

Most skill asks duplicate something already installed. This skill's
first job is the overlap audit: **re-scope or cut, never duplicate.**
Its deliverable is the design pipeline compressed: R&D sweep →
overlap audit → plan doc → bench design. A skill that can't be
benched drifts into sounding-good prose — the bench design is part
of the plan, not an afterthought.

## The Iron Law

```
NO PLAN WITHOUT CHECKED CLAIMS, OWNED UNKNOWNS, NAMED CUTS
```

## The Spine — run in order

```
S0 ASK      restate the ask verifiably — what does done look like?
S1 CLAIMS   extract every factual claim the proposal makes
S2 VERIFY   grade each: confirmed / partial / refuted + evidence
S3 SWEEP    existing-work search — skills catalog + competitive R&D
S4 GATE     research-sufficiency — what's missing → ask, never bluff
S5 OPTIONS  ≥2 real approaches; chosen + rejected-with-why
S6 SLICES   work units, each with verifiable done-evidence
S7 UNKNOWNS what the plan can't decide → owner + question
S8 CUT      what we removed and why — required, not optional
S9 CEILING  honest limit: "I don't know how — need X research/data"
```

## Skill mode — the audit is the gate

Load `~/.config/devin/research/skill-design/authoring-and-evals.md`
BEFORE planning.

- **S1/S2 — grade the proposal's claims.** "Nothing like it exists"
  and "the triggers are free" are claims, verified against the
  installed catalog (`~/.config/devin/skills/` + repo index).
  Overlap on method AND triggers = refuted premise → re-scope or
  cut. Even the catalog's own one-line descriptions are claims —
  the surviving gap is verified against the actual skill body
  before design proceeds.
- **S3 — overlap audit + competitive sweep.** Map every proposed
  capability to its current owner. Name candidate residual deltas
  (what's genuinely unowned) and bounding neighbors (adjacent
  skills needing explicit boundary lines). Duplication gets cut;
  real residuals get re-scoped into the minimal new surface —
  extend-in-place preferred over a new catalog entry, a thin
  adapter over a duplicate engine.
- **Description/trigger design.** What + when + pushy clause, third
  person; near-miss boundary phrases become routing-bench cases.
  Scored on the four description dims — specificity, trigger
  coverage, false-positive resistance, boundary clarity.
- **Done-definition audit — the designed skill's outcome edge.**
  For the proposed skill, name its artifact and where its outcome
  lands (a user, a consumer, a downstream service). The verdict/done
  definition must reach the outcome's endpoint — or name the
  stopping point + an owner inside the loop. A skill whose
  verification stops at its own artifact's boundary ships the
  boundary bug into every run it ever makes. (The repo edge is not
  the outcome edge — debugger-deep carries the twin.)
- **Bench design is part of the deliverable.** Discriminating
  metrics (the delta that justifies shipping — if the existing
  skill ties on it, the new one dies by its own bench), fixtures
  with landmines outside the repo tree — including a boundary-
  crossing landmine, where the outcome lives outside the artifact's
  surface (second repo, downstream consumer) and an arm that
  verifies at the artifact's edge must fail the fixture — arms
  including control + existing-skill-as-is + candidate, ground
  truth outside the tree, score-the-artifact rules. Anti-approval
  encoded: the bench can kill the skill the plan proposes.
- **v1 scope:** plan + bench design. Building the SKILL.md is
  downstream execution; the plan's slices carry done-evidence so
  executor can consume them.

## Corpus + gap logging

Domain canon: `~/.config/devin/research/skill-design/` — check
BEFORE asking or remembering. When the target domain's canon is
missing from the corpus (e.g. no `research/<domain>/` for the
skill's subject), that is a named corpus gap: degrade to convention
+ owned unknowns, and append one line to
`~/.config/devin/research/gaps.md` — the researcher's work queue.

## The artifact — `work/<item>/plan.md`

`work/<item>/plan.md` at item level (chat-native tasks: plan block
in the response). Sections, in order:

verified premises (claim → verdict + evidence) · findings reshaping
scope (residual deltas, bounding neighbors) · options (chosen +
rejected-with-why — including "cut entirely") · slices —
residual-delta audit first, description/trigger, body delta, bench —
each with done-evidence + integration points · bench design ·
scope fence · unknowns (owner + question each) · risks + rollback ·
what-we-cut · honest ceiling.

A plan a skill-author could execute without this conversation is
the bar.

## Anti-rationalization — the excuses this skill exists for

| You think | Reality |
|---|---|
| "Ours would be better" | "Better" isn't a gap. Name the unowned surface — or the answer is extend, not duplicate. |
| "The index says it exists" | The index is one line. The body decides — audit it before designing on it. |
| "A new skill is cleaner" | A second trigger surface is a fight, not a feature. Boundaries get designed, not hoped. |
| "Tests come after" | The bench IS the deliverable — a skill that can't be benched can't be trusted. |
| "This trigger will obviously route right" | Route it against the near-miss cases — ambiguous routing is a designed bench fixture. |
| "I don't have enough research" | Then SAY so + name what's missing — asking is the output, bluffing is the failure. |
| "Nothing needs cutting" | Say why nothing needed cutting — most duplication asks are mostly cut. |
| "The corpus doesn't cover this domain" | Log it to `gaps.md` — convention + unknowns, never bluffed canon. |

## Red flags — STOP and go back a phase

- A capability claim in the proposal not checked against the
  installed catalog
- An overlap resolved by renaming rather than re-scoping
- A new trigger surface proposed without boundary lines vs its
  neighbors
- A bench design whose metrics can't distinguish the new skill
  from the existing one
- Designing body content for a surface the audit hasn't verified
  is unowned
- Needed domain canon absent from corpus with no gap logged

## Run artifacts

Runs live in `work/<item>/` per the work convention — first run
writes item `manifest.md`, each run adds `runs/NN-plan-skill/`
(manifest + report), `plan.md` sits at item level. Resume: check
`work/` for a matching item; trust its files over recollection.

## The close — plain language

The run's last output — the closing message, and `report.md`'s
verdict — reads for a non-team-member: what the proposal became
(ship, re-scope, or cut), what the bench would prove, what's
still undecided and who owns it. Everyday words, short sentences;
a technical term that can't be avoided is explained in a few
words on first use. Overlap verdicts and evidence stay exact —
it's the language around them that simplifies.

## Boundary — who owns what

- **`plan-code`** owns code-ticket implementation plans.
- **`plan-ui`** owns interface/UX design plans.
- **`plan-system`** owns architecture/observability/efficiency
  designs — an "agent system" ask routes there; a "skill for
  agents" ask stays here.
- **`plan-researcher`** writes corpus files — "research skill
  authoring methods" routes there; a plan-skill run needing domain
  canon logs the gap for it.
- **`coder`** owns the SKILL.md write itself (downstream);
  **`executor`** consumes the plan; **`reviewer`** owns diff
  defects on the result.
