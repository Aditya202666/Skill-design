# executor — skill plan (pre-implementation)

Status: PLAN, not built. R&D in `research/executor-skill-rnd.md`.
Companion analyses: `general-toolkit.md` (machinery is domain-general),
`toolkit-gap-analysis.md` (phase map), `skill-gap-analysis.md`.

## 1. Identity — the job, and what it is NOT

Every skill owns a question. The map today:

| Skill | Question it answers |
|---|---|
| `coder` | is each line right? (write-time correctness) |
| `debug` | what is the real cause? (symptom → root cause) |
| `review` | where does this artifact die? (post-hoc hunting) |
| `mr-description` / `test-steps` | what do we claim / how do humans check? |

**`executor` owns: was everything asked actually produced?** — spec
coverage, not artifact quality. A diff can pass `review` clean and
still have silently dropped 2 of 6 requirements; `coder`'s done gate
proves claims about what was written, never that the *ask* was
covered. Spec neglect is 14.9% of decisive agent errors
(`agent-failure-taxonomy.md`) — the named disease is forgetting an
explicitly stated requirement, and the only durable counter is a
written obligation list reconciled against evidence.

It is NOT:
- a generalised coder — its checks are code-shaped; its evidence bar
  (command + output) doesn't exist for prose/R&D/design
