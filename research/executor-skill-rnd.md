# executor skill — competitive R&D

Prior art for "execute a spec faithfully and prove coverage." Four
traditions converge on the same skeleton: a durable ledger, per-unit
evidence, rulings for ambiguity, and a reconcile pass before "done."
The differences are scope (code-only vs domain-general) and spec
source (structured plan file vs any artifact).

## Tradition 1: obra/superpowers `executing-plans` — the closest prior art

The only shipped skill whose job is literally this. Full teardown:

- **"The ledger is your memory."** `progress.md` in a workspace dir;
  harness todos are "a live view," the ledger is "the record."
  Conversation memory does not survive compaction — a re-implementation
  of finished tasks is the named failure. Resume rule: tasks with a
  `Task <N>: complete` line are DONE — trust ledger + `git log` over
  recollection.
- **Completion lines are earned, not claimed.** `task-done` is a
  script that runs the tests and only then appends
  `Task <N>: complete (commits …, tests: <cmd> → <result>)`. A failing
  run records nothing.
- **The completion contract** (per task): every named test ran and its
  output was read; every `Expected:` line compared to real output;
  every deviation carries a `Ruling:` line. "Evidence in this session —
  not inferred from the diff looking right."
- **Rulings, not stalls.** Spec = binding authority, plan = its
  argument, judgment settles what neither answers. Every ruling:
  `Ruling: <what> — <why> — <cost if wrong>`. "Deviating from the plan
  without a ledgered ruling is a decision made in secret."
- **Pre-flight scan**: before Task 1, walk producer→consumer pairs
  across tasks' Interfaces blocks; conflicts get a ruling up front.
  Shared-nothing plans get the single honest line `no shared
  interfaces`.
- **Four stops, and only these**: irreversible/destructive;
  security-sensitive; side effects outside the worktree (merge, push,
  publish); plan so broken every path is a guess.
- **Final review**: one fresh-context reviewer on the whole branch —
  "the one fresh context the whole run buys." Self-review fallback is
  honestly labeled weaker. Findings re-graded by *effect* (spec is a
  vision doc; grade = what the user gets). Critical/Important → ONE
  fix pass, each fix RED→GREEN + green suite; Minor → ledger-deferred;
  declined findings → rulings. Final message carries exhaustive
  Rulings + Deferred-minors lists — "the only place the decisions you
  took on your human partner's behalf reach them."
- **Honest decay admission**: "the last tasks get the least of you" —
  context decay over a long plan is named, and the ledger is the
  mitigation, not a fix.

**What it doesn't do:** code-only (TDD, commits, branches, reviewers);
requires a hyper-structured plan artifact (tasks, steps, `Expected:`
lines, Interfaces blocks) — nothing ingests a ticket, an outline, or a
checklist; and it tracks *task* completion, not *requirement* coverage
— a plan that dropped a requirement executes faithfully anyway.

## Tradition 2: spec-kit (GitHub) — pipeline with a reconcile loop

`constitution → specify → clarify → plan → checklist → tasks →
analyze → implement → converge`. Two ideas transfer:

- **`converge` is the reconcile pass made iterative**: check the
  codebase against spec + plan + tasks; gaps → append new tasks to
  `tasks.md` → re-implement → re-converge until `Converged`. The loop
  exists because one pass never suffices.
- **Checklists as gates**: `/speckit-checklist` generates
  requirements checklists; `/speckit-implement` reads checkbox state
  before proceeding and *asks* if items are unchecked — the ledger's
  unchecked row blocks progress, it isn't decoration.

**What it doesn't do:** the reconcile is a separate command after
implementation, not a working rhythm — gaps are found late, appended,
and re-run. And it's still spec→code only.

## Tradition 3: DoD loops — ralph, fabro, tooluniverse

