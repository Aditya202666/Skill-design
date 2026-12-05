---
topic: skill-design/authoring-and-evals
sources: [Anthropic skill-authoring best practices (platform.claude.com), agentskills.io spec + evaluating-skills, OpenAI eval-skills blog, NVIDIA SkillEvaluator, Tessl descriptionJudge, jagreehal skill-authoring, this repo's bench rules (AGENTS.md), ENGG-3489 MR review rounds + repo skill bodies (dw-bulk-saver, Nov 2026)]
last-verified: 2026-11-24
coverage: [SKILL.md spec (frontmatter name<=64 + description<=1024 third-person, gerund naming, body structure Critical-rules/Workflow/Resources/Validation/Constraints, <500-line ceiling, token test), description engineering (what+when formula, pushy clause, near-miss boundaries, 4 scoring dims specificity/trigger-quality/completeness/distinctiveness), degrees of freedom (high/medium/low), body craft (Iron Law caps, anti-rationalization table, red flags, evidence checkpoints, evidence grades executed/traced/reasoned/assumed), eval methodology (test-case anatomy, with/without-skill baseline, iteration workspace, assertions added post-first-run, grading principles concrete-evidence + review-assertions-themselves, timing data, NVIDIA 3 tiers, Skill Lift), repo bench rules (8 proven rules), mode cautions (prose-procedure evidence standard, trigger-is-design, anti-duplication, unbenchmarked=unfinished), skill maintenance — harvesting review rounds into clause updates (ENGG-3489 worked case)]
boundary: does not cover non-skill agent config (AGENTS.md rules, hooks, MCP servers) beyond pointers; eval literature gaps acknowledged (no longitudinal evolution evals, binary pass/fail misses cost/latency); this repo's own bench conventions are the authority for procedure-skills
---

# Skill design — reference for `plan` mode `skill`

Load this when the ask is designing an agent skill (or agent-facing
procedure): new skill, skill improvement, skill evaluation/bench
design. This mode codifies the pipeline this repo already runs:
R&D sweep → gap/overlap analysis → plan doc → bench design →
decisions. The deliverable is the plan + test design, not the built
skill (unless the ask explicitly includes building).

Sources: Anthropic skill-authoring docs, agentskills.io spec+evals,
OpenAI eval-skills, NVIDIA SkillEvaluator, Tessl descriptionJudge,
this repo's own bench rules (AGENTS.md).

## 1. SKILL.md spec — the contract

- **Frontmatter**: `name` (≤64 chars, lowercase+hyphens, no reserved
  words) + `description` (≤1024 chars, non-empty). These two fields
  are the ONLY always-loaded parts — everything else waits for
  activation.
- **Naming**: gerund form preferred (`processing-pdfs`,
  `testing-code`); avoid vague (`helper`, `utils`) and over-generic
  (`documents`, `data`).
- **Body structure** (jagreehal convention): Critical rules →
  Workflow → Resources → Validation → Constraints. Target ~150
  lines; hard ceiling ~500 (Anthropic guidance). The token test per
  paragraph: *"would the agent get this wrong without it?"* — no →
  cut or move to `references/` with a hard when-to-load condition.
- **Progressive disclosure**: catalog (name+description, always) →
  instructions (SKILL.md on activation) → resources
  (references/scripts on demand). Depth lives in `references/`,
  `assets/`, `scripts/` — never inline what loads conditionally.
- **Degrees of freedom** (Anthropic): match specificity to fragility —
  high freedom (text heuristics) when multiple approaches valid ·
  medium (pseudocode/parameters) when a pattern exists · low
  freedom (exact scripts/sequence) when operations are fragile.
  Narrow bridge → guardrails; open field → direction.

## 2. Description engineering — the trigger IS the design

The description is a retrieval problem, not a summary. Claude
*undertriggers* skills — the description must be a little pushy.

Formula: `[third-person capability]. Use this skill when [triggers].
Do not use when/for [near misses].`

Rules:
- **Third person always** — it's injected into the system prompt.
- **What AND when** — concrete actions + natural trigger phrases
  users actually say (variations, synonyms).
- **Pushy clause** — "Make sure to use this skill whenever the user
  mentions X, even if they don't explicitly ask for X."
- **Near-miss boundaries** — "Do NOT use for…" lines are
  load-bearing: descriptions compete; boundaries prevent activation
  collisions with sibling skills.
- **Four scoring dimensions** (Tessl descriptionJudge): specificity ·
  trigger-term quality · completeness (what+when) · distinctiveness/
  conflict risk.
- Vague descriptions (`Helps with documents`, `Does stuff with
  files`) fail; routing descriptions pass.
- **When-to-use ONLY — never a workflow summary** (superpowers
  writing-skills): an agent that reads the workflow in the
  description follows it instead of reading the skill body. The
  description names triggers + near-misses; the procedure lives in
  the body. Audit: if the description could run the task alone,
  it's leaking workflow — cut it to triggers.

## 3. Body craft — what makes a procedure skill work

- **Iron Law in caps** — one absolute sentence a reviewer could
  quote; skills without one get negotiated away step by step.
- **Anti-rationalization table** — pre-empt the agent's own excuses
  ("too simple to test", "I'll verify after") with excuse→reality
  rows. The enforcement layer prompts lack.
- **Red flags — STOP** — thoughts that mean "restart the process".
- **Phased workflow with evidence checkpoints** — a skill is a
  workflow producing evidence per step, not reference documentation.
  Steps without evidence get skipped.
- **Evidence grades** — `executed / traced / reasoned / assumed`;
  "assumed" requires owner + named check. Claims about the world get
  graded; the artifact's quality is bench's job.
- **Boundary section** — one line each naming adjacent skills and
  who owns what (prevents overlap drift).

### Match the form to the failure (superpowers writing-skills)

Before writing guidance, classify the failure it prevents — the
form that bulletproofs one failure type measurably backfires on
another:

| Baseline failure | Right form | Wrong form |
|---|---|---|
| Skips/violates a rule under pressure (knows better, does it anyway) | Prohibition + rationalization table + red flags | Soft guidance ("prefer…", "consider…") |
| Complies, but output has the wrong shape (bloated, buried verdict, restated spec) | Positive recipe — state what the output IS, its parts in order | Prohibition list ("don't restate", "never narrate") |
| Omits a required element from something already produced | Structural — REQUIRED field/slot in the template they fill | Prose reminders near the template |
| Behavior should depend on a condition | Conditional keyed to an observable predicate ("if X exists, do Y") | Unconditional rule + exemption clauses |

Design-time use: when a clause "doesn't work", the fix is usually
the wrong FORM, not more words. Cite: market-landscape.md §writing-
skills.

## 4. Eval methodology — designing the tests (part of the deliverable)

An eval = prompt → captured run (trace + artifacts) → checks → score.
Four check categories: **outcome** (task complete) · **process**
(skill invoked, intended tools/steps followed) · **style** (output
conventions) · **efficiency** (no thrashing, token/time cost).

Test-case anatomy (agentskills.io): realistic prompt (varied
phrasings, casual + precise) + expected output (human-readable) +
optional input files → stored in `evals/evals.json`. Start with 2–3
cases; expand from real failures. Cover ≥1 boundary/ambiguous case.

**Skill type → test shape** (superpowers writing-skills): the test
must match what the skill IS —

| Skill type | What it is | Test with |
|---|---|---|
| Discipline-enforcing (rules under pressure) | TDD, done-gates, Iron Laws | pressure scenarios — time + sunk-cost + exhaustion stacked; success = rule held under max pressure; document the rationalizations used, plug each |
| Technique (how-to) | debugging methods, condition-waiting | application scenarios on new problems + edge-case variations + missing-info tests (does the procedure have gaps?) |
| Pattern (mental model) | reduce-complexity, info-hiding | recognition scenarios (does it fire when it should) + counter-examples (does it stay off when it shouldn't) |
| Reference (docs/APIs/data) | canon files, lookup tables | retrieval scenarios — can the agent FIND and APPLY the right entry; gap-test the common cases |

Protocol:
- **Run twice**: with-skill vs without-skill (or old version) —
  baseline comparison is the point. Snapshot old skill before editing.
- **Workspace per iteration**: `iteration-N/<case>/{with_skill,
  without_skill}/{outputs,timing.json,grading.json}` + benchmark.json.
- **Assertions added AFTER first outputs** — you don't know what
  "good" looks like until it runs. Good: verifiable ("output is valid
  JSON", "≥3 recommendations"). Weak: vague ("output is good") or
  brittle ("uses exactly this phrase"). Not everything needs an
  assertion — style/feel goes to human review.
- **Grading**: concrete evidence for PASS (quote/reference the
  output); FAIL needs the same. Script mechanical checks; LLM-grade
  judgment calls. **Review the assertions themselves** — too-easy,
  too-hard, and unverifiable assertions all get flagged.
- **Timing data**: tokens + duration per run — a skill that's better
  but 3× costlier is a different tradeoff than better-and-cheaper.
- 10–20 prompts suffice for one skill (OpenAI guidance).

NVIDIA SkillEvaluator tiers (for catalog-grade evals): T1 static
(schema, security/prompt-injection, secrets/PII, license, lint) ·
T2 distinctiveness (embedding similarity inside skill + overlap
across catalog) · T3 live eval (with vs without in sandboxes, multiple
harnesses, **Skill Lift** in points).

Known literature gaps (EMNLP 2026): no longitudinal evolution evals;
binary pass/fail misses cost/latency/error-type; generation benches
cover few domains. Our bench rules below compensate.

## 5. Bench rules — this repo's proven discipline (cite, don't
re-derive)

From AGENTS.md — every skill bench follows these:

- **Ground truth NEVER inside `repo-$arm` dirs** — agents read sibling
  files mid-run; during a run the key lives outside the repo tree,
  committed into `items/<task>/` after scoring.
- **Per-arm repo copies** — never share `repo/` between arms.
- **Rebuild pristine fixtures from seeds before each wave** — earlier
  arms leave finished work; verify content, not just mtime.
- **Terse tickets, no hints** — hinting the trap makes the test
  non-discriminating.
- **Landmines outside the repo discriminate** — traps findable by
  reading the repo get found by every competent arm.
- **Score the produced artifact against the key, not the report** —
  agents overclaim verification; audit final state + run probes.
- **Watch for rate limits mid-wave** — killed runs may partially
  write; reruns need re-pristined fixtures.
- **Blame-investigation principle** — trace the failure before
  classifying: a "miss" is often a contaminated fixture, not a skill
  gap.
- **Honest scoring** — report what arms actually did, including arms
  that beat the skill. Every skill-behavior claim gets a bench number
  or an "unverified" tag.

## 6. Mode-specific cautions

- **Skills are prose-procedures** — the evidence standard isn't
  "command+output," it's "the procedure produced the behavior." Bench
  numbers or "unverified".
- **The trigger is part of the design** — a skill that never fires is
  dead regardless of body quality; description + near-miss boundaries
  get designed AND benched.
- **Anti-duplication is the cut clause** — a skill duplicating an
  existing skill's surface gets cut or re-scoped, not shipped. Run
  the overlap audit before designing the body.
- **Unbenchmarked = unfinished** — per house rules, a skill plan
  without its bench plan isn't done; the discriminating metric comes
  first, fixtures second, prose last.

## 7. Skill maintenance — harvesting review rounds into clause
updates (worked case: ENGG-3489, Nov 2026)

Skills sharpen from *real* misses, not hypothetical ones — coder's
own boundary says review findings come back as worked examples.
The update discipline mirrors the new-skill audit: grade the
incumbent against its own bar before adding anything.

Case: one ~40-line MR (let a feed's `price: null` reach a
parameterized upsert) drew four consecutive review rounds. All four
were **one bug class viewed four ways**: admitting a
previously-rejected input class without deciding, per variant ×
subject × state, what it means. Each round narrowed the admission:
null-vs-absent-key (`==` admitted `undefined`) → which columns
(all guarded → price only) → which stores (all → `70814649/720`)
→ which write semantics (`VALUES()` wiped stored prices →
`COALESCE` preserves on update).

**The update map** (finding → owning skill → clause):

- *Admission boundary* → `executor` (done): a spec that admits a
  rejected input class gets `derived:` rows for each still-rejected
  variant + each unspecified subject — ticking the admitted case
  proves the gate moved, not that it moved only as far as asked.
- *Empty-input write semantics* → `executor` (done): "clear vs
  preserve stored" is a ruling; "store null" decides inserts, not
  updates. Also belongs in `coder` check 9's family.
- *Unreachable verification* → `executor` (done): splits the
  obligation — ship the safe variant now, keep the widening check
  `open` with an owner.
- *Value-variant guards* → `coder` (pending): loose checks (`==`,
  `??`, truthiness) admit several empty-classes at once — absent vs
  null vs `""` vs `0` each need a named pass/fire case.
- *Admitted-population blast radius* → `coder` + `reviewer`
  (pending): a gate relaxation scopes to the minimum the ticket
  needs; the codebase's own rollout gate is the default shape.
- *Parity findings need a witness* → `reviewer` (pending): a
  claimed old-vs-new difference needs one diverging input; "different
  shape, same behavior" is a clearance claim, not a finding (the
  round-2 false positive).

**Lessons for the audit itself:**

- Distinguish *clause exists, run didn't apply it* (enforcement —
  two of the four rounds) from *genuinely unowned surface* (the
  clause delta). Don't add a clause for what a clause covers.
- A review finding that was itself wrong is still data — it names a
  precision rule the reviewing skill needs.
- Reusable clause shapes harvested from one case travel across the
  family: the same lesson landed in `executor`, and its mirrors
  belong in `coder`, `reviewer`, `plan-code` — one failure class,
  per-skill phrasing at each skill's own checkpoint.

**The harvest ledger:** `postmortems/INDEX.md` is the queue — every
postmortem's candidates land there with a state (pending / shipped /
benched / cut), and a stale pending row is itself a finding.
Shape-detectable classes ship into `skill-design/miss-shapes.md`
(canon: `skill-design/rule-adherence.md` has the external evidence
for the form).