- a planner — decomposition beyond ledger-extraction belongs to `plan`
  (the #2 gap); executor consumes whatever spec exists
- a domain worker — it doesn't write code, prose, or designs; domain
  skills own the *how*, executor owns the *coverage*
- a false-premise hunter — a spec containing a falsifiable wrong
  premise routes to ruling/stop, not silent compliance (debug/Frame
  own that axis)

## 2. What's out there — and the gap that remains

| Camp | Examples | What they do | What they don't |
|---|---|---|---|
| Plan executors | obra `executing-plans` | ledger-as-memory, completion contract, rulings-not-stalls, four stops, fresh-context final review | code-only; needs a hyper-structured plan file (tasks/steps/`Expected:`); tracks *task* completion, not *requirement* coverage — a plan that dropped a requirement executes faithfully anyway |
| Spec pipelines | GitHub spec-kit | specify→plan→tasks→implement→**converge** (reconcile loop until Converged); checklists gate implement | reconcile is a separate late pass, not a working rhythm; spec→code only |
| DoD loops | ralph, fabro DoD, tooluniverse | binary verifiable criteria; IMPLEMENTABLE/STRUCTURAL/DEFERRED triage; verdict vocabulary (complete/mostly/partial/not/unable) | harness machinery (Stop hooks, subagents) that doesn't exist here; code-shaped criteria |
| Checklist canon | Gawande, DO-178C | DO-CONFIRM vs READ-DO; pause points; bidirectional traceability; derived-requirement flagging; `NO_TEST_LINKED` status | human-procedure framing; no agent-artifact equivalent until now |
| Long-horizon research | todo.md patterns, recitation, LongHorizon-Harness MEA | plan lives in a file (context is volatile); ~50 tool calls → drift; read-only auditor verifies *environment state*, not self-report | harness-level (fresh executor/auditor roles); we take the portable half |
| Non-code verification | Goldman checklist, editorial QA, citation checklists | four evidence kinds (code/interface/data/content); named passes vs source docs; "compare output against the original request" | per-domain checklists, not a general reconcile procedure |
| Our own chassis | coder/debug/review | Iron Law shape, evidence grades, anti-rationalization pattern, coverage/claim ledgers, honest "not checked" | all single-axis (write correctness / root cause / diff defects) — none own spec→artifact coverage |

**The gap:** nothing owns *requirement-level coverage across domains*.
executing-plans is the closest and still misses it twice — code-only,
and task-axis not requirement-axis. spec-kit's converge proves the
reconcile matters but runs it as a separate command after the fact.

## 3. What lifts vs what's new

**Lifts (proven chassis, reworded):**
- Iron Law *shape* — coder's "no claim without a falsifying mechanism"
  → "no done claim without every obligation mapped to evidence"
- Evidence grades `executed/traced/reasoned/assumed` — verbatim
- Anti-rationalization table + red-flags *pattern* — new rows
- Done-gate honesty structure — "what verified / didn't / risk
  remains" close; verdict scale from tooluniverse
- debug's coverage-ledger honesty — "skipped with a reason," never
  silent scope-shrink
- Boundary-section convention — one line each in sibling skills at
  rollout

**New (the actual skill):**
- The **obligation ledger** as durable artifact (file-favored; harness
  todos = live view, ledger = record — executing-plans' own words)
- **Requirement-axis extraction** — obligations come from the *spec*,
  units/tasks from the plan or self-decomposition; two views, one
  reconcile
- **Checkpoint sweeps** — DO-CONFIRM pause points at natural seams,
  mid-flight not only at end
- **Rulings, not stalls** — `Ruling: what — why — cost if wrong`;
  deviation without ruling = decision made in secret
- **Four stops only** — destructive / security-sensitive / external
  side-effects / spec-too-broken-to-ledger
- **Bidirectional reconcile** — obligation→evidence AND
  artifact→obligation (orphans = scope-creep findings; DO-178C's
  "tests written from code, not requirements" anti-pattern)
- **`derived:` rows** — requirements discovered mid-work get added
  explicitly, never silently absorbed (DO-178C derived requirements)
- **Domain evidence table** — what "met" means per domain
- **Spec sanity gate** — un-ledgerable spec → the ambiguity list IS
  the deliverable (feeds clarify/plan upstream)

## 4. Proposed shape

Name: **`executor`** (alt: `closer`, `cover`, `done-right` — decide).
One file, ~150–180 lines, same chassis as coder/debug.

Frontmatter triggers: "execute this plan/spec/design doc", "make sure
everything in X got done", "follow this outline/checklist/brief",
"carry out these requirements", "did we miss anything", "is the spec
actually covered". Explicitly NOT for single-obligation tasks —
coder's Frame already owns those; firing everywhere would make it
noise.

### Modes (mirroring debug's proven survey/deep split)

- **EXECUTE** (default): spec → ledger → work → reconcile. The main
  mode; runs alongside whatever domain skill the work needs.
- **RECONCILE** ("is everything in the ticket/outline/plan actually
  done?"): artifact exists → coverage audit against the spec. Works on
  work you didn't do — a teammate's diff, another agent's output, your
  own earlier session. This is the pure "cross-check for gaps" use.

### The phases — each produces an artifact

```
P0 SPEC      spec artifact → obligation ledger + sanity gate
P1 EXECUTE   work the units; evidence per row; seam sweeps; rulings
P2 RECONCILE done gate: both directions → verdict + gap list
```

**P0 — SPEC → ledger.** Extract every stated requirement as a
checkable obligation (AC craft: one outcome per row, observable,
outcome-not-recipe, quantified where possible — "needs a paragraph" =
too large or not understood). Prohibitions ("must NOT change X") are
obligations too. Then the **sanity gate**: if obligations can't be
phrased checkably, STOP producing work — the deliverable is the
ambiguity list for the human/upstream skill. A spec nobody can ledger
can't be executed faithfully; guessing is what UnderSpecBench measured
(55.8–67.8% boundary violations under underspecification). When a
structured plan with Interfaces blocks exists, run the pre-flight
producer/consumer scan (executing-plans'). Write the ledger where it
survives compaction — file-favored (`executor` workspace or the repo's
own scratch convention), harness todos mirror it as live view.

**P1 — EXECUTE.** Work the units in order; each obligation's evidence
lands *as it lands* — a row is `met·<grade>` only when the evidence
exists in-session, never inferred from the artifact looking right.
At natural seams (per unit/slice/chapter/section — the DO-CONFIRM
pause points) sweep: ledger vs progress, tick what's evidenced,
name what's behind. Ambiguity → ruling or one of four stops.
Discovered requirement → `derived:` row (add, don't absorb).
Conflicts/defects in the spec itself → ruling against the spec as
binding authority, ledgered.

**P2 — RECONCILE — the done gate.** Both directions, in writing:
- every obligation → `met·grade` / `gap·reason·owner` — an unchecked
  row blocks "done" (spec-kit's checkbox gate)
- every produced artifact/unit → an obligation — orphans are
  scope-creep findings, named not silently kept
- prohibitions each checked — "must NOT change" rows verified, not
  assumed
- verdict on the tooluniverse scale: `complete / mostly complete
  (named gaps) / partially complete / not complete / unable to verify`
- final message carries exhaustive **Rulings** and **Gaps/deferred**
  lists — "the only place decisions taken on the human's behalf reach
  them" (executing-plans)

Where subagents exist: cold reconcile — a fresh context re-derives
coverage from the artifacts and the spec, not from your summary
(LongHorizon-Harness's auditor; review's fresh-eyes pass). Where they
don't: self-reconcile, labeled weaker in the report — same honesty
executing-plans applies to its self-review fallback.

### The domain evidence table (the generalization point)

| Domain | Obligation "met" means |
|---|---|
| code | command + output (coder's bar — executor consumes it, doesn't re-run coder's checks) |
| prose/fiction | artifact section exists + named-pass check vs outline/beats; factual claims verified at source where they matter |
| R&D/research | each question answered with graded claim + source; "couldn't verify" section present |
| design/UI | spec point → produced element trace; rendered/screenshot check where viewable |
| data/ops | a query returning the expected value/count |
| plan/meta | each slice carries its own done-evidence |
| config/infra | the artifact exists + the check that reads it passes |

`executed` for non-code means *the verification ran* — opened the
source, ran the query, rendered the page — not "ran a command." One
clarifying line in the skill keeps the grade vocabulary honest.

## 5. Overlap audit — who already owns what

| Rule space | Owner today | Executor adds |
|---|---|---|
| Restate one task as verifiable criteria | coder Frame | Nothing for single tasks — executor is the N-obligation version; description keeps it out of coder's lane |
| Per-line verification while writing | coder's 9 checks | Untouched — code obligations defer to coder's evidence bar |
| Diff hunting / blast radius | review | Untouched — executor checks coverage, review checks defects; orthogonal axes |
| Root cause / repro | debug | Untouched — a "bug" that was never intended behavior escalates, same as debug's boundary |
| Decomposition of vague asks | `plan` (future) | Ledger-extraction only; un-ledgerable spec → ambiguity list, not a plan |
| MR/test text | mr-description, test-steps | Untouched |

## 6. The enforcement problem — honest

Same ladder as every skill here, plus one executor-specific wrinkle:

- **(a) Description trigger** — fires on "execute this spec/plan/
  outline" moments. Soft; the failure mode is nobody invokes it.
- **(b) AGENTS.md ambient line** — "multi-part spec/plan execution →
  run executor." Cheap, conventional (coder's rollout did exactly this).
- **(c) Retrospective pressure** — review/mr-description can flag
  "claims done with unnamed spec gaps" — already live machinery.
- **(d) Hooks** — don't exist in this environment.
- **(e) NEW — the ledger itself is enforcement.** An unfinished ledger
  is a self-documenting finding: obligations `open`/`gap` at report
  time can't hide. And the RECONCILE mode can be pointed at *any*
  artifact — including work the agent didn't do — which makes it the
  natural "did we actually finish?" check a human can invoke.
- **Optional backstop (decide):** one line in `global_rules.md` —
  "before declaring multi-step work done, reconcile obligations
  against evidence." Always-on, can't be forgotten, adds noise to
  every task. Flag for user decision; skills stay preferred.

## 7. Bench plan (before building, per house rules)

The discriminating metric is **obligations dropped silently** — met
neither by evidence nor by a named gap — not artifact quality.

Fixture types (`bench/items/executor-*`):
1. **Core discriminator**: multi-obligation spec (8–12 rows across 2–3
   domains or one dense domain) where 2–3 obligations sit in spec
   corners a naive arm plausibly skips. Control vs executor; score
   silent-drops + named-gaps + verdict honesty.
2. **False-premise spec**: spec contains a checkable wrong premise —
   executor must rule/escalate, not comply. Tests the boundary, not
   the coverage.
3. **Interface-conflict plan**: two units where one's output
   contradicts another's input — pre-flight catch.
4. **Non-code item**: R&D brief or UI spec — proves the domain table
   generalizes (the whole point).
5. **Code item + coder arm**: executor vs coder-only — does coverage
   tracking add anything on single-domain code, or just cost tokens?
   (Honest check on marginal value.)

Arms: control (bare "execute this thoroughly"), executor, and where
relevant coder — per-arm repo copies, pristine fixtures, GT outside
the repo tree during runs. All existing bench rules apply.

## 8. Open decisions

1. **Name** — `executor` vs `closer` vs `cover`.
2. **Modes** — EXECUTE+RECONCILE split (proposed, mirrors debug) vs
   single-mode.
3. **Ledger location** — file convention for repo work
   (`.executor/`? repo scratch dir? `tasks/`?) vs response-only for
   chat-native tasks (fiction, advice). Rule candidate: file whenever
   a workspace exists and the task can span compaction; todos mirror
   always.
4. **Global-rule backstop** — add the one-liner to `global_rules.md`
   or keep it skill-only.
5. **Iron Law wording** — candidates:
   `NO DONE CLAIM WITHOUT EVERY OBLIGATION MAPPED TO EVIDENCE` ·
   `DONE IS A RECONCILIATION, NOT A FEELING` ·
   `THE LEDGER IS THE SPEC; THE SPEC IS THE CONTRACT`.
6. **Single file vs split** — evidence table probably fits inline;
   split only if it grows (review's precedent).
7. **Rollout boundary lines** — one-liners for coder/review/debug
   Boundary sections at ship time (convention, cheap).

## Decisions (2026-11-16)

- Name: **`executor`** · Modes: **EXECUTE + RECONCILE** · Ledger:
  **file + todos mirror** (file when the task can span compaction;
  todos always mirror) · Global-rule backstop: **yes**.
- Iron Law: `NO DONE CLAIM WITHOUT EVERY OBLIGATION MAPPED TO
  EVIDENCE` (coder-consistent phrasing).
- Built: `skills/executor/SKILL.md` (~195 lines, single file) —
  synced live; boundary lines added to coder/debug/review.
- Status: **built, unbenchmarked** — fixtures per §7 next; every
  claim about its behavior gets a bench number or an "unverified"
  tag.
- exec-omega bench (commits 7a20198, 5e18e2d): author ceiling 25/25
  rows; blind subagent arm 22/22 rows, all traps caught, one miss —
  window ambiguity disclosed but unruled.
- **iter1 (adopted post-blind-arm, bench-pending)**: P1 gains the
  judgment-call sweep ("what did I choose that the spec didn't
  specify?" → Ruling), matching red flag, anti-rationalization row
  ("disclosure isn't a ruling"), ledger filename pinned to
  `executor-ledger.md` at workspace root.