- **ralph (hoyeon)**: propose 3–7 *binary, independently verifiable*
  DoD criteria → user confirms → work → Stop-hook blocks exit until
  every item verified (max 10 iterations). Criteria quality rule:
  "All tests pass (`npm test` exits 0)" good; "code is clean" bad →
  reword to something checkable. Harness machinery — doesn't exist
  here; the portable half is criteria-must-be-binary.
- **fabro DoD pattern**: audits implementation against spec
  checklists, triages failures **IMPLEMENTABLE / STRUCTURAL /
  DEFERRED** — fix now, escalate (architecture wrong), or defer with
  owner. `loop_restart` re-derives remaining work from repo state each
  iteration, not accumulated conversation — fresh re-derivation as a
  design choice.
- **tooluniverse-self-review**: "is this done?" → verdict vocabulary:
  `complete / mostly complete / partially complete / not complete /
  unable to verify`. "Recover the goal — prefer explicit acceptance
  criteria over inferred preferences." Modes: review / checklist /
  rubric / scored — the checklist mode is executor's Frame.

## Tradition 4: the checklist canon — Gawande, DO-178C, long-horizon agents

- **Gawande**: DO-CONFIRM (work from memory, then pause and confirm
  everything done) vs READ-DO (execute while checking off). Pause
  points at natural seams; killer items only — a checklist is not a
  how-to. Executor is DO-CONFIRM at seams + READ-DO on the ledger.
- **DO-178C traceability** — the obligation ledger's ancestor, decades
  old: bidirectional links (requirement→test AND test→requirement);
  "test cases written from code, not requirements" is *the* named
  structural gap (= our orphan-artifact direction); **derived
  requirements** must be flagged and fed back (= our discovered-
  obligation rule); `NO_TEST_LINKED` status names uncovered rows
  before ship (= our named-gap status).
- **Long-horizon agent research**: the plan must live in a *file* —
  "file-system memory is durable; in-context memory is volatile";
  models lose track "toward the middle of the window" (Lost in the
  Middle, TACL 2023); drift compounds past ~50 tool calls. Recitation
  (rewrite the todo file each step) pushes goals into the recency
  zone. Three-file state architecture seen in the wild:
  `plan.md` (stable goal/scope/decisions) + `todo.md` (status source:
  acceptance criteria, verification, file scope) + `progress.md`
  (recovery snapshot + *reviewed* evidence). LongHorizon-Harness's
  Manage-Execute-**Audit** loop: a read-only auditor verifies
  *environment state*, not the executor's self-report — "+29 pts"
  across benchmarks; "incorrect self-assessments propagate into later
  decisions" is the named disease. Our portable version: cold
  reconcile where subagents exist, honest self-review label where not.

## The non-code evidence canon (writing / R&D / design)

- **Daniel Goldman verification checklist** — the domain table, already
  written: four evidence kinds — *code* (test/typecheck/lint/build),
  *interface* (before/after screenshot, mobile+desktop), *data* (a
  query returning the expected number/record), *content* (duplication
  check, live link). Plus the pre-task definition: what it must change,
  **what it must NOT change**, what evidence proves done, *who checks
  it*, what happens when the check fails. And: review agent gets
  read-only access, goal = find problems not fix them.
- **AI editorial QA** (long-form): check the draft against *four
  source documents* — style guide, fact sheet, outline, publish
  checklist — in named passes (structure → consistency → citations →
  formatting → publish). Traceability header records which source-set
  version was checked.
- **Arizona AI verification guide**: three *separate* source checks per
  claim — does the source back the exact claim / is it the right
  source / does its date fit. "Several pages that copy one announcement
  are still one source." Keep facts, claims, estimates, opinions,
  conclusions distinct; "not stated" ≠ doesn't exist.
- **ChatGPT-output review checklists**: "compare the output against
  the original request — confirm every important question was answered,
  explicit instructions followed" (= our reconcile); open citations
  rather than trusting them (= evidence must be seen, not recalled).
- **STRUT editing passes**: mark every number/date/quote/causal claim,
  verify each at its source; diff assisted revisions against the
  original to catch claims added in passing.

