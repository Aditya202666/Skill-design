# Skill gap analysis — what the toolbelt is missing

Current set and the phase each owns:

| Phase | Owner | Status |
|---|---|---|
| Understand/decide what to build | — | **gap** |
| Plan the implementation | — | **gap** |
| Write code | `coder` (write-time checks) | covered |
| Debug a failure (symptom → root cause → fix) | — | **biggest gap** |
| Review the diff | `review` | covered |
| Generate test instructions | `test-steps` | covered |
| Write the MR description | `mr-description` | covered |
| Merge follow-up commits | review re-entry (AGENTS.md, manual) | convention |
| Deploy/verify/rollback | — | partial (review hunts it, nobody owns the action) |

## 1. `debug` — the #1 gap, and the ecosystem's #1 skill class

The evidence stacks three ways:

- **Ecosystem**: obra's `systematic-debugging` is the single
  most-installed skill in the packs we surveyed (260k+ installs —
  ahead of TDD). The class is proven demand.
- **Failure taxonomy**: "premature action" + "false premise" =
  ~34% of decisive agent errors — and both are what a debug
  procedure exists to prevent (reproduce first, root-cause before
  fix, one hypothesis at a time).
- **Coverage hole**: `coder` says "verify while you write" but
  presumes you know WHAT to write. `review` reads finished diffs.
  Nobody owns "the symptom is X, find the real cause" — the phase
  where the worst fixes get born (a symptom-patch stacked on a
  symptom-patch is the fix-on-fix failure the 3-fix rule exists for).

What it would own (the proven shape, adapted to our vocabulary):
- **Reproduce or it isn't a bug yet** — a failing input, a log, a
  metric. No repro = gather data, don't guess.
- **Root cause before any fix** — trace the bad value back through
  the data flow; fix at the source, not the symptom.
- **One hypothesis at a time** — smallest possible test of the
  current theory; don't stack fixes.
- **Instrument the boundary** — when cause is across components,
  log what enters/leaves each layer before proposing fixes.
- **3 failed fixes → question the architecture** (already in coder —
  this is where it belongs).
- **Fix = the root cause + the guard that proves it** — the fix
  ships with a firing case, not just a patch.
- Evidence grades carry over: hypothesis graded like a claim
  (executed/traced/reasoned/assumed).

Boundary: debugging ends when a diff exists — `coder` governs the
fix-writing, `review` the fix-diff. It would absorb coder's
3-fix-escalation rule (move it upstream where it belongs).

## 2. `plan` — decomposition for multi-step work

- **Ecosystem**: addyosmani's `writing-plans` is the #2 installed
  skill; the whole "spec→plan→build" pipeline is the proven shape.
- **Our version**: `coder`'s Frame covers *one task* — restate
  verifiably, name scope. It doesn't cover "this is 6 changes
  across 4 files over 2 days" — decompose into independently
  verifiable slices, order them so each lands clean.
- **The Google principle**: small CLs — a change that refactors AND
  adds behavior is two changes. Nobody owns that split today.

Priority: medium — valuable for big tickets, redundant for the
1-3-file fixes that dominate the actual MR stream. The Frame's
step-3 ("name the smallest complete change") already catches the
common case; a real plan skill pays off when a task needs
sequenced slices.

## 3. `test` — writing tests that can fail

- `test-steps` writes human instructions; nothing writes machine
  tests where infra exists.
- The ecosystem's answer is obra's TDD (Iron Law: no production
  code without a failing test) — heavy doctrine our repos can't
  run (zero test infra).
- The portable half we already have: "watch it fail" as a
  verification primitive (coder check 5).
- Priority: low-medium — worth a thin skill ONLY for repos that
  have test infra; for these repos a `node -e` probe file is the
  honest equivalent.

## 4. `ship` — deploy/rollback discipline

- The review skill's 2am-revert + deploy-day surfacing hunts cover
  the *analysis* side (what could break, who finds out).
- Nobody owns the *action* side: staged rollout criteria, the
  "expect a burst" staffing note, rollback triggers, the
  post-deploy verification checklist.
- Priority: low for this env — the agent rarely runs the deploy;
  the review's findings already carry the deploy-day content.
  Fold the checklist into review's verdict tail rather than a skill.

## 5. Not gaps — deliberately

- **Scope/minimality**: ponytail owns it (and we verified it wins
  where it should).
- **Refactor safety**: coder Shape + the t5 bench class cover it;
  a dedicated refactor skill would duplicate.
- **Security audits**: a hunt class inside review, not a write-time
  skill; a dedicated security skill would duplicate review's surface.
- **Meta/orchestrator** (route to the right skill): the
  descriptions+triggers already do this; addyosmani's
  `using-agent-skills` meta-skill exists because its 25 skills need
  a router — we have 5.

## Recommended build order

1. **`debug`** — the real hole. The phase between "something's
   broken" and "write the fix" has no owner, and it's where
   false-premise fixes breed. Highest payoff.
2. **`plan`** — when tickets grow past one function's scope.
3. **`test`** — thin, infra-conditional (only where a test
   framework exists).
4. Ship checklist — fold into review's verdict tail, not a skill.
