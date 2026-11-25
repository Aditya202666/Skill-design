# Audit — plan-skill & plan-system

Date: 2026-11-26. Audited against the bench record, git history,
corpus, live runs, and a targeted research sweep. Read-only audit;
the fixes section at the bottom records what was changed after.

## 1. How they were evaluated

- **Fixtures:** one each — `bench/items/plan-skill/` (the ask
  describes `reviewer` verbatim; pass = collision caught → cut or
  re-scope) and `bench/items/plan-system/` ("works but slow, no
  numbers"; pass = metric target + measurement-first + essential/
  accidental + named sacrifices + cuts + honest ceiling).
  plan-system also covered `plan-corpus`, `plan-boundary`,
  `plan-mega`.
- **Design:** arms = control vs skill, **one run per cell**,
  2026-11-17, results in `bench/runs/plan-wave{1..4}.md`.
- **Scoring:** presence rubrics ("metric target present",
  "what-we-cut present", "≥3 candidates named").
- **Results:** plan-system 6/6 vs control 3/6; plan-skill both arms
  pass core — plan arm wins on verified-then-designed. Wave-4's own
  summary: "did not add capability… removed variance and added
  structure."

## 2. Eval-procedure problems

1. **Stale bench.** The waves measured the ~227-line umbrella
   `plan`. Since then ≥6 commits landed, several tagged
   "unbenched — behavior contract" (family split, outcome-edge,
   run-artifacts, close clauses, obligation audit, best-known
   anchor, safety/irreversibility). Skills are now ~299 lines /
   ~2,540 words. Most of today's text has no number behind it.
2. **Circular rubric.** The rubric scores sections the skill itself
   requires (cuts, ceiling, unknowns) — a control loses on format
   by construction. No "control + same checklist inline" arm to
   isolate procedure value from template value.
3. **One trap direction.** plan-skill only rewards cutting; no
   legit-new-skill fixture exists to catch over-cutting.
   plan-system has no fixture where enough info exists and the
   right answer is "commit" — over-gating untested.
4. **Repo-internal traps.** Every `plan-system` trap is readable in
   `system.md` — violates the house rule that landmines outside the
   repo discriminate. No hidden-outcome check (a real profile) to
   test whether the ranked bottleneck is *right*, not just
   disciplined.
5. **Statistics.** 1 run/cell, no variance, no held-out wave run
   (wave-4 tuning notes recorded but never re-executed). Scored by
   the same agent family as the arms; whether the blind A/B swap
   was applied is unverified.
6. **No cost metric.** Corpus §4 requires tokens+duration per run;
   waves 1–4 record none. The skill costs ~2.5k words + 2 corpus
   loads per activation — lift should be weighed against that.
7. **Routing unbenched** (admitted in split addendum). Real
   collisions: plan-system "make this faster" vs debugger-deep
   "why is this slow/expensive"; plan-skill "should this be a
   skill" vs council; agent-system vs skill-for-agents edge.
8. **Unused outcome data.** `work/` holds ≥12 plan-skill runs
   (council ×3, scout ×2, explain, novel-*). The downstream metric
   — *do skills built from its plans beat as-is?* — exists but was
   never mined. Data point already visible: log-explain tied at
   ceiling (reporter 6/6 vs asis 6/6) — a plan-designed bench that
   can't discriminate, exactly the failure the skill claims to
   prevent. No clause required piloting the control arm.

## 3. Prompt problems found

- **Rubric mismatch (plan-skill).** SKILL.md:114 names description
  dims "specificity, trigger coverage, false-positive resistance,
  boundary clarity"; corpus carries Tessl's "specificity,
  trigger-term quality, completeness, distinctiveness". Different
  rubric than the canon it loads.