## Obligation phrasing — acceptance-criteria craft

INVEST + Given/When/Then + Atlassian/Tech-Lead-Handbook consensus:
each obligation = **one** checkable outcome; observable by someone who
knows nothing about the implementation; outcome not recipe; quantified
pass/fail where possible; "if it needs a paragraph, the behaviour is
either too large or not yet understood"; testable *before* the work
exists. This is the Frame's quality bar for ledger rows.

## What the failure data says (our taxonomy + UnderSpecBench)

- **Spec neglect 14.9%** of decisive errors = the target. Mechanism:
  forgetting an explicitly stated requirement → the ledger makes
  forgetting a *visible skip*.
- **UnderSpecBench** (2,208 prompt variants): underspecification
  "does not mainly make agents fail; it makes them **guess**" —
  55.8–67.8% boundary violations; target-ambiguity is the dominant
  driver; blast-radius cues barely reduce action. Executor's answer:
  ambiguity → ledgered ruling or one of the four stops — guessing must
  be *visible*, never silent.
- **False premise 30.7%** — NOT this skill's job (upstream: debug,
  Frame, clarify). But the skill must not faithfully execute a spec
  containing a falsifiable false premise: spec sanity check routes it
  to ruling/stop, not silent compliance.
- **Silent semantic failure** (same misread repeated confidently) —
  counter: evidence per obligation or a named gap; "unable to verify"
  is a legal verdict.
- **Issue interference / action bias** — spec is binding authority for
  *coverage*, but its premises aren't trusted blindly (review's
  read-but-untrusted rule, generalized).

## Convergent design requirements

MUST:
1. A **durable obligation ledger** — file-favored, todos as live view;
   survives compaction; resume trusts ledger over recollection.
2. Ledger built from the **spec** (requirements axis), not the plan
   (tasks axis) — catches plan-dropped requirements; tasks/units are
   the execution axis, obligations are the coverage axis. Two views,
   one reconcile.
3. **Rulings, not stalls** — every ambiguity/deviation/derived
   requirement gets `Ruling: what — why — cost if wrong`; deviation
   without a ruling = decision made in secret.
4. **Four stops only** — destructive, security-sensitive, external
   side effects, spec too broken to ledger. Everything else: rule and
   continue.
5. **Checkpoint sweeps** at natural seams (DO-CONFIRM pause points) —
   reconcile progress vs ledger mid-flight, not only at the end.
6. **Reconcile both directions** — every obligation → evidence grade
   or named gap; every produced artifact → an obligation (orphan work
   = scope creep finding). Unchecked row blocks "done."
7. **Honest verdict scale** — complete / mostly complete (named gaps)
   / partially complete / not complete / unable to verify.
8. **Fresh-eyes reconcile where possible** — cold subagent re-derives
   coverage from artifacts, not your summary; self-review labeled
   weaker when that's all there is.
9. **Domain evidence table** — what counts as proof per domain
   (Goldman's four kinds, extended).
10. **Spec sanity gate** — if obligations can't be phrased checkably,
    the deliverable IS the ambiguity list (clarify/escalate upstream),
    not a guessed execution.

SHOULD: pre-flight producer/consumer scan when a plan with interfaces
exists; narrative minimal ("the ledger carries the record"); ledger
rows carry evidence-form + status + grade; `derived:` rows for
requirements discovered mid-work (DO-178C); prohibitions are
obligations too ("must NOT change" rows); exhaustive rulings +
deferred-gaps lists in the final report.

WON'T (deliberately): no hooks/scripts/subagent machinery (harness-
level, doesn't exist here — portable discipline only); no domain HOW
(doesn't write code, doesn't edit prose — domain skills own the how,
executor owns the coverage); no planning (decomposition beyond
ledger-extraction belongs to `plan` when it exists); no false-premise
hunting (debug/Frame own that axis); no per-task TDD doctrine (coder
owns code evidence).