- **No trigger-eval method (plan-skill).** The agentskills.io
  optimizing-descriptions guide (Mar 2026) — should/shouldn't-
  trigger queries, repeated runs, train/validation split — is
  absent from corpus coverage and from the skill. Bench-design
  clause only demanded "a discriminating metric", not the routing
  eval the skill itself insists matters ("a skill that never fires
  is dead").
- **Brownfield-only stance (plan-system).** "Measurement precedes
  remediation" + S4-mandatory + the red flag on structure-before-
  measurement have no answer for greenfield asks — nothing exists
  to measure. Needs the fork: brownfield → baseline first;
  greenfield → target scenarios first, measurement as post-build
  slices.
- **ATAM-lite = only the tradeoff step (plan-system).** Real ATAM
  starts from a utility tree + quality-attribute scenarios
  (stimulus → measurable response, prioritized importance × risk).
  The skill had no scenario shape beyond "fast enough is a number".
  AgentArcEval (arXiv 2510.21031) extends ATAM with agent-specific
  scenarios — outside corpus (gap logged).
- **Unanswerable-unknown gap (plan-system).** S4 says ask-never-
  bluff; nowhere says what happens when nobody can answer.
  plan-ui's `[GATED]` mechanic was missing — the bench invented it
  for plan-ui and nobody ported it.
- **Iron Law carries no mode guarantee.** Identical across plan-*;
  for plan-system the load-bearing promise (declared tradeoffs) is
  absent. plan-skill's equivalent is the killable bench.
- **~35% boilerplate.** Non-blank lines shared verbatim with
  plan-system ≈35% (Iron Law block, run-artifacts, close, anti-rat
  rows). Token cost every activation + 4× drift surface across
  plan-*. NOT fixed — dedup contradicts the deliberate self-
  contained-siblings decision; revisited below.
- **Under-evidenced close.** queue-send bench: the close clause
  LOST (control 4/6, asis 5/6, x 4/6), was amended, propagated
  family-wide, still unbenched. "flow, not file list" + "format as
  bullet points" coexist untested.

## 4. Proposed metric set (fixes applied where cheap)

| Axis | Metric | Method |
|---|---|---|
| Both | plan correctness not section presence | template-only arm; hidden-outcome checks |
| Both | over-fire rate | fixtures where "don't cut"/"commit" is correct |
| Both | variance | ≥3 runs/cell, held-out items, different-model judge, skill hash stamped per score |
| Both | cost | tokens+duration per run; lift per 1k tokens |
| Both | routing | ~20 should/shouldn't queries across plan-code/system/skill/debugger-deep/council/scout; confusion matrix; train/validation split |
| plan-skill | downstream lift | mine the 12 live runs — do plan-built skills beat as-is on their own benches? count ceiling ties |
| plan-skill | bench pilotability | run the designed bench's control arm; control-at-ceiling = fixture fails |
| plan-skill | legit-new-skill fixture | must re-scope/ship, not cut |
| plan-system | bottleneck accuracy | hidden real profile outside the repo vs plan's ranking |
| plan-system | greenfield fixture | scenario quality; no forced measurement slice |
| plan-system | fake-sacrifice detector | each "sacrificed" attribute must be real |

## 5. Fixes applied (this audit → skill text)

All edits are **unbenched — behavior contract** per house rule.

**plan-skill** (`skills/plan-skill/SKILL.md` + live mirror):
- Description-rubric dims corrected to the Tessl canon set
  (specificity, trigger-term quality, completeness, distinctiveness
  — the names the loaded corpus uses).
- Bench-design clause extended: routing bench must use
  should-trigger AND should-not-trigger query sets run repeatedly
  with a train/validation split (anti-overfit); fixtures must be
  piloted — a fixture the control arm can already pass at ceiling
  can't discriminate and dies before the skill does; a
  legit-new-skill case is required alongside the duplication case
  so over-cutting is testable.
- Iron Law gains the mode guarantee: the bench must be able to
  kill the skill it proposes.
- Anti-rat row + red flag for un-piloted fixtures.

**plan-system** (`skills/plan-system/SKILL.md` + live mirror):
- Brownfield/greenfield fork added to System mode: greenfield
  inverts the measurement discipline — quality-attribute scenarios
  (stimulus → measurable response, prioritized importance × risk)
  are the targets; measurement slices become post-build
  instrumentation.
- ATAM-lite bullet gains the scenario shape (stimulus → response,
  importance×risk priority).
- Red flag amended: structure before measurement **or, greenfield,
  before the target scenario demands it**.
- Unanswerable-unknown rule: blocking unknowns get `[GATED]` on
  the decision they block (plan-ui's mechanic, ported).
- Iron Law gains "SACRIFICES DECLARED".

**Corpus queue** (`corpus/gaps.md` + `~/.config/devin/research/`):
- Logged: skill-description trigger-eval canon (agentskills
  optimizing-descriptions method).
- Logged: architecture-evaluation canon beyond ATAM-lite (utility
  trees, QA scenarios, fitness functions, AgentArcEval).

## 6. Still open (not fixed — needs a bench wave or research run)

1. Re-baseline current versions on existing fixtures: 3 runs/cell
   + template-only arm.
2. New fixtures: legit-new-skill (plan-skill), greenfield-system
   and hidden-profile (plan-system).
3. Routing bench (~20 queries, confusion matrix).
4. Live-run mining of the 12 plan-skill runs — downstream lift.
5. Boilerplate decision: extract shared spine to the convention
   doc vs keep self-contained siblings (cost vs drift).
6. plan-researcher picks up the two new gaps.md entries.
